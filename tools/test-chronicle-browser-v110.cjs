'use strict';
// Uses a neutral, in-memory pilot. Nothing is registered in the actual release.
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const key='principe-encantado-v1', scene='chronicle:raposa:lunar:0:enter';
const save={version:16,intro:true,sound:false,music:false,narration:false,coins:99,bestTime:Array(15).fill(42),bestGems:Array(15).fill(3),completedWorlds:['castle','desert','forest','celestial','shadow'],unlockedTower:14,formWardrobe:{raposa:{owned:['real','lunar'],equipped:'lunar'}}};
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{
 const dest=path.resolve(root,decodeURIComponent(new URL(req.url,'http://local').pathname).slice(1)||'index.html');
 if(!dest.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(dest,(err,b)=>err?res.writeHead(404).end():res.writeHead(200,{'content-type':mime[path.extname(dest)]||'application/octet-stream','cache-control':'no-store'}).end(b));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const {defaultBrowserType,...ios}=devices['iPhone 15'];
 for(const [kind,device] of [[chromium,{viewport:{width:1280,height:820}}],[webkit,ios]]){
  const b=await kind.launch();
  try{
   for(const failure of [false,true]){
    const c=await b.newContext({...device,serviceWorkers:'block'});
    try{
     await c.addInitScript(([k,s])=>{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(s));},[key,save]);
     if(failure)await c.route('**/assets/v1.1/release-sprites.json',r=>r.abort());
     const p=await c.newPage(),errors=[];
     p.on('pageerror',e=>errors.push(e.message));
     await p.goto('http://127.0.0.1:'+server.address().port+'/');
     await p.waitForFunction(()=>document.querySelector('#royalHall')&&!window.PrinceSplash.active);
     await p.evaluate(k=>{
      window.PrinceCinema.films[k]={title:'Piloto neutro de validação',chronicle:{form:'raposa',skin:'lunar'},scenes:[['walk','Validação de elenco','O caminho está livre.',1.5]]};
      if(!window.PrinceNarrative.register('raposa','lunar',0,'enter',k))throw Error('Pilot route rejected');
      window.__chronicleDraws=[];
      const native=CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage=function(img,...args){
       if(this.canvas.id==='filmCanvas')window.__chronicleDraws.push(img.currentSrc||img.src||'canvas');
       return native.call(this,img,...args);
      };
     },scene);
     const button=act=>p.locator('#screen button[data-action="'+act+'"]').first();
     const tap=loc=>device.hasTouch?loc.tap():loc.click();
     await tap(p.locator('.v11-quick summary'));
     await tap(p.locator('.v11-quick button[data-action="story"]'));
     await tap(button('storyTab:chronicles'));
     await tap(button('chronicle:raposa:lunar'));
     const result=()=>p.evaluate(([k,s])=>({view:document.querySelector('.overlay')?.dataset.view,save:JSON.parse(localStorage.getItem(k)),draws:window.__chronicleDraws,scene:s}),[key,scene]);
     await tap(button('watchChronicle:raposa:lunar:0:enter'));
     if(!failure){
      await p.waitForFunction(()=>window.__chronicleDraws.length>=3);
      A((await result()).draws.every(u=>u.includes('/sprites/raposa/')&&u.includes('-lunar-')&&u.endsWith('/atlas.webp')));
     }else{
      await p.waitForFunction(()=>!window.PrinceCinema.active);
     }
     await p.waitForFunction(()=>document.querySelector('.overlay')?.dataset.view==='chronicle'&&!window.PrinceCinema.active);
     const out=await result();
     A.equal(out.save.cinemaV110.seen.includes(scene),!failure);
     A.equal(out.save.coins,99);A.deepEqual(out.save.bestTime,save.bestTime);
     if(failure)A.equal(out.draws.length,0);
     A.deepEqual(errors,[]);
     console.log(kind.name(),failure?'recurso bloqueado volta à lista sem marcar':'atlas Raposa/Lunar exibido e marcado após terminar');
    }finally{await c.close();}
   }
  }finally{await b.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
