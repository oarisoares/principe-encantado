'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((r,s)=>{
 const file=path.resolve(root,decodeURIComponent(new URL(r.url,'http://local').pathname).slice(1)||'index.html');
 if(!file.startsWith(root+path.sep))return s.writeHead(403).end();
 fs.readFile(file,(err,buf)=>err?s.writeHead(404).end():s.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(buf));
});
const mainKey='principe-encantado-v1', infiniteKey='principe-infinite-v1';
const defaults={version:16,intro:true,bestTime:Array(15).fill(null),bestGems:Array(15).fill(0),sound:false,music:false,narration:false,coins:51};
const source={
 ...defaults,coins:7021,gemBonus:1400,gemSpent:1000,animal:'coelho',skin:'lunar',heartUpgrades:1,pad:true,
 completedWorlds:['castle'],unlockedTower:3,lastTower:3,bestTime:[31,42,51],bestGems:[3,2,1],
 formWardrobe:{coelho:{owned:['real','lunar'],equipped:'lunar',wins:[0,1,2]}},
 infiniteMilestones:{sapo:[100,250,500,1000]},
};
const records={height:1234,coins:37,legacy:{height:90,coins:7},byForm:{sapo:{height:1234,coins:37,runs:8},coelho:{height:474,coins:9,runs:2}}};
const oldInfinite={height:11,coins:2};
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const errors=[],url='http://127.0.0.1:'+server.address().port+'/';
 const make=async (browser,opts,seed,records)=>{
  const c=await browser.newContext({...opts,serviceWorkers:'block'});
  await c.addInitScript(([k,j,d,r])=>{if(localStorage.getItem(k)===null)localStorage.setItem(k,JSON.stringify(d));if(localStorage.getItem(j)===null)localStorage.setItem(j,JSON.stringify(r));},[mainKey,infiniteKey,seed,records]);
  const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
  await p.waitForFunction(()=>!!document.querySelector('#royalHall')&&!window.PrinceSplash.active);
  return {c,p};
 };
 const open=async(p)=>{
  await p.locator('#screen .hall-footer [data-action="install"]').click();
  await p.locator('#installDialog details summary').click();
  A(await p.locator('#installSaveField').isVisible());
 };
 const get=p=>p.evaluate(([k,j])=>({save:JSON.parse(localStorage.getItem(k)),record:JSON.parse(localStorage.getItem(j)),prior:localStorage.getItem(k+'-before-import'),priorInfinite:localStorage.getItem(j+'-before-import')}),[mainKey,infiniteKey]);
 const {defaultBrowserType,...ios}=devices['iPhone 15'];
 const desktop=await chromium.launch(), phone=await webkit.launch();
 try{
  const f=await make(desktop,{viewport:{width:1250,height:800}},source,records);
  const t=await make(phone,ios,defaults,oldInfinite);
  await open(f.p);await f.p.locator('#installExport').click();
  const backup=await f.p.locator('#installSaveField').inputValue();
  const decoded=JSON.parse(backup); A.equal(decoded.save.coins,7021);
  A.equal(decoded.infinite.byForm.sapo.runs,8);
  const previous=await get(t.p);
  await open(t.p);
  await t.p.locator('#installSaveField').fill('not a backup');
  await t.p.locator('#installImport').click();
  A.match(await t.p.locator('#installStatus').textContent(),/Não foi possível restaurar/);
  await t.p.locator('#installSaveField').fill(backup);
  t.p.once('dialog',d=>d.dismiss());
  await t.p.locator('#installImport').click();
  A.deepEqual(await get(t.p),previous,'cancelar preserva o progresso');
  t.p.once('dialog',d=>d.accept());
  await Promise.all([t.p.waitForLoadState('load'),t.p.locator('#installImport').click()]);
  await t.p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)||'{}').coins===7021&&!!document.querySelector('#royalHall')&&!window.PrinceSplash.active,mainKey);
  const restored=await get(t.p);
  for(const k of ['coins','gemSpent','gemBonus','animal','skin','lastTower','unlockedTower','bestTime','bestGems','formWardrobe','infiniteMilestones','completedWorlds']){
   A.deepEqual(restored.save[k],decoded.save[k],k);
  }
  A.deepEqual(JSON.parse(restored.prior),previous.save);
  A.deepEqual(JSON.parse(restored.priorInfinite),previous.record);
  A.deepEqual(restored.record,decoded.infinite);
  A.equal(restored.save.transferInfinite,undefined);
  await t.p.reload();
  await t.p.waitForFunction(()=>!!document.querySelector('#royalHall')&&!window.PrinceSplash.active);
  A.deepEqual(await get(t.p),restored);
  A.equal((await get(f.p)).save.coins,7021);
  A.deepEqual(errors,[]);
  console.log('Backup real da interface: Chromium para WebKit/iPhone emulado, rejeição, cancelamento, restauração, cópia anterior e reabertura OK.');
 } finally{await Promise.allSettled([desktop.close(),phone.close()]);}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
