const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const output=process.env.QA_SCREENSHOT_DIR;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const f=path.resolve(root,rel);
 if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(f,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(b)});
});
const cases=Object.freeze({
 wardrobe:{action:'ward:characters',controls:['ward:shop','ward:rewards','ward:characters']},
 trophies:{action:'collection',controls:['collection:medals','collection:seals']},
 training:{action:'training',expect:'[data-action="train:sapo"]'},
 daily:{action:'daily',expect:'.daily-grid .daily-cell'},
 games:{action:'minigames',expect:'.mini-game-card [data-action]'},
 infinite:{action:'infinite',expect:'[data-action="infiniteForm:sapo"]'},
 settings:{direct:'.hall-v11-config,[data-action="settings"]',expect:'[data-action="mute"]'}
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
 const data=JSON.parse(fs.readFileSync(path.join(root,'assets/v1.1/rooms/manifest.json'),'utf8'));
 const selected=data.rooms.filter(r=>cases[r.id]);assert(selected.length>=2);
 for(const mode of ['desktop','mobile']){
  const context=await browser.newContext(mode==='mobile'?{viewport:{width:360,height:800},hasTouch:true,isMobile:true,deviceScaleFactor:2,serviceWorkers:'block'}:{viewport:{width:1280,height:720},serviceWorkers:'block'});
  const page=await context.newPage(),errors=[],missing=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&r.url().includes('/v1.1/rooms/'))missing.push(r.url())});
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
  await page.waitForFunction(()=>!window.PrinceSplash.active&&window.PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
  const settingsIcon=page.locator('.royal-wallet [data-action="settings"] img[data-icon=settings]');
  await settingsIcon.waitFor({state:'visible'});
  assert.equal(await settingsIcon.evaluate(e=>e.clientWidth),23);
  assert.equal(await settingsIcon.getAttribute('alt'),'');
  assert((await settingsIcon.locator('..').boundingBox()).width>=44);
  const tested=[];
  for(const room of selected){
   const cfg=cases[room.id], banner=page.locator('[data-room-scene="'+room.id+'"]');
   if(cfg.direct)await page.locator(cfg.direct).filter({visible:true}).first().click();
   else{
    await page.locator('.v11-quick summary').click();
    await page.locator('.v11-quick [data-action="'+cfg.action+'"]').click();
   }
   await banner.waitFor({state:'visible'});
   assert.equal(await banner.getAttribute('aria-hidden'),'true');
   const layers=await banner.evaluate(e=>getComputedStyle(e).backgroundImage);
   for(const r of room.layers)assert(layers.includes('/rooms/'+r.file));
   await page.evaluate(async room=>Promise.all(room.layers.map(async r=>{const i=new Image();i.src='assets/v1.1/rooms/'+r.file;await i.decode();if(i.naturalWidth!==1280||i.naturalHeight!==720)throw new Error(r.file)})),room);
   if(cfg.expect)await page.locator(cfg.expect).first().waitFor({state:'visible'});
   if(room.id==='settings')for(const action of ['mute','music','pad']){
    const button=page.locator('.setting-block [data-action='+action+']'),initial=await button.getAttribute('aria-pressed');
    assert(['true','false'].includes(initial));assert((await button.boundingBox()).height>=44);
    if(mode==='desktop'){await button.focus();await page.keyboard.press('Space');}else await button.tap();
    assert.equal(await button.getAttribute('aria-pressed'),initial==='true'?'false':'true');
    assert(await button.evaluate(e=>e===document.activeElement));
    await button.click();assert.equal(await button.getAttribute('aria-pressed'),initial);
   }
   for(const key of cfg.controls||[]){
     await page.locator('[data-action="'+key+'"]').first().click();
     await banner.waitFor({state:'visible'});
   }
   assert((await page.locator('#game').evaluate(e=>e.clientWidth/e.clientHeight))<.9);
   if(output)await page.screenshot({path:path.join(output,'qa-room-'+room.id+'-'+mode+'.png')});
   let home=page.locator('.page-back[data-action="home"]');
   if(!(await home.count()))home=page.locator('#screen [data-action=home]');
   else {const icon=home.locator('img[data-icon=back]');await icon.waitFor();assert.equal(await icon.evaluate(e=>e.clientWidth),22);assert.equal(await home.getAttribute('aria-label'),'Voltar');assert((await home.boundingBox()).width>=44);}
   await home.first().click();
   await page.waitForFunction(()=>window.PrinceHall.inspect()?.status==='modular');
   tested.push(room.id);
  }
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  console.log(mode,JSON.stringify(tested));await context.close();
 }
 const p=await browser.newPage({serviceWorkers:'block'});
 await p.route('**/assets/v1.1/ui/icons/*.svg',r=>r.fulfill({status:404,body:'negative test'}));
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
 await p.waitForFunction(()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular',{},{timeout:22000});
 const gear=p.locator('.royal-wallet [data-action=settings]');await gear.locator('svg').waitFor();
 await gear.focus();await p.keyboard.press('Enter');
 const back=p.locator('.page-back[data-action=home]');await back.locator('svg').waitFor();
 await back.focus();await p.keyboard.press('Space');await p.waitForFunction(()=>PrinceHall.inspect()?.status==='modular');
 console.log('legacy icons: keyboard fallback OK');await p.close();
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
