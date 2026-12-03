/* Real numbered tower rendering: three camera elevations per tower, with no collider edits. */
'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mimes={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.svg':'image/svg'};
const output=process.env.QA_SCREENSHOT_DIR,tag=process.env.TOWER_ART_QA_TAG||'after',mobile=process.env.TOWER_ART_QA_ENGINE==='webkit';
const anchor='window.PrinceGame={start,startCustom';
const hook=String.raw`
window.qaTowers={
 camera(fraction){
  const max=currentTower.height-H;cam=Math.max(0,max*fraction);
  const q=platforms.reduce((a,b)=>Math.abs(a.y-cam-H*.72)<Math.abs(b.y-cam-H*.72)?a:b);
  Object.assign(p,{x:q.x+q.w/2,y:q.y,vx:0,vy:0,ground:q});
  return {cam,available:platforms.filter(b=>b.y>=cam&&b.y<=cam+H).length,onscreenActors:enemies.filter(e=>e.feet>=cam&&e.feet<=cam+H).length,coins:coins.filter(c=>!c.taken&&c.y>=cam&&c.y<=cam+H).length};
 },
 geometry(){return platforms.map(q=>[q.id,q.baseX??q.x,q.y,q.w,q.type]);}
};
`;
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const full=path.resolve(root,pathname);
 if(!full.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(full,(e,data)=>{
  if(e)return res.writeHead(404).end();
  let marked=data;
  if(pathname==='index.html'){const s=data.toString();A.equal(s.split(anchor).length,2);marked=s.replace(anchor,hook+anchor);}
  res.writeHead(200,{'Content-Type':mimes[path.extname(full)]||'application/octet-stream'}).end(marked);
 });
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  const c=await b.newContext({...mobile?phone:{viewport:{width:1280,height:820}},serviceWorkers:'block'});
  const p=await c.newPage(),errors=[],assets=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(/\/realms\/(?:celestial|shadow)\//.test(r.url()))assets.push([r.url(),r.status()]);});
  await c.addInitScript(()=>{
   localStorage.setItem('principe-encantado-v1',JSON.stringify({version:16,intro:true,sound:false,music:false,narration:false,animal:'coruja',unlockedTower:9,lastTower:9,bestTime:Array(9).fill(32),bestGems:Array(9).fill(3),completedWorlds:['castle','desert','forest']}));
   window.qaLayerGeometry={};
   const D=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(source,...args){
    if(this.canvas.id==='world'&&source?.src?.match(/\/towers\/[45]-[123]\/(far|middle|foreground)\.webp/)){
     const p=new URL(source.src).pathname;
     const t=p.split('/').slice(-2).join('/');
     qaLayerGeometry[t]={width:source.naturalWidth,height:source.naturalHeight,args};
    }
    return D.call(this,source,...args);
   };
  });
  const wait=(f,args)=>p.waitForFunction(f,args,{timeout:15000});
  await p.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
  await wait(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular');
  await p.locator('.hall-v11-enter').click();await p.locator('[data-action=filmSkip]').click();
  await wait(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='4-1');
  const report=[];
  for(let number=9;number<15;number++){
   const id=(Math.floor(number/3)+1)+'-'+(number%3+1);
   await p.evaluate(({number})=>{
    PrinceGame.setHero(number<12?'coruja':'bruxa','real');PrinceGame.start(number);PrinceGame.setMode('paused');
   },{number});
   await wait(id=>PrinceRealmScene.inspect(id).state==='ready'&&PrinceRealmScene.inspect(id).draws.platform>0,id);
   const geometry=await p.evaluate(()=>qaTowers.geometry()),viewpoints=[];
   for(const [label,fraction] of [['base',1],['meio',.5],['topo',0]]){
    const data=await p.evaluate(async({id,fraction})=>{
     const visual=qaTowers.camera(fraction);
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
     return {visual,layers:Object.fromEntries(Object.entries(qaLayerGeometry).filter(([k])=>k.startsWith(id+'/')))};
    },{id,fraction});
    A.equal(Object.keys(data.layers).length,3,id+': tracks exact artifact files at '+label);
    A.ok(data.visual.available>=2,id+' insufficient visible route at '+label);
    for(const layer of Object.values(data.layers)){
     A.deepEqual([layer.width,layer.height],[768,1364]);
     const [x,y,w,h]=layer.args;
     A.ok(w>384&&h>682&&x<=0&&y<=0&&y+h>=682);
     A.ok(Math.abs(w/h-768/1364)<1e-10,'canvas scales uniformly');
    }
    if(output)await p.locator('#world').screenshot({path:path.join(output,'tower-'+id+'-'+label+'-'+tag+(mobile?'-webkit':'-edge')+'.png')});
    viewpoints.push({label,...data.visual,artTop:data.layers[id+'/far.webp'].args[1]});
   }
   A.ok(viewpoints[0].artTop<viewpoints[1].artTop&&viewpoints[1].artTop<viewpoints[2].artTop,'non-repeating continuous parallax');
   A.ok(viewpoints.some(v=>v.onscreenActors>0),id+' no enemies sampled');
   A.ok(viewpoints.some(v=>v.coins>0),id+' no coins sampled');
   A.deepEqual(await p.evaluate(()=>qaTowers.geometry()),geometry);
   report.push({id,geometrySha:crypto.createHash('sha256').update(JSON.stringify(geometry)).digest('hex'),viewpoints});
  }
  A.ok(assets.every(([,status])=>status===200),JSON.stringify(assets.filter(x=>x[1]!==200)));
  A.deepEqual(errors,[]);
  if(output)fs.writeFileSync(path.join(output,'late-realm-planes-'+tag+(mobile?'-webkit':'-edge')+'.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify({tag,engine:mobile?'webkit-ios-profile':'edge',towers:report.length,views:report.reduce((n,a)=>n+a.viewpoints.length,0),target:'uniform layers, on-screen platforms/enemies/coins, continuous vertical pan, identical route'}));
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
