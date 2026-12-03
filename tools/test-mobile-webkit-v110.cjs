/* Playwright WebKit desktop engine in an iPhone viewport. Not Safari on real hardware. */
'use strict';
const {webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),out=process.env.QA_SCREENSHOT_DIR;
const key='principe-encantado-v1',rk='principe-infinite-v1';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.mp3':'audio/mpeg','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const mediaTraffic=[];
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html');
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>{
  if(e)return res.writeHead(404).end();
  const headers={'Content-Type':mime[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Content-Length':b.length};
  const match=path.extname(f)==='.mp3'&&/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
  if(!match){if(path.extname(f)==='.mp3')mediaTraffic.push({status:200,range:null});return res.writeHead(200,headers).end(b);}
  const start=Number(match[1]),end=Math.min(b.length-1,match[2]?Number(match[2]):b.length-1);
  if(start>end)return res.writeHead(416,{'Content-Range':'bytes */'+b.length}).end();
  mediaTraffic.push({status:206,range:req.headers.range});
  return res.writeHead(206,{...headers,'Content-Length':end-start+1,'Content-Range':'bytes '+start+'-'+end+'/'+b.length}).end(b.subarray(start,end+1));
 });
});
const origin=()=> 'http://127.0.0.1:'+server.address().port;
const adopted={version:16,coins:17,bestTime:[75],bestGems:[1],lastTower:1,unlockedTower:1,animal:'sapo',skin:'real',intro:true,sound:false,music:false,narration:true,pad:false};
const src={...adopted,coins:356,gemBonus:22,royalProfile:{name:'Validação',title:'Explorador Real'}};
const rank={height:128,coins:11,byForm:{sapo:{height:128,coins:11,runs:2}}};
const tap=(p,id)=>p.locator('[data-action="'+id+'"]:visible').first().tap();
const hall=p=>p.waitForFunction(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular',{},{timeout:24000,polling:80});
const raw=(p,k)=>p.evaluate(k=>localStorage.getItem(k),k);
const current=p=>p.evaluate(()=>PrinceGame.inspect());
async function fixture(b,save,record){
 const {defaultBrowserType,...device}=devices['iPhone 15'];
 const c=await b.newContext(device),p=await c.newPage(),errors=[],bad=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)bad.push(r.url()); if(/narration-pt-br\.mp3/.test(r.url()))requests.push(r.status());});
 await c.addInitScript(({key,rk,save,record})=>{
  if(!sessionStorage.getItem('webkit-mobile-qa')){localStorage.setItem(key,JSON.stringify(save));if(record)localStorage.setItem(rk,JSON.stringify(record));sessionStorage.setItem('webkit-mobile-qa','1');}
  const AudioCtor=window.Audio;window.qaAudio=[];window.Audio=function(...xs){const a=new AudioCtor(...xs);window.qaAudio.push(a);return a;};window.Audio.prototype=AudioCtor.prototype;
  let hide=false;Object.defineProperty(document,'hidden',{get:()=>hide,configurable:true});
  window.qaHidden=value=>{hide=value;document.dispatchEvent(new Event('visibilitychange'));};
  window.qaInput=[];document.addEventListener('pointerdown',e=>window.qaInput.push([e.target.id,e.pointerType]),true);
 },{key,rk,save,record});
 await p.goto(origin()+'/');await hall(p);
 return {p,c,errors,bad,requests};
}
async function backup(p,alreadyOpen=false){
 if(!alreadyOpen)await p.locator('.hall-footer [data-action=install]').tap();
 await p.locator('#installDialog').waitFor({state:'visible'});
 await p.locator('.install-backup summary').tap();await p.locator('#installSaveField').waitFor({state:'visible'});
}
async function game(p,requests){
 const sw=await p.evaluate(()=>({secure:isSecureContext,api:!!navigator.serviceWorker,version:navigator.userAgent}));
 A.equal(sw.secure,true);A.equal(sw.api,true);
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:12000,polling:100});
 const manifest=await p.evaluate(async()=>{const m=await(await fetch('manifest.webmanifest')).json();return {standalone:m.display,scope:(await navigator.serviceWorker.getRegistration()).scope,cache:await caches.keys()};});
 A.deepEqual(manifest,{standalone:'standalone',scope:origin()+'/',cache:[]});
 await tap(p,'settings');await tap(p,'full');
 await p.locator('#installDialog').waitFor({state:'visible'});
 const guide=await p.locator('#installInstructions').innerText();A.match(guide,/Safari/);A.match(guide,/Tela de Início/);
 A.equal(await p.evaluate(()=>Boolean(document.fullscreenElement||document.webkitFullscreenElement)),false);
 await backup(p,true);await p.locator('#installExport').tap();
 const backupRaw=await p.locator('#installSaveField').inputValue();A.equal(JSON.parse(backupRaw).save.coins,356);
 await p.locator('#installClose').tap();await p.locator('#installDialog').waitFor({state:'hidden'});
 await tap(p,'home');
 // Resume the save at 1-2, not at the prologue. Play and measure the actual packaged Afonso clip.
 await p.locator('.hall-v11-enter').tap();await p.locator('#filmSubtitle').waitFor({state:'visible'});
 A.equal(await p.locator('.film-card .kicker').textContent(),'FILME · '+await p.evaluate(()=>PrinceCinema.films.bridge0.title));
 const media=()=>p.evaluate(()=>{const a=qaAudio.findLast(x=>x.src===PrinceCinema.narrationSource);return a?{state:PrinceCinema.voiceState,t:a.currentTime,duration:a.duration,paused:a.paused,error:a.error?.code||null}:null;});
 try{await p.waitForFunction(()=>{const a=qaAudio.findLast(x=>x.src===PrinceCinema.narrationSource);return !!a&&!a.paused&&a.currentTime>29.74;},{},{timeout:10500,polling:75});}catch(e){throw Error('WebKit narration not verified: '+JSON.stringify({media:await media(),requests}));}
 const a=await media();A.ok(a.t>=29.74&&a.t<31&&a.duration>143.74&&a.duration<144.05&&!a.error,JSON.stringify(a));
 await p.evaluate(()=>window.qaHidden(true));await p.getByRole('button',{name:'Continuar',exact:true}).waitFor({state:'visible'});
 const stop=await media();await p.waitForTimeout(500);
 A.ok((await media()).paused);A.ok(Math.abs((await media()).t-stop.t)<.09);
 await p.evaluate(()=>window.qaHidden(false));A.ok((await media()).paused);
 await p.locator('#filmPause').tap();await p.waitForFunction(()=>qaAudio.some(a=>a.src===PrinceCinema.narrationSource&&!a.paused));
 await tap(p,'filmSkip');await p.waitForFunction(()=>PrinceGame.mode==='playing'&&PrinceGame.inspect().p.ground==='base');
 A.equal((await current(p)).tower,'1-2');
 const b=await p.locator('#world').boundingBox(),g=await current(p);
 await p.touchscreen.tap(b.x+b.width*.5,b.y+b.height*.53);
 await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-20,g.p.y,{timeout:3400});
 await p.waitForFunction(()=>PrinceGame.inspect().p.ground==='base');
 await p.locator('#pauseBtn').tap();await tap(p,'pad');await tap(p,'resume');
 const padState=await current(p);
 await p.touchscreen.tap(b.x+b.width*.5,b.y+b.height*.53);
 await p.waitForTimeout(220);A.equal((await current(p)).p.y,padState.p.y,'canvas tap must not jump when button controls are on');
 await p.locator('#padJump').tap();await p.waitForFunction(y=>PrinceGame.inspect().p.y<y-20,padState.p.y,{timeout:3400});
 const portrait=p.viewportSize(),screens=[];
 await p.waitForFunction(()=>PrinceGame.inspect().p.ground==='base');
 for(const [name,viewport] of Array.from({length:3},()=>[['landscape',{width:portrait.height,height:portrait.width}],['portrait',portrait]]).flat()){
  await p.setViewportSize(viewport);
  await p.waitForFunction(v=>Math.abs(window.innerWidth-v.width)<3,{width:viewport.width},{timeout:5000,polling:80});
  const layout=await p.evaluate(()=>{const c=document.querySelector('#world').getBoundingClientRect(),j=document.querySelector('#padJump').getBoundingClientRect();return {w:c.width,h:c.height,left:c.left,right:c.right,top:c.top,bottom:c.bottom,pad:[j.top,j.bottom,j.left,j.right],viewport:[innerWidth,innerHeight],vv:[visualViewport?.width,visualViewport?.height],css:getComputedStyle(document.documentElement).getPropertyValue('--app-h')};});
  A.ok(layout.w/layout.h<.81&&layout.h>220,'tower remains vertical in '+name+': '+JSON.stringify(layout));
  A.ok(layout.left>=-1&&layout.top>=-1&&layout.right<=layout.viewport[0]+1&&layout.bottom<=layout.viewport[1]+1,'tower must fit '+name+': '+JSON.stringify(layout));
  A.ok(layout.pad[0]>=0&&layout.pad[1]<=layout.viewport[1]+1&&layout.pad[2]>=0&&layout.pad[3]<=layout.viewport[0]+1,'touch control must fit '+name+': '+JSON.stringify(layout));
  screens.push({name,viewport:layout.viewport,tower:[layout.w,layout.h],jumpBottom:layout.pad[1]});
 }
 const pointers=await p.evaluate(()=>qaInput.filter(([id])=>id==='world'||id==='padJump'));
 A.ok(pointers.some(([id,kind])=>id==='world'&&kind==='touch'),JSON.stringify(pointers));
 A.ok(mediaTraffic.some(x=>x.status===206),JSON.stringify(mediaTraffic));
 if(out)await p.screenshot({path:path.join(out,'qa-prince-webkit-mobile.png')});
 console.log('WebKit mobile UI',JSON.stringify({sw,manifest,canonicalBridge:a,pointers,screens,trackResponses:requests,mediaTraffic}));
 return backupRaw;
}
async function restore(b,back){
 const {c,p,errors,bad}=await fixture(b,adopted,null);
 try{
  const before=await raw(p,key);
  await backup(p);await p.locator('#installSaveField').fill(back);
  p.once('dialog',d=>d.dismiss());await p.locator('#installImport').tap();
  A.equal(await raw(p,key),before);
  p.once('dialog',d=>d.accept());await Promise.all([p.waitForEvent('load'),p.locator('#installImport').tap()]);
  await hall(p);
  A.equal(await raw(p,key+'-before-import'),before);
  const after=JSON.parse(await raw(p,key));A.equal(after.coins,356);A.equal(after.gemBonus,22);A.equal(after.royalProfile.name,'Validação');
  A.equal(await p.evaluate(()=>PrinceInfinite.record('sapo').height),128);
  await p.reload();await hall(p);A.deepEqual(JSON.parse(await raw(p,key)),after);
  A.deepEqual(errors,[]);A.deepEqual(bad,[]);
  console.log('WebKit mobile save: dismissal preserved prior data; confirmed import restored save and ranking, prior backup exact, persisted after reload.');
 }finally{await c.close();}
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await webkit.launch({headless:true});
 try{
  const {p,c,errors,bad,requests}=await fixture(b,src,rank);
  let back;try{back=await game(p,requests);A.deepEqual(errors,[]);A.deepEqual(bad,[]);}finally{await c.close();}
  await restore(b,back);
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
