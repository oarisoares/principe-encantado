/* Local test fixture only positions a hero and ordinary mage; all time and hits use the real engine. */
'use strict';
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),output=process.env.QA_SCREENSHOT_DIR;
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.wav':'audio/wav','.webmanifest':'application/manifest+json'};
const anchor='window.PrinceGame={start,startCustom';
const hook=`
window.mageQaFixture=()=>{
 const e=enemies.find(a=>!a.boss&&a.kind==='mago'&&a.plat.w>=98&&a.plat.type!=='moving');
 if(!e)throw Error('Test tower missing suitable mage platform');
 const q=e.plat,dir=q.x+q.w/2<192?1:-1;
 e.x=dir===1?q.x+17:q.x+q.w-17;e.speed=0;e.dir=-dir;
 const x=clamp(e.x+dir*76,15,W-15);if(Math.abs(x-e.x)<61)throw Error('Bad fixture range');
 Object.assign(p,{x,y:q.y,vx:0,vy:0,ground:q,invul:0,stun:0});
 cam=clamp(q.y-H*.59,0,currentTower.height-H);
 return {x,pY:q.y,mageX:e.x,expectedDir:dir};
};
`;
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html');
 if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(file,(e,b)=>{if(e)return res.writeHead(404).end();if(path.basename(file)==='index.html'){const s=b.toString();A.equal(s.split(anchor).length,2);b=s.replace(anchor,hook+anchor);}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(b);});
});
const origin=()=> 'http://127.0.0.1:'+server.address().port;
const stats=p=>p.evaluate(()=>PrinceGame.inspect());
const war=()=>window.PrinceGame.inspect().enemies.find(e=>!e.boss&&e.kind==='mago'&&e.magicCharge>0);
const projectile=()=>window.PrinceGame.inspect().spells.find(e=>e.ordinary===true);
async function fixture(b,mobile){
 const {defaultBrowserType,...phone}=devices['iPhone 15'];
 const c=await b.newContext(mobile?{...phone,serviceWorkers:'block'}:{viewport:{width:1280,height:800},serviceWorkers:'block'});
 const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto(origin()+'/');await p.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
 await p.locator('.hall-v11-enter').click();await p.locator('[data-action=filmSkip]').click();
 await p.waitForFunction(()=>PrinceGame.mode==='playing');
 await p.evaluate(()=>{PrinceGame.setMusic(false);PrinceGame.setSound(false);PrinceGame.setHeartCapacity(2);});
 return {c,p,err};
}
async function place(p,i,hero){
 return p.evaluate(({i,hero})=>{const G=PrinceGame;G.setHero(hero,'real');G.start(i);G.setMode('paused');const s=mageQaFixture();G.resume();return s;},{i,hero});
}
async function phase(p,prepared,mobile,what){
 const warning=await p.waitForFunction(war,{},{timeout:5600}).then(v=>v.jsonValue());
 A.ok(warning.magicCharge>=.50&&warning.magicCharge<=1.01,'warning before release');
 A.equal((await stats(p)).spells.filter(e=>e.ordinary).length,0,'no projectile during wind-up');
 if(what==='dodge'){
  await p.waitForFunction(()=>PrinceGame.inspect().enemies.some(e=>!e.boss&&e.kind==='mago'&&e.magicCharge>0&&e.magicCharge<.33),{},{timeout:1600});
  if(mobile){const box=await p.locator('#world').boundingBox();await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.5);}
  else await p.keyboard.press('Space');
  if(process.env.MAGE_EXPECT_LEGACY==='1'){
   await p.waitForFunction(({y})=>{const s=PrinceGame.inspect();return s.p.y<y-93&&s.enemies.every(e=>!e.magicCharge)&&s.spells.every(e=>!e.ordinary);},{y:prepared.pY},{timeout:2400});
   console.log('Baseline reproduced: charge cancelled during genuine jump');
   return null;
  }
  await p.waitForFunction(({y})=>{const s=PrinceGame.inspect();return s.p.y<y-93&&s.enemies.some(e=>!e.boss&&e.kind==='mago'&&e.magicCharge>0);},{y:prepared.pY},{timeout:2400});
 }
 const released=await p.waitForFunction(projectile,{},{timeout:2600}).then(v=>v.jsonValue());
 A.equal(Math.sign(released.vx),prepared.expectedDir);A.ok(Math.abs(released.vx)>95&&Math.abs(released.vx)<130);
 A.ok(released.r>3&&released.r<15,'distinct smaller projectile');
 if(process.env.MAGE_EXPECT_LEGACY!=='1'){
  A.equal(prepared.expectedDir*(released.endX-prepared.mageX)-19,120,'exactly twice the width of a common mage');
  A.ok((released.endX-released.x)*prepared.expectedDir<=120,'projectile never passed its endpoint');
 }
 return released;
}
async function test(b,mobile){
 const {c,p,err}=await fixture(b,mobile);
 try{
  if(!mobile&&process.env.MAGE_EXPECT_LEGACY!=='1'){
   const far=await p.evaluate(()=>{PrinceGame.setHero('coelho','real');PrinceGame.start(3);return PrinceGame.inspect();});
   A.ok(far.enemies.some(e=>!e.boss&&e.kind==='mago'));A.equal(far.p.ground,'base');
   await p.waitForTimeout(2250);const st=await stats(p);
   A.ok(st.enemies.every(e=>!e.magicCharge));A.equal(st.spells.filter(e=>e.ordinary).length,0);
   const initial=await place(p,3,'coelho'),hit=await phase(p,initial,mobile,'hit');
   await p.waitForFunction(()=>PrinceGame.inspect().death?.kind==='magic',{},{timeout:1600});
   const hitState=await stats(p);A.match(hitState.death.reason,/mago\b/i);A.equal(hitState.stats.heartsLost,1);A.equal(hitState.hearts,hitState.maxHearts-1);
   await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.inspect().p.ground==='base',{},{timeout:3000});
   A.equal((await stats(p)).spells.length,0,'checkpoint clears stalled projectile');
   console.log('collision + safe checkpoint',JSON.stringify({radius:hit.r,speed:Math.abs(hit.vx),heartsLost:hitState.stats.heartsLost,reason:hitState.death.reason}));
  }
  const effect=await place(p,mobile?6:3,mobile?'raposa':'coelho'),orb=await phase(p,effect,mobile,'dodge');
  if(!orb)return;
  await p.waitForFunction(()=>!PrinceGame.inspect().spells.some(m=>m.ordinary),{},{timeout:3100});
  // Stay through the common-mage cooldown: no immediate repeat or follow-up bolt.
  await p.waitForTimeout(530);
  const after=await stats(p);A.equal(after.spells.filter(m=>m.ordinary).length,0);
  A.equal(after.stats.heartsLost,0,'jump evaded projectile');A.deepEqual(err,[]);
  if(output)await p.screenshot({path:path.join(output,'mage-commitment-'+(mobile?'mobile':'desktop')+'.png')});
  console.log(mobile?'emulated touch dodge':'keyboard dodge',JSON.stringify({tower:after.tower,speed:Math.abs(orb.vx),radius:orb.r,direction:Math.sign(orb.vx),range:120,warped:false,shotAfterJump:true}));
 }finally{await c.close();}
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const mobile=process.env.MAGE_QA_ENGINE==='webkit';
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{if(!mobile)await test(b,false);await test(b,true);}finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
