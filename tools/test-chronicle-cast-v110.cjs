'use strict';
/* Isolated module harness. Atlas responses and canvas are fakes; fixture films never ship. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'), source=fs.readFileSync(path.join(root,'cinema-v07.js'),'utf8');
const index=JSON.parse(fs.readFileSync(path.join(root,'assets/v1.1/release-sprites.json')));
const forms=['sapo','coelho','raposa','coruja','bruxa'];
const skins=['real','aventureiro','dourado','lunar'];
const key=(form,skin)=>'chronicle:'+form+':'+skin+':0:enter';
const fixture=(form,skin,kind='idle')=>({title:'Fixture neutra',chronicle:{form,skin},scenes:[[kind,'Teste','Sem história.',2]]});
function harness({image='ok',manifest=index,fetchOk=true,firstImage='ok',fastClock=false}={}){
 const raf=[],paths=[],draws=[],scenery=[],audio=[],updates=[],done=[];
 let fetches=0,canonicalDraws=0;
 class FakeImage{
  set src(url){
   this.url=url;paths.push(url);
   const response=paths.length===1?firstImage:image;
   if(response==='hanging')return;
   if(response==='error'){queueMicrotask(()=>this.onerror());return;}
   this.naturalWidth=response==='wrong-size'?256:512;this.naturalHeight=512;
   queueMicrotask(()=>this.onload());
  }
 }
 const c=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
  drawImage(...args){draws.push(args);}}, {get:(a,k)=>a[k]??(()=>{})});
 const window={PrinceCinema:{films:{prologue:{title:'Campanha',scenes:[['wedding','Abertura','Base canônica',7]]}}},
  PrinceLateFilmScenery:{prepare(k){scenery.push(k);return()=>{canonicalDraws++;return true;}}},
  fetch:async url=>{assert.equal(url,'assets/v1.1/release-sprites.json');fetches++;return {ok:fetchOk,json:async()=>manifest};},
  setTimeout:(fn,ms)=>setTimeout(fn,fastClock?2:ms),clearTimeout,
  Audio:class{
   constructor(){audio.push(this);this.paused=true;this.currentTime=0;}
   addEventListener(){} removeAttribute(k){delete this[k]} load(){} pause(){this.paused=true}
   play(){this.paused=false}
  }};
 const scope=vm.createContext({window,Image:FakeImage,Path2D:class{},requestAnimationFrame:f=>raf.push(f)});
 vm.runInContext(source,scope);
 const F=window.PrinceCinema;
 function play(k,f,narration=true){F.films[k]=f;F.play(k,{getContext:()=>c},r=>updates.push(r),r=>done.push(r),narration);}
 const frames=(start=0,count=13)=>{for(let i=0;i<count;i++){const f=raf.shift(); if(f)f(start+i*45);}};
 return {F,raf,paths,draws,scenery,audio,updates,done,frames,play,get fetches(){return fetches;},get canonicalDraws(){return canonicalDraws;}};
}
const settled=()=>new Promise(r=>setImmediate(r));
const caseNames=[];
async function test(name,fn){await fn();caseNames.push(name);}
(async()=>{
 await test('20 formas/trajes usam 20 atlas distintos, sem fallback canônico ou áudio',async()=>{
  const H=harness();
  for(const form of forms)for(const skin of skins){
   H.draws.length=0;
   const k=key(form,skin),asset=index.sets.find(s=>s.character===form&&s.skin_id===skin).runtime+'/atlas.webp';
   H.play(k,fixture(form,skin,'walk'));
   assert(H.F.active);
   assert.equal(H.raf.length,0,'No frame before loading the exact atlas');
   await settled();
   assert.equal(H.paths.at(-1),asset);
   H.frames();
   assert(H.draws.length>8);
   assert(H.draws.every(args=>args[0].url===asset&&args[3]===128&&args[4]===128));
   assert(new Set(H.draws.map(args=>args[1])).size>1,'The selected atlas animates');
   assert(H.draws.every(args=>args[2]===128),'walk uses second row only');
   H.F.finish();H.frames();
  }
  assert.equal(new Set(H.paths).size,20);
  assert.equal(H.fetches,1);assert.equal(H.scenery.length,0);assert.equal(H.audio.length,0);
  assert.equal(H.done.length,20);assert(H.done.every(v=>v?.status==='skipped'));
 });
 await test('Traje ausente, marcador ausente ou divergente e ID inválido não desenham outro personagem',async()=>{
  const H=harness();
  const k=key('raposa','lunar');
  for(const [id,f] of [[k,{title:'Neutral',scenes:[['rabbitcurse','','',4]]}],
    [k,fixture('raposa','real')],[k,fixture('sapo','lunar')],['chronicle:raposa:lunar:15:enter',fixture('raposa','lunar')],[k,{...fixture('raposa','lunar'),scenes:[['idle','x','',0]]}]])H.play(id,f);
  await settled();H.frames();
  assert.equal(H.done.length,5);assert(H.done.every(v=>v?.status==='unavailable'));
  assert.equal(H.paths.length,0);assert.equal(H.fetches,0);assert.equal(H.draws.length,0);assert.equal(H.scenery.length,0);
 });
 await test('404 de atlas, dimensão incorreta, índice inválido e dupla correspondência falham fechado',async()=>{
  const a=index.sets.find(x=>x.character==='sapo'&&x.skin_id==='real');
  for(const options of [{firstImage:'error'},{firstImage:'wrong-size'},{fetchOk:false},{manifest:{schema_version:2,sets:index.sets}},
    {manifest:{...index,sets:[a,a]}},{manifest:{...index,sets:[]}},{manifest:{...index,sets:[{...a,runtime:a.runtime.replace('-real-','-lunar-')}]}}]){
   const H=harness(options);
   H.play(key('sapo','real'),fixture('sapo','real','rabbitcurse'));await settled();H.frames();
   assert.equal(H.done.length,1);assert.equal(H.done[0]?.status,'unavailable');assert.equal(H.draws.length,0);
   assert.equal(H.scenery.length,0);assert.equal(H.audio.length,0);assert(!H.F.active);
  }
 });
 await test('Atlas pendente tem prazo e nunca salta para personagem de reserva',async()=>{
  const H=harness({firstImage:'hanging',fastClock:true});
  H.play(key('sapo','real'),fixture('sapo','real'));
  await new Promise(r=>setTimeout(r,20));H.frames();
  assert.equal(H.done[0]?.status,'unavailable');assert(!H.F.active);assert.equal(H.draws.length,0);
 });
 await test('Atlas malsucedido pode ser relido; cache de sucesso não troca a arte',async()=>{
  const H=harness({firstImage:'error'});
  const k=key('sapo','real'),f=fixture('sapo','real');
  H.play(k,f);await settled();assert.equal(H.done[0]?.status,'unavailable');
  for(let j=0;j<2;j++){H.play(k,f);await settled();H.frames();assert(H.draws.length);H.F.finish();H.frames();}
  assert.equal(H.paths.length,2);assert.equal(H.paths[0],H.paths[1]);assert.equal(H.fetches,1);
 });
 await test('Trocar ou pular durante o carregamento não deixa callbacks atrasados vazarem',async()=>{
  const H=harness();
  H.play(key('raposa','lunar'),fixture('raposa','lunar'));
  H.F.finish();H.play(key('coelho','dourado'),fixture('coelho','dourado'));
  await settled();H.frames();
  assert.equal(H.done.length,1);assert(H.draws.length);assert(H.draws.every(v=>v[0].url.includes('/coelho/')&&v[0].url.includes('-dourado-')));H.F.stop();H.frames();
 });
 await test('Pausa antes da arte e retomada preservam o estado',async()=>{
  const H=harness();H.play(key('coruja','lunar'),fixture('coruja','lunar','hover'));
  H.F.pause(); await settled();H.frames();assert.equal(H.draws.length,0);
  H.F.pause();H.frames(1000);assert(H.draws.length);assert(H.draws.every(v=>v[2]===256));H.F.stop();H.frames();
 });
 await test('Campanha ignora o marcador isolado, conserva preparação e áudio canônicos',async()=>{
  const H=harness();const base=H.F.films.prologue;
  H.play('prologue',{...base,chronicle:{form:'raposa',skin:'lunar'}});
  assert.deepEqual(H.scenery,['prologue']);
  assert.equal(H.fetches,0);assert.equal(H.paths.length,0);
  assert.equal(H.audio.length,1);assert(H.audio[0].src.endsWith('assets/v1.1/cinema/narration-pt-br.mp3'));
  H.frames(0,1);assert(H.canonicalDraws>0);
  assert.equal(H.updates[0].line,'Base canônica');H.F.finish();H.frames();
 });
 console.log(JSON.stringify({files:['cinema-v07.js','assets/v1.1/release-sprites.json'],test_groups:caseNames.length,matrix:20,results:caseNames,scope:'Node VM / canvas spies, only neutral in-memory fixtures; no image binaries or browser required by this test'},null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
