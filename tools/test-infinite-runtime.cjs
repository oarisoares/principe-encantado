const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const output=process.env.QA_SCREENSHOT_DIR;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const f=path.resolve(root,rel);
 if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(f,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(b)});
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
 for(const mode of ['desktop','mobile']){
  const mobile=mode==='mobile';
  const ctx=await browser.newContext(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const hall=()=>p.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
  await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');await hall();
  const stores=async()=>p.evaluate(()=>{
   const save=JSON.parse(localStorage.getItem('principe-encantado-v1')||'{}');
   const campaign=Object.fromEntries(['unlockedTower','lastTower','coins','bestTime','bestGems','completedWorlds','freePlay','formWardrobe'].map(k=>[k,save[k]??null]));
   return {campaign,record:PrinceInfinite.record('sapo'),aggregate:PrinceInfinite.record(),ranking:PrinceInfinite.ranking()};
  });
  const openBoard=async()=>{
   await p.locator('.v11-quick summary').click();
   await p.locator('.v11-quick [data-action=infinite]').click();
   await p.locator('[data-room-scene=infinite]').waitFor();
   assert.equal(await p.locator('[data-action^="infiniteForm:"]').count(),1);
  };
  const launch=async()=>{
   await p.locator('[data-action="infiniteForm:sapo"]').click();
   await p.locator('[data-action="infiniteSkin:real"]').click();
   await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.tower.infinite&&PrinceGame.inspect().p.ground!==null,{},{timeout:8500});
  };
  await openBoard();
  const baseline=await stores();assert.equal(baseline.record.runs,0);
  await launch();assert.equal(await p.evaluate(()=>PrinceGame.stats().maxHearts),1);
  const before=await p.evaluate(()=>({y:PrinceGame.inspect().p.y,realm:PrinceRealmScene.inspect().draws,enemy:PrinceEnemyScene.inspect()}));
  if(mobile){const r=await p.locator('#world').boundingBox();await p.touchscreen.tap(r.x+r.width*.5,r.y+r.height*.57);}else await p.keyboard.press('Space');
  await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-16,before.y,{timeout:4500});
  await p.locator('#pauseBtn').click();
  await p.locator('[data-action="resume"]').click();
  await p.waitForFunction(()=>PrinceGame.mode==='playing');
  await p.locator('#pauseBtn').click();
  await p.locator('[data-action=infiniteExit]').click();
  await p.locator('[data-room-scene=infinite]').waitFor();
  if(output)await p.screenshot({path:path.join(output,'qa-infinite-board-'+mode+'.png')});
  const run=await stores();
  assert.equal(run.record.runs,1);assert.equal(run.ranking.length,1);assert.equal(run.ranking[0].id,'sapo');
  for(const [key,value] of Object.entries(baseline.campaign))if(value!==null)assert.deepEqual(run.campaign[key],value,key);
  assert.equal(run.campaign.coins??0,0);assert.equal(run.campaign.unlockedTower??0,0);
  const after=await p.evaluate(()=>({realm:PrinceRealmScene.inspect().draws,enemy:PrinceEnemyScene.inspect()}));
  assert.deepEqual(after.realm,before.realm);assert.deepEqual(after.enemy,before.enemy);
  await p.reload();await hall();assert.deepEqual((await stores()).record,run.record);
  // Analytical generation and exact-once milestones, isolated from the user's slots.
  const model=await p.evaluate(()=>{
   const I=PrinceInfinite, realms=new Set(), checks=[];
   for(const id of ['sapo','coelho','raposa','coruja','bruxa']){
    const h=PRINCE.animals[id];
    let prev={x:100,w:140},base=1000000,maxGap=0;
    for(let i=0;i<2000;i++){
     const next=I.next(i,base,prev,h);
     const gap=base-next.y;
     if(gap<1||gap>Math.floor(h.jump*h.jump/2900*.72)||next.x<16||next.x+next.w>368)throw Error(id+' '+i+' invalid geometry');
     if(!Number.isFinite(next.y))throw Error(id+' invalid y');
     prev=next;base=next.y;maxGap=Math.max(maxGap,gap);realms.add(next.zone);
    }
    checks.push({id,maxGap});
   }
   const testSave={gemBonus:0};return {checks,realms:[...realms],first:I.reward(testSave,'sapo',500),repeat:I.reward(testSave,'sapo',500),other:I.reward(testSave,'coelho',100),total:testSave.gemBonus};
  });
  assert.equal(model.realms.length,5);assert.equal(model.checks.length,5);
  assert.equal(model.first,30);assert.equal(model.repeat,0);assert.equal(model.other,10);assert.equal(model.total,40);
  assert.deepEqual(errors,[]);console.log(mode,JSON.stringify({record:run.record,rank:run.ranking,streamFormChecks:model.checks,zoneCount:model.realms.length,repeatReward:model.repeat,isolated:true}));
  await ctx.close();
 }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
