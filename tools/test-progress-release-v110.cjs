/* Local Chromium integration. Uses only ephemeral browser storage, never a real player slot. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),output=process.env.QA_SCREENSHOT_DIR;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html', target=path.resolve(root,rel);
 if(!target.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(target,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'}).end(b);});
});
const realms=['castle','desert','forest','celestial','shadow'];
const legacy={version:12,coins:321,gemBonus:33,gemSpent:5,record:68,bestTime:[24,40,90],bestGems:[3,2,1],
 world1Complete:true,unlockedTower:3,lastTower:3,animal:'coelho',ownedSkins:['real','aventureiro','dourado'],skin:'dourado',
 sound:false,music:false,narration:false,seenChapters:['prologue','desert'],heartUpgrades:1};
const complete={version:16,coins:98,gemBonus:1200,gemSpent:140,record:100,
 bestTime:Array.from({length:15},(_,j)=>j+30),bestGems:Array.from({length:15},(_,j)=>j%4),
 completedWorlds:realms,unlockedTower:14,lastTower:14,animal:'bruxa',skin:'real',
 formWardrobe:{raposa:{owned:['real','dourado'],equipped:'real',wins:[]}},
 intro:true,sound:false,music:false,narration:false};
const KEY='principe-encantado-v1',backup=KEY+'-before-v16';
const canonical=s=>Object.fromEntries(['coins','gemBonus','gemSpent','record','bestTime','bestGems','completedWorlds','lastTower','unlockedTower','animal','skin'].map(k=>[k,s[k]]));
const current=p=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
const waitHall=p=>p.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
const gameBox=p=>p.locator('#game').evaluate(e=>{const r=e.getBoundingClientRect();return [r.width,r.height]});
const worldBox=p=>p.locator('#world').evaluate(e=>{const r=e.getBoundingClientRect();return [r.width,r.height]});
const full=p=>p.locator('[data-action=full]:visible');
function expectedShape([width,height],wide){assert(width>100&&height>100);assert(wide?width/height>1.4:width/height<.8);}
async function skip(p){
 const film=p.locator('[data-action=filmSkip]');
 await Promise.race([film.waitFor({state:'visible',timeout:7500}),p.waitForFunction(()=>PrinceGame.mode==='playing',{},{timeout:7500})]);
 if(await film.isVisible())await film.click();
 await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.inspect().p.ground!==null,{},{timeout:11000});
}
async function quick(p,id){
 const detail=p.locator('.v11-quick');
 if(!await detail.getAttribute('open')&&await detail.getAttribute('open')===null)await detail.locator('summary').click();
 await detail.locator('[data-action="'+id+'"]').click();
}
async function fixture(browser,mobile,data){
 const context=await browser.newContext(mobile?
  {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,
   userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Mobile Safari/537.36',serviceWorkers:'block'}:
  {viewport:{width:1280,height:720},serviceWorkers:'block'});
 const raw=JSON.stringify(data,null,2);
 await context.addInitScript(({key,raw})=>{
  if(!sessionStorage.getItem('prince-local-qa-loaded')){
   localStorage.setItem(key,raw);sessionStorage.setItem('prince-local-qa-loaded','1');
  }
 },{key:KEY,raw});
 const page=await context.newPage();const errors=[],missing=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&/v1\.1\//.test(r.url()))missing.push(r.url());});
 const origin='http://127.0.0.1:'+server.address().port;
 await page.goto(origin+'/index.html');await waitHall(page);
 return {context,page,errors,missing,raw};
}
async function testLegacy(browser){
 const {context,page:p,errors,missing,raw}=await fixture(browser,false,legacy);
 try{
  const s=await current(p);
  assert.equal(s.version,16);
  assert.equal(await p.evaluate(key=>localStorage.getItem(key),backup),raw);
  for(const k of ['coins','gemBonus','gemSpent','record','animal','skin','unlockedTower','lastTower','heartUpgrades'])assert.equal(s[k],legacy[k],k);
  assert.deepEqual(s.bestTime.slice(0,3),legacy.bestTime);
  assert.deepEqual(s.bestGems.slice(0,3),legacy.bestGems);
  assert.equal(s.bestTime.length,15);
  assert(s.bestTime.slice(3).every(x=>x===null));
  assert.deepEqual(s.completedWorlds,['castle']);
  assert.equal(await p.evaluate(key=>PrinceExtras.gemBalance(JSON.parse(localStorage.getItem(key))),KEY),34);
  for(const actor of ['sapo','coelho','raposa','coruja','bruxa']){
   assert.deepEqual(s.formWardrobe[actor],{owned:['real','aventureiro','dourado'],equipped:'dourado',wins:[]});
  }
  assert.equal(await p.locator('.v11-quick [data-action=freeMap]').count(),0);
  assert.equal(await p.evaluate(key=>PrinceFreePlay.select(JSON.parse(localStorage.getItem(key)),0,'sapo','dourado'),KEY),null);
  await p.reload();await waitHall(p);
  assert.deepEqual(await current(p),s);
  assert.equal(await p.evaluate(key=>localStorage.getItem(key),backup),raw);
  assert.equal(await p.locator('.v11-quick [data-action=freeMap]').count(),0);
  await p.locator('.hall-v11-enter').click();
  await skip(p);
  const state=await p.evaluate(()=>[PrinceGame.tower.id,PrinceGame.animal,PrinceGame.skin]);
  assert.deepEqual(state,['2-1','coelho','dourado']);
  expectedShape(await worldBox(p),false);
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  console.log('legacy',JSON.stringify({version:s.version,coins:s.coins,record:s.record,gems:34,migratedForms:5,backupExact:true,reloadIdempotent:true,preGate:true,canonical:state}));
 }finally{await context.close();}
}
async function atlasMotion(p){
 await p.waitForFunction(()=>window.PrinceReleaseArt.inspect().length===20&&window.PrinceReleaseArt.inspect().every(x=>x.ready),{},{timeout:14000});
 return p.evaluate(()=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d');
  const states=[
   {ground:true,idle:.1},{ground:true,vx:120},{launch:.23,vy:-340},
   {vy:500},{ground:true,land:.18}
  ];
  const entries=PrinceReleaseArt.inspect().map(({id,skin})=>{
   const hashes=states.map(st=>{
    c.clearRect(0,0,128,128);
    const ok=PrinceArt.hero(c,id,skin,{ground:false,stun:0,idle:0,vx:0,vy:0,land:0,launch:0,wingFlap:0,...st},.18,0,0,128,128,false);
    if(!ok)throw Error('Renderer fallback failed '+id+':'+skin);
    const px=c.getImageData(0,0,128,128).data;let h=2166136261,nonempty=0;
    for(let j=0;j<px.length;j++){h=Math.imul(h^px[j],16777619);if(j%4===3&&px[j])nonempty++;}
    if(nonempty<100)throw Error('Empty frame '+id+':'+skin);
    return h>>>0;
   });
   return {id,skin,states:hashes.length,distinct:new Set(hashes).size};
  });
  return entries;
 });
}
async function testComplete(browser,mobile){
 const {context,page:p,errors,missing}=await fixture(browser,mobile,complete);
 try{
  const s=await current(p);assert.equal(await p.evaluate(key=>PrinceProgress.done(JSON.parse(localStorage.getItem(key))),KEY),true);
  assert.equal(await p.locator('.v11-quick [data-action=freeMap]').count(),1);
  assert(s.formWardrobe.sapo.owned.includes('aventureiro'));
  assert(!s.formWardrobe.raposa.owned.includes('aventureiro'));
  expectedShape(await gameBox(p),!mobile);
  if(!mobile){
   const motions=await atlasMotion(p);
   assert.equal(motions.length,20);
   assert(motions.every(x=>x.states===5&&x.distinct>=3),JSON.stringify(motions));
   console.log('atlas',JSON.stringify({ready:20,painted:100,minDistinct:Math.min(...motions.map(x=>x.distinct)),scopedStates:'idle/run/launch/fall/landing'}));
  }
  await p.getByRole('button',{name:'Configurações',exact:true}).click();
  await full(p).click();
  if(mobile){
   await p.locator('#installDialog').waitFor({state:'visible'});
   assert.equal(await p.evaluate(()=>!!document.fullscreenElement),false);
   if(output)await p.screenshot({path:path.join(output,'qa-progress-mobile-install.png')});
   await p.locator('#installClose').click();
   await p.locator('#installDialog').waitFor({state:'hidden'});
  }else{
   await p.waitForFunction(()=>!!document.fullscreenElement,{},{timeout:7000});
  }
  await p.locator('[data-action=home]:visible').first().click();
  await waitHall(p);
  expectedShape(await gameBox(p),!mobile);
  if(!mobile && output)await p.screenshot({path:path.join(output,'qa-progress-desktop-fullscreen-hall.png')});
  await quick(p,'freeMap');
  await p.locator('[data-action="world:0"]').click();
  await p.locator('[data-action="tower:0"]').click();
  await p.locator('[data-action="phasePlay:0"]').click();
  assert.equal(await p.locator('[data-action^="phaseform:"]').count(),5);
  await p.locator('[data-action="phaseform:raposa"]').click();
  assert(await p.locator('[data-action="freeSkin:lunar"]').isDisabled());
  assert(await p.locator('[data-action="freeSkin:dourado"]').isEnabled());
  await p.locator('[data-action="freeSkin:dourado"]').click();
  await skip(p);
  const state=()=>p.evaluate(()=>({id:PrinceGame.tower.id,animal:PrinceGame.animal,skin:PrinceGame.skin,y:PrinceGame.inspect().p.y,full:!!document.fullscreenElement}));
  const first=await state();assert.deepEqual([first.id,first.animal,first.skin],['1-1','raposa','dourado']);
  assert.equal(first.full,!mobile);
  expectedShape(await worldBox(p),false);
  if(mobile){const box=await p.locator('#world').boundingBox();await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.54);}
  else await p.keyboard.press('Space');
  await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-16,first.y,{timeout:4500});
  if(output)await p.screenshot({path:path.join(output,'qa-progress-free-'+(mobile?'mobile':'desktop')+'.png')});
  const post=await current(p);assert.deepEqual(canonical(post),canonical(s));
  assert.deepEqual(post.freePlay['raposa:dourado'],{wins:[],last:0});
  if(!mobile){
   await p.locator('#pauseBtn').click();
   await full(p).click();
   await p.waitForFunction(()=>!document.fullscreenElement,{},{timeout:7000});
   await p.locator('[data-action=resume]').click();expectedShape(await worldBox(p),false);
   const safeguards=await p.evaluate(key=>{
    const save=JSON.parse(localStorage.getItem(key)), day=21006, E=PrinceEconomy,F=PrinceFreePlay;
    const session=F.select(save,0,'raposa','dourado'),start=save.gemBonus;
    F.record(save,session,true);F.record(save,session,true);
    E.record(save,{tower:0,animal:'raposa',custom:false,heartsLost:0},day);
    E.record(save,{tower:0,animal:'raposa',custom:false,heartsLost:0},day);
    const mastery=save.gemBonus-start, uniqueOne=save.challengeEconomy.weeklyTowers.length;
    for(let tower=1;tower<5;tower++)E.record(save,{tower,animal:'raposa',custom:false,heartsLost:1},day);
    return {session,ledger:save.freePlay[session.key],mastery,uniqueOne,
     daily:E.claim(save,'daily',day),dailyAgain:E.claim(save,'daily',day),
     weekly:E.claim(save,'weekly',day),weeklyAgain:E.claim(save,'weekly',day),stored:JSON.parse(localStorage.getItem(key)).gemBonus};
   },KEY);
   assert.deepEqual(safeguards.ledger,{wins:[0],last:1});
   assert.equal(safeguards.mastery,10);assert.equal(safeguards.uniqueOne,1);
   assert.equal(safeguards.daily,20);assert.equal(safeguards.weekly,100);
   assert.equal(safeguards.dailyAgain,0);assert.equal(safeguards.weeklyAgain,0);
   assert.equal(safeguards.stored,s.gemBonus);
   console.log('defensive-reward',JSON.stringify(safeguards));
  }
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  console.log(mobile?'mobile':'desktop',JSON.stringify({postGate:true,forms:5,blockedUnowned:true,run:[first.id,first.animal,first.skin],jump:true,canonicalUnchanged:true,nativeFullscreen:!mobile,mobileInstallGuide:mobile,viewport:await worldBox(p)}));
 }finally{await context.close();}
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{await testLegacy(browser);await testComplete(browser,false);await testComplete(browser,true);}
 finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
