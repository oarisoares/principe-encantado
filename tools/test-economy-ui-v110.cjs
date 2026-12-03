/* Storefront/challenge integration with disposable browser saves as boundary fixtures.
 * No production hooks or manual purchase APIs: each transition is a visible click/tap. */
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mark='window.PrinceGame={start,startCustom';
const checkpoint=String.raw`window.PrinceEconomyQA={landing(){
 if(mode!=='playing'||customTower||currentTower.id!=='1-1'||p.ground!==platforms[0])throw Error('Expected clean 1-1 start');
 clearInputs();jumpQueued=false;jumpGrace=0;
 Object.assign(p,{x:goal.x+goal.w/2,y:goal.y-10,ground:null,vy:225,vx:0,dead:false});
 for(let n=0;n<30&&mode==='playing';n++)step(1/120);
 return {mode,landed:p.ground===goal,stats:stats()};
}};`;
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(html.split(mark).length,2,'Engine marker changed');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const target=path.resolve(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1)||'index.html');
 if(!target.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(target===path.join(root,'index.html')&&new URL(req.url,'http://127.0.0.1').searchParams.get('qa')==='checkpoint'){
  res.writeHead(200,{'Content-Type':mime['.html']});return res.end(html.replace(mark,checkpoint+mark));
 }
 fs.readFile(target,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'}).end(b));
});
const KEY='principe-encantado-v1',worlds=['castle','desert','forest','celestial','shadow'];
const fixture=({post=true,gems=1000,counts={},gold=[],ready=true}={})=>({
 version:16,coins:75,gemBonus:gems,gemSpent:0,bestGems:Array(15).fill(0),
 bestTime:Array.from({length:15},(_,i)=>post||i<14?30+i:null), completedWorlds:post?worlds:worlds.slice(0,4),
 unlockedTower:14,lastTower:14,animal:'sapo',skin:'real',intro:true,sound:false,music:false,narration:false,
 formStats:Object.fromEntries(Object.entries(counts).map(([id,n])=>[id,{towers:Array.from({length:15},(_,i)=>i<n?{wins:1,attempts:1,noHeartLoss:true}:{} )}])),
 formWardrobe:Object.fromEntries(gold.map(id=>[id,{owned:['real','dourado'],equipped:'real',wins:[]} ])),
 ...(ready?{challengeEconomy:{dailyWin:true,weeklyTowers:[0,1,2,3,4].map(i=>'sapo:'+i)}}:{})
});
const waitHome=p=>p.waitForFunction(()=>!window.PrinceSplash.active&&!!document.querySelector('.v11-quick'),null,{timeout:23000});
const data=p=>p.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key));return {
 balance:PrinceExtras.gemBalance(s),spent:s.gemSpent,coins:s.coins,
 challenge:s.challengeEconomy,ward:s.formWardrobe,animal:s.animal
};},KEY);
const at=(p,id)=>p.locator('#screen [data-action="'+id+'"]');
const quick=async (p,id)=>{
 const details=p.locator('.v11-quick');
 if(await details.getAttribute('open')===null)await details.locator('summary').click();
 await details.locator('[data-action="'+id+'"]').click();
};
const shop=async p=>{await quick(p,'ward:characters');await p.locator('.royal-tabs [data-action="ward:shop"]').click();};
const preview=async (p,skin,id)=>{await at(p,'skin:'+skin).click();if(id)await at(p,'skinForm:'+id).click();};
const back=async p=>{await at(p,'skinBack').last().click();};
const buy=p=>at(p,'skinBuy');
const blocked=async p=>{assert.equal(await buy(p).count(),0);assert(await p.getByRole('button',{name:'Traje bloqueado',exact:true}).isDisabled());};
const equipped=async p=>{assert.equal(await buy(p).count(),0);assert(await p.getByRole('button',{name:'✓ Equipado',exact:true}).isDisabled());};
async function open(browser,save,mobile=false,checkpoint=false){
 const context=await browser.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
 const errors=[];await context.addInitScript(({key,save})=>{
  if(!sessionStorage.getItem('economy-test-seeded')){
   if(save.challengeEconomy){const d=new Date(),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);save.challengeEconomy.day=day;save.challengeEconomy.week=Math.floor((day+3)/7);}
   localStorage.setItem(key,JSON.stringify(save));sessionStorage.setItem('economy-test-seeded','1');
  }
 },{key:KEY,save});
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 try {await p.goto('http://127.0.0.1:'+server.address().port+(checkpoint?'/?qa=checkpoint':''));await waitHome(p);return {context,p,errors};}
 catch(e){await context.close();throw e;}
}
async function using(browser,save,mobile,fn,checkpoint=false){
 const {p,context,errors}=await open(browser,save,mobile,checkpoint);
 try{await fn(p); assert.deepEqual(errors,[]);}finally{await context.close();}
}
async function pre(browser){
 await using(browser,fixture({post:false,counts:{sapo:10,coelho:10},gold:['coelho']}),false,async p=>{
  await shop(p); await preview(p,'dourado'); await blocked(p);
  await back(p); await preview(p,'lunar','coelho'); await blocked(p);
  await p.reload();await waitHome(p);await quick(p,'challenges');
  assert(await at(p,'challenge:daily').isDisabled());assert(await at(p,'challenge:weekly').isDisabled());
  const s=await data(p);assert.equal(s.balance,1000);assert.equal(s.spent,0);assert.equal(s.challenge.dailyClaim,false);assert.equal(s.challenge.weeklyClaim,false);
  console.log('pre-campaign:',JSON.stringify({eligibleLookingSave:true,wardrobeAndClaimsLocked:true,balance:s.balance}));
 });
}
async function thresholdsAndPurchase(browser){
 await using(browser,fixture({gems:2000,counts:{sapo:4,coelho:5,raposa:9,coruja:10,bruxa:10},gold:['raposa','bruxa']}),true,async p=>{
  const original=await data(p);
  await shop(p);await preview(p,'dourado');await blocked(p);
  assert.match(await p.locator('.skin-price').innerText(),/4\/5/);
  await at(p,'skinForm:coelho').tap();assert(await buy(p).isEnabled());assert.match(await p.locator('.skin-price').innerText(),/5\/5/);
  const goldLabel=await buy(p).innerText();
  assert.match(goldLabel,/desbloquear e equipar/i);
  await buy(p).tap();await equipped(p);
  let s=await data(p);assert.equal(s.balance,2000);assert.equal(s.spent,0);
  assert(s.ward.coelho.owned.includes('dourado'));assert.equal(s.ward.coelho.equipped,'dourado');
  assert.deepEqual(s.ward.sapo,original.ward.sapo);
  await back(p);await preview(p,'lunar','raposa');await blocked(p);assert.match(await p.locator('.skin-price').innerText(),/9\/10/);
  await at(p,'skinForm:coruja').tap();await blocked(p);assert.match(await p.locator('.skin-price').innerText(),/10\/10/);
  await at(p,'skinForm:bruxa').tap();assert(await buy(p).isEnabled());assert.match(await buy(p).innerText(),/comprar e equipar/i);assert.match(await p.locator('.skin-price').innerText(),/1\.000/);
  await buy(p).tap();await equipped(p);
  s=await data(p);assert.equal(s.balance,1000);assert.equal(s.spent,1000);assert.equal(s.ward.bruxa.equipped,'lunar');
  assert.equal(s.ward.bruxa.owned.filter(k=>k==='lunar').length,1);
  for(const k of ['sapo','coelho','raposa','coruja'])assert.equal(s.ward[k].owned.includes('lunar'),false);
  await at(p,'skinForm:raposa').tap();await blocked(p);await at(p,'skinForm:bruxa').tap();await equipped(p);
  assert.deepEqual(await data(p),s);
  await p.reload();await waitHome(p);assert.deepEqual(await data(p),s);
  await shop(p);await preview(p,'lunar','bruxa');await equipped(p);assert.deepEqual(await data(p),s);
  if(process.env.QA_SCREENSHOT_DIR)await p.screenshot({path:path.join(process.env.QA_SCREENSHOT_DIR,'qa-economy-mobile-lunar.png')});
  console.log('mobile UI:',JSON.stringify({goldAt4:false,goldAt5:true,goldCost:0,goldLabel,lunarAt9:false,lunarAt10WithoutGold:false,lunarAt10WithGold:true,spentOnce:s.spent,otherFormsUnchanged:true,reload:true}));
 });
}
async function exact(browser){
 for(const amount of [999,1000])await using(browser,fixture({gems:amount,counts:{sapo:10},gold:['sapo']}),false,async p=>{
  await shop(p);await preview(p,'lunar');
  if(amount===999)await blocked(p);else{assert(await buy(p).isEnabled());await buy(p).click();await equipped(p);}
  const s=await data(p);assert.equal(s.balance,amount===999?999:0);assert.equal(s.spent,amount===999?0:1000);
  await p.reload();await waitHome(p);assert.deepEqual(await data(p),s);
  console.log('threshold:',JSON.stringify({before:amount,after:s.balance,spent:s.spent,owned:s.ward.sapo.owned.includes('lunar')}));
 });
}
async function claims(browser){
 await using(browser,fixture({gems:52}),false,async p=>{
  await quick(p,'challenges');assert(await at(p,'challenge:daily').isEnabled());assert(await at(p,'challenge:weekly').isEnabled());
  await at(p,'challenge:daily').click();assert(await at(p,'challenge:daily').isDisabled());assert.match(await p.getByRole('status').innerText(),/\+20 gemas/);assert.equal(await p.locator('#challengeReceipt').evaluate(e=>document.activeElement===e),true);assert.equal((await data(p)).balance,72);
  await at(p,'challenge:weekly').click();assert(await at(p,'challenge:weekly').isDisabled());assert.match(await p.getByRole('status').innerText(),/\+100 gemas/);assert.equal(await p.locator('#challengeReceipt').evaluate(e=>document.activeElement===e),true);
  const s=await data(p);assert.equal(s.balance,172);assert.equal(s.coins,75);assert.equal(s.challenge.dailyClaim,true);assert.equal(s.challenge.weeklyClaim,true);
  await p.reload();await waitHome(p);await quick(p,'challenges');assert(await at(p,'challenge:daily').isDisabled());assert(await at(p,'challenge:weekly').isDisabled());
  assert.deepEqual(await data(p),s);
  if(process.env.QA_SCREENSHOT_DIR)await p.screenshot({path:path.join(process.env.QA_SCREENSHOT_DIR,'qa-economy-desktop-claimed.png')});
  console.log('claims:',JSON.stringify({daily:20,weekly:100,onceAndReload:true,balance:s.balance}));
 });
 await using(browser,fixture({gems:52,ready:false}),false,async p=>{
  await quick(p,'challenges');assert(await at(p,'challenge:daily').isDisabled());assert(await at(p,'challenge:weekly').isDisabled());
  assert.equal((await data(p)).balance,52);
  console.log('claims: post-campaign with no qualifying run remains locked');
 });
}
async function freePlayWin(browser){
 const seed=fixture({gems:52});
 seed.formStats.raposa={towers:Array.from({length:15},(_,i)=>i>=1&&i<=4?{wins:1,attempts:1,noHeartLoss:true}:{})};
 Object.assign(seed.challengeEconomy,{dailyWin:false,weeklyTowers:[1,2,3,4].map(i=>'raposa:'+i)});
 await using(browser,seed,false,async p=>{
  await quick(p,'freeMap'); await at(p,'world:0').click();await at(p,'tower:0').click();
  await at(p,'phasePlay:0').click();await at(p,'phaseform:raposa').click();await at(p,'freeSkin:real').click();
  const film=at(p,'filmSkip');
  await Promise.race([film.waitFor({state:'visible',timeout:9000}),p.waitForFunction(()=>PrinceGame.mode==='playing',null,{timeout:9000})]);
  if(await film.isVisible())await film.click();
  const land=async ()=>{
   await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1'&&PrinceGame.inspect().p.ground==='base',null,{timeout:9000});
   const hit=await p.evaluate(()=>PrinceEconomyQA.landing());
   assert.equal(hit.mode,'won');assert.equal(hit.landed,true);assert.equal(hit.stats.heartsLost,0);assert.equal(hit.stats.animal,'raposa');
   await p.locator('#overlay[data-view="win"]').waitFor({state:'visible'});
  };
  // Stage the player at a late checkpoint only, then real gravity/goal/callback. No win invocation.
  await land();const first=await data(p);
  assert.equal(first.balance,62);assert(first.ward.raposa.owned.includes('dourado'));
  assert.deepEqual(first.challenge.mastery,['raposa:0']);assert.equal(first.challenge.dailyWin,true);
  assert.equal(first.challenge.weeklyTowers.length,5);assert(first.challenge.weeklyTowers.includes('raposa:0'));
  await at(p,'restart').click();await land();
  const replay=await data(p);
  assert.equal(replay.balance,first.balance);assert.deepEqual(replay.challenge,first.challenge);
  assert.deepEqual(replay.ward.raposa.owned,first.ward.raposa.owned);
  await p.reload();await waitHome(p);await quick(p,'challenges');
  assert(await at(p,'challenge:daily').isEnabled());assert(await at(p,'challenge:weekly').isEnabled());
  console.log('free-play-win:',JSON.stringify({realPortalWins:2,tower:'1-1',form:'raposa',checkpointFixture:true,reward:10,noDuplicate:true,goldAutoGrant:true,claimsUnlockedAfterReload:true}));
 },true);
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
  const jobs={pre,thresholdsAndPurchase,exact,claims,freePlayWin};
  if(process.env.QA_ECONOMY_CASE)await jobs[process.env.QA_ECONOMY_CASE](browser);
  else {const outcomes=await Promise.allSettled(Object.values(jobs).map(fn=>fn(browser))); const failures=outcomes.filter(x=>x.status==='rejected');if(failures.length)throw new AggregateError(failures.map(x=>x.reason));}
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
