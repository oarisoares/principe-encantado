const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const output=process.env.QA_SCREENSHOT_DIR;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const f=path.resolve(root,rel);
 if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(f,(e,b)=>{
  if(e){res.writeHead(404).end();return;}
  if(rel==='index.html'){
   const key='window.PrinceGame={start,startCustom,',src=b.toString('utf8');
   assert.equal(src.split(key).length,2);
   // The test changes only the player's physical location, not the pickup logic or stats.
   b=src.replace(key,"window.princeQaApproachCoin=()=>{const coin=coins.find(c=>!c.taken&&c.x>42&&c.plat&&!enemies.some(e=>e.plat===c.plat));if(!coin)throw Error('No test coin');p.ground=null;p.x=coin.x-21;p.y=coin.y+17;p.vx=0;p.vy=0;cam=clamp(coin.y-H*.65,0,currentTower.height-H);};\nwindow.princeQaApproachEnemy=()=>{const e=enemies.find(e=>!e.dead&&!e.boss);p.ground=null;p.x=e.x;p.y=e.feet-5;p.vx=p.vy=0;p.invul=0;cam=clamp(e.feet-H*.62,0,currentTower.height-H);};\n"+key);
  }
  res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(b);
 });
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
 for(const mode of ['normal','reduced','missing']){
  const c=await b.newContext({serviceWorkers:'block',reducedMotion:mode==='reduced'?'reduce':'no-preference'});
  await c.addInitScript(()=>{
   const original=CanvasRenderingContext2D.prototype.drawImage;
   window.princeQaRings=0;window.princeQaCues={impact:0,return:0};
   localStorage.setItem('principe-encantado-v1',JSON.stringify({version:16,heartUpgrades:1,sound:false,music:false,narration:false}));
   const stroke=CanvasRenderingContext2D.prototype.stroke;
   CanvasRenderingContext2D.prototype.stroke=function(...args){
    if(this.canvas.id==='world'&&this.globalAlpha>.01){if(this.strokeStyle==='#ffb89b')princeQaCues.impact++;if(this.strokeStyle==='#fff0af')princeQaCues.return++;}
    return stroke.apply(this,args);
   };
   CanvasRenderingContext2D.prototype.drawImage=function(image,...args){
    if(image?.src?.endsWith('/rewards/effects/collect/atlas.webp'))window.princeQaRings++;
    return original.call(this,image,...args);
   };
  });
  const p=await c.newPage(),errors=[],requests=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(r.url().endsWith('/rewards/effects/collect/atlas.webp'))requests.push(r.url())});
  if(mode==='missing')await p.route('**/rewards/effects/collect/atlas.webp',r=>r.fulfill({status:404,body:'negative test'}));
  await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
  await p.waitForFunction(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
  await p.locator('.hall-v11-enter').click();
  await p.locator('[data-action=filmSkip]').click({timeout:10000});
  await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.stats().coins===0);
  if(mode==='normal')await p.waitForFunction(()=>PrinceRewardEffect.ready());
  if(mode==='missing')await p.waitForEvent('response',{predicate:r=>r.status()===404&&r.url().endsWith('/rewards/effects/collect/atlas.webp'),timeout:4000}).catch(()=>{assert.equal(requests.length,1)});
  await p.evaluate(()=>princeQaApproachCoin());
  await p.waitForFunction(()=>PrinceGame.stats().coins===1);
  if(mode==='normal')await p.waitForFunction(()=>princeQaRings>0);
  const state=await p.evaluate(()=>({coins:PrinceGame.stats().coins,mapCoins:PrinceGame.stats().mapCoins,hearts:PrinceGame.stats().hearts,rings:princeQaRings}));
  assert.equal(state.coins,1);assert.equal(state.mapCoins,1);assert.equal(state.hearts,2);
  assert.equal(requests.length,mode==='reduced'?0:1);
  assert.equal(state.rings>0,mode==='normal');
  if(mode==='normal'&&output)await p.screenshot({path:path.join(output,'qa-collect-actual.png')});
  await p.evaluate(()=>princeQaApproachEnemy());
  await p.waitForFunction(()=>PrinceGame.stats().heartsLost===1);
  await p.waitForFunction(()=>PrinceGame.mode==='playing'&&!PrinceGame.inspect().p.dead);
  if(mode!=='reduced')await p.waitForFunction(()=>princeQaCues.return>0);
  const recovery=await p.evaluate(()=>({cues:princeQaCues,hearts:PrinceGame.stats().hearts,heartsLost:PrinceGame.stats().heartsLost,coins:PrinceGame.stats().coins}));
  assert.equal(recovery.hearts,1);assert.equal(recovery.heartsLost,1);assert.equal(recovery.coins,1);
  assert.equal(recovery.cues.impact>0,mode!=='reduced');assert.equal(recovery.cues.return>0,mode!=='reduced');
  if(mode==='missing')assert.equal(state.rings,0);
  assert.deepEqual(errors,[]);console.log(mode,JSON.stringify({state,recovery}));await c.close();
 }
 } finally {await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
