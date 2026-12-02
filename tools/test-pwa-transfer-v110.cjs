/* Test the installed-game backup UI through two independent, disposable browser profiles. */
'use strict';
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),key='principe-encantado-v1',rank='principe-infinite-v1';
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.wav':'audio/wav','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html');
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(b));
});
const origin=()=> 'http://127.0.0.1:'+server.address().port;
const waits=p=>p.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
const local=(p,key)=>p.evaluate(key=>localStorage.getItem(key),key);
const src={version:16,coins:872,gemBonus:1500,gemSpent:1000,record:87,bestTime:Array.from({length:15},(_,i)=>90+i),bestGems:Array.from({length:15},()=>3),completedWorlds:['castle','desert','forest','celestial','shadow'],unlockedTower:14,lastTower:14,animal:'bruxa',skin:'real',intro:true,sound:false,music:false,narration:false,
 formWardrobe:{sapo:{owned:['real','aventureiro','dourado','lunar'],equipped:'lunar',wins:[0,1]},raposa:{owned:['real','dourado'],equipped:'dourado',wins:[0]}},
 freePlay:{'raposa:dourado':{wins:[0],last:1}},royalProfile:{name:'Rainha Ari',title:'Lenda dos Reinos'},
 cinemaV110:{seen:['prologue','forestEnd','shadowEnd'],revealSeen:true},infiniteMilestones:{sapo:[100,250]},missionPins:['gems']};
const srcRank={height:515,coins:71,legacy:{height:44,coins:7,runs:0},byForm:{sapo:{height:515,coins:71,runs:3},coelho:{height:494,coins:65,runs:2}}};
const dst={version:16,coins:42,bestTime:[13],bestGems:[1],lastTower:1,unlockedTower:1,animal:'sapo',skin:'real',intro:true,sound:false,music:false,narration:false,royalProfile:{name:'Destino',title:'Explorador Real'}};
const dstRank={height:120,coins:10,byForm:{sapo:{height:120,coins:10,runs:1}}};
async function fixture(b,data,records,mobile){
 const c=await b.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Mobile Safari/537.36'}:{viewport:{width:1280,height:800}});
 await c.addInitScript(({key,data,rank,records})=>{if(!sessionStorage.getItem('transfer-qa-v1')){localStorage.setItem(key,JSON.stringify(data));localStorage.setItem(rank,JSON.stringify(records));sessionStorage.setItem('transfer-qa-v1','1');}},{key,data,rank,records});
 const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto(origin()+'/');await waits(p);
 return {c,p,err};
}
async function open(p){await p.locator('.hall-footer [data-action=install]').click();await p.locator('#installDialog').waitFor({state:'visible'});await p.locator('.install-backup summary').click();}
async function main(b){
 const a=await fixture(b,src,srcRank,false),d=await fixture(b,dst,dstRank,true),p=d.p;
 try{
  await a.p.evaluate(()=>navigator.serviceWorker.ready);
  await a.p.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
  const shell=await a.p.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration(),msg=await (await fetch('manifest.webmanifest')).json(),results=[];for(const icon of msg.icons){const i=new Image();i.src=icon.src;await i.decode();results.push([i.naturalWidth,i.naturalHeight]);}return {web:msg.display,scope:reg.scope,sizes:results,navigationCache:await caches.keys()};});
  A.equal(shell.web,'standalone');A.equal(shell.scope,origin()+'/');A.deepEqual(shell.sizes,[[192,192],[512,512]]);A.deepEqual(shell.navigationCache,[]);
  await a.p.getByRole("button",{name:"Configurações",exact:true}).click();
  const settingsInstall=a.p.locator(".settings-page [data-action=install]");
  await a.p.locator(".settings-page [data-action=full]").click();
  await a.p.waitForFunction(()=>!!document.fullscreenElement && document.querySelector(".settings-page [data-action=full]").textContent === "Sair da tela cheia");
  A.equal(await settingsInstall.textContent(),"Instalar / transferir progresso","fullscreen refresh must keep the save transfer entry discoverable");
  await a.p.locator(".settings-page [data-action=full]").click();
  await a.p.waitForFunction(()=>!document.fullscreenElement);
  await a.p.locator(".settings-page [data-action=home]").first().click();
  await open(a.p);await a.p.locator('#installExport').click();const raw=await a.p.locator('#installSaveField').inputValue();
  const expected=JSON.parse(raw);
  A.equal(expected.game,'principe-encantado');A.equal(expected.save.coins,872);A.equal(expected.infinite.byForm.sapo.height,515);
  await a.p.keyboard.press('Escape');await a.p.locator('#installDialog').waitFor({state:'hidden'});A.equal(await a.p.evaluate(()=>document.activeElement.dataset.action),'install');
  const first=await local(p,key),oldRank=await local(p,rank);
  await open(p);await p.locator('#installSaveField').fill('{"game":"outro-jogo","save":{}}');await p.locator('#installImport').click();
  A.match(await p.locator('#installStatus').textContent(),/não pertence ao jogo/);A.equal(await local(p,key),first);A.equal(await local(p,rank),oldRank);
  await p.locator('#installSaveField').fill(raw);p.once('dialog',dialog=>dialog.dismiss());await p.locator('#installImport').click();A.equal(await local(p,key),first);A.equal(await local(p,rank),oldRank);
  p.once('dialog',dialog=>dialog.accept());await Promise.all([p.waitForEvent('load'),p.locator('#installImport').click()]);
  await waits(p);
  A.equal(await local(p,key+'-before-import'),first);A.equal(await local(p,rank+'-before-import'),oldRank);
  const imported=JSON.parse(await local(p,key));
  for(const k of ['version','coins','gemBonus','gemSpent','record','bestTime','bestGems','completedWorlds','unlockedTower','lastTower','animal','narration','formWardrobe','freePlay','royalProfile','cinemaV110','infiniteMilestones','missionPins'])A.deepEqual(imported[k],expected.save[k],k);
  A.equal(imported.transferInfinite,undefined,'temporary infinite transfer marker must be cleared');
  A.deepEqual(await p.evaluate(()=>PrinceInfinite.exportRecords()),expected.infinite);
  await p.reload();await waits(p);A.deepEqual(JSON.parse(await local(p,key)),imported,'restored profile remains stable on reload');
  A.deepEqual(await p.evaluate(()=>PrinceInfinite.ranking().map(r=>[r.id,r.height])),[['sapo',515],['coelho',494]]);
  A.deepEqual([...a.err,...d.err],[]);console.log('PWA shell: service worker controlling on loopback, manifest/icons and no cache entries. Export/import across desktop and Android-emulated contexts: rejected invalid, confirmation cancel, exact pre-import backups, save/ranking restored and stable on reload.');
 }finally{await Promise.all([a.c.close(),d.c.close()]);}
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{await main(b);}finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
