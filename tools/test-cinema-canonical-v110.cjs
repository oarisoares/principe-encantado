/* Production regression for canonical cinema. Optional: CINEMA_EXPECT_AUDIO=1, QA_SCREENSHOT_DIR. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const output=process.env.QA_SCREENSHOT_DIR, requireNetworkAudio=process.env.CINEMA_EXPECT_AUDIO==='1';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const relative=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';
 const file=path.resolve(root,relative);
 if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(file,(error,bytes)=>error?res.writeHead(404).end():res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(bytes));
});
async function instrumentation(ctx,fixture=null){
 await ctx.addInitScript(({save})=>{
  if(save)localStorage.setItem('principe-encantado-v1',JSON.stringify(save));
  const Original=window.Audio;
  window.qaAudio=[];
  window.Audio=function(...a){const media=new Original(...a);window.qaAudio.push(media);return media;};
  window.Audio.prototype=Original.prototype;
 },{save:fixture});
}
const modes={
 desktop:{viewport:{width:1280,height:720}},
 mobile:{viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2}
};
const hall=p=>p.waitForFunction(()=>!window.PrinceSplash?.active&&window.PrinceHall?.inspect()?.status==='modular',null,{timeout:22000});
async function invoke(where,mode){if(mode==='mobile')await where.tap();else{await where.focus();await where.press('Enter');}}
async function playContinue(p,mode){
 await invoke(p.locator('.v11-quick summary'),mode);
 await invoke(p.locator('.v11-quick [data-action=play]'),mode);
 await p.locator('[data-view=film]').waitFor({state:'visible'});
 await p.locator('#filmSubtitle').waitFor({state:'visible'});
}
const waitText=(p,selector,prefix)=>p.waitForFunction(([sel,t])=>document.querySelector(sel)?.textContent.startsWith(t),[selector,prefix],{timeout:4500});
const resolveHost=source=>new URL(source).hostname.toLowerCase();
(async()=>{
 await new Promise(done=>server.listen(0,'127.0.0.1',done));
 const base='http://127.0.0.1:'+server.address().port+'/index.html';
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,headless:true});
 try{
  for(const [mode,settings] of Object.entries(modes)){
   const ctx=await b.newContext({...settings,serviceWorkers:'block'});await instrumentation(ctx);
   const p=await ctx.newPage(),errors=[],mediaResponses=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',res=>{if(/\.heygen\.ai$/.test(resolveHost(res.url()))&&/\.wav(?:$|\?)/.test(res.url()))mediaResponses.push({status:res.status(),type:res.headers()['content-type']});});
   await p.goto(base);await hall(p);
   const ready=await p.evaluate(async()=>{
    const images={},keys=['prince/idle','prince/react','princess/idle','princess/react'];
    for(const k of keys){const im=new Image();im.src=window.PRINCE_CINEMA_ART[k];await im.decode();images[k]={dimensions:[im.naturalWidth,im.naturalHeight],type:im.src.match(/^data:([^;]+)/)?.[1]};}
    const draw=window.PrinceRig.draw, count={};window.qaRig=count;
    window.PrinceRig.draw=function(...args){
     const result=draw.apply(this,args);const type=args[2];
     if(result&&(type==='prince'||type==='princess'))count[type]=(count[type]||0)+1;
     return result;
    };
    return {images,source:window.PrinceCinema.narrationSource,
      prologue:window.PrinceCinema.films.prologue.scenes[0].slice(1,3),
      next:window.PrinceCinema.films.bridge0.scenes[0].slice(1,3),
      freeAlt:window.PrinceNarrative.resolve({mode:'free',animal:'sapo',skin:'real',tower:0,event:'enter'})};
   });
   assert.equal(resolveHost(ready.source),'resource2.heygen.ai');assert.match(ready.source,/\/text_to_speech\/.*\.wav$/);
   assert.equal(ready.freeAlt,null,'production prototype chronicles should not shadow canonical movie');
   assert.equal(Object.keys(ready.images).length,4);
   for(const img of Object.values(ready.images)){assert.equal(img.type,'image/webp');assert(img.dimensions.every(v=>v>100));}
   await playContinue(p,mode);
   await waitText(p,'#filmTitle',ready.prologue[0]);await waitText(p,'#filmSubtitle',ready.prologue[1]);
   await p.waitForFunction(()=>window.qaRig.prince>=3&&window.qaRig.princess>=3&&window.PrinceRig.stats.hits>1,null,{timeout:5000});
   const active=await p.evaluate(()=>{
    const canvas=document.querySelector('#filmCanvas'),ctx=canvas.getContext('2d');
    const px=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    let distinct=new Set();for(let i=0;i<px.length;i+=4012)distinct.add(px.slice(i,i+3).join(','));
    return {canvas:[canvas.width,canvas.height],sampledColors:distinct.size,rig:window.qaRig,cache:window.PrinceRig.stats};
   });
   assert.deepEqual(active.canvas,[960,720]);assert(active.sampledColors>30);
   const narration=async()=>p.evaluate(()=>{
    const source=window.PrinceCinema.narrationSource, a=window.qaAudio.findLast(a=>a.src===source);
    return a?{state:window.PrinceCinema.voiceState,seek:a.currentTime,duration:a.duration,paused:a.paused,readyState:a.readyState,failed:a.error?.code||null}:null;
   });
   let live=null;
   try{
    await p.waitForFunction(()=>{
     const a=window.qaAudio.findLast(a=>a.src===window.PrinceCinema.narrationSource);
     return window.PrinceCinema.voiceState==='playing'&&a?.readyState>=2&&!a.paused&&a.currentTime>.3;
    },null,{timeout:14000});
    live=await narration();
   }catch(error){if(requireNetworkAudio)throw Error(mode+' Afonso playback not verified: '+JSON.stringify(await narration())+' headers '+JSON.stringify(mediaResponses));}
   if(live){
    assert(live.readyState>=2&&live.duration>143.74&&!live.failed);
    assert(mediaResponses.some(x=>[200,206].includes(x.status)&&/audio\/wav/.test(x.type||'')));
    await waitText(p,'#filmVoiceStatus','Locução gerada por IA');
   }
   assert.match(await p.locator('#filmCanvas').getAttribute('aria-label'),/Cena animada/);
   if(output)await p.screenshot({path:path.join(output,'qa-cinema-canonical-'+mode+'.png')});
   await invoke(p.locator('#filmPause'),mode);await waitText(p,'#filmPause','Continuar');
   const bar=await p.locator('#filmProgress').getAttribute('style'), t=(await narration())?.seek;
   await p.waitForTimeout(450);
   assert.equal(await p.locator('#filmProgress').getAttribute('style'),bar);
   if(live){const paused=await narration();assert(paused.paused);assert(Math.abs(paused.seek-t)<=.15);}
   await invoke(p.locator('#filmPause'),mode);await waitText(p,'#filmPause','Pausar');
   await invoke(p.locator('#filmVoice'),mode);await waitText(p,'#filmVoice','Narração: OFF');
   await waitText(p,'#filmVoiceStatus','Legendas ativas');
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('principe-encantado-v1')).narration),false);
   await invoke(p.locator('#filmVoice'),mode);
   if(live)await waitText(p,'#filmVoice','Narração: ON');
   else await p.waitForFunction(()=>/^Narração: (ON|erro)/.test(document.querySelector('#filmVoice')?.textContent||''));
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('principe-encantado-v1')).narration),true);
   await invoke(p.locator('[data-action=filmSkip]'),mode);
   await p.waitForFunction(()=>window.PrinceGame.mode==='playing'&&window.PrinceGame.towerIndex===0);
   const after=await p.evaluate(()=>({active:window.PrinceCinema.active,seen:JSON.parse(localStorage.getItem('principe-encantado-v1')).cinemaV110.seen}));
   assert.equal(after.active,false);assert(after.seen.includes('prologue'));
   assert.deepEqual(errors,[]);await ctx.close();
   const resume=await b.newContext({...settings,serviceWorkers:'block'});await instrumentation(resume,{version:16,lastTower:1,unlockedTower:1,bestTime:[61],narration:false});
   const rp=await resume.newPage(),resumeErrors=[];rp.on('pageerror',e=>resumeErrors.push(e.message));await rp.goto(base);await hall(rp);
   await playContinue(rp,mode);await waitText(rp,'#filmTitle',ready.next[0]);await waitText(rp,'#filmSubtitle',ready.next[1]);
   assert.notDeepEqual(ready.prologue,ready.next);
   await waitText(rp,'#filmVoice','Narração: OFF');
   await invoke(rp.locator('[data-action=filmSkip]'),mode);
   await rp.waitForFunction(()=>window.PrinceGame.mode==='playing'&&window.PrinceGame.towerIndex===1);
   assert.deepEqual(resumeErrors,[]);await resume.close();
   console.log(mode,JSON.stringify({images:ready.images,active,canonicalVoice:live||'network playback not verified',mediaResponses,nextFilm:ready.next[0],nextTowerIndex:1,freeChronicle:null}));
  }
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
