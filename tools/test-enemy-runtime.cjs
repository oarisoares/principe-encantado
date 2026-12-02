'use strict';
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve((process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:'')||path.join(__dirname,'..')), mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const output=process.env.QA_SCREENSHOT_DIR;
const fileServer=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const name=decodeURIComponent(url.pathname.slice(1))||'index.html',file=path.resolve(root,name);
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(file,(e,b)=>{
   if(e){res.writeHead(404).end();return;}
   if(name==='index.html'&&url.searchParams.get('inspect-actors')==='1'){
    const needle='window.PrinceGame={start,startCustom,';
    assert(b.toString().includes(needle));
    b=b.toString().replace(needle,"window.enemyQaFrame=(wantBoss)=>{const actor=enemies.find(e=>!!e.boss===wantBoss);if(!actor)throw Error('Actor missing');cam=clamp(actor.feet-H*.6,0,currentTower.height-H);};\n"+needle);
   }
   res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(b);
 });
});
(async()=>{
 await new Promise(r=>fileServer.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+fileServer.address().port+'/index.html';
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
 let baseline=null;
 try {
  for(const mode of process.argv.includes('--boss-only')?['boss-view']:['desktop','mobile','legacy','boss-view']){
   const p=await b.newPage(mode==='mobile'?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
   const errors=[], bad=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400&&r.url().match(/\/v1\.1\/(?:enemies|bosses)\//))bad.push(r.url());});
   if(mode==='legacy')await p.route('**/enemies/castle/guarda/atlas.webp',r=>r.fulfill({status:404,body:'negative test'}));
   await p.goto(base+'?inspect-actors=1');
   await p.waitForFunction(()=>window.PrinceHall?.inspect()?.status==='modular'&&!window.PrinceSplash.active,{},{timeout:24000});
   const initial=await p.evaluate(()=>window.PrinceEnemyScene.inspect());
   assert(Object.values(initial).every(x=>x.status==='idle'));
   if(mode==='boss-view'){
    await p.locator('.hall-v11-enter').click();
    await p.locator('[data-action=filmSkip]').click({timeout:9000});
    await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1',{},{timeout:10000});
    await p.evaluate(()=>{PrinceGame.start(2);PrinceGame.setMode('paused');window.enemyQaFrame(true);});
    await p.waitForFunction(()=>PrinceEnemyScene.inspect().guardian.count>0,{},{timeout:8000});
    const boss=await p.evaluate(()=>PrinceGame.inspect().enemies.find(e=>e.boss));
    assert.equal(boss.hp,3);assert.equal(boss.kind,'guarda');
    assert.equal(await p.locator('#overlay').isVisible(),false);
    if(output)await p.screenshot({path:path.join(output,'enemy-real-1-3-boss.png')});
    assert.deepEqual(bad,[]);
    console.log('boss camera-only inspection '+JSON.stringify(boss));
   }else{
    await p.locator('.hall-v11-enter').click();
    await p.locator('[data-action=filmSkip]').click({timeout:9000});
    await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1',{},{timeout:10000});
    await p.evaluate(()=>{PrinceGame.setMode('paused');window.enemyQaFrame(false);});
    await p.waitForFunction(legacy=>legacy?PrinceEnemyScene.inspect().guarda.status==='fallback':PrinceEnemyScene.inspect().guarda.count>0,mode==='legacy',{timeout:10000});
    const view=await p.evaluate(()=>({rt:PrinceEnemyScene.inspect(),spawns:PrinceGame.inspect().enemies.map(({x,dir,cooldown,...e})=>e),projectiles:[PrinceGame.inspect().arrows.length,PrinceGame.inspect().spells.length]}));
    assert(view.spawns.length>0&&view.spawns.every(e=>e.kind==='guarda'&&!e.boss&&!e.dead));
    assert.deepEqual(view.projectiles,[0,0]);
    if(baseline)assert.deepEqual(view.spawns,baseline);else baseline=view.spawns;
    assert.equal(view.rt.arqueiro.status,'idle');assert.equal(view.rt.mago.status,'idle');assert.equal(view.rt.guardian.status,'idle');
    assert.equal(bad.length,mode==='legacy'?1:0);
    if(output&&mode!=='legacy')await p.screenshot({path:path.join(output,'enemy-real-1-1-'+mode+'.png')});
    console.log(mode,JSON.stringify({spawns:view.spawns.length,render:view.rt.guarda}));
   }
   assert.deepEqual(errors,[]);await p.close();
  }
 }finally{await b.close();fileServer.close();}
})().catch(e=>{console.error(e);fileServer.close();process.exitCode=1;});
