/*
 * Continuous control-only ascent QA. The localhost harness reads engine state and
 * advances its unmodified 120 Hz clock, but never assigns player/enemy/platform/save
 * state. It controls the same arrow/Space event handlers as a keyboard player.
 */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const floorCount=Math.min(15,Math.max(1,Number(process.env.QA_CONTINUOUS_TOWERS)||3));
const duration=Math.min(240,Math.max(30,Number(process.env.QA_CONTINUOUS_TIME)||120));
const retries=Math.min(10,Math.max(1,Number(process.env.QA_CONTINUOUS_ATTEMPTS)||5));
const touchSample=process.env.QA_CONTINUOUS_TOUCH_SAMPLE==='1';
const mobile=touchSample||process.env.QA_CONTINUOUS_MOBILE==='1';
const output=process.env.QA_SCREENSHOT_DIR;
const label=(mobile?'mobile':'desktop')+(process.env.QA_CONTINUOUS_TAG?'-'+process.env.QA_CONTINUOUS_TAG.replace(/[^A-Za-z0-9_-]/g,''):'');
const anchor='window.PrinceGame={start,startCustom';
const injection=String.raw`
window.PrinceContinuousQA={
 climb({seconds,variant=0}){
  if(mode!=='playing'||customTower)throw Error('Not a running numbered campaign tower');
  if(p.ground!==platforms[0])throw Error('Harness expects actual unmodified initial spawn');
  const d=1/120;
  const out={id:currentTower.id,animal,events:[],damage:[],landings:[],warnings:[],highest:0,bossHits:0};
  const fire=(type,code)=>window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));
  const clampTo=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
  const center=q=>q.x+q.w*.5;
  const base=platforms[0].y;
  const mark=(type,o={})=>out.events.push({type,t:+elapsed.toFixed(2),height:+((base-p.y)/10).toFixed(1),...o});
  const safeBox=q=>[q.x+Math.min(q.w*.25,12),q.x+q.w-Math.min(q.w*.25,12)];
  let direction=0, dest=null, jumpFrom=base, sentSecond=false, previousGround=p.ground, goalHp=null,
      aimSince=0, replan=0, lastLastY=base, stallAt=elapsed, lastHurt=heartsLost, bossActionAt=0, steeringVariant=variant%3;
  const setDir=n=>{
   if(direction===n)return;
   if(direction)fire('keyup',direction===1?'ArrowRight':'ArrowLeft');
   direction=n;
   if(n)fire('keydown',n===1?'ArrowRight':'ArrowLeft');
  };
  const jump=()=>{fire('keydown','Space');fire('keyup','Space');};
  const reachable=(q,ground)=>{
   if(q===ground||q.broken>0||q.y>=ground.y-7)return false;
   const dy=ground.y-q.y,h=hero(),apex=h.jump*h.jump/(2*P.gravity);
   const bar=apex+(h.doubleJump?h.doubleJump*h.doubleJump/(2*P.gravity)*.83:0);
   const dx=Math.max(0,q.x-ground.x-ground.w,ground.x-q.x-q.w);
   return dy<bar-4&&dx<Math.max(55,h.speed*.55);
  };
  const select=ground=>{
   const qs=platforms.filter(q=>reachable(q,ground));
   qs.sort((a,b)=>b.y-a.y || (a.id.startsWith('p')?-1:1)-(b.id.startsWith('p')?-1:1) ||
    Math.abs(center(a)-p.x)-Math.abs(center(b)-p.x));
   return (variant<3?qs.find(q=>q.id.startsWith('p')||q.id.startsWith('routeAssist')):null)??qs[0]??null;
  };
  const steer=(target,deadband=6)=>{
   // Anticipate friction instead of overshooting a narrow landing edge.
   const drift=p.vx*Math.abs(p.vx)/(2*P.brake*(hero().accelScale||1));
   const diff=target-(p.x+drift*.9);
   setDir(Math.abs(diff)<=deadband?0:Math.sign(diff));
  };
  const pickSide=(q,enemy)=>{
   const [l,r]=safeBox(q);
   const candidates=[l,r];
   candidates.sort((x,y)=>{
    const a=Math.abs(x-enemy.x),b=Math.abs(y-enemy.x);
    return Math.abs(a-b)>10?b-a:(steeringVariant===1?x-y:y-x);
   });
   return candidates[0];
  };
  const boss=enemies.find(e=>e.boss);
  if(boss)goalHp=boss.hp;
  let ticks=0, reason=null;
  try{
   for(;ticks<seconds*120;ticks++){
    if(!['playing','dying'].includes(mode))break;
    if(mode==='dying'){
     setDir(0);
     if(heartsLost!==lastHurt){
      mark('damage',{from:lastHurt,to:heartsLost,reason:deathAnim?.reason??'unknown',kind:deathAnim?.kind??'unknown',
       x:+p.x.toFixed(1),y:+p.y.toFixed(1),ground:p.ground?.id??null, nearby:enemies.filter(e=>!e.dead&&Math.abs(e.feet-p.y)<115&&Math.abs(e.x-p.x)<100).map(e=>({id:e.id,x:+e.x.toFixed(1),feet:e.feet,boss:!!e.boss}))});
      out.damage.push(out.events.at(-1));lastHurt=heartsLost;
     }
     const beforeMode=mode;stepDeath(d);
     if(beforeMode!==mode)mark('death-transition',{mode});
     continue;
    }
    if(heartsLost!==lastHurt){
     mark('damage',{from:lastHurt,to:heartsLost,reason:deathAnim?.msg??deathAnim?.kind??'unknown',ground:p.ground?.id??null});
     out.damage.push(out.events.at(-1));lastHurt=heartsLost;
    }
    if(boss&&goalHp!==boss.hp){
     mark('boss-hit',{from:goalHp,to:boss.hp});
     out.bossHits+=goalHp-boss.hp;goalHp=boss.hp;
    }
    out.highest=Math.max(out.highest,(base-p.y)/10);
    if(p.y<lastLastY-19){lastLastY=p.y;stallAt=elapsed;}
    if(p.ground&&previousGround!==p.ground){
     const q=p.ground;
     mark('land',{id:q.id,x:+p.x.toFixed(1),y:q.y});out.landings.push(out.events.at(-1));
     dest=null;aimSince=elapsed;replan=0;
    }
    previousGround=p.ground;
    if(p.stun>0){setDir(0);step(d);continue;}
    const ground=p.ground;
    if(ground){
     if(ground===goal && (!boss||boss.dead)){steer(center(goal),4);step(d);continue;}
     if(!dest || dest.broken>0 || dest===ground&&ground!==goal || dest.y>ground.y+1){
      dest=ground===goal?goal:select(ground);aimSince=elapsed;replan++;
     }
     if(!dest){
      const higher=platforms.filter(q=>q.y<ground.y).sort((a,b)=>b.y-a.y).slice(0,5);
      if(elapsed-stallAt>12){
       reason='no-reachable-next-target';
       out.warnings.push({ground:ground.id,y:ground.y,x:p.x,candidates:higher.map(q=>({id:q.id,y:q.y,x:q.x,w:q.w,broken:q.broken}))});
       break;
      }
      setDir(0);step(d);continue;
     }
     const foe=enemies.find(e=>!e.dead&&e.plat===dest),[l,r]=safeBox(ground);
     const want=foe ? pickSide(dest,foe):center(dest);
     let targetStart=clampTo(want,l,r);
     if(variant>=5&&foe&&ground!==goal){
      // Brake at an offset from the guard before crossing its body height.
      // Using actual steering to reach this launch point avoids a forced checkpoint.
      const candidates=[l,r,p.x].filter(x=>x>=l&&x<=r);
      candidates.sort((a,b)=>Math.abs(b-foe.x)-Math.abs(a-foe.x));
      targetStart=candidates[0]??targetStart;
      if(Math.abs(targetStart-foe.x)>43&&(Math.abs(p.vx)>42||Math.abs(p.x-targetStart)>10)&&elapsed-aimSince<1.6){
       steer(targetStart,7);step(d);continue;
      }
     }
     const threatened=enemies.some(e=>!e.dead&&e.plat===ground&&Math.abs(e.x-p.x)<62);
     const tooFar=Math.abs(want-p.x)>64&&Math.abs(targetStart-p.x)>14;
     if(tooFar && !threatened && elapsed-aimSince<1.45 && ground!==goal){
      steer(targetStart,7);step(d);continue;
     }
     jumpFrom=ground.y;sentSecond=false;
     if(ground===goal&&boss&&!boss.dead)bossActionAt=elapsed;
     mark('jump',{from:ground.id,to:dest.id,gap:ground.y-dest.y,x:+p.x.toFixed(1)});
     jump();
    }
    if(dest){
     const [l,r]=safeBox(dest), foe=enemies.find(e=>!e.dead&&e.plat===dest);
     let want=center(dest);
     if(foe){
      const top=foe.feet-(foe.boss?57:43);
      const double=hero().doubleJump&&!sentSecond;
      const apex=p.y-Math.pow(Math.min(0,p.vy),2)/(2*P.gravity);
      const clearForStomp=p.y<top-4 || apex<top-12 && p.y<dest.y-20;
      if(clearForStomp&&!foe.hitTimer || foe.boss&&p.y<top+7) {
       want=clampTo(foe.x+foe.speed*foe.dir*.065,l-1,r+1);
      }else{
       want=pickSide(dest,foe);
      }
      if(double&&p.y>=top-10&&p.vy>-90&&p.vy<-5 && jumpFrom-dest.y>120) {jump();sentSecond=true;mark('double-jump',{target:dest.id});}
     }
     if(!ground && hero().doubleJump&&!sentSecond&&p.vy>-55&&p.vy<-2&&p.y>dest.y-22){
      jump();sentSecond=true;mark('double-jump',{target:dest.id});
     }
     if(!ground && p.vy>0 && p.y>dest.y+15){
      const candidates=platforms.filter(q=>q.broken<=0&&q.y>=p.y-1)
       .sort((a,b)=>(a.y-p.y)+Math.max(0,Math.abs(center(a)-p.x)-a.w*.5)*2-(b.y-p.y)-Math.max(0,Math.abs(center(b)-p.x)-b.w*.5)*2);
      dest=candidates[0]??dest;
      want=center(dest);
     }
     // A jump to a lower landing can cross the body zone of a higher guard.
     // Avoid that zone unless descending from above to stomp the enemy.
     const movingY=ground?-(hero().jump-.6*P.gravity):p.vy;
     if(movingY<0){
      const timeLead=.17;
      const futureY=p.y+movingY*timeLead;
      const hazards=enemies.filter(e=>!e.dead&&!e.hitTimer&&e.feet-(e.boss?57:43)-3<=p.y&&e.feet+C.player.h+5>=futureY
        &&e.feet<=p.y+12&&Math.abs(e.x-(p.x+p.vx*.11))<58);
      const hazard=hazards.sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
      if(hazard){
       const margin=variant>=5?68:53,left=hazard.x-margin,right=hazard.x+margin;
       const away=p.x<hazard.x?left:right;
       want=clampTo(away,18,W-18);
      }
     }
     steer(want,foe?3:7);
    }
    step(d);
    if(elapsed-stallAt>18 && elapsed-bossActionAt>7){
     reason='no-height-gain';out.warnings.push({ground:p.ground?.id??null,target:dest?.id??null,x:p.x,y:p.y,
      checkpoint:checkpoint?.q?.id??null,bossHp:boss?.hp??null});break;
    }
   }
  } finally {setDir(0);}
  if(heartsLost!==lastHurt){
   mark('damage',{from:lastHurt,to:heartsLost,reason:deathAnim?.msg??deathAnim?.kind??'unknown',ground:p.ground?.id??null});
   out.damage.push(out.events.at(-1));
  }
  if(boss&&goalHp!==boss.hp){mark('boss-hit',{from:goalHp,to:boss.hp});out.bossHits+=goalHp-boss.hp;}
  out.highest=+Math.max(out.highest,(base-p.y)/10).toFixed(2);
  out.finish={mode,won:mode==='won',reason:reason??(ticks>=seconds*120?'time-limit':null),gameSeconds:+elapsed.toFixed(2),ticks,
   hearts,heartsLost,x:+p.x.toFixed(1),y:+p.y.toFixed(1),ground:p.ground?.id??null,target:dest?.id??null,bossHp:boss?.hp??null,
   goal:goal.id,checkpoint:checkpoint?.q?.id??null};
  return out;
 }
};
`;
const source=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(source.split(anchor).length,2,'Unrecognized engine; inspect test hook anchor');
const html=source.replace(anchor,injection+anchor);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html',target=path.resolve(root,rel);
 if(!target.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(rel==='index.html'){res.writeHead(200,{'Content-Type':mime['.html']});return res.end(html);}
 fs.readFile(target,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'}).end(b);});
});
async function touchSections(ctx,p,output){
 const canvas=await p.locator('#world').boundingBox();
 assert(canvas&&canvas.width/canvas.height<.8);
 const cdp=await ctx.newCDPSession(p), landed=[];
 const event=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
 const xy=(x,y)=>[{x:Math.round(x),y:Math.round(y),id:1}];
 for(const id of ['p0','p1','p2']){
  const start=await p.evaluate(id=>{
   const s=PrinceGame.inspect();return {x:s.p.x,y:s.p.y,ground:s.p.ground,platform:s.platforms.find(q=>q.id===id),heartsLost:s.stats.heartsLost};
  },id);
  assert(start.ground&&start.platform);
  const aim=start.platform.x+start.platform.w*.5;
  const x=canvas.x+canvas.width*.5,y=canvas.y+canvas.height*.7;
  await event('touchStart',xy(x,y));
  try{
   // Up swipe queues the jump, then a diagonal continuation steers this same touch.
   await event('touchMove',xy(x,y-47));
   await event('touchMove',xy(x+(aim-start.x)/1.22*canvas.width/384,y-51));
   await p.waitForFunction(id=>PrinceGame.inspect().p.ground===id,id,{timeout:4600});
  } finally {await event('touchEnd',[]);}
  const end=await p.evaluate(()=>{const s=PrinceGame.inspect();return {ground:s.p.ground,x:s.p.x,y:s.p.y,heartsLost:s.stats.heartsLost};});
  assert.equal(end.ground,id);assert.equal(end.heartsLost,start.heartsLost);
  landed.push({from:start.ground,to:id,heightGain:start.y-end.y,fromX:+start.x.toFixed(1),toX:+end.x.toFixed(1),damage:end.heartsLost});
 }
 await p.touchscreen.tap(canvas.x+canvas.width*.52,canvas.y+canvas.height*.6);
 const floorY=await p.evaluate(()=>PrinceGame.inspect().platforms.find(q=>q.id==='p2').y);
 await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-18,floorY,{timeout:4000});
 const report={mode:'Chromium mobile emulation, native-CDP touch drag/swipe and Playwright tap',tower:'1-1',landed,plainTapJump:true,scope:'three successive platform jumps, not a full touch ascent'};
 if(output){fs.writeFileSync(path.join(output,'qa-campaign-continuous-mobile-touch.json'),JSON.stringify(report,null,2));await p.screenshot({path:path.join(output,'qa-campaign-continuous-mobile-touch.png')});}
 return report;
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 const ctx=await browser.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
 const errors=[],missing=[],runs=[];const began=Date.now();
 try{
  const p=await ctx.newPage();
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&r.url().includes('/v1.1/'))missing.push(r.url());});
  await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
  await p.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:20000});
  const seed=await p.evaluate(()=>JSON.parse(localStorage.getItem('principe-encantado-v1')));
  assert(seed.bestTime.every(x=>x===null),'Must begin at a clean slot');
  await p.getByRole('button',{name:'Configurações',exact:true}).click();
  for(const id of ['mute','music'])await p.locator('[data-action='+id+']').click();
  await p.locator('[data-action=home]:visible').first().click();
  await p.waitForFunction(()=>PrinceHall.inspect()?.status==='modular');
  await p.locator('.hall-v11-enter').click();
  for(let i=0;i<floorCount;i++){
   const id=Math.floor(i/3)+1+'-'+(i%3+1);
   const cut=p.locator('[data-action=filmSkip]');
   for(let cuts=0;cuts<2;cuts++){
    await Promise.race([cut.waitFor({state:'visible',timeout:9000}),p.waitForFunction(()=>PrinceGame.mode==='playing',{},{timeout:9000})]);
    if(await cut.isVisible())await cut.click();
    else break;
   }
   await p.waitForFunction(i=>PrinceGame.mode==='playing'&&PrinceGame.tower.id===i&&PrinceGame.inspect().p.ground==='base',id,{timeout:9000})
    .catch(async e=>{console.error('Failed to reach real spawn',id,await p.evaluate(()=>({mode:PrinceGame.mode,id:PrinceGame.tower.id,ground:PrinceGame.inspect().p.ground,screen:document.querySelector('#overlay').dataset.view})));throw e;});
   if(touchSample){
    const report=await touchSections(ctx,p,output);
    assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
    console.log(JSON.stringify(report));return;
   }
   let run=null;
   for(let variant=0;variant<retries;variant++){
    run=await p.evaluate(cfg=>PrinceContinuousQA.climb(cfg),{seconds:duration,variant});
    runs.push({...run,attempt:variant+1});
    console.log(JSON.stringify({tower:run.id,attempt:variant+1,highest:run.highest,landingCount:run.landings.length,bossHits:run.bossHits,damage:run.damage,
     warnings:run.warnings,lastMoves:run.events.slice(-8),finish:run.finish}));
    if(run.finish.won)break;
    if(variant+1>=retries)break;
    if(await p.locator('[data-action=restart]:visible').count())await p.locator('[data-action=restart]:visible').first().click();
    else {
     const state=await p.evaluate(()=>PrinceGame.mode);
     if(state!=='playing')break;
     await p.keyboard.press('KeyR');
    }
    await p.waitForFunction(i=>PrinceGame.mode==='playing'&&PrinceGame.tower.id===i&&PrinceGame.inspect().p.ground==='base',id,{timeout:9000});
   }
   if(!run?.finish.won)break;
   if(i+1===floorCount)break;
   await p.locator('[data-action='+(i%3===2?'worldfilm':'nextTower')+']').click();
  }
  const save=await p.evaluate(()=>JSON.parse(localStorage.getItem('principe-encantado-v1')));
  const wins=save.bestTime.filter(x=>x!==null).length;
  assert.equal(wins,runs.filter(r=>r.finish.won).length,'Unexpected save result count');
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  const report={won:wins,attempted:runs.length,requested:floorCount,worlds:save.completedWorlds,
   runtimeSeconds:+((Date.now()-began)/1000).toFixed(2),mode:mobile?'mobile-emulated-keyboard':'desktop-keyboard',runs};
  if(output){fs.writeFileSync(path.join(output,'qa-campaign-continuous-'+label+'.json'),JSON.stringify(report,null,2));
   await p.screenshot({path:path.join(output,'qa-campaign-continuous-'+label+'.png')});}
  console.log(JSON.stringify({won:wins,attempted:runs.length,requested:floorCount,worlds:save.completedWorlds,mode:report.mode}));
  if(wins!==floorCount)process.exitCode=2;
 }finally{await ctx.close();await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
