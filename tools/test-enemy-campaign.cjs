'use strict';
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')), mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const configFile=path.join(root,'enemy-atlas-rollout-v110.js');
const lateAtlas=fs.existsSync(configFile)?require(configFile):{};
const included=(spec,role)=>spec.asset||Boolean(lateAtlas[spec.biome]?.[role]);
const hooks=[
 "window.enemyQaFrame=(which)=>{const actor=enemies.find(e=>which==='boss'?e.boss:!e.boss&&e.kind===which);if(!actor)throw Error('Actor missing '+which);cam=clamp(actor.feet-H*.6,0,currentTower.height-H);return actor.feet;};",
 "window.enemyQaPlace=(which)=>{const actor=enemies.find(e=>which==='boss'?e.boss:!e.boss&&e.kind===which);if(!actor)throw Error('Actor missing '+which);const q=actor.plat;p.x=Math.min(W-16,q.x+q.w-8);p.y=q.y;p.vx=p.vy=0;p.ground=q;p.invul=10;cam=clamp(actor.feet-H*.6,0,currentTower.height-H);return {actorX:actor.x,x:p.x,y:p.y};};",
 "window.enemyQaActor=(which)=>{const e=enemies.find(e=>which==='boss'?e.boss:!e.boss&&e.kind===which);return e?{hp:e.hp,kind:e.kind,magicCharge:e.magicCharge||0,shot:e.shotAnim||0,aim:e.aim||0,x:e.x,feet:e.feet}:null;};"
].join('\n');
const output=process.env.QA_SCREENSHOT_DIR;
const fileServer=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost'),name=decodeURIComponent(url.pathname.slice(1))||'index.html',file=path.resolve(root,name);
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(file,(e,b)=>{
   if(e){res.writeHead(404).end();return;}
   if(name==='index.html'){
    const needle='window.PrinceGame={start,startCustom,';
    assert(b.toString().includes(needle));
    b=b.toString().replace(needle,hooks+'\n'+needle);
   }
   res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(b);
 });
});
const realms=[
 {biome:'castle',boss:2,hp:3,kind:'guarda',file:'guardiao-real',asset:true},
 {biome:'desert',boss:5,hp:4,kind:'mago',file:'mago-da-lua',asset:true},
 {biome:'forest',boss:8,hp:5,kind:'mago',file:'guardiao-esmeralda',asset:true},
 {biome:'celestial',boss:11,hp:5,kind:'mago',file:'guardiao-celestial',asset:false},
 {biome:'shadow',boss:14,hp:6,kind:'mago',file:'guardiao-abismo',asset:false},
];
(async()=>{
 await new Promise(r=>fileServer.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+fileServer.address().port+'/index.html';
 const safari=process.env.ENEMY_QA_ENGINE==='webkit';
 const b=await (safari?webkit:chromium).launch({headless:true,...(safari?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined,args:['--no-sandbox']})});
 try {
  const mobile=safari||process.env.ENEMY_QA_MOBILE==='1';
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  const p=await b.newPage(mobile?{...phone,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'}),errors=[],bad=[],requests=[];
  await p.addInitScript(()=>{
   const fill=CanvasRenderingContext2D.prototype.fillText;window.enemyQaLabels=Object.create(null);
   CanvasRenderingContext2D.prototype.fillText=function(text,x,y,...rest){
    if(this.canvas.id==='world')window.enemyQaLabels[String(text)]={x,y};
    return fill.call(this,text,x,y,...rest);
   };
  });
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&r.url().match(/\/v1\.1\/(?:enemies|bosses)\//))bad.push(r.url());});
  p.on('request',r=>{if(r.url().match(/\/v1\.1\/(?:enemies|bosses)\//))requests.push(r.url());});
  await p.goto(base);
  await p.waitForFunction(()=>window.PrinceHall?.inspect()?.status==='modular'&&!window.PrinceSplash.active,{},{timeout:24000});
  const before=await p.evaluate(()=>window.PrinceEnemyScene.inspect());assert(Object.values(before).every(x=>x.status==='idle'));
  await p.locator('.hall-v11-enter').click();await p.locator('[data-action=filmSkip]').click({timeout:9000});
  await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1',{},{timeout:10000});
  await p.evaluate(()=>{
    const art=window.PrinceArt,draw=art.enemy;window.enemyQaLegacy={};
    art.enemy=function(){const z=window.PrinceGame.tower.biome;window.enemyQaLegacy[z]=(window.enemyQaLegacy[z]||0)+1;return draw.apply(this,arguments);};
  });
  for(const spec of realms){
    const seen=await p.evaluate(boss=>{
      const records=[];
      for(let i=boss-2;i<=boss;i++){
       PrinceGame.start(i);PrinceGame.setMode('paused');
       const g=PrinceGame.inspect(), roles=g.enemies.filter(e=>!e.boss).map(e=>e.kind);
       records.push({i,id:g.tower,roles:[...new Set(roles)]});
      }
      return records;
    },spec.boss);
    for(const role of ['guarda','arqueiro','mago']){
      const current=seen.find(record=>record.roles.includes(role));
      if(!current)continue;
      const key=spec.biome==='castle'?role:spec.biome+':'+role;
      const n=await p.evaluate(({current,role,key,realm})=>{
       PrinceGame.start(current.i);PrinceGame.setMode('paused');window.enemyQaFrame(role);
       return {draws:PrinceEnemyScene.inspect()[key]?.count||0,legacy:window.enemyQaLegacy[realm]||0};
      },{current,role,key,realm:spec.biome});
      if(included(spec,role))await p.waitForFunction(({key,n})=>PrinceEnemyScene.inspect()[key]?.count>n.draws,{key,n},{timeout:5000});
      else await p.waitForFunction(({realm,n})=>(window.enemyQaLegacy[realm]||0)>n.legacy,{realm:spec.biome,n},{timeout:5000});
      if(output&&lateAtlas[spec.biome]?.[role])await p.screenshot({path:path.join(output,'enemy-actor-'+spec.biome+'-'+role+(mobile?'-mobile':'')+'.png')});
      if(role==='arqueiro'){
       await p.evaluate(()=>{window.enemyQaPlace('arqueiro'); PrinceGame.resume();});
       await p.waitForFunction(()=>window.enemyQaActor('arqueiro')?.aim>0,{},{timeout:6500});
       if(included(spec,role))await p.waitForFunction(key=>PrinceEnemyScene.inspect()[key]?.frame===4,key,{timeout:1200});
       const arrow=await p.waitForFunction(()=>PrinceGame.inspect().arrows.find(a=>Math.hypot(a.vx,a.vy)>175),{},{timeout:3500}).then(x=>x.jsonValue());
       assert(Math.hypot(arrow.vx,arrow.vy)>=180);
       console.log(spec.biome+' archer arrow speed='+Math.round(Math.hypot(arrow.vx,arrow.vy)));
      }
    }
    const bkey=spec.biome==='castle'?'guardian':spec.biome+':guardian';
    const initial=await p.evaluate(({spec,bkey})=>{PrinceGame.start(spec.boss);PrinceGame.setMode('paused');window.enemyQaFrame('boss');return {boss:window.enemyQaActor('boss'),draws:PrinceEnemyScene.inspect()[bkey]?.count||0,legacy:window.enemyQaLegacy[spec.biome]||0};},{spec,bkey});
    assert.equal(initial.boss.hp,spec.hp);assert.equal(initial.boss.kind,spec.kind);
    if(included(spec,'guardian'))await p.waitForFunction(({bkey,initial})=>PrinceEnemyScene.inspect()[bkey]?.count>initial.draws,{bkey,initial},{timeout:5500});
    else await p.waitForFunction(({realm,initial})=>(window.enemyQaLegacy[realm]||0)>initial.legacy,{realm:spec.biome,initial},{timeout:5500});
    assert.equal(await p.locator('#overlay').isVisible(),false);
    const separation=await p.evaluate(()=>{
     const tower=PrinceGame.tower, goal=enemyQaLabels[tower.goalLabel||'TOPO DA TORRE'], boss=enemyQaLabels[tower.boss.name];
     return goal&&boss?boss.y-goal.y:null;
    });
    assert(separation>=26,'Boss/portal captions overlap: '+spec.biome+' '+separation);
    console.log(spec.biome+' caption separation='+separation);
    if(output)await p.screenshot({path:path.join(output,'enemy-realms-boss-'+spec.biome+(mobile?'-mobile':'')+'.png')});
    if(spec.kind==='mago'){
      await p.evaluate(()=>{window.enemyQaPlace('boss'); PrinceGame.resume();});
      await p.waitForFunction(()=>window.enemyQaActor('boss')?.magicCharge>0,{},{timeout:7500});
      if(included(spec,'guardian'))await p.waitForFunction(bkey=>PrinceEnemyScene.inspect()[bkey]?.frame===4,bkey,{timeout:1800});
      const spell=await p.waitForFunction(()=>PrinceGame.inspect().spells.find(s=>Math.abs(s.vx)>130),{},{timeout:3500}).then(x=>x.jsonValue());
      if(included(spec,'guardian'))await p.waitForFunction(bkey=>PrinceEnemyScene.inspect()[bkey]?.frame===5,bkey,{timeout:1100});
      console.log(spec.biome+' boss hp='+spec.hp+' real spell speed='+Math.abs(spell.vx)+' r='+spell.r);
    }
    console.log(spec.biome+' roles='+JSON.stringify(seen.map(x=>[x.id,x.roles]))+' mode='+(spec.asset?'new':lateAtlas[spec.biome]?'selective atlas and fallback':'dedicated fallback'));
  }
  for(const [biome,boss] of [['celestial','guardiao-celestial'],['shadow','guardiao-abismo']]){
   for(const role of ['guarda','arqueiro','mago','guardian']){
    const target=role==='guardian'?'/bosses/'+boss+'/':'/enemies/'+biome+'/'+role+'/';
    assert.equal(requests.some(u=>u.includes(target)),Boolean(lateAtlas[biome]?.[role]),target);
   }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
 }finally{await b.close();fileServer.close();}
})().catch(e=>{console.error(e);fileServer.close();process.exitCode=1});
