/* Post-campaign story replay, localhost with disposable save and a physics checkpoint hook. */
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mark='window.PrinceGame={start,startCustom';
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(html.split(mark).length,2,'Unexpected engine hook placement');
const checkpoint=String.raw`window.PrinceStoryReplayQA={land(){
 if(mode!=='playing'||customTower||currentTower.id!=='1-1'||p.ground!==platforms[0])throw Error('Expected clean 1-1 start');
 const position=(x,y,vy)=>{clearInputs();jumpQueued=false;jumpGrace=0;Object.assign(p,{x,y,ground:null,vy,vx:0,dead:false});};
 const pickups=[];
 // Place a player near each real fragment; normal physics registers pickup and portal win.
 for(const g of gems){
  position(g.plat?g.plat.x+g.offset:g.x,g.y+18,0);
  step(1/120);
  pickups.push(g.taken);
 }
 position(goal.x+goal.w/2,goal.y-10,225);
 for(let n=0;n<30&&mode==='playing';n++)step(1/120);
 return {mode,landed:p.ground===goal,pickups,stats:stats()};
}};`;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const target=path.resolve(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1)||'index.html');
 if(!target.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(target===path.join(root,'index.html')){res.writeHead(200,{'Content-Type':mime['.html']});return res.end(html.replace(mark,checkpoint+mark));}
 fs.readFile(target,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'}).end(b));
});
const key='principe-encantado-v1';
const complete={version:16,coins:75,gemBonus:52,gemSpent:0,bestGems:[0,2,1,...Array(12).fill(3)],
 bestTime:Array.from({length:15},(_,i)=>30+i),completedWorlds:['castle','desert','forest','celestial','shadow'],
 unlockedTower:14,lastTower:14,animal:'sapo',skin:'dourado',intro:true,sound:false,music:false,narration:false,
 formWardrobe:{sapo:{owned:['real','dourado'],equipped:'dourado',wins:[]}}};
const home=p=>p.waitForFunction(()=>!PrinceSplash.active&&!!document.querySelector('.v11-quick'),null,{timeout:23000});
const data=p=>p.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key));return {
 campaign:{bestGems:s.bestGems,bestTime:s.bestTime,completedWorlds:s.completedWorlds,unlockedTower:s.unlockedTower,lastTower:s.lastTower,record:s.record},
 balance:PrinceExtras.gemBalance(s),gemBonus:s.gemBonus,challenge:s.challengeEconomy,free:s.freePlay,seen:s.cinemaV110.seen
};},key);
const action=(p,id)=>p.locator('#screen [data-action="'+id+'"]');
const activeView=p=>p.locator('#overlay').getAttribute('data-view');
const assetFor=(p,i)=>p.evaluate(i=>{
 const id=PRINCE.worlds[PRINCE.towers[i].worldIndex].animal;
 const film=PrinceNarrative.resolve({mode:'campaign',animal:id,skin:'real',tower:i});
 return {id,film,title:PrinceCinema.films[film]?.title};
},i);
async function startCanonical(p,i){
 const expected=await assetFor(p,i),kicker=p.locator('.film-card .kicker');
 assert(expected.film&&expected.title,'Missing canonical film fixture');
 await kicker.waitFor({state:'visible',timeout:10000});
 assert((await kicker.textContent()).endsWith(expected.title),'Unexpected film: '+await kicker.textContent());
 await action(p,'filmSkip').click();
 const id='1-'+(i+1);
 await p.waitForFunction(id=>PrinceGame.tower.id===id&&PrinceGame.mode==='playing'&&PrinceGame.inspect().p.ground==='base',id,{timeout:10000});
 assert.deepEqual(await p.evaluate(()=>[PrinceGame.animal,PrinceGame.skin]),[expected.id,'real']);
 return expected.film;
}
async function actualFinish(p){
 await p.waitForFunction(()=>PrinceGame.tower.id==='1-1'&&PrinceGame.mode==='playing'&&PrinceGame.inspect().p.ground==='base',null,{timeout:9000});
 const outcome=await p.evaluate(()=>PrinceStoryReplayQA.land());
 assert.deepEqual(outcome.pickups,[true,true,true],JSON.stringify(outcome));
 assert.equal(outcome.mode,'won',JSON.stringify(outcome));assert(outcome.landed);
 assert.equal(outcome.stats.gems,3);
 await p.locator('#overlay[data-view="win"]').waitFor({state:'visible'});
 return outcome.stats;
}
async function chooseTower(p){
 const details=p.locator('.v11-quick');if(await details.getAttribute('open')===null)await details.locator('summary').click();
 await details.locator('[data-action="freeMap"]').click();await action(p,'world:0').click();await action(p,'tower:0').click();
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
  const context=await browser.newContext({viewport:{width:1280,height:720},serviceWorkers:'block'});
  await context.addInitScript(({key,complete})=>{if(!sessionStorage.getItem('story-replay-test-seeded')){localStorage.setItem(key,JSON.stringify(complete));sessionStorage.setItem('story-replay-test-seeded','1');}},{key,complete});
  const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+server.address().port);await home(p);await chooseTower(p);
  assert(await action(p,'phasePlay:0').isEnabled(),'The existing Free Play action must remain');
  if(process.env.QA_STORY_CONTROL==='missing'){
   assert.equal(await action(p,'phaseStory:0').count(),0);
   console.log('control: full campaign, phasePlay exists and phaseStory is absent');
   return;
  }
  assert(await action(p,'phaseStory:0').isEnabled(),'The completed campaign must expose canonical replay');
  const base=await data(p);
  await action(p,'phasePlay:0').click();assert.equal(await activeView(p),'phaseChoice');
  await action(p,'phaseform:raposa').click();await action(p,'freeSkin:real').click();
  const freeFilm=action(p,'filmSkip');
  await Promise.race([freeFilm.waitFor({state:'visible',timeout:9000}),p.waitForFunction(()=>PrinceGame.mode==='playing',null,{timeout:9000})]);
  if(await freeFilm.isVisible())await freeFilm.click();
  assert.equal((await actualFinish(p)).animal,'raposa');
  const free=await data(p);
  assert.deepEqual(free.campaign,base.campaign);
  assert(free.free['raposa:real'].wins.includes(0));
  assert.deepEqual(free.challenge.mastery,['raposa:0']);assert.equal(free.gemBonus,base.gemBonus+10);

  await p.reload();await home(p);await chooseTower(p);
  await action(p,'phaseStory:0').click();
  const film=await startCanonical(p,0);
  assert.equal((await actualFinish(p)).animal,'sapo');
  const story=await data(p);
  assert(story.seen.includes(film));assert.equal(story.campaign.bestGems[0],3);
  assert.deepEqual(story.campaign.bestGems.slice(1),base.campaign.bestGems.slice(1));
  assert.equal(story.balance,free.balance+3);assert.equal(story.gemBonus,free.gemBonus);
  assert.deepEqual(story.challenge,free.challenge);assert.deepEqual(story.free,free.free);
  for(const k of ['completedWorlds','lastTower','unlockedTower'])assert.deepEqual(story.campaign[k],base.campaign[k]);

  // Win replay while still in the story. Three physical pickups remain possible, but are not awarded twice.
  await action(p,'restart').click();assert.equal((await actualFinish(p)).animal,'sapo');
  const repeat=await data(p);
  assert.equal(repeat.balance,story.balance);assert.equal(repeat.gemBonus,story.gemBonus);
  assert.deepEqual(repeat.campaign.bestGems,story.campaign.bestGems);assert.deepEqual(repeat.challenge,story.challenge);assert.deepEqual(repeat.free,story.free);
  await action(p,'nextTower').click();
  const next=await startCanonical(p,1);
  assert((await data(p)).seen.includes(next));
  assert.notEqual(next,film);assert.equal(await action(p,'phaseform:raposa').count(),0);
  await p.reload();await home(p);
  const saved=await data(p);assert.equal(saved.campaign.bestGems[0],3);assert.equal(saved.balance,story.balance);
  assert.deepEqual(saved.challenge,story.challenge);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({completeSlot:true,freeAlternate:'raposa',freeCanonicalLedgerUnchanged:true,canonical:'sapo/real',realPhysicalPickups:9,portalWins:3,canonicalGemsAddedOnce:3,noStoryChallengeBonus:true,firstFilm:film,nextFilm:next,nextFormChoice:false,reloadVerified:true}));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
