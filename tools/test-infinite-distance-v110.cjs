/* Long Infinita test: fixture advances among already-generated platforms; the engine still streams,
 * culls, tracks height, renders, accepts actual jump and saves via the normal controls. */
'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const hook=`window.qaInfinite={
 climb(meters){
   if(!currentTower.infinite||mode!=='playing')throw Error('Expected actual Endless run');
   let n=0;
   while((currentTower.base-p.y)/10<meters){
    const candidates=platforms.filter(q=>q.y<p.y-4&&q.y>=p.y-1600&&!q.broken&&q.type!=='wood').sort((a,b)=>a.y-b.y);
    if(!candidates.length)throw Error('Real generated route ran out');
    const near=candidates.find(q=>(currentTower.base-q.y)/10<=meters+14)||candidates[candidates.length-1];
    Object.assign(p,{x:near.x+near.w/2,y:near.y,ground:near,vx:0,vy:0,invul:2});step(1/120);
    if(++n>20000)throw Error('Fixture exceeded its guard');
   }
   for(let i=0;i<200;i++)step(1/120);
   return {mode,endlessPeak,screenY:p.y-cam,cam,rows:platforms.length,enemies:enemies.length,arrows:arrows.length,spells:spells.length,coins:coins.length,generated:endlessIndex,world:currentTower.id};
 }
};`;
const marker='window.PrinceGame={start,startCustom';
const mt={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,s)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(q.url,'http://local').pathname).slice(1)||'index.html');
 if(!f.startsWith(root+path.sep))return s.writeHead(403).end();
 fs.readFile(f,(e,d)=>{
  if(e)return s.writeHead(404).end();
  if(path.basename(f)==='index.html'){const h=d.toString();A.equal(h.split(marker).length,2);d=h.replace(marker,hook+marker);}
  s.writeHead(200,{'Content-Type':mt[path.extname(f)]||'application/octet-stream'}).end(d);
 });
});
(async()=>{
 const mobile=process.env.LONG_ENGINE==='webkit';
 const {defaultBrowserType,...phone}=devices['iPhone 15'];
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE}});
 const c=await b.newContext({...mobile?phone:{viewport:{width:1280,height:820}},serviceWorkers:'block'});
 const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const wait=(f,v)=>p.waitForFunction(f,v,{timeout:15000}), key='principe-encantado-v1';
 const snapshot=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
 const pick=async()=>{
  await wait(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
  const q=p.locator('.v11-quick');await q.locator('summary').click();await q.locator('[data-action=infinite]').click();
  await p.locator('[data-action="infiniteForm:sapo"]').click();
  await p.locator('[data-action="infiniteSkin:real"]').click();
  await wait(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.infinite===true);
 };
 try{
  await p.goto(url);await pick();
  const original=await snapshot(), samples=[];
  for(const m of [100,250,500,1000,2000,4000,8000,25000,99800,100150,120000]){
   const s=await p.evaluate(m=>qaInfinite.climb(m),m);
   A.equal(s.mode,'playing');A.ok(s.endlessPeak>=m,JSON.stringify(s));A.ok(s.rows<58&&s.enemies<30&&s.coins<46,JSON.stringify(s));
   if(process.env.EXPECT_LEGACY==='1'&&m===100150){
    A.ok(s.cam>=0&&s.cam<1,JSON.stringify(s));A.ok(s.screenY<0);console.log(JSON.stringify({reproduced:s}));return;
   }
   A.ok(s.screenY>220&&s.screenY<500,'camera lost the player at '+m+': '+JSON.stringify(s));
   samples.push([s.endlessPeak,s.rows,s.enemies,s.coins,Math.round(s.cam)]);
  }
  A.ok(samples.at(-1)[4]<0);
  const y=await p.evaluate(()=>PrinceGame.inspect().p.y);
  if(mobile){const box=await p.locator('#world').boundingBox();await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.52);}
  else await p.keyboard.press('Space');
  await wait(y=>PrinceGame.inspect().p.y<y-16,y);
  await p.locator('#pauseBtn').click();
  await p.locator('[data-action=infiniteExit]').click();
  await wait(()=>document.querySelector('.overlay').dataset.view==='infinite');
  let stats=await p.evaluate(()=>PrinceInfinite.record('sapo')), result=await snapshot();
  A.ok(stats.height>=120000);A.equal(stats.runs,1);
  A.deepEqual(result.infiniteMilestones.sapo,[100,250,500,1000,2000,4000,8000]);
  A.equal(result.gemBonus-original.gemBonus,110);
  for(const k of ['unlockedTower','lastTower','bestTime','bestGems','completedWorlds','formWardrobe'])A.deepEqual(result[k],original[k],k);
  await p.reload();await pick();await p.evaluate(()=>qaInfinite.climb(150));
  await p.locator('#pauseBtn').click();await p.locator('[data-action=infiniteExit]').click();
  await wait(()=>document.querySelector('.overlay').dataset.view==='infinite');
  A.equal((await snapshot()).gemBonus,result.gemBonus);
  A.equal(await p.evaluate(()=>PrinceInfinite.record('sapo').runs),2);
  A.deepEqual(err,[]);
  console.log(JSON.stringify({engine:mobile?'webkit-iphone':'edge',samples,height:stats.height,runs:2,campaignUnchanged:true,milestonesOnce:7,realJumpAfter120000:true}));
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{server.closeAllConnections();server.close();});
