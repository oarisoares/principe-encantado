/* Only test contexts crack or reposition a platform. The camera, canvas and physics are real. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.json':'application/json','.svg':'image/svg'};
const anchor='window.PrinceGame={start,startCustom';
const hook=String.raw`
window.qaFragileGuard=(()=>{
 let scope;
 function catalog(id){
  const e=enemies.find(e=>!e.dead&&!e.boss&&e.kind==='guarda'&&e.plat?.id===id);
  if(!e)throw Error('no matching guard in '+currentTower.id);
  const q=e.plat;
  if(q.type!=='wood')throw Error('fixture is not fragile');
  const ground=platforms[0];p.invul=100;
  Object.assign(p,{x:Math.max(ground.x+16,ground.x+ground.w-16),y:ground.y,vy:0,ground});
  cam=clamp(q.y-H*.52,0,currentTower.height-H);
  q.crack=.006;
  scope={e,q};
  return view();
 }
 function view(){
  const {e,q}=scope;
  return {id:currentTower.id,feet:e.feet,platform:e.plat?.id??null,fallVy:e.fallVy||0,fallStun:e.fallStun||0,dead:!!e.dead,original:q.id,sourceY:q.y,broken:q.broken,credited:e.credited,guardMission:stats().enemyCounts.guards,coins:stats().coins};
 }
 function jumpCase(distance,kind){
  const src={id:'src',type:'wood',x:70,oldX:70,baseX:70,w:140,y:100,broken:4.2,crack:0};
  const e={id:8,kind:'guarda',boss:false,plat:src,x:150,feet:100,dir:1,speed:36,dead:false};
  const backup=platforms;
  try{
   platforms=Number.isFinite(distance)?[src,{id:'dest',type:kind,x:65,w:186,y:100+distance,broken:0,crack:0}]:[src];
   for(let i=0;i<1200&&!e.dead&&(!e.plat||e.plat===src);i++)stepGuardFall(e,1/120);
   scope={e,q:src};
   return view();
  }finally{platforms=backup;}
 }
 return {catalog,view,jumpCase,simulate:n=>{for(let i=0;i<n;i++)step(1/120);return view();}};
})();
`;
const insert=b=>{assert.equal(b.split(anchor).length,2); return b.replace(anchor,hook+anchor);};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://loopback').pathname.slice(1))||'index.html');
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(path.basename(f)==='index.html'?insert(b.toString()):b));
});
const mobile=process.env.GUARD_QA_ENGINE==='webkit',wait=(p,f,args)=>p.waitForFunction(f,args,{timeout:12500});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];const ctx=await b.newContext({...mobile?phone:{viewport:{width:1280,height:800}},serviceWorkers:'block'});
  await ctx.addInitScript(()=>{localStorage.setItem('principe-encantado-v1',JSON.stringify({version:16,intro:true,sound:false,music:false,narration:false,animal:'coelho',unlockedTower:4,lastTower:4,bestTime:[39,45,51,41],bestGems:[3,3,3,3],completedWorlds:['castle']}));});
  const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
  const live=process.env.GUARD_QA_URL;
  if(live)await p.route(new URL(live).href,async route=>{
   const r=await route.fetch(),html=await r.text();assert.equal(r.status(),200);
   await route.fulfill({response:r,body:insert(html)});
  });
  await p.goto(live||'http://127.0.0.1:'+server.address().port+'/');
  await wait(p,()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
  await p.locator('.hall-v11-enter').click();await p.locator('[data-action=filmSkip]').click();
  await wait(p,()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='2-2'&&PrinceRealmScene.inspect('2-2').draws.platform>0);
  const before=await p.evaluate(()=>qaFragileGuard.catalog('p29'));assert.equal(before.platform,'p29');
  await wait(p,()=>{const s=qaFragileGuard.view();return s.platform===null&&s.fallVy>0&&s.feet>s.sourceY;});
  if(process.env.QA_SCREENSHOT_DIR)await p.screenshot({path:path.join(process.env.QA_SCREENSHOT_DIR,'qa-guard-falling-'+(mobile?'ios':'edge')+'.png')});
  await wait(p,()=>{const s=qaFragileGuard.view();return s.platform==='p27'&&s.fallStun>0&&!s.dead;});
  await wait(p,()=>{const s=qaFragileGuard.view(); return s.broken<=0&&s.fallStun<=0;});
  const after=await p.evaluate(()=>qaFragileGuard.view());assert.equal(after.platform,'p27');assert.equal(after.credited,undefined);assert.equal(after.guardMission,before.guardMission);
  const further=await p.evaluate(()=>{
   const cases=[[7,'p8','p6'],[8,'p20','p17'],[12,'p23','p21'],[13,'p23','p21'],[14,'p23','p21']];
   return cases.map(([i,source,landing])=>{PrinceGame.start(i);const f=qaFragileGuard.catalog(source);const inAir=qaFragileGuard.simulate(12);const end=qaFragileGuard.simulate(610);return {id:f.id,source,landing,inAir,end};});
  });
  for(const k of further){assert.equal(k.inAir.platform,null,k.id);assert(k.inAir.feet>k.inAir.sourceY,k.id);assert.equal(k.end.platform,k.landing,k.id);assert.equal(k.end.broken,0,k.id);assert.equal(k.end.dead,false,k.id);}
  const impacts=await p.evaluate(()=>{
   PrinceGame.start(4);
   return [qaFragileGuard.jumpCase(110,'stone'),qaFragileGuard.jumpCase(450,'stone'),qaFragileGuard.jumpCase(750,'stone'),qaFragileGuard.jumpCase(750,'moss'),qaFragileGuard.jumpCase(null,'stone')];
  });
  assert.equal(impacts[0].fallStun,.30);assert(impacts[1].fallStun>1);
  assert.equal(impacts[2].dead,true);assert.equal(impacts[2].credited,false);
  assert.equal(impacts[3].dead,false);assert.equal(impacts[3].platform,'dest');
  assert.equal(impacts[4].dead,true);assert.equal(impacts[4].credited,false);
  assert(impacts.every(k=>k.guardMission===0&&k.coins===0));
  assert.deepEqual(err,[]);
  console.log(JSON.stringify({engine:mobile?'webkit-ios-profile':'edge',openedFromHall:'2-2',fellWhenFragileBroke:true,remainedOnLowerPlatformAfterRespawn:true,otherRealTowers:further.map(({id,source,landing})=>({id,source,landing})),impacts:{short:.30,medium:impacts[1].fallStun,highStone:'died',highMoss:'survived',noPlatform:'died'},noKillRewards:true}));
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
