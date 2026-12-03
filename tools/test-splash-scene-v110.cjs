/* Exercise the actual game's opening in Edge and iPhone-profile WebKit, with failure and slow paths. */
'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const mobile=process.env.SPLASH_ENGINE==='webkit', out=process.env.QA_SCREENSHOT_DIR;
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const m={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.svg':'image/svg'};
const s=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost'), full=path.resolve(root,decodeURIComponent(u.pathname).slice(1)||'index.html');
 if(!full.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(full,(e,d)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':m[path.extname(full)]||'application/octet-stream'}).end(d));
});
(async()=>{
 await new Promise(r=>s.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined}});
 const {defaultBrowserType,...phone}=devices['iPhone 15'], rest=mobile?phone:{viewport:{width:1280,height:820}};
 const scene=mobile?'portrait.webp':'desktop.webp';
 try{
  const results=[];
  for(const mode of ['normal','broken','slow']){
   const c=await b.newContext({...rest,serviceWorkers:'block'});
   const p=await c.newPage(),err=[],asked=[];
   p.on('pageerror',e=>err.push(e.message));
   p.on('request',q=>{if(q.url().includes('/v1.1/splash/'))asked.push(new URL(q.url()).pathname.split('/').at(-1));});
   if(mode!=='normal')await c.route('**/v1.1/splash/*.webp',async r=>{
    if(mode==='broken')return r.abort();
    await new Promise(k=>setTimeout(k,1100));
    try{await r.continue();}catch{}
   });
   await p.goto('http://127.0.0.1:'+s.address().port+'/',{waitUntil:'domcontentloaded'});
   await p.waitForSelector('#princeSplash:not(.scene-selecting)');
   A.equal(await p.evaluate(()=>PrinceSplash.DURATION),5000);
   A.equal(await p.locator('.shell').evaluate(x=>x.inert),true);
   await p.keyboard.press('Space');
   A.equal(await p.evaluate(()=>PrinceSplash.active),true);
   const state=await p.evaluate(()=>{
    const sp=document.querySelector('#princeSplash'),img=sp.querySelector('img'),svg=sp.querySelector('.splash-landscape');
    const box=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height];};
    const time=(t)=>{for(const a of sp.getAnimations({subtree:true})){a.pause();a.currentTime=t;}};
    time(800);
    const astra=getComputedStyle(sp.querySelector('.splash-studio')).opacity, earlyTitle=getComputedStyle(sp.querySelector('.splash-title')).opacity;
    time(3100);
    return {file:img?.currentSrc.split('/').at(-1)||null,size:img?[img.naturalWidth,img.naturalHeight]:null,fit:img?getComputedStyle(img).objectFit:null, imageBox:img?box(img):null, splashBox:box(sp),svg:getComputedStyle(svg).visibility,earlyTitle,astra,title:sp.querySelector('h1').innerText, transition:getComputedStyle(sp.querySelector('.splash-title')).opacity};
   });
   A.match(state.title,/ENCANTADO/i);A.equal(state.earlyTitle,'0');A.ok(+state.astra>.5);A.ok(+state.transition>.9);
   if(mode==='normal'){
    A.equal(state.file,scene);A.equal(state.svg,'hidden');A.equal(state.fit,'cover');
    A.deepEqual(state.size,mobile?[941,1672]:[1672,941]);A.deepEqual(state.imageBox,state.splashBox);
    A.deepEqual([...new Set(asked)],[scene]);
    if(out)await p.screenshot({path:path.join(out,'opening-'+(mobile?'webkit':'edge')+'.png')});
   }else{
    A.equal(state.file,null);A.equal(state.svg,'visible');
    if(mode==='slow'){await p.waitForTimeout(1250);A.equal(await p.locator('.splash-landscape').evaluate(x=>getComputedStyle(x).visibility),'visible');}
   }
   await p.waitForSelector('#princeSplash',{state:'detached',timeout:6200});
   A.equal(await p.locator('.shell').evaluate(x=>x.inert),false);A.equal(await p.evaluate(()=>PrinceSplash.play()),false);
   A.deepEqual(err,[]);results.push({mode,...state});await c.close();
  }
  console.log(JSON.stringify({engine:mobile?'webkit-iphone':'edge',results}));
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{s.closeAllConnections();s.close();});
