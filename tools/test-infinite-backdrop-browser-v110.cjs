/* Real Hall -> Infinite -> actual jump -> pause -> exit. Both Chromium and WebKit. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),A=require('node:assert/strict');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),prefix='/principe-encantado/';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg'};
const anchor='window.PrinceGame={start,startCustom';
const hook=`window.infiniteBackdropQA={frame(rise){
 if(!currentTower?.infinite||mode!=='playing')throw Error('The real run must be underway');
 const prev=cam;cam=currentTower.base-H*.59-rise;
 try{render('unsupported');return PrinceInfiniteBackdrop.inspect();}finally{cam=prev;}
}};`;
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname, name=decodeURIComponent(pathname.slice(prefix.length))||'index.html',f=path.resolve(root,name);
 if(!pathname.startsWith(prefix)||!f.startsWith(root+path.sep))return res.writeHead(404).end();
 fs.readFile(f,(e,b)=>{
  if(e)return res.writeHead(404).end();
  if(name==='index.html'){const html=b.toString();A.equal(html.split(anchor).length,2);b=html.replace(anchor,hook+anchor);}
  res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream','cache-control':'no-store'}).end(b);
 });
});
(async()=>{
 const mobile=process.env.QA_ENGINE==='webkit', {defaultBrowserType,...phone}=devices['iPhone 15'];
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...(!mobile&&process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
 const url='http://127.0.0.1:'+server.address().port+prefix, key='principe-encantado-v1';
 try {
  for(const variant of ['normal','failure','slow']){
   const c=await b.newContext({...mobile?phone:{viewport:{width:1280,height:820}},serviceWorkers:'block'});
   const p=await c.newPage(),err=[];
   p.on('pageerror',e=>err.push(e.message));
   let release,requestObserved;const permit=new Promise(r=>release=r),seen=new Promise(r=>requestObserved=r);
   if(variant!=='normal')await c.route('**/assets/v1.1/infinite/backdrops.svg*',async route=>{
    requestObserved();
    if(variant==='failure')await route.abort();else {await permit;await route.continue();}
   });
   await p.addInitScript(()=>{
    window.backdropDraws=0;
    const original=CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage=function(src,...params){
     if(this.canvas?.id==='world'&&src?.src?.includes('/infinite/backdrops.svg'))window.backdropDraws++;
     return original.call(this,src,...params);
    };
   });
   const wait=(fn,args)=>p.waitForFunction(fn,args,{timeout:18000});
   const snapshot=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
   const enter=async()=>{
    const q=p.locator('.v11-quick');
    if(await q.getAttribute('open')===null)await q.locator('summary').click();
    await q.locator('[data-action=infinite]').click();
    await p.locator('[data-action="infiniteForm:sapo"]').click();
    await p.locator('[data-action="infiniteSkin:real"]').click();
    await wait(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.infinite===true);
   };
   const leave=async()=>{
    await p.locator('#pauseBtn').click();
    await p.locator('[data-action=infiniteExit]').click();
    await wait(()=>document.querySelector('.overlay').dataset.view==='infinite');
   };
   try{
    const response=await p.goto(url,{waitUntil:'domcontentloaded'});A.equal(response.status(),200);
    await wait(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
    const original=await snapshot();
    if(variant==='normal')await wait(()=>PrinceInfiniteBackdrop.inspect().state==='ready');
    else await seen;
    A.equal(await p.evaluate(()=>backdropDraws),0);
    await enter();
    const initial=await p.evaluate(()=>infiniteBackdropQA.frame(0));
    A.equal(initial.usingArt,variant==='normal');
    if(variant==='normal'){
     const sequence=await p.evaluate(()=>[0,2240,2499.99,2500.01,5000.01,7500.01,10000.01,12500.01,1200000].map(x=>infiniteBackdropQA.frame(x)));
     A.deepEqual(sequence.map(s=>s.zone),[0,0,0,1,2,3,4,0,0]);
     A.ok(sequence[1].transition>.49&&sequence[1].transition<.51);
     A.ok(sequence[2].transition>.999);
     A.equal(sequence[3].transition,0);
     A.ok(await p.evaluate(()=>backdropDraws)>0);
     if(process.env.QA_SCREENSHOTS)await p.locator('#world').screenshot({path:path.join(process.env.QA_SCREENSHOTS,'infinita-'+(mobile?'webkit':'chromium')+'.png')});
    }else{
     A.equal(await p.evaluate(()=>backdropDraws),0);
     if(variant==='slow'){
      release();await wait(()=>PrinceInfiniteBackdrop.inspect().state==='ready');
      A.equal((await p.evaluate(()=>infiniteBackdropQA.frame(0))).usingArt,false,'same attempt never changes once entered');
     }else A.equal(initial.state,'fallback');
    }
    const y=await p.evaluate(()=>PrinceGame.inspect().p.y);
    if(mobile){const rect=await p.locator('#world').boundingBox();await p.touchscreen.tap(rect.x+rect.width*.48,rect.y+rect.height*.55);}
    else await p.keyboard.press('Space');
    await wait(y=>PrinceGame.inspect().p.y<y-16,y);
    await leave();
    const count=await p.evaluate(()=>backdropDraws);
    const back=p.locator('#screen [data-action=home]').first();await back.click();
    await wait(()=>PrinceHall.inspect()?.status==='modular');
    A.equal(await p.evaluate(()=>backdropDraws),count,'no Infinite art leaks into Hall/menus');
    const saved=await snapshot();A.equal(await p.evaluate(()=>PrinceInfinite.record('sapo').runs),1);
    for(const k of ['unlockedTower','lastTower','bestTime','bestGems','completedWorlds','formWardrobe'])A.deepEqual(saved[k],original[k]);
    if(variant==='slow'){await enter();A.equal((await p.evaluate(()=>infiniteBackdropQA.frame(0))).usingArt,true);}
    A.deepEqual(err,[]);
    console.log(JSON.stringify({engine:mobile?'WebKit iPhone profile':'Chromium desktop',variant,realEntry:true,realJump:true,correctArt:variant==='normal',lateFallbackPinned:variant==='slow',saveUnchanged:true}));
   }finally{release();await c.close();}
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{server.closeAllConnections();server.close();});
