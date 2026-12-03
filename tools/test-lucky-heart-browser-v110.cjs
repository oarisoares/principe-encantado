/* Browser fixture: deterministic attempt RNG and camera positioning; collection uses game physics. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.json':'application/json','.svg':'image/svg'};
const anchor='window.PrinceGame={start,startCustom';
const hook=String.raw`
window.qaHeart={
 place(near){const item=luckyHeart;if(!item)throw Error('no spawned heart');const plat=item.plat;Object.assign(p,{x:near?item.x:plat.x+7,y:plat.y,ground:plat,vx:0,vy:0,invul:8});cam=clamp(plat.y-H*.62,0,currentTower.height-H);},
 healTest(n){hearts=n;updateHUD();},
 snapshot(){return {hearts,max:runCapacity(),lucky:luckyHearts,item:luckyHeart&&{id:luckyHeart.plat.id,x:luckyHeart.x,y:luckyHeart.y},own:heartCapacity,coins:collected,gems:gemCount};},
};
`;
const insert=b=>{assert.equal(b.split(anchor).length,2);return b.replace(anchor,hook+anchor);};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://loopback').pathname.slice(1))||'index.html');
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(path.basename(f)==='index.html'?insert(b.toString()):b));
});
const mobile=process.env.HEART_QA_ENGINE==='webkit',wait=(p,f,args)=>p.waitForFunction(f,args,{timeout:13500});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];const ctx=await b.newContext({...mobile?phone:{viewport:{width:1280,height:800}},serviceWorkers:'block'});
  const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
  const live=process.env.HEART_QA_URL;
  if(live)await p.route(new URL(live).href,async r=>{
   const reply=await r.fetch(),html=await reply.text();assert.equal(reply.status(),200);
   await r.fulfill({response:reply,body:insert(html)});
  });
  await p.goto(live||'http://127.0.0.1:'+server.address().port+'/');
  await wait(p,()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
  await p.evaluate(()=>{
   const h=window.PrinceLuckyHeart;
   window.qaHeartRoll=.06999;
   window.PrinceLuckyHeart={...h,spawn(cfg){let n=0;return h.spawn(cfg,()=>n++===0?window.qaHeartRoll:.4);}};
  });
  await p.locator('.hall-v11-enter').click();await p.locator('[data-action=filmSkip]').click();
  await wait(p,()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1'&&PrinceRealmScene.inspect('1-1').draws.platform>0);
  const baseSave=await p.evaluate(()=>localStorage.getItem('principe-encantado-v1'));
  const init=await p.evaluate(()=>{
   const q=qaHeart.snapshot(),s=PrinceGame.inspect();
   return {...q,type:s.platforms.find(p=>p.id===q.item.id).type,area:s.platforms.map(p=>[p.id,p.y,p.w,p.type])};
  });
  assert.equal(init.hearts,1);assert.equal(init.max,1);assert.match(init.type,/^(stone|moss|sand)$/);
  await p.evaluate(()=>{qaHeart.place(false);PrinceGame.setMode('paused');});
  assert.deepEqual((await p.evaluate(()=>qaHeart.snapshot())).item,init.item);
  if(process.env.QA_SCREENSHOT_DIR)await p.screenshot({path:path.join(process.env.QA_SCREENSHOT_DIR,'qa-lucky-heart-'+(mobile?'webkit':'edge')+'.png')});
  await p.evaluate(()=>{qaHeart.place(true);PrinceGame.resume();});
  await wait(p,()=>!qaHeart.snapshot().item&&qaHeart.snapshot().hearts===2);
  assert.equal(await p.locator('#hearts .lucky').count(),1);
  assert.match(await p.locator('#hearts').getAttribute('aria-label'),/^2 de 2/);
  assert.equal(await p.evaluate(()=>localStorage.getItem('principe-encantado-v1')),baseSave,'temporary heart must not alter save');
  const replay=await p.evaluate(()=>{
   qaHeartRoll=.07;
   PrinceGame.start(0);
   const s=PrinceGame.inspect();return {...qaHeart.snapshot(),area:s.platforms.map(p=>[p.id,p.y,p.w,p.type])};
  });
  assert.equal(replay.item,null,'exactly 7% boundary excluded');assert.equal(replay.max,1);assert.equal(replay.lucky,0);assert.deepEqual(replay.area,init.area);
  await p.evaluate(()=>{qaHeartRoll=0;PrinceGame.setHeartCapacity(4);PrinceGame.setHooks({prepare:()=>({extra:2,kind:'victory'})});PrinceGame.start(0);qaHeart.place(true);});
  await p.waitForTimeout(150);
  const full=await p.evaluate(()=>qaHeart.snapshot());assert.equal(full.hearts,6);assert.ok(full.item,'do not waste a lucky heart at 6/6');
  await p.evaluate(()=>qaHeart.healTest(5));
  await wait(p,()=>!qaHeart.snapshot().item&&qaHeart.snapshot().hearts===6);
  const cap=await p.evaluate(()=>qaHeart.snapshot());assert.equal(cap.max,6);assert.equal(cap.lucky,0);assert.equal(cap.own,4);assert.equal(cap.coins,0);assert.equal(cap.gems,0);
  assert.deepEqual(err,[]);
  console.log(JSON.stringify({engine:mobile?'webkit-ios-profile':'edge',realHallEntry:true,chance:'7%',safePlatform:init.type,pauseStable:true,collection:'1/1 to 2/2',fullCap:'retained at 6/6, healed 5/6 to 6/6',newAttemptResets:true,mapAndSaveUnchanged:true}));
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
