/* Chapter IV/V scene plates: real Hall/film entry, asset routing, picture geometry and fallback. */
'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const baseline=process.env.CELESTIAL_FILM_BASELINE_URL;
const mobile=process.env.CELESTIAL_FILM_ENGINE==='webkit';
const output=process.env.QA_SCREENSHOT_DIR;
const shadow=process.env.LATE_FILM_QA_REALM==='shadow';
const family=shadow?'shadow':'celestial';
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.json':'application/json','.svg':'image/svg'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname.slice(1))||'index.html');
 if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(file,(err,data)=>err?res.writeHead(404).end():res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'}).end(data));
});
const wait=(p,f,args)=>p.waitForFunction(f,args,{timeout:16000});
const chapterCases=shadow?[
 {index:12,film:'shadow',shots:[['O passado oculto','hidden-past.webp']]},
 {index:13,film:'bridge12',shots:[['Memórias antigas','hall-of-mirrors.webp']]},
 {index:14,film:'bridge13',shots:[['A última escolha','last-choice.webp']]},
 {index:14,film:'shadowEnd',archive:true,shots:[['Um novo começo','new-beginning.webp']]},
]:[
 {index:9,film:'celestial',shots:[['A transformação','transformation.webp'],['A descoberta das asas','first-flight.webp']]},
 {index:10,film:'bridge9',shots:[['As torres suspensas','suspended-towers.webp']]},
 {index:11,film:'bridge10',shots:[['O último portal','last-portal.webp']]},
];
const fallback=shadow?{name:'last-choice.webp',key:'bridge13:witch'}:{name:'last-portal.webp',key:'bridge10:owlguardian'};
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 const mode=mobile?'webkit':'edge';
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  async function playCase(spec,late=false){
   const c=await b.newContext({...mobile?phone:{viewport:{width:1280,height:820}},serviceWorkers:'block'});const p=await c.newPage();
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   let allowLate=()=>{};
   const gate=new Promise(resolve=>{allowLate=resolve;});
   if(late)await p.route('**/'+fallback.name+'?*',async r=>{await gate;await r.continue();});
   await c.addInitScript(({spec,family})=>{
    const lateRealm=family==='shadow';
    const finished=['castle','desert','forest',...(lateRealm?['celestial']:[]),...(spec.archive?['shadow']:[])];
    const count=spec.archive?15:spec.index;
    localStorage.setItem('principe-encantado-v1',JSON.stringify({version:16,intro:true,sound:false,music:false,narration:true,animal:lateRealm?'bruxa':'coruja',unlockedTower:spec.index,lastTower:spec.index,bestTime:Array(count).fill(48),bestGems:Array(count).fill(3),completedWorlds:finished}));
    window.qaFilmDraws=[];
    const draw=CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage=function(source,...args){
     if(this.canvas.id==='filmCanvas'&&source?.src?.includes('/cinema/'+family+'/'))qaFilmDraws.push({name:new URL(source.src).pathname.split('/').at(-1),args,canvas:[this.canvas.width,this.canvas.height]});
     return draw.call(this,source,...args);
    };
   },{spec,family});
   try{
    await p.goto(baseline||'http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
    await wait(p,()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
    if(!baseline&&!late)await wait(p,()=>Object.values(PrinceLateFilmScenery.inspect()).filter(x=>x==='ready').length===4);
    if(spec.archive){
     await p.locator('.v11-quick summary').click();
     await p.locator('.v11-quick [data-action=story]').click();
     await p.locator('[data-action="watch:shadowEnd"]').click();
    }else await p.locator('.hall-v11-enter').click();
    await p.locator('#filmCanvas').waitFor({state:'visible'});
    const results=[];
    for(const [title,file] of spec.shots){
     await wait(p,s=>document.querySelector('#filmTitle').textContent===s,title);
     if(!baseline&&!late)await wait(p,want=>qaFilmDraws.some(r=>r.name===want),file);
     else await p.waitForTimeout(530);
     const values=await p.evaluate(()=>{
      const el=document.querySelector('#filmCanvas'),r=el.getBoundingClientRect();
      return {title:document.querySelector('#filmTitle').textContent,subtitle:document.querySelector('#filmSubtitle').textContent,width:r.width,height:r.height,declared:el.className,voice:PrinceCinema.voiceState};
     });
     A.equal(values.title,title);A.ok(values.subtitle.length>20);A.equal(values.voice,'captions');
     if(!baseline){
       A.ok(Math.abs(values.width/values.height-4/3)<.002,JSON.stringify(values));
       A.match(values.declared,/film-late-plate/);
     }
     if(output&&!late){
      const percent=spec.index===9?(results.length===0?24:73):42;
      await wait(p,m=>Number.parseFloat(document.querySelector('#filmProgress').style.width)>=m,percent);
      await p.locator('.film-card').screenshot({path:path.join(output,family+'-film-'+file.replace('.webp','')+'-'+mode+(baseline?'-antes':'-depois')+'.png')});
     }
     results.push({title,file:!late&&!baseline?file:null,ratio:values.width/values.height,voice:values.voice});
    }
    const draws=await p.evaluate(()=>qaFilmDraws);
    if(late){
     const plateName=fallback.key;
     allowLate();
     await wait(p,id=>PrinceLateFilmScenery.inspect()[id]==='ready',plateName);
     A.equal((await p.evaluate(()=>qaFilmDraws)).length,0,'late-loaded background must not appear in an ongoing take');
    }else if(!baseline){
     A.deepEqual([...new Set(draws.map(x=>x.name))],spec.shots.map(x=>x[1]));
     A.ok(draws.every(x=>JSON.stringify(x.args)==='[0,0,480,360]'&&JSON.stringify(x.canvas)==='[960,720]'));
    }
    await p.locator('[data-action=filmSkip]').click();
    if(spec.archive)await p.locator('.royal-cinema-scene').waitFor({state:'visible'});
    else await wait(p,x=>PrinceGame.mode==='playing'&&PrinceGame.tower.id===x,Math.floor(spec.index/3)+1+'-'+(spec.index%3+1));
    A.deepEqual(errors,[]);
    return {film:spec.film,shots:results,latePlateStayedLegacy:late};
   }finally{allowLate();await c.close();}
  }
  const samples=await Promise.all(chapterCases.map(s=>playCase(s)));
  if(!baseline)samples.push(await playCase(chapterCases[2],true));
  console.log(JSON.stringify({engine:mode,baseline:!!baseline,samples}));
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
