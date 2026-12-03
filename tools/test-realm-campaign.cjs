const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core'), fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')), iosMobile=process.argv.includes('--mobile');
const chosen=process.argv.slice(3).filter(x=>!x.startsWith('--')).map(Number);
const ids=chosen.length?chosen:Array.from({length:15},(_,i)=>i);
const realms=['castle','desert','forest','celestial','shadow'],body=process.env.QA_SCREENSHOT_DIR||null;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const imageName=(id,mobile)=>'realm-campaign-'+id+(mobile?'-mobile':'-desktop')+'.png';
const server=http.createServer((req,res)=>{
 const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 if(route==='realm-qa-grid'){
  const names=ids.map(index=>[Math.floor(index/3)+1+'-'+(index%3+1),Math.floor(index/3)]);
  const css='body{background:#221b2b;color:#fff;font:16px sans-serif;margin:10px}main{display:grid;grid-template-columns:repeat('+Math.min(5,ids.length)+', 200px);gap:12px}figure{margin:0;text-align:center}img{width:200px;display:block;border:1px solid #695781}';
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  res.end('<!doctype html><style>'+css+'</style><h1>O Príncipe Encantado · campanhas '+(iosMobile?'mobile 390×844 emulado':'Edge desktop 1280×720')+'</h1><main>'+names.map(([id,w])=>'<figure><img src="/'+imageName(id,iosMobile)+'"><figcaption>'+id+' · '+realms[w]+'</figcaption></figure>').join('')+'</main>');
  return;
 }
 const docs=!!body&&/^realm-campaign-[1-5]-[1-3]-(desktop|mobile)\.png$/.test(route);
 const p=path.resolve(docs?body:root,route);
 if(!p.startsWith((docs?body:root)+path.sep)){res.writeHead(403).end();return}
 fs.readFile(p,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'}).end(b)});
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port;
 const edge=process.env.BROWSER_EXECUTABLE||undefined;
 const browser=await chromium.launch({executablePath:edge,headless:true});
 let report=[];
 try {
  async function test(index){
   const w=Math.floor(index/3),id=w+1+'-'+(index%3+1), biome=realms[w];
   const context=await browser.newContext(iosMobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
   try {
    await context.addInitScript(({index,w,realms})=>{
     const s={version:16,unlockedTower:index,lastTower:index,bestTime:Array(index).fill(29),completedWorlds:realms.slice(0,w),intro:true,sound:false,music:false,narration:false};
     localStorage.setItem('principe-encantado-v1',JSON.stringify(s));
    },{index,w,realms});
    const p=await context.newPage(), errors=[], requests=[], problems=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.url().includes('/v1.1/realms/'))(r.status()>=400?problems:requests).push(new URL(r.url()).pathname);});
    await p.goto(base+'/index.html');
    await p.waitForFunction(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular',{},{timeout:24000});
    assert.equal(await p.evaluate(j=>PrinceRealmScene.inspect(j).state,id),'idle');
    await p.locator('.hall-v11-enter').click({timeout:6500});
    const film=p.locator('[data-action=filmSkip]');
    await Promise.race([film.waitFor({state:'visible',timeout:6000}),p.waitForFunction(()=>PrinceGame.mode==='playing',{},{timeout:6000})]);
    if(await film.isVisible()) {
     const staged=await p.evaluate(j=>PrinceRealmScene.inspect(j),id);
     assert(['loading','ready'].includes(staged.state),'the upcoming tower is preloaded during its film');
     assert.deepEqual(staged.draws,{background:0,platform:0},'only the film is visible before entering the tower');
     await film.click();
    }
    await p.waitForFunction(j=>PrinceGame.mode==='playing'&&PrinceGame.tower.id===j&&PrinceRealmScene.inspect(j).draws.platform>0,id,{timeout:12000});
    await p.waitForFunction(()=>PrinceGame.inspect().p.ground!==null,{},{timeout:9000});
    const state=await p.evaluate(j=>{const s=PrinceGame.inspect(), r=document.querySelector('#world').getBoundingClientRect(), a=PrinceRealmScene.inspect(j);return {tower:s.tower,animal:s.stats.animal,platforms:s.platforms.length,goal:s.goal,ground:s.p.ground,y:s.p.y,width:r.width,height:r.height,art:a};},id);
    assert(state.width/state.height<.75);
    assert.equal(state.art.biome,biome);assert.equal(state.art.state,'ready');
    const expected=[...['far','middle','foreground'].map(k=>'/assets/v1.1/realms/'+biome+'/towers/'+id+'/'+k+'.webp'),'/assets/v1.1/realms/'+biome+'/tiles/atlas.webp'].sort();
    assert.deepEqual([...new Set(requests)].sort(),expected);
    assert.deepEqual(problems,[]);assert.deepEqual(errors,[]);
    let canvas=p.locator('#world');
    if(iosMobile){const box=await canvas.boundingBox();await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.56);}
    else await p.keyboard.press('Space');
    await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-16,state.y,{timeout:5000});
    const after=await p.evaluate(()=>PrinceGame.inspect().p.y);
    if(body)await canvas.screenshot({path:path.join(body,imageName(id,iosMobile))});
    return {id,animal:state.animal,platforms:state.platforms,goal:state.goal,viewport:[state.width,state.height],jumped:after<state.y-16,assetRequests:requests.length};
   }finally{await context.close();}
  }
  for(let j=0;j<ids.length;j+=3){
   const batch=await Promise.allSettled(ids.slice(j,j+3).map(test));
   report.push(...batch.map((result,i)=>result.status==='fulfilled'?result.value:{towerIndex:ids[j+i],error:String(result.reason)}));
   console.log(JSON.stringify(report.slice(j),null,0));
  }
  if(body&&report.every(r=>!r.error)){
   const p=await browser.newPage({viewport:{width:1100,height:550}});
   await p.goto(base+'/realm-qa-grid');
   await p.screenshot({path:path.join(body,'realm-campaign-grid-'+(iosMobile?'mobile':'desktop')+'.png'),fullPage:true});
  }
 }finally{await browser.close();server.close();}
 if(report.some(r=>r.error)){process.exitCode=1;}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
