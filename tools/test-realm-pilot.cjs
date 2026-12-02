const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core'), fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')), mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const serv=http.createServer((req,res)=>{
 const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const p=path.resolve(root,route);
 if(!p.startsWith(root+path.sep)){res.writeHead(403).end();return}
 fs.readFile(p,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'}).end(b)});
});
const output=process.env.QA_SCREENSHOT_DIR;
(async()=>{
 await new Promise(r=>serv.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+serv.address().port+'/index.html';
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 let geometry=[];
 try{
 for(const mode of ['desktop','mobile','legacy']){
 const mobile=mode==='mobile', legacy=mode==='legacy';
 const ctx=await b.newContext(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
 const p=await ctx.newPage(), errs=[],bad=[],failedReq=[];
 p.on('pageerror',e=>errs.push(e.message));
 p.on('response',r=>{if(r.status()>=400&&r.url().includes('/v1.1/'))bad.push(r.url())});
 p.on('requestfailed',r=>{if(r.url().includes('/realms/'))failedReq.push(r.url())});
 if(legacy)await p.route('**/realms/**/middle.webp',r=>r.abort());
 await p.goto(url);
 await p.waitForFunction(()=>!window.PrinceSplash.active && PrinceHall.inspect().status==='modular',{},{timeout:22000});
 assert.equal(await p.evaluate(()=>PrinceRealmScene.inspect().state),'idle');
 await p.locator('.hall-v11-enter').click({timeout:8000});
 const skip=p.locator('[data-action=filmSkip]');
 await skip.waitFor({state:'visible',timeout:8000});
 assert.equal(await p.evaluate(()=>PrinceRealmScene.inspect().state),'idle');
 await skip.click();
 await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1',{},{timeout:12000});
 await p.waitForFunction(isLegacy=>PrinceRealmScene.inspect().state===(isLegacy?'fallback':'ready'),legacy,{timeout:12000});
 await p.waitForFunction(()=>PrinceGame.inspect().p.ground!==null,{},{timeout:12000});
 const snap=await p.evaluate(()=>{
   const G=PrinceGame.inspect(),box=document.querySelector('#world').getBoundingClientRect();
   return {mode:G.mode,tower:G.tower,ground:G.p.ground,y:G.p.y,hearts:G.hearts,goal:G.goal,platforms:G.platforms.map(({x,...q})=>q.type==='moving'?q:{x,...q}),box:{w:box.width,h:box.height},render:PrinceRealmScene.inspect()};
 });
 assert(snap.box.w/snap.box.h<.75,snap.box);
 if(mode==='desktop')geometry=[snap.platforms,snap.goal];
 else assert.deepEqual([snap.platforms,snap.goal],geometry);
 if(!legacy){
  assert(snap.render.draws.background>0);
  assert(snap.render.draws.platform>0);
 }else{
  assert.equal(snap.render.draws.background,0);assert.equal(snap.render.draws.platform,0);
  assert.equal(failedReq.length,1);
 }
 const control=p.locator('#world');
 if(mobile){
  const box=await control.boundingBox();
  await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.56);
 }else await p.keyboard.press('Space');
 await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-16,snap.y,{timeout:3500});
 const jumped=await p.evaluate(()=>{const s=PrinceGame.inspect();return {mode:s.mode,y:s.p.y,x:s.p.x,ground:s.p.ground}});
 assert.equal(jumped.ground,null);
 if(output&&(mobile||mode==='desktop'))await p.screenshot({path:path.join(output,'realm-1-1-game-'+mode+'.png')});
 await p.locator('#pauseBtn').click();
 const home=p.locator('[data-action=home]:visible').first();
 await home.click({timeout:5000});
 await p.waitForFunction(()=>PrinceHall.inspect().status==='modular',{},{timeout:12000});
 const prior=await p.evaluate(()=>PrinceRealmScene.inspect().draws);
 await p.locator('.v11-quick summary').click();
 await p.locator('.v11-quick [data-action=training]').click();
 await p.locator('[data-action="train:sapo"]').click();
 await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.training===true,{},{timeout:6500});
 await p.waitForFunction(()=>PrinceGame.inspect().p.ground!==null,{},{timeout:6000});
 assert.deepEqual(await p.evaluate(()=>PrinceRealmScene.inspect().draws),prior);
 assert.deepEqual(errs,[]);assert.deepEqual(bad,[]);
 console.log(mode,JSON.stringify({render:snap.render,tower:snap.tower,viewport:snap.box,platforms:snap.platforms.length,goal:snap.goal,jumped,trainingUnchanged:true,legacyFallback:legacy}));
 await ctx.close();
 }
 }finally{await b.close();serv.close();}
})().catch(e=>{console.error(e);serv.close();process.exitCode=1});
