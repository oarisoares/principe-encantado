'use strict';
// Tests the existing game routes from the real hall. Each run uses private,
// disposable saves; nothing imports or reads the player's own local storage.
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const repo=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,s)=>{
 const full=path.resolve(repo,decodeURIComponent(new URL(q.url,'http://local').pathname).slice(1)||'index.html');
 if(!full.startsWith(repo+path.sep))return s.writeHead(403).end();
 fs.readFile(full,(e,d)=>e?s.writeHead(404).end():s.writeHead(200,{'Content-Type':mime[path.extname(full)]||'application/octet-stream'}).end(d));
});
const key='principe-encantado-v1';
const base={version:16,coins:77,animal:'sapo',skin:'real',intro:true,sound:false,music:false,narration:false};
const advanced={...base,gemBonus:1055,gemSpent:0,bestTime:Array(15).fill(32),bestGems:Array(15).fill(3),completedWorlds:['castle','desert','forest','celestial','shadow'],unlockedTower:14,lastTower:14,formWardrobe:{sapo:{owned:['real','dourado'],equipped:'real',wins:[]}},formStats:{sapo:{towers:Array.from({length:10},()=>({wins:1,noHeartLoss:true}))}}};
const profiles=[...process.env.CHROMIUM_AUDIT_ONLY?[]:['iphone'],320,390,768,1280];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 for(const w of profiles){
  const ios=w==='iphone',touch=ios||w<500;
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  const b=await (ios?webkit:chromium).launch({headless:true,...ios?{}:{executablePath:process.env.BROWSER_EXECUTABLE}});
  let layouts=0;const errors=[],missing=new Set();
  for(const [scenario,snapshot] of Object.entries({fresh:base,advanced})){
   const c=await b.newContext({...ios?phone:{viewport:{width:w,height:w<500?693:820},hasTouch:touch,isMobile:touch},serviceWorkers:'block'});
   try{
    await c.addInitScript(([k,d])=>{if(localStorage.getItem(k)===null)localStorage.setItem(k,JSON.stringify(d));},[key,snapshot]);
    const p=await c.newPage(); p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)missing.add(new URL(r.url()).pathname);});
    const btn=a=>p.locator('#screen button[data-action="'+a+'"]');
    const click=loc=>touch?loc.tap():loc.click();
    const vt=(name)=>p.waitForFunction(v=>document.querySelector('.overlay')?.dataset.view===v,name);
    const home=async()=>{await vt('home');await p.waitForFunction(()=>!window.PrinceSplash?.active&&!!document.querySelector('#royalHall'))};
    const go=async(a,view)=>{await click(p.locator('.v11-quick summary'));await click(p.locator('.v11-quick button[data-action="'+a+'"]'));await vt(view)};
    const overflow=async()=>{const pixels=await p.locator('#screen').evaluate(e=>e.scrollWidth-e.clientWidth);A.ok(pixels<=2,'overflow '+pixels);layouts++};
    const ensureTouch=async(l)=>A.ok((await l.boundingBox()).height>=44,'minimum touch target');
    await p.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});await home();
    await go('ward:characters','wardrobe');
    A.equal(await btn('ward:characters').getAttribute('aria-pressed'),'true');
    A.equal(await btn('animal:sapo').getAttribute('data-state'),'active');await overflow();
    if(scenario==='fresh'){A.ok(await btn('animal:coelho').isDisabled());A.equal(await btn('animal:coelho').getAttribute('data-state'),'locked');}
    await ensureTouch(btn('ward:shop').first());
    if(touch)await btn('ward:shop').first().tap();else{await btn('ward:shop').first().focus();await p.keyboard.press('Enter');A.equal(await p.evaluate(()=>document.activeElement?.dataset.action),'ward:shop');}
    A.equal(await btn('ward:shop').getAttribute('aria-pressed'),'true');await overflow();
    await p.locator('.v11-notice.'+(scenario==='fresh'?'empty':'open')).getByText(scenario==='fresh'?'Sem trajes extras':'Trajes no guarda-roupa').waitFor();
    await click(btn('skin:lunar'));await vt('skinPreview');await overflow();
    await ensureTouch(btn('skinBack').first());
    if(scenario==='fresh'){
     await p.locator('.v11-notice.locked').getByText('Bloqueado',{exact:true}).waitFor();
     A.equal(await btn('skinBuy').count(),0);
     await click(btn('skinBack').first());await vt('wardrobe');
     await click(btn('home').first());await home();await go('collection','collection');await overflow();
     await p.getByText('Nenhum selo conquistado',{exact:true}).waitFor();
     A.equal(await btn('collection:seals').getAttribute('aria-pressed'),'true');await click(btn('collection:medals'));await overflow();
     A.equal(await btn('collection:medals').getAttribute('aria-pressed'),'true');
    }else{
     await p.locator('.v11-notice.open').getByText('Disponível',{exact:true}).waitFor();
     await ensureTouch(btn('skinBuy'));const before=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
     await click(btn('skinBuy'));await p.locator('.v11-notice.active[role=status]').getByText('Equipado',{exact:true}).waitFor();
     A.equal(await p.evaluate(()=>document.activeElement?.getAttribute('role')),'status');
     const after=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
     A.equal(after.gemSpent-before.gemSpent,1000);A.equal(after.coins,before.coins);A.equal(after.formWardrobe.sapo.equipped,'lunar');A.deepEqual(after.bestTime,before.bestTime);
     await click(btn('skinBack').first());await vt('wardrobe');
     await click(btn('skin:lunar'));await vt('skinPreview');
     A.equal(await btn('skinBuy').count(),0);
     A.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).gemSpent,key),after.gemSpent);
     if(process.env.UI_AUDIT_SCREENS)await p.screenshot({path:path.join(process.env.UI_AUDIT_SCREENS,`loja-${w}.png`)});
    }
   }finally{await c.close();}
  }
  await b.close();A.deepEqual(errors,[]);
  const critical=[...missing].filter(x=>!process.env.UI_ALLOW_MISSING_DECOR || !/\.(webp|png|ogg|mp3|wav)$/.test(x));A.deepEqual(critical,[]);
  console.log(JSON.stringify({profile:w,mode:touch?'touch':'keyboard and mouse',layouts,missingDecor:missing.size,jsErrors:0}));
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{server.closeAllConnections();server.close();});
