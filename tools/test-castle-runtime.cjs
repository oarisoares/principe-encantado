const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2] || path.join(__dirname,'..')); const output=process.env.QA_SCREENSHOT_DIR;
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg','.mp3':'audio/mpeg'};
const serv=http.createServer((req,res)=>{const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const p=path.resolve(root,name);if(!p.startsWith(path.resolve(root)+path.sep)){res.writeHead(403).end();return}
 fs.readFile(p,(e,b)=>{if(e)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'}).end(b)})});
(async()=>{await new Promise(r=>serv.listen(0,'127.0.0.1',r));const port=serv.address().port;
const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
try{for(const mode of ['desktop','mobile']){
const c=await b.newContext(mode==='desktop'?{viewport:{width:1280,height:720},serviceWorkers:'block'}:{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2,serviceWorkers:'block'});
const p=await c.newPage(), errors=[], missing=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&/\/hall\/|\/rooms\/|\/npcs\//.test(r.url()))missing.push(r.url())});
await p.goto('http://127.0.0.1:'+port+'/index.html');
await p.waitForFunction(()=>window.PrinceHall?.inspect()?.status==='modular',{},{timeout:23000});
await p.waitForFunction(()=>window.PrinceHall?.inspect()?.rooms===14); await p.waitForFunction(()=>!window.PrinceSplash.active); await p.locator('.hall-v11-stage').focus();
const probe=()=>p.evaluate(()=>{const s=window.PrinceHall.inspect(), r=document.querySelector('#game').getBoundingClientRect();return {...s,w:r.width,h:r.height}});
const from=await probe();assert.equal(from.layerCount,5);assert.equal(from.rooms,14);assert.equal(from.heroSource,'release');assert(mode==='desktop'?from.w/from.h>1.4:from.w/from.h<0.9);
const layout=JSON.parse(fs.readFileSync(path.join(root,'assets/v1.1/hall/layout.json')));const profile=layout.rooms.find(x=>x.action==='profile');
console.log(mode,'initial', JSON.stringify(from),JSON.stringify(profile), await p.locator('body').innerText()); if(output) await p.screenshot({path:path.join(output,'qa-inicial-'+mode+'.png')}); const key=from.x>profile.x?'ArrowLeft':'ArrowRight';await p.keyboard.down(key);await p.waitForFunction(({x,r})=>Math.abs(window.PrinceHall.inspect()?.x-x)<r,{x:profile.x,r:45},{timeout:18000}).catch(async e=>{console.log('TIMEOUT',JSON.stringify(await probe()));throw e});await p.keyboard.up(key);
const moved=await probe();assert.notEqual(moved.x,from.x);assert.equal(moved.near,'profile');assert(moved.enterVisible);
await p.keyboard.press('Enter');await p.locator('.royal-profile-scene').waitFor({state:'visible'});
const paths=['background','middle','foreground'];
assert(await p.evaluate(async(paths)=> (await Promise.all(paths.map(async n=>{const img=new Image();img.src='assets/v1.1/rooms/profile/'+n+'.webp';await img.decode();return img.naturalWidth===1280&&img.naturalHeight===720}))).every(Boolean),paths));
await p.locator('#royalName').fill('Teste R4');await p.locator('[data-action=profileSave]').click();assert.equal(await p.locator('#royalName').inputValue(),'Teste R4');
if(output) await p.screenshot({path:path.join(output,'qa-quarto-'+mode+'.png')});
await p.locator('[data-action=home]').first().click();await p.waitForFunction(()=>window.PrinceHall?.inspect()?.status==='modular');await p.waitForFunction(()=>window.PrinceHall?.inspect()?.near==='profile');assert(Math.abs((await probe()).x-moved.x)<40);
if(output) await p.screenshot({path:path.join(output,'qa-salao-'+mode+'.png')});
const moveNear=async (x,tolerance)=>{const key=(await probe()).x>x?'ArrowLeft':'ArrowRight';
 await p.locator('.hall-v11-stage').focus();await p.keyboard.down(key);
 try{await p.waitForFunction(({x,t})=>Math.abs(window.PrinceHall.inspect()?.x-x)<t,{x,t:tolerance},{timeout:22000});}finally{await p.keyboard.up(key)}};
await p.keyboard.press('Enter');
await p.locator('.royal-profile-scene').waitFor();
assert.equal(await p.locator('#royalName').inputValue(),'Teste R4');
const profileAspect=await p.locator('#game').evaluate(e=>e.clientWidth/e.clientHeight);
assert(profileAspect<0.9);
await p.locator('[data-action=home]').first().click();
await p.waitForFunction(()=>window.PrinceHall.inspect()?.status==='modular');
await p.waitForFunction(()=>window.PrinceHall.inspect()?.near==='profile');
const decoded=await p.evaluate(async()=>Promise.all(['merchant','guard'].map(async id=>{const i=new Image();i.src='assets/v1.1/npcs/'+id+'/atlas.webp';await i.decode();return [i.naturalWidth,i.naturalHeight]})));
assert.deepEqual(decoded,[[512,256],[512,256]]);
const results=[];
for(const [id,x] of [['merchant',layout.rooms[0].x+88],['guard',layout.rooms.find(r=>r.action==='training').x-90]]){
 await moveNear(x,20); await p.waitForFunction(()=>window.PrinceHall.inspect()?.npcDrawn>0);
 if(output) await p.screenshot({path:path.join(output,'qa-npc-'+id+'-'+mode+'.png')});
 results.push({id,x:(await probe()).x});
}
assert.deepEqual(missing,[]); assert.deepEqual(errors,[]);
console.log(mode,JSON.stringify({from,moved,npcs:results,profileAspect,passed:true}));await c.close();
}}finally{await b.close();serv.close()}})().catch(e=>{console.error(e);serv.close();process.exitCode=1;});
