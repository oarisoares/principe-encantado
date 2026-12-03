/* Regression: no legacy tower art while a numbered realm's correct layers are loading. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.json':'application/json','.svg':'image/svg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://loopback').pathname.slice(1))||'index.html');
 if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(f,(err,bytes)=>err?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'public, max-age=300'}).end(bytes));
});
const mobile=process.env.REALM_TRANSITION_ENGINE==='webkit';
const wait=(p,f,args)=>p.waitForFunction(f,args,{timeout:12000});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  const ctx=await browser.newContext({...mobile?phone:{viewport:{width:1280,height:820}},serviceWorkers:'block'});
  const page=await ctx.newPage(),err=[];
  page.on('pageerror',e=>err.push(e.message));
  await page.route('**/assets/v1.1/realms/**/towers/*/middle.webp',async route=>{
   const url=route.request().url();
   if(url.includes('/1-1/')||url.includes('/1-2/'))await new Promise(r=>setTimeout(r,1600));
   if(url.includes('/1-3/'))return route.abort('failed');
   if(url.includes('/2-1/'))await new Promise(r=>setTimeout(r,6700));
   return route.continue();
  });
  await page.addInitScript(()=>{
   window.qaTransition={legacy:[],curtain:[],scenes:[]};
   const ctxProto=CanvasRenderingContext2D.prototype,draw=ctxProto.drawImage,fill=ctxProto.fillText;
   ctxProto.drawImage=function(src,...a){
    const g=window.PrinceGame;
    if(g?.mode==='playing'&&this.canvas.id==='world'&&src?.src?.includes('/towers/'))window.qaTransition.scenes.push({id:g.tower.id,src:src.src,at:performance.now()});
    return draw.call(this,src,...a);
   };
   ctxProto.fillText=function(txt,...a){
    const g=window.PrinceGame;
    if(g?.mode==='playing'&&this.canvas.id==='world'&&String(txt).startsWith('Carregando cen'))window.qaTransition.curtain.push(g.tower.id);
    return fill.call(this,txt,...a);
   };
  });
  await page.goto(process.env.REALM_TRANSITION_URL||'http://127.0.0.1:'+server.address().port+'/');
  await wait(page,()=>!window.PrinceSplash?.active&&window.PrinceHall?.inspect()?.status==='modular');
  await page.evaluate(()=>{
   const A=window.PrinceArt,legacy=A.background;
   A.background=function(...a){if(PrinceGame.mode==='playing')qaTransition.legacy.push(PrinceGame.tower.id);return legacy.apply(this,a)};
  });
  const jump=async()=>{
   const y=await page.evaluate(()=>PrinceGame.inspect().p.y);
   if(mobile){const b=await page.locator('#world').boundingBox();await page.touchscreen.tap(b.x+b.width*.5,b.y+b.height*.56);}
   else await page.keyboard.press('Space');
   await wait(page,y=>PrinceGame.inspect().p.y<y-18,y);
  };
  await page.locator('.hall-v11-enter').click();
  await page.locator('[data-action=filmSkip]').click();
  await wait(page,()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1');
  if(process.env.REALM_TRANSITION_BASELINE==='1'){
   await wait(page,()=>qaTransition.legacy.includes('1-1'));
   await wait(page,()=>qaTransition.scenes.some(x=>x.id==='1-1'));
   const count=await page.evaluate(()=>qaTransition.legacy.filter(x=>x==='1-1').length);
   assert(count>0);
   console.log(JSON.stringify({baselineReproduced:true,tower:'1-1',legacyFrames:count}));
   return;
  }
  const frozen=await page.evaluate(()=>{const p=PrinceGame.inspect().p;return {x:p.x,y:p.y,ground:p.ground};});
  await wait(page,()=>qaTransition.curtain.includes('1-1'));
  if(!mobile){await page.keyboard.down('ArrowLeft');await page.keyboard.press('Space');await page.waitForTimeout(140);await page.keyboard.up('ArrowLeft');}
  assert.deepEqual(await page.evaluate(()=>{const p=PrinceGame.inspect().p;return {x:p.x,y:p.y,ground:p.ground};}),frozen);
  await wait(page,()=>qaTransition.scenes.some(x=>x.id==='1-1'));
  await jump();
  await page.evaluate(()=>{window.qaTransition.scenes.length=0;PrinceGame.start(1)});
  await wait(page,()=>qaTransition.curtain.includes('1-2'));
  assert.equal(await page.evaluate(()=>qaTransition.scenes.length),0);
  await wait(page,()=>qaTransition.scenes.some(x=>x.id==='1-2'));
  await jump();
  const sides=await page.evaluate(()=>({wrong:qaTransition.scenes.filter(x=>!x.src.includes('/'+x.id+'/')).length,legacy:qaTransition.legacy}));
  assert.deepEqual(sides,{wrong:0,legacy:[]});
  // Returning to an already decoded room should never insert a loading veil.
  await page.evaluate(()=>{qaTransition.curtain.length=0;qaTransition.scenes.length=0;PrinceGame.start(0)});
  await wait(page,()=>qaTransition.scenes.some(x=>x.id==='1-1'));
  assert.deepEqual(await page.evaluate(()=>qaTransition.curtain),[]);
  await page.evaluate(()=>PrinceGame.start(2));
  await wait(page,()=>PrinceRealmScene.inspect('1-3').state==='fallback');
  await jump();
  await page.evaluate(()=>PrinceGame.start(3));
  await wait(page,()=>qaTransition.curtain.includes('2-1'));
  await wait(page,()=>PrinceRealmScene.inspect('2-1').state==='fallback');
  assert.match(await page.evaluate(()=>PrinceRealmScene.inspect('2-1').reason),/timeout/i);
  await jump();
  await page.waitForTimeout(1350);
  assert.equal(await page.evaluate(()=>qaTransition.scenes.some(x=>x.id==='2-1')),false);
  assert.deepEqual(await page.evaluate(()=>qaTransition.legacy),[]);
  assert.deepEqual(err,[]);
  console.log(JSON.stringify({engine:mobile?'webkit-ios-profile':'edge',cold:'1-1 from hall',transition:'1-1 to 1-2',warm:'1-2 to 1-1',zeroLegacyFrames:true,noMovementWhileCovered:true,jumpResumes:true,networkError:'playable fallback',networkTimeout:'playable fallback stable after late decode'}));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
