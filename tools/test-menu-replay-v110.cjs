/* Regression coverage for replay routing and input mode. No live profile or production data. */
'use strict';
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.wav':'audio/wav','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html');
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(b));
});
const base={version:16,coins:42,bestTime:[24,40,90,60],bestGems:[3,2,1,1],completedWorlds:['castle'],unlockedTower:4,lastTower:4,animal:'coelho',ownedSkins:['real'],skin:'real',intro:true,sound:false,music:false,narration:false,pad:false};
const complete={...base,bestTime:Array.from({length:15},()=>91),bestGems:Array.from({length:15},()=>1),completedWorlds:['castle','desert','forest','celestial','shadow'],unlockedTower:14,lastTower:14,animal:'bruxa'};
const key='principe-encantado-v1';
const view=(p,v)=>p.locator('#overlay[data-view="'+v+'"]').waitFor({state:'visible',timeout:3500});
const action=(p,id)=>p.locator('[data-action="'+id+'"]:visible').first();
const pick=(p,id)=>action(p,id).click();
const snapshot=p=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
const tower=p=>p.evaluate(()=>[PrinceGame.tower.id,PrinceGame.animal,PrinceGame.skin]);
const ground=p=>p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.inspect().p.ground!==null,{},{timeout:5500});
const state=p=>p.evaluate(()=>{const s=PrinceGame.inspect();return {x:s.p.x,y:s.p.y,ground:s.p.ground};});
async function quick(p,id){const nav=p.locator('.v11-quick');if(await nav.getAttribute('open')===null)await nav.locator('summary').click();await nav.locator('[data-action="'+id+'"]').click();}
async function fixture(browser,data,mobile){
 const c=await browser.newContext(mobile?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
 await c.addInitScript(({key,data})=>{if(!sessionStorage.getItem('replay-test')){localStorage.setItem(key,JSON.stringify(data));sessionStorage.setItem('replay-test','YES');}},{key,data});
 const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
 await p.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
 return {c,p,err};
}
async function canonicalReplay(b){const {c,p,err}=await fixture(b, base,false);
 try{
  await quick(p,'map');await view(p,'map');A.equal(await p.locator('#worldPageLabel').textContent(),'2 / 5');
  await p.keyboard.press('ArrowLeft');A.equal(await p.locator('#worldPageLabel').textContent(),'1 / 5');
  A.equal(await p.locator('.world-panel[inert]').count(),4);
  await pick(p,'tower:1');await view(p,'phaseDetail');A.equal(await action(p,'phasePlay:1').textContent(),'Jogar novamente');
  const before=await snapshot(p);
  await pick(p,'phasePlay:1');await view(p,'film');
  A.equal((await p.locator('.film-card .kicker').textContent()).replace('FILME · ',''),await p.evaluate(()=>PrinceCinema.films.bridge0.title));
  await pick(p,'filmSkip');await ground(p);A.deepEqual(await tower(p),['1-2','sapo','real']);
  await p.locator('#pauseBtn').click();await pick(p,'restart');await ground(p);
  A.deepEqual(await tower(p),['1-2','sapo','real']);
  for(const field of ['bestTime','bestGems','unlockedTower','lastTower','animal','coins','completedWorlds'])A.deepEqual((await snapshot(p))[field],before[field],field);
  A.deepEqual(err,[]);console.log('canonical replay 1-2: exact bridge0/sapo, restart same tower, campaign cursor independently remains 2-2');
 }finally{await c.close();}}
async function menuNavigation(b){const {c,p,err}=await fixture(b,complete,false);
 try{
  await quick(p,'profile');const prev=await snapshot(p);
  await p.locator('#royalName').fill('');await p.locator('#royalName').press('KeyM');await p.locator('#royalName').press('KeyN');await p.locator('#royalName').press('KeyF');
  const now=await snapshot(p);
  A.equal(now.sound,prev.sound,'typing M in profile changed global effects');
  A.equal(now.music,prev.music,'typing N in profile changed global music');
  A.equal(await p.evaluate(()=>!!document.fullscreenElement),false,'typing F in profile entered fullscreen');
  await pick(p,'home');await pick(p,'settings');await pick(p,'help');await view(p,'help');
  await p.getByRole('button',{name:'Voltar',exact:true}).click();await view(p,'settings');
  A.equal(await p.evaluate(()=>document.activeElement.dataset.action),'help');
  await pick(p,'help');await p.keyboard.press('Escape');await view(p,'settings');
  await p.keyboard.press('Escape');await p.waitForFunction(()=>document.querySelector('#overlay').dataset.view==='home');
  A.equal(await p.evaluate(()=>document.activeElement.dataset.action),'settings');
  await quick(p,'freeMap');await pick(p,'world:0');await pick(p,'tower:0');await pick(p,'phasePlay:0');
  await pick(p,'phaseform:raposa');await view(p,'freeSkin');
  await p.keyboard.press('Escape');await view(p,'phaseChoice');
  A.equal(await p.evaluate(()=>document.activeElement.dataset.action),'phaseform:raposa');
  await p.keyboard.press('Escape');await view(p,'phaseDetail');
  A.equal(await p.evaluate(()=>document.activeElement.dataset.action),'phasePlay:0');
  await p.keyboard.press('Escape');await view(p,'map');
  A.equal(await p.evaluate(()=>document.activeElement.dataset.action),'tower:0');
  A.equal(await p.locator('#worldPageLabel').textContent(),'1 / 5');
  A.deepEqual(err,[]);console.log('profile typing M/N/F and 5 direct/back Escape navigation steps preserve context and focus');
 }finally{await c.close();}}
async function input(b){const {c,p,err}=await fixture(b,base,true);
 try{
  await pick(p,'settings');await pick(p,'pad');
  const pad=p.getByRole('button',{name:'Controles por botões',exact:true});A.equal(await pad.getAttribute('aria-pressed'),'true');
  await pick(p,'home');await quick(p,'play');await view(p,'film');await pick(p,'filmSkip');await ground(p);
  const box=await p.locator('#world').boundingBox(),start=await state(p);
  await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.46);
  await p.waitForTimeout(225);const idle=await state(p);A.equal(idle.y,start.y,'tap on playfield must not jump in button mode');
  const padRight=await p.locator('#padRight').boundingBox(), cdp=await c.newCDPSession(p);
  const pointer={x:padRight.x+padRight.width/2,y:padRight.y+padRight.height/2};
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pointer]});
  await p.waitForFunction(x=>PrinceGame.inspect().p.x>x+12,start.x,{timeout:4000});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await p.waitForTimeout(310);const stopped=await state(p);
  await p.waitForTimeout(140);A.ok(Math.abs((await state(p)).x-stopped.x)<1,'released direction must stop movement');
  await p.locator('#padJump').tap();await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-15,start.y,{timeout:4000});
  await ground(p);await p.locator('#pauseBtn').tap();await view(p,'pause');
  const resume=await state(p);await pick(p,'pad');A.equal((await snapshot(p)).pad,false);
  await pick(p,'resume');const before=await state(p);A.ok(Math.abs(resume.x-before.x)<1);
  await p.locator('#touchpad').waitFor({state:'hidden'});await p.touchscreen.tap(box.x+box.width*.5,box.y+box.height*.46);
  await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-15,before.y,{timeout:4000});
  A.deepEqual(err,[]);console.log('mobile touch: button mode ignores canvas, jump button works, pause switching restores gesture jump');
 }finally{await c.close();}}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{const runs=process.argv[3]==='before'?[menuNavigation]:[canonicalReplay,menuNavigation,input];for(const test of runs)await test(b);}
 finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
