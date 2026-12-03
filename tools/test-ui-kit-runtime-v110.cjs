'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const repo=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const m={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,s)=>{
 const full=path.resolve(repo,decodeURIComponent(new URL(q.url,'http://local').pathname).slice(1)||'index.html');
 if(!full.startsWith(repo+path.sep))return s.writeHead(403).end();
 fs.readFile(full,(e,d)=>e?s.writeHead(404).end():s.writeHead(200,{'Content-Type':m[path.extname(full)]||'application/octet-stream'}).end(d));
});
const screens={map:'map','ward:characters':'wardrobe',infinite:'infinite',story:'story',profile:'profile',collection:'collection',challenges:'challenges',daily:'daily',minigames:'minigames'};
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const {defaultBrowserType,...phone}=devices['iPhone 15'];
 for(const w of [320,390,768,1280,'iphone']){
  const mobile=w==='iphone';
  const b=await (mobile?webkit:chromium).launch({headless:true,...mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE}});
  const c=await b.newContext({...mobile?phone:{viewport:{width:w,height:w<500?690:820},hasTouch:w<500,isMobile:w<500},serviceWorkers:'block'});
  const p=await c.newPage(),err=[],missing=[],decoded=new Set();
  p.on('pageerror',e=>err.push(e.message));p.on('response',r=>{if(r.status()>=400)missing.push(r.url());});
  await c.addInitScript(()=>localStorage.setItem('principe-encantado-v1', JSON.stringify({version:16,coins:77,bestTime:Array(15).fill(32),bestGems:Array(15).fill(3),completedWorlds:['castle','desert','forest','celestial','shadow'],unlockedTower:14,lastTower:14,animal:'bruxa',skin:'real',intro:true,sound:false,music:false,narration:false})));
  const wait=(f,v)=>p.waitForFunction(f,v,{timeout:12000});
  const home=()=>wait(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
  const armed=()=>p.evaluate(async()=>{
   const nodes=[...document.querySelectorAll('#screen .v11-kit-icon > img')].filter(e=>e.parentNode.getBoundingClientRect().width);
   await Promise.all(nodes.map(e=>e.decode().catch(()=>{throw Error(e.src+" "+e.complete+" "+e.naturalWidth)})));
   await new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k)));
   const root=document.getElementById('screen');
   return {icons:nodes.map(e=>[new URL(e.src).pathname.split('/').at(-1),getComputedStyle(e).visibility,e.alt,e.parentNode.getAttribute('aria-hidden')]),overflow:root.scrollWidth-root.clientWidth};
  });
  async function examine(name){
    const {icons,overflow}=await armed();
    A.ok(overflow<=2,name+' horizontal overflow '+overflow);
    for(const [icon,visibility,alt,aria] of icons){
     A.equal(visibility,'visible',name+' '+icon);A.equal(alt,'');A.equal(aria,'true');decoded.add(icon);
    }
  }
  try{
   await p.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});await home();
   await examine('home');
   await p.locator('.v11-quick summary').focus();
   await p.keyboard.press('Enter');
   A.ok(await p.locator('.v11-quick').evaluate(d=>d.open));
   await examine('quick menu');
   A.ok((await p.locator('.v11-quick summary').boundingBox()).height>=44);
   const item=p.getByRole('button',{name:'Torre Infinita',exact:true});
   A.ok((await item.boundingBox()).height>=44);
   const views=[];
   for(const [action,name] of Object.entries(screens)){
    const q=p.locator('.v11-quick');
    if(!await q.evaluate(d=>d.open))await q.locator('summary').click();
    await q.locator('[data-action="'+action+'"]').click();
    await wait(v=>document.querySelector('.overlay')?.dataset.view===v,name);
    await examine(name);views.push(name);
    await p.locator('#screen [data-action=home]').first().click();
    await home();
   }
   await p.locator('.game-round[data-action=settings]').click();await wait(()=>document.querySelector('.overlay')?.dataset.view==='settings');
   await examine('settings');views.push('settings');
   A.equal(await p.locator('[data-action=mute]').getAttribute('aria-pressed'),'false');
   A.deepEqual(err,[]);A.deepEqual(missing,[]);
   console.log(JSON.stringify({width:w,screens:views.length,uniqueIcons:decoded.size,controls:'real keyboard, button labels unchanged',overflow:0}));
   if(w===390){
    const f=await b.newContext();await f.route('**/ui/icons/coin.svg',r=>r.abort());
    const fp=await f.newPage();await fp.goto('http://127.0.0.1:'+server.address().port+'/');
    await fp.waitForSelector('.wallet-amount .v11-icon-fallback');
    const q=fp.locator('.wallet-amount').first();
    A.equal(await q.locator('svg').evaluate(e=>getComputedStyle(e).visibility),'visible');
    A.equal(await q.locator('img').evaluate(e=>getComputedStyle(e).visibility),'hidden');
    console.log('failed SVG: original wallet icon kept visible');
   }
  }finally{await b.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{server.closeAllConnections();server.close();});
