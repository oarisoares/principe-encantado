'use strict';
// Playback QA uses neutral words unless a separate private cue JSON is provided.
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const key='principe-encantado-v1', scene='chronicle:raposa:lunar:0:enter';
const stagePath='/assets/v1.1/realms/castle/towers/1-1/cover.webp';
const cue=process.env.PRIVATE_CHRONICLE_CUE?JSON.parse(fs.readFileSync(process.env.PRIVATE_CHRONICLE_CUE,'utf8')):{title:'Teste de composição',scenes:[['reflection-wide','Plano aberto','Texto neutro do primeiro plano.',5.28],['reflection-detail','Detalhe','Texto neutro do segundo plano.',5.92]]};
const save={version:16,intro:true,sound:false,music:false,narration:true,coins:99,bestTime:Array(15).fill(42),bestGems:Array(15).fill(3),completedWorlds:['castle','desert','forest','celestial','shadow'],unlockedTower:14,formWardrobe:{raposa:{owned:['real','lunar'],equipped:'lunar'}}};
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{
 const dest=path.resolve(root,decodeURIComponent(new URL(req.url,'http://local').pathname).slice(1)||'index.html');
 if(!dest.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(dest,(err,b)=>err?res.writeHead(404).end():res.writeHead(200,{'content-type':mime[path.extname(dest)]||'application/octet-stream','cache-control':'no-store'}).end(b));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const {defaultBrowserType,...ios}=devices['iPhone 15'];
 const cases=process.env.CHROMIUM_ONLY?[[chromium,{viewport:{width:1280,height:820}}]]:[[chromium,{viewport:{width:1280,height:820}}],[webkit,ios]];
 for(const [kind,device] of cases){
  const b=await kind.launch(kind===chromium&&process.env.BROWSER_BINARY?{executablePath:process.env.BROWSER_BINARY}:{});
  try{
   for(const mode of ['complete','skip','missing','no-traje']){
    const state=structuredClone(save);
    if(mode==='no-traje')state.formWardrobe.raposa={owned:['real'],equipped:'real'};
    const c=await b.newContext({...device,serviceWorkers:'block'});
    try{
     await c.addInitScript(([k,s])=>{localStorage.setItem(k,JSON.stringify(s));},[key,state]);
     const p=await c.newPage(),errors=[];
     p.on('pageerror',e=>errors.push(e.message));
     if(mode==='missing')await p.route('**'+stagePath,r=>r.abort());
     await p.goto('http://127.0.0.1:'+server.address().port+'/');
     await p.waitForFunction(()=>document.querySelector('#royalHall')&&!window.PrinceSplash.active);
     await p.evaluate(({k,cue})=>{
      window.PrinceCinema.films[k]={...cue,chronicle:{form:'raposa',skin:'lunar',stage:'reflection'}};
      if(!window.PrinceNarrative.register('raposa','lunar',0,'enter',k))throw Error('Pilot route rejected');
      window.__stageDraws=[];
      const native=CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage=function(img,...args){
       if(this.canvas.id==='filmCanvas')window.__stageDraws.push({src:img.currentSrc||img.src||'canvas',args});
       return native.call(this,img,...args);
      };
     },{k:scene,cue});
     const button=act=>p.locator('#screen button[data-action="'+act+'"]').first();
     const tap=loc=>device.hasTouch?loc.tap():loc.click();
     await tap(p.locator('.v11-quick summary'));
     await tap(p.locator('.v11-quick button[data-action="story"]'));
     await tap(button('storyTab:chronicles'));
     if(mode==='no-traje'){
      A.equal(await button('chronicle:raposa:lunar').isDisabled(),true); A.deepEqual(errors,[]);continue;
     }
     await tap(button('chronicle:raposa:lunar'));
     const result=()=>p.evaluate(k=>({save:JSON.parse(localStorage.getItem(k)),draws:window.__stageDraws}),key);
     await tap(button('watchChronicle:raposa:lunar:0:enter'));
     if(mode==='complete'||mode==='skip'){
      await p.waitForFunction(()=>window.__stageDraws.length>=8);
      A.equal(await p.locator('#filmSubtitle').textContent(),cue.scenes[0][2]);
      A.match(await p.locator('#filmVoiceStatus').textContent(),/Somente legendas/);
      await tap(button('filmPause'));
      A.equal(await button('filmPause').textContent(),'Continuar');
      const drawn=(await result()).draws.length;
      await p.waitForTimeout(250);
      A.equal((await result()).draws.length,drawn,'Paused film must not advance or redraw');
      if(mode==='skip'){await tap(button('filmSkip'));}
      else{
       await tap(button('filmPause'));
       await p.waitForFunction(s=>document.querySelector('#filmSubtitle')?.textContent===s,cue.scenes[1][2]);
       if(process.env.STAGE_QA_DIR){
        fs.mkdirSync(process.env.STAGE_QA_DIR,{recursive:true});
        await p.locator('.film-card').screenshot({path:path.join(process.env.STAGE_QA_DIR,kind.name()+'-stage.png')});
       }
      }
     }
     await p.waitForFunction(()=>document.querySelector('.overlay')?.dataset.view==='chronicle'&&!window.PrinceCinema.active);
     const out=await result();
     A.equal(out.save.cinemaV110.seen.includes(scene),mode==='complete');
     A.equal(out.save.coins,99); A.deepEqual(out.save.bestTime,save.bestTime);
     A.equal(out.draws.length===0,mode==='missing');
     if(out.draws.length){
      const plates=out.draws.filter(f=>f.src.endsWith(stagePath)),actors=out.draws.filter(f=>/\/sprites\/raposa\/[^/]*-lunar-.*\/atlas\.webp$/.test(f.src));
      A.equal(plates.length,actors.length);A.equal(plates.length+actors.length,out.draws.length);
      A(actors.length>=4); A.equal(out.draws[0].src,plates[0].src);
      if(mode==='complete'){
       A(new Set(actors.map(f=>f.args[4])).size>12,'Actor moved across the stage');
       A(new Set(actors.map(f=>f.args[1])).size>=2,'Exact atlas used multiple poses');
      }
     }
     A.deepEqual(errors,[]);
     console.log(kind.name(),mode,out.draws.length,'draws; save preserved');
    }finally{await c.close();}
   }
  }finally{await b.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
