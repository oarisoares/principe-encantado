/* The actual Hall UI bound to real keyboard and touch inputs. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.mp3':'audio/mpeg','.png':'image/png','.json':'application/json','.svg':'image/svg'};
const server=http.createServer((req,res)=>{
 const name=decodeURIComponent(new URL(req.url,'http://loopback').pathname).slice(1)||'index.html';
 const f=path.resolve(root,name);
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(e,b)=>e?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(b));
});
const mobile=process.env.HALL_QA_ENGINE==='webkit';
const wait=(p,f,args)=>p.waitForFunction(f,args,{timeout:14500});
const state=p=>p.evaluate(()=>PrinceHall.inspect());
const press=(p,c)=>p.keyboard.press(c);
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await (mobile?webkit:chromium).launch({headless:true,...(mobile?{}:{executablePath:process.env.BROWSER_EXECUTABLE||undefined})});
 try{
  const {defaultBrowserType,...phone}=devices['iPhone 15'];
  const ctx=await b.newContext({...mobile?phone:{viewport:{width:1280,height:800}},serviceWorkers:'block'});
  const p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));const url=process.env.HALL_QA_URL||'http://127.0.0.1:'+server.address().port+'/';
  await p.goto(url);
  await wait(p,()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='modular'&&PrinceHall.inspect().near==='realmPortal:0');
  const stage=p.locator('.hall-v11-stage');await stage.focus();
  await press(p,'Space');await wait(p,()=>PrinceHall.inspect().y<270);
  await wait(p,()=>PrinceHall.inspect().y===300);
  assert.equal((await state(p)).near,'realmPortal:0');
  // Space still jumps with an open doorway directly ahead.
  await p.keyboard.down('ArrowRight');
  await wait(p,()=>PrinceHall.inspect().x>2733);
  await p.keyboard.up('ArrowRight');
  assert.equal((await state(p)).near,null);
  const up=p.locator('.hall-v11-move .hall-v11-key').last();
  assert.equal(await up.getAttribute('aria-label'),'Pular');
  await stage.focus();
  if(mobile)await up.tap();else await press(p,'ArrowUp');
  await wait(p,()=>PrinceHall.inspect().y<270);
  await wait(p,()=>PrinceHall.inspect().y===300);
  await stage.focus();await p.keyboard.down('ArrowRight');
  await wait(p,()=>PrinceHall.inspect().near==='realmPortal:1'&&PrinceHall.inspect().x>2840);
  await p.keyboard.up('ArrowRight');
  assert.equal((await state(p)).locked,true);
  if(mobile)await up.tap();else await press(p,'ArrowUp');
  await wait(p,()=>PrinceHall.inspect().y<270);
  await wait(p,()=>PrinceHall.inspect().y===300);
  assert.equal((await state(p)).locked,true);
  await stage.focus();await p.keyboard.down('ArrowLeft');
  await wait(p,()=>PrinceHall.inspect().near==='realmPortal:0'&&PrinceHall.inspect().x<2665);
  await p.keyboard.up('ArrowLeft');
  assert.equal((await state(p)).locked,false);
  assert.equal(await up.getAttribute('aria-label'),'Continuar');
  if(mobile)await up.tap();else{await up.focus();await press(p,'ArrowUp');}
  await wait(p,()=>PrinceHall.inspect()?.transition===true);
  await p.locator('[data-action=filmSkip]').waitFor({state:'visible'});
  await p.locator('[data-action=filmSkip]').click();
  await wait(p,()=>PrinceGame.mode==='playing'&&PrinceGame.tower.id==='1-1'&&PrinceRealmScene.inspect('1-1').state==='ready');
  assert.deepEqual(err,[]);
  await ctx.close();
  // The documented fallback still permits direct action with ArrowUp when layouts fail.
  const degraded=await b.newContext({...mobile?phone:{viewport:{width:1280,height:800}},serviceWorkers:'block'});
  const q=await degraded.newPage();
  await q.route('**/assets/v1.1/hall/layout.json',x=>x.abort());
  await q.goto(url);
  await wait(q,()=>!PrinceSplash.active&&PrinceHall.inspect()?.status==='legacy');
  const fallback=q.locator('#royalHall .hall-v11-key');
  await wait(q,()=>document.querySelector('#royalHall .hall-v11-key')?.getAttribute('aria-label')==='Continuar');
  if(mobile)await fallback.tap();else{await fallback.focus();await press(q,'ArrowUp');}
  await q.locator('[data-action=filmSkip]').waitFor({state:'visible'});
  await degraded.close();
  console.log(JSON.stringify({engine:mobile?'webkit-ios-profile':'edge',spaceJumpsAtOpenPortal:true,upAway:'jump',upLocked:'jump',upOpen:'enter actual tower',fallback:'enter actual film'}));
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
