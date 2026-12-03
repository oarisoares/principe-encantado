/* Exercise the selective Celestial preview atlas, its failure mode, and real gameplay. */
'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const opted=require(path.join(root,'enemy-atlas-rollout-v110.js')).celestial||{};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.json':'application/json','.svg':'image/svg'};
const anchor='window.PrinceGame={start,startCustom';
const hook=String.raw`
window.qaLate=(()=>{
 let e;
 function focus(kind,resetCooldown=false){
  e=enemies.find(x=>kind==='guardian'?x.boss:!x.boss&&x.kind===kind);
  if(!e)throw Error('Enemy not found: '+kind);
  const q=e.plat;
  e.speed=0;
  const dir=q.x+q.w/2<192?1:-1;
  const reach=Math.min(74,q.w-32);
  e.x=dir>0?q.x+17:q.x+q.w-17;e.dir=-dir;
  if(resetCooldown){e.magicCooldown=0;e.cooldown=0;}
  Object.assign(p,{x:e.x+dir*reach,y:q.y,ground:q,vx:0,vy:0,stun:0,invul:kind==='mago'?0:8});
  cam=clamp(q.y-H*.61,0,currentTower.height-H);
  return state();
 }
 function state(){return {kind:e.kind,plate:e.plat.id,type:e.plat.type,px:e.plat.x,py:e.plat.y,ex:e.x,ey:e.feet,charge:e.magicCharge||0,dir:e.magicDir,aim:e.aim||0,spell:spells.find(x=>x.ordinary),arrow:arrows[0]};}
 return {focus,state};
})();
`;
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://loopback').pathname.slice(1))||'index.html');
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(path.basename(f)==='index.html'?b.toString().replace(anchor,hook+anchor):b));
});
const mobile=process.env.CELESTIAL_ART_QA==='webkit';
const wait=(p,f,args)=>p.waitForFunction(f,args,{timeout:14500});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  const contexts=[];
  async function boot(bad=false){
   const c=await b.newContext({...mobile?phone:{viewport:{width:1280,height:800}},serviceWorkers:'block'});contexts.push(c);
   await c.addInitScript(()=>{localStorage.setItem('principe-encantado-v1',JSON.stringify({version:16,intro:true,sound:false,music:false,narration:false,animal:'coruja',unlockedTower:10,lastTower:10,bestTime:Array(10).fill(48),bestGems:Array(10).fill(3),completedWorlds:['castle','desert','forest']}));});
   const p=await c.newPage(),requests=[],errors=[];
   p.on('request',r=>{if(/\/enemies\/celestial\/|\/bosses\/guardiao-celestial\//.test(r.url()))requests.push(r.url());});
   p.on('pageerror',err=>errors.push(err.message));
   if(bad)await p.route('**/enemies/celestial/mago/atlas.webp?*',r=>r.abort());
   await p.goto(url);
   await wait(p,()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
   await p.evaluate(()=>{window.qaFallbackSky=new Set();const A=window.PrinceArt,old=A.enemy;A.enemy=function(c,e,...args){if(PrinceGame.tower.biome==='celestial')qaFallbackSky.add(e.boss?'guardian':e.kind);return old.call(this,c,e,...args)};});
   await p.locator('.hall-v11-enter').click();await p.locator('[data-action=filmSkip]').click();
   await wait(p,()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='4-2'&&PrinceRealmScene.inspect('4-2').state==='ready');
   return {p,requests,errors};
  }
  const {p,requests,errors}=await boot();
  await p.evaluate(()=>{PrinceGame.setMode('paused');qaLate.focus('mago');});
  await wait(p,()=>PrinceEnemyScene.inspect()['celestial:mago']?.status==='ready'&&PrinceEnemyScene.inspect()['celestial:mago'].count>0);
  if(process.env.QA_SCREENSHOT_DIR)await p.screenshot({path:path.join(process.env.QA_SCREENSHOT_DIR,'pilot-celestial-mago-'+(mobile?'mobile':'desktop')+'.png')});
  await p.evaluate(()=>{qaLate.focus('mago',true);PrinceGame.resume();});
  const charge=await wait(p,()=>qaLate.state().charge>.55&&PrinceEnemyScene.inspect()['celestial:mago'].frame===4&&qaLate.state()).then(v=>v.jsonValue());
  const release=await wait(p,()=>qaLate.state().spell&&PrinceEnemyScene.inspect()['celestial:mago'].frame===5&&qaLate.state()).then(v=>v.jsonValue());
  A.equal(charge.py,charge.ey);A.equal(release.py,release.ey);A.equal(Math.round(Math.abs(release.spell.vx)),114);
  await p.evaluate(()=>{PrinceGame.start(10);PrinceGame.setMode('paused');qaLate.focus('arqueiro');});
  await wait(p,()=>PrinceEnemyScene.inspect()['celestial:arqueiro']?.status==='ready'&&PrinceEnemyScene.inspect()['celestial:arqueiro'].count>0);
  if(process.env.QA_SCREENSHOT_DIR)await p.screenshot({path:path.join(process.env.QA_SCREENSHOT_DIR,'pilot-celestial-arqueiro-'+(mobile?'mobile':'desktop')+'.png')});
  await p.evaluate(()=>{qaLate.focus('arqueiro',true);PrinceGame.resume();});
  await wait(p,()=>qaLate.state().aim>0&&PrinceEnemyScene.inspect()['celestial:arqueiro'].frame===4);
  const bow=await wait(p,()=>qaLate.state().arrow&&PrinceEnemyScene.inspect()['celestial:arqueiro'].frame===5&&qaLate.state()).then(v=>v.jsonValue());
  A.ok(Math.abs(Math.hypot(bow.arrow.vx,bow.arrow.vy)-217)<.001);
  await p.evaluate(()=>{PrinceGame.start(10);PrinceGame.setMode('paused');qaLate.focus('guarda');});
  if(opted.guarda)await wait(p,()=>PrinceEnemyScene.inspect()['celestial:guarda']?.status==='ready'&&PrinceEnemyScene.inspect()['celestial:guarda'].count>0);
  else await wait(p,()=>qaFallbackSky.has('guarda'));
  await p.evaluate(()=>{PrinceGame.start(11);PrinceGame.setMode('paused');qaLate.focus('guardian');});
  if(opted.guardian)await wait(p,()=>PrinceEnemyScene.inspect()['celestial:guardian']?.status==='ready'&&PrinceEnemyScene.inspect()['celestial:guardian'].count>0);
  else await wait(p,()=>qaFallbackSky.has('guardian'));
  const fetched=[...new Set(requests.map(u=>new URL(u).pathname))].sort();
  const expected=Object.keys(opted).map(role=>role==='guardian'?'/assets/v1.1/bosses/guardiao-celestial/atlas.webp':'/assets/v1.1/enemies/celestial/'+role+'/atlas.webp').sort();
  A.deepEqual(fetched,expected);
  A.deepEqual(errors,[]);
  const failure=await boot(true);
  await failure.p.evaluate(()=>{PrinceGame.setMode('paused');qaLate.focus('mago');});
  await wait(failure.p,()=>PrinceEnemyScene.inspect()['celestial:mago']?.status==='fallback'&&qaFallbackSky.has('mago'));
  A.deepEqual(failure.errors,[]);
  for(const c of contexts)await c.close();
  console.log(JSON.stringify({engine:mobile?'webkit-ios-profile':'edge',numberedTower:'4-2',loaded:fetched,realCastAndAimFrames:[4,5],mageProjectileSpeed:114,arrowSpeed:217,proceduralFallback:[...['guarda','guardian'].filter(v=>!opted[v]),'mago forced network failure']}));
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
