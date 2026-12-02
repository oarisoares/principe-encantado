/* Campaign transition and physics-segment test. QA hooks exist only in localhost response, never source/runtime builds. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),output=process.env.QA_SCREENSHOT_DIR;
const KEY='principe-encantado-v1';
const mark='window.PrinceGame={start,startCustom';
const engineQA=String.raw`
 window.PrinceCampaignQA={
  firstPlatform(){
   if(mode!=='playing'||customTower||p.ground!==platforms[0])throw Error('Expected fresh numbered tower');
   const q=platforms[1], tx=q.x+q.w/2, start=p.y;
   const fire=(type,code)=>window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));
   let dir=tx<p.x?'ArrowLeft':'ArrowRight';
   if(Math.abs(tx-p.x)>8){
    fire('keydown',dir);
    for(let n=0;n<130&&Math.abs(p.x-tx)>9;n++)step(1/120);
    fire('keyup',dir);
   }
   for(let n=0;n<18;n++)step(1/120);
   const x=p.x;
   fire('keydown','Space');fire('keyup','Space');
   let second=false, apex=start;
   for(let n=0;n<200&&mode==='playing';n++){
    step(1/120);apex=Math.min(apex,p.y);
    if(hero().doubleJump&&!second&&!p.ground&&p.vy>-45&&p.y>q.y-18){
     fire('keydown','Space');fire('keyup','Space');second=true;
    }
    if(p.ground===q||p.ground===platforms[0]&&n>25)break;
   }
   return {tower:currentTower.id,ok:p.ground===q,dy:start-apex,ground:p.ground?.id??null,
    target:q.id,x,targetX:tx,targetY:q.y,hero:animal,second};
  },
  stageFinalSector(){
   if(mode!=='playing'||customTower)throw Error('Expected numbered campaign');
   // Check actual portal and boss wait predicates, without calling win(), modifying saves, accepting
   // a result manually, reducing HP directly or changing platforms/enemies. Moving p only represents
   // a late checkpoint so this test does not certify a complete continuous climb.
   const mid=goal.x+goal.w/2;
   const position=(x,y,ground=null,vy=0)=>{
    clearInputs();jumpQueued=false;jumpGrace=0;
    Object.assign(p,{x,y,ground,vy,vx:0,dead:false,invul:3,land:0,stun:0,stunTotal:0,airJumpUsed:false,wingFlap:0});
   };
   const boss=enemies.find(e=>e.boss),hits=[];
   let blocked=null,deathDelay=null;
   if(boss){
    const maxHp=boss.hp;
    position(mid,goal.y,goal);step(1/120);
    blocked=mode==='playing'&&boss.hp===maxHp;
    if(!blocked)throw Error('Live boss did not hold portal: '+currentTower.id);
    for(let i=0;i<maxHp;i++){
     position(W/2,platforms[0].y,platforms[0]);
     for(let n=0;n<100&&boss.hitTimer>0;n++)step(1/120);
     const before=boss.hp;
     position(boss.x,boss.feet-57-7,null,360);
     for(let n=0;n<12&&boss.hp===before&&mode==='playing';n++)step(1/120);
     if(boss.hp!==before-1)throw Error('Boss stomp failed '+currentTower.id+' '+before+'→'+boss.hp+' mode='+mode);
     hits.push(boss.hp);
    }
    if(!boss.dead||boss.hp!==0)throw Error('Boss did not die: '+currentTower.id);
    position(mid,goal.y,goal);step(1/120);
    deathDelay=mode==='playing';
    if(!deathDelay)throw Error('Expected boss death before portal release '+currentTower.id);
    position(W/2,platforms[0].y,platforms[0]);
    for(let n=0;n<78;n++)step(1/120);
   }
   position(mid,goal.y-10,null,225);
   for(let n=0;n<30&&mode==='playing';n++)step(1/120);
   return {tower:currentTower.id,mode,landed:p.ground===goal,boss:boss?.maxHp??null,hits,blocked,deathDelay,
    stats:stats()};
  }
 };
`;
const content=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(content.split(mark).length,2,'Unexpected engine hook placement, inspect index before testing');
const qaHTML=content.replace(mark,engineQA+mark);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html',target=path.resolve(root,rel);
 if(!target.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(rel==='index.html'){res.writeHead(200,{'Content-Type':mime['.html']});return res.end(qaHTML);}
 fs.readFile(target,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'}).end(b);});
});
const forms=['sapo','coelho','raposa','coruja','bruxa'],worlds=['castle','desert','forest','celestial','shadow'];
const curr=p=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
const campaignLedger=save=>({coins:save.coins,gemBonus:save.gemBonus,gemSpent:save.gemSpent,bestTime:save.bestTime,bestGems:save.bestGems,completedWorlds:save.completedWorlds,formStats:save.formStats,formWardrobe:save.formWardrobe});
const view=p=>p.locator('#overlay').getAttribute('data-view');
async function playFilm(p,expected){
 const movie=p.locator('.film-card .kicker');
 await movie.waitFor({state:'visible',timeout:9000});
 assert((await movie.textContent()).endsWith(expected.title), [await movie.textContent(),expected.title].join(' != '));
 await p.locator('[data-action=filmSkip]').click();
}
const family=(p,i)=>p.evaluate(i=>{
 const w=PRINCE.worlds[PRINCE.towers[i].worldIndex],key=PrinceNarrative.resolve({mode:'campaign',animal:w.animal,skin:'real',tower:i});
 return {key,title:PrinceCinema.films[key]?.title};
},i);
async function test(browser,mobile){
 const label=mobile?'mobile':'desktop';
 const context=await browser.newContext(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2,
   userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Mobile Safari/537.36',
   serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
 try{
  const p=await context.newPage(),errors=[],missing=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().includes('/v1.1/'))missing.push(r.url());});
  await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
  await p.waitForFunction(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular',{},{timeout:20000});
  const start=await curr(p);
  assert(start.bestTime.every(x=>x===null));assert.deepEqual(start.completedWorlds,[]);
  assert.equal(await p.locator('.v11-quick [data-action=freeMap]').count(),0);
  const gates=[];
  assert.deepEqual(await p.evaluate(key=>PRINCE.towers.map((_,j)=>PrinceProgress.open(JSON.parse(localStorage.getItem(key)),j)),KEY),PRINCEgate(0));
  const films=[],columns=[],failedSegments=[];
  let forestEndCount=0,finalWinSave=null;
  await p.locator('.hall-v11-enter').click();
  for(let i=0;i<15;i++){
   const w=Math.floor(i/3), expectedId=w+1+'-'+(i%3+1);
   const film=await family(p,i);
   assert(film.key&&film.title,'Missing canonical film for '+expectedId);
   await playFilm(p,film);
   await p.waitForFunction(id=>PrinceGame.mode==='playing'&&PrinceGame.tower.id===id&&PrinceGame.inspect().p.ground==='base',expectedId,{timeout:11000});
   const inGame=await p.evaluate(()=>{const r=document.querySelector('#world').getBoundingClientRect();return {form:PrinceGame.animal,shape:r.width/r.height};});
   assert.equal(inGame.form,forms[w]);assert(inGame.shape<.8);
   assert((await curr(p)).cinemaV110.seen.includes(film.key));films.push(film.key);
   const segment=await p.evaluate(()=>PrinceCampaignQA.firstPlatform());
   if(!segment.ok)failedSegments.push(segment);
   const finish=await p.evaluate(()=>PrinceCampaignQA.stageFinalSector());
   assert.equal(finish.mode,'won',JSON.stringify(finish));
   assert.equal(finish.landed,true);
   assert.equal(finish.tower,expectedId);
   if(i%3===2){
    const hp=[3,4,5,5,6][w];
    assert.equal(finish.boss,hp);assert.deepEqual(finish.hits,Array.from({length:hp},(_,j)=>hp-j-1));
    assert(finish.blocked&&finish.deathDelay);
   }else assert.equal(finish.boss,null);
   const save=await curr(p);
   assert.equal(save.bestTime.filter(x=>x!==null).length,i+1);
   assert.deepEqual(save.completedWorlds,worlds.slice(0,Math.floor((i+1)/3)));
   const unlocked=await p.evaluate(key=>PRINCE.towers.map((_,j)=>PrinceProgress.open(JSON.parse(localStorage.getItem(key)),j)),KEY);
   assert.deepEqual(unlocked,PRINCEgate(Math.min(14,i+1)));gates.push(unlocked.filter(Boolean).length);
   assert.equal(await p.evaluate(key=>PrinceProgress.done(JSON.parse(localStorage.getItem(key))),KEY),i===14);
   columns.push({id:expectedId,form:inGame.form,film:film.key,firstSegment:segment.ok,bossStomps:finish.hits.length,win:true});
   if(i%3===2){
    assert.equal(await view(p),'final');
    if(i===14){
     assert.match(await p.locator('#overlay').innerText(),/Modo Livre desbloqueado/);finalWinSave=save;
    }
    await p.locator('[data-action=worldfilm]').click();
    if(i===8){
     const result=await p.evaluate(()=>{
      const label=document.querySelector('.film-card .kicker')?.textContent??'';
      const title=PrinceCinema.films.forestEnd?.title??'';
      return {played:!!title&&label.endsWith(title),title};
     });
     if(result.played){
      forestEndCount++;
      await playFilm(p,result);
      const afterFilm=await curr(p);
      assert.equal(afterFilm.cinemaV110.seen.filter(k=>k==='forestEnd').length,1,'Forest epilogue must be recorded once');
      assert.deepEqual(campaignLedger(afterFilm),campaignLedger(save),'Continuing the forest film must not record another win');
     }
    }
   }else{
    assert.equal(await view(p),'win');
    await p.locator('[data-action=nextTower]').click();
   }
  }
  const ending=await p.evaluate(()=>({title:PrinceCinema.films.shadowEnd.title}));
  await playFilm(p,ending);
  await p.getByRole('heading',{name:'A Verdade Encantada',exact:true}).waitFor();
  await p.locator('[data-action=truthDone]').click();
  await p.getByRole('heading',{name:'Cinema Real',exact:true}).waitFor();
  const end=await curr(p);
  assert.equal(end.cinemaV110.revealSeen,true);assert(end.formWardrobe.sapo.owned.includes('aventureiro'));
  assert.deepEqual(campaignLedger(end),campaignLedger(finalWinSave),'Ending and epilogue must not record another win');
  await p.locator('[data-action=home]:visible').first().click();
  await p.waitForFunction(()=>PrinceHall.inspect()?.status==='modular');
  assert.equal(await p.locator('.v11-quick [data-action=freeMap]').count(),1);
  await p.locator('.v11-quick summary').click();
  await p.locator('.v11-quick [data-action=freeMap]').click();
  await p.locator('[data-action=\"world:0\"]').click();
  await p.locator('[data-action=\"tower:0\"]').click();
  await p.locator('[data-action=\"phasePlay:0\"]').click();
  assert.equal(await p.locator('[data-action^=\"phaseform:\"]').count(),5);
  await p.locator('[data-action=\"phaseform:raposa\"]').click();
  await p.locator('[data-action=\"freeSkin:real\"]').click();
  await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.animal==='raposa'&&PrinceGame.inspect().p.ground==='base');
  const y=await p.evaluate(()=>PrinceGame.inspect().p.y);
  if(mobile){const r=await p.locator('#world').boundingBox();await p.touchscreen.tap(r.x+r.width*.52,r.y+r.height*.55);}
  else await p.keyboard.press('Space');
  await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-18,y,{timeout:4000});
  if(output)await p.screenshot({path:path.join(output,'qa-campaign-endtoend-'+label+'.png')});
  const after=await curr(p);
  assert.deepEqual(after.bestTime,end.bestTime);assert.deepEqual(after.completedWorlds,end.completedWorlds);
  assert.deepEqual(errors,[]);
  assert.deepEqual(missing,[]);
  assert.deepEqual(failedSegments,[]);
  const forestEndSeen=end.cinemaV110.seen.filter(k=>k==='forestEnd').length;
  const shadowEndSeen=end.cinemaV110.seen.filter(k=>k==='shadowEnd').length;
  if(process.env.QA_ALLOW_PENDING_EPILOGUE!=='1'){
   assert.equal(forestEndCount,1,'Forest epilogue is skipped by the normal campaign transition');
   assert.equal(forestEndSeen,1,'Forest epilogue must remain recorded once');
   assert.equal(shadowEndSeen,1,'Ending film must be recorded once');
  }
  const report={mode:label,columns,firstSegments:columns.length-failedSegments.length,failedSegments,filmEntries:films,ending:'shadowEnd',
   readEpilogue:true,forestEndCount,forestEndSeen,shadowEndSeen,gates,
   freeMode:['raposa','real','1-1'],freeInput:mobile?'touch':'keyboard'};
  return report;
 }finally{await context.close();}
}
function PRINCEgate(i){return Array.from({length:15},(_,j)=>j<=i);}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
  const all=await Promise.allSettled([test(browser,false),test(browser,true)]);
  for(const a of all){if(a.status==='rejected'){console.error(a.reason);process.exitCode=1;}else console.log(JSON.stringify(a.value));}
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
