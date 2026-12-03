/* V0.7: animated illustrated characters, scene choreography, optional timed narration. */
(()=>{
'use strict';
const W=480,H=360,F=296,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=v=>v*v*(3-2*v);
const films=window.PrinceCinema.films;
films.forest={title:'Capítulo III · A coragem da princesa',scenes:[
 ['rabbitrescue','O reencontro','Depois de vencer o Mago da Lua, o príncipe reencontrou a princesa.',7],
 ['sacrifice','O último feitiço','A bruxa lançou outro feitiço. O príncipe se colocou à frente da princesa para protegê-la.',8],
 ['princeabduct','O príncipe capturado','A bruxa levou o príncipe para o Templo Esmeralda, escondido na Floresta Encantada.',8],
 ['foxcurse','Uma nova heroína','A princesa encontrou um fragmento de magia. Com ele, escolheu se transformar em uma raposa.',8],
 ['foxjourney','A promessa da princesa','Desta vez, era ela quem partiria em uma jornada para salvá-lo.',7.5]]};
films.moon=films.forest;
films.bridge6={title:'A voz das raízes',scenes:[['foxjourney','A trilha das copas','As raízes antigas revelaram o caminho até a Torre das Copas. A princesa seguiu adiante.',7]]};
films.bridge7={title:'O guardião esmeralda',scenes:[['foxomen','A última passagem','O Guardião Esmeralda protege o templo. Cinco golpes por cima podem quebrar sua defesa.',8]]};
films.forestEnd={title:'A promessa dos dois',scenes:[['foxrescue','Um novo reencontro','A princesa encontrou o príncipe e quebrou a prisão de magia. Os dois estavam juntos novamente.',8],['foxomen','O mistério continua','A bruxa havia desaparecido. O mistério da maldição ainda não estava resolvido.',7],['promise','Uma aventura compartilhada','O príncipe e a princesa prometeram descobrir juntos a origem daquele feitiço.',7]]};
const portraits={};for(const [k,v] of Object.entries(window.PRINCE_CINEMA_ART||{})){if(k.startsWith('cover/'))continue;const i=new Image();i.src=v;portraits[k]=i;}
const voiceAsset='assets/v1.1/cinema/narration-pt-br.mp3';
const narration={source:window.document?new URL(voiceAsset,window.document.baseURI).href:voiceAsset,voice:"Afonso · português brasileiro",clips:{"prologue":[[0.152,5.41],[5.554,12.727],[12.709,17.497],[17.52,22.579],[22.689,29.475]],"bridge0":[[29.588,36.589],[36.677,40.604]],"bridge1":[[40.626,47.077]],"desert":[[47.157,52.203],[52.195,58.362],[58.416,64.007],[64.363,70.09]],"bridge3":[[70.266,74.979],[75.032,78.323]],"bridge4":[[78.346,85.131]],"forest":[[85.335,89.852],[89.784,96.129],[96.044,101.317],[101.309,107.8],[107.943,112.581]],"bridge6":[[112.755,119.209]],"bridge7":[[119.383,125.912]],"forestEnd":[[125.965,132.425],[132.417,138.023],[137.955,143.74]]}};
// Explicit alternate films use only the exact release atlas declared by form and skin.
const CHRONICLE_KEY=/^chronicle:(sapo|coelho|raposa|coruja|bruxa):(real|aventureiro|dourado|lunar):([0-9]|1[0-4]):(enter|win|ending)$/;
const CHRONICLE_ATLAS_TIMEOUT=4200,chronicleAtlases=new Map();
let chronicleIndex=null;
const chronicleStages=new Map();
const stageLibrary=Object.freeze({
 reflection:Object.freeze({
  plate:'assets/v1.1/realms/castle/towers/1-1/cover.webp',
  cuts:Object.freeze(['reflection-wide','reflection-detail'])
 })
});
function chronicleActor(key,data){
 const id=CHRONICLE_KEY.exec(key),a=data.chronicle;
 if(!id||!a||a.form!==id[1]||a.skin!==id[2]||!Array.isArray(data.scenes)||!data.scenes.length||
    data.scenes.some(s=>!Array.isArray(s)||typeof s[0]!=='string'||typeof s[1]!=='string'||typeof s[2]!=='string'||!Number.isFinite(s[3])||s[3]<=0))return null;
 const stageKey=a.stage,stage=stageKey===undefined?null:Object.hasOwn(stageLibrary,stageKey)?stageLibrary[stageKey]:null;
 if(stageKey!==undefined&&(!stage||stage.cuts.length!==data.scenes.length||
    data.scenes.some((s,i)=>s[0]!==stage.cuts[i]||s[3]>30)))return null;
 return {form:id[1],skin:id[2],atlas:null,stage,plate:null};
}
function chronicleStage(stage){
 if(!stage)return Promise.resolve(null);
 if(chronicleStages.has(stage.plate))return chronicleStages.get(stage.plate);
 const pending=boundedChronicleLoad(new Promise((resolve,reject)=>{
  const image=new Image();
  image.onload=()=>{if(image.naturalWidth>=480&&image.naturalHeight>=360)resolve(image);else reject(Error('Chronicle stage dimensions invalid'));};
  image.onerror=()=>reject(Error('Chronicle stage unavailable'));
  image.src=stage.plate;
 })).catch(error=>{chronicleStages.delete(stage.plate);throw error;});
 chronicleStages.set(stage.plate,pending);
 return pending;
}
function boundedChronicleLoad(p){
 let timer;
 const deadline=new Promise((_,reject)=>{timer=window.setTimeout(()=>reject(Error('Chronicle media timed out')),CHRONICLE_ATLAS_TIMEOUT);});
 return Promise.race([p,deadline]).finally(()=>window.clearTimeout(timer));
}
function chronicleAtlas(a){
 const atlasKey=a.form+':'+a.skin;
 if(chronicleAtlases.has(atlasKey))return chronicleAtlases.get(atlasKey);
 if(!chronicleIndex)chronicleIndex=boundedChronicleLoad(Promise.resolve().then(()=>window.fetch('assets/v1.1/release-sprites.json'))
  .then(r=>{if(!r.ok)throw Error('Release index unavailable');return r.json();})
  .then(data=>{if(data?.schema_version!==1||!Array.isArray(data.sets))throw Error('Release index invalid');return data.sets;})
 ).catch(error=>{chronicleIndex=null;throw error;});
 const pending=boundedChronicleLoad(chronicleIndex.then(sets=>{
  const matches=sets.filter(x=>x?.character===a.form&&x.skin_id===a.skin);
  const prefix='assets/v1.1/sprites/'+a.form+'/'+a.form+'-';
  const path=matches.length===1&&matches[0].runtime;
  if(typeof path!=='string'||!path.startsWith(prefix))throw Error('Exact chronicle atlas missing');
  const folder=path.slice(prefix.length);
  if(!/^[a-z0-9][a-z0-9.-]*$/.test(folder)||!folder.includes('-'+a.skin+'-')||folder.includes('..')||!folder.includes('-runtime-launch-'))throw Error('Chronicle atlas path invalid');
  return new Promise((resolve,reject)=>{
   const image=new Image();
   image.onload=()=>{if(image.naturalWidth===512&&image.naturalHeight===512)resolve(image);else reject(Error('Chronicle atlas dimensions invalid'));};
   image.onerror=()=>reject(Error('Chronicle atlas unavailable'));
   image.src=path+'/atlas.webp';
  });
 })).catch(error=>{chronicleAtlases.delete(atlasKey);throw error;});
 chronicleAtlases.set(atlasKey,pending);
 return pending;
}
function paintReflection(c,actor,kind,t,u){
 const detail=kind==='reflection-detail',tau=Math.PI*2;
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
 const step=detail||reduced?1:ease(cl((t-.57)/3.36,0,1));
 const x=108+98*step,y=251+13*step;
 const moving=!detail&&!reduced&&t>.60&&t<3.86;
 const n=moving?4+Math.floor(t*8)%4:reduced?0:detail&&t>1.78&&t<1.96?2:Math.floor(t*2.1)%2;
 const q=reduced?0:ease(u),zoom=detail?1.22+.06*q:1+.06*q,dw=W/zoom,dh=H/zoom;
 const cx=cl(detail?247+4*q:240-6*q,dw/2,W-dw/2);
 const cy=cl(detail?204+5*q:180+10*q,dh/2,H-dh/2);
 c.save();c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,H);
 c.scale(zoom,zoom);c.translate(dw/2-cx,dh/2-cy);
 const image=actor.plate, sw=Math.min(image.naturalWidth,image.naturalHeight*W/H),sh=sw*H/W;
 c.imageSmoothingEnabled=true;
 c.drawImage(image,(image.naturalWidth-sw)/2,(image.naturalHeight-sh)/2,sw,sh,0,0,W,H);
 let g=c.createLinearGradient(0,147,0,H);
 g.addColorStop(0,'#0e092800');g.addColorStop(1,'#0e09288d');c.fillStyle=g;c.fillRect(0,147,W,H-147);
 const px=274,py=268,b=reduced?.78:detail?.78+.10*Math.cos(t):ease(cl((t-.12)/1.45,0,1))*(.81+.08*Math.sin(t));
 c.save();c.translate(px,py);c.scale(1.4,.58);
 g=c.createRadialGradient(0,0,0,0,0,75);
 g.addColorStop(0,'rgba(193,160,249,'+(.32*b)+')');g.addColorStop(1,'#c1a0f900');
 c.fillStyle=g;c.fillRect(-75,-75,150,150);c.restore();
 const petal=(a,r)=>[px+Math.cos(a)*r*1.26+Math.sin(a)*r*.26,py+Math.sin(a)*r*.39];
 for(const r of [51,43,23,8]){
  c.beginPath();c.ellipse(px,py,r*1.26,r*.39,0,0,tau);
  c.strokeStyle='rgba(245,201,134,'+(.42*b)+')';c.stroke();
 }
 const colors=['194,146,251','247,202,144','161,178,255','214,137,220'];
 for(let j=0;j<12;j++){
  const a=j*tau/12,pts=[petal(a,10.5),petal(a-.21,26.5),petal(a,41),petal(a+.21,26.5)];
  c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();
  c.fillStyle='rgba('+colors[j%4]+','+(.20*b)+')';c.fill();c.strokeStyle='rgba('+colors[j%4]+','+(.56*b)+')';c.stroke();
 }
 if(!reduced){
  const et=detail?t+5.28:t;
  for(let j=0;j<2;j++){
   const a=(et-4.14-j*.67)/2.30;if(a<=0||a>=1)continue;
   const r=13+50*a;c.beginPath();c.ellipse(px,py,r*1.26,r*.31,0,0,tau);
   c.strokeStyle='rgba(193,160,249,'+(.34*(1-a)**2)+')';c.stroke();
  }
  for(let j=0;j<18;j++){
   c.fillStyle='rgba(233,208,250,'+(.06+.13*(.5+.5*Math.sin(et*1.6+j)))+')';
   c.fillRect((58+35*j+et*(1+j%3))%W,((27+41*j-1.5*et)%230+230)%230,j%7===0?1.5:1,1);
  }
 }
 c.beginPath();c.ellipse(x+2,y,26,5.5,0,0,tau);c.fillStyle='#0a041a82';c.fill();
 const size=103;
 c.drawImage(actor.atlas,(n%4)*128,Math.floor(n/4)*128,128,128,x-size*.5,y-size*115/128,size,size);
 c.restore();
}
function paintChronicle(c,actor,kind,t,u){
 if(actor.stage)return paintReflection(c,actor,kind,t,u);
 // This neutral stage is a deliberate placeholder, not a canonical scene.
 const moving=kind==='walk'||kind==='approach',hovering=kind==='hover'&&(actor.form==='bruxa'||actor.form==='coruja');
 const n=hovering?8+Math.floor(t*8)%4:moving?4+Math.floor(t*8)%4:Math.floor(t*4)%4;
 const size=188,x=W/2+(moving?42*(ease(u)-.5):0),ground=F-(hovering?12+Math.sin(t*4)*3:0);
 c.save();c.setTransform?.(2,0,0,2,0,0);c.clearRect(0,0,W,H);
 const g=c.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#211a34');g.addColorStop(1,'#110d1e');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#09071090';c.beginPath();c.ellipse(x,F+2,42,7,0,0,Math.PI*2);c.fill();
 c.imageSmoothingEnabled=true;
 c.drawImage(actor.atlas,(n%4)*128,Math.floor(n/4)*128,128,128,x-size*.5,ground-size*116/128,size,size);
 c.restore();
}
let run=null,serial=0,voiceAudio=null,voiceFailed=false,voiceState='off',loading=false,voiceAttempt=0,requestedScene=-1,clipTimer=null;
function clearClipTimer(){if(clipTimer!==null){window.clearTimeout?.(clipTimer);clipTimer=null;}}
function enforceClip(a){
 clearClipTimer();
 const clip=segment();if(a!==voiceAudio||!run?.voice||run.paused||voiceFailed||!clip||a.paused)return;
 const remaining=clip[1]-a.currentTime;
 if(remaining<=.012){a.pause();loading=false;voiceState='ready';return;}
 if(window.setTimeout)clipTimer=window.setTimeout(()=>enforceClip(a),Math.max(20,Math.min(750,Math.ceil(remaining*1000))));
}
function releaseAudio(){clearClipTimer();voiceAttempt++;if(voiceAudio){try{voiceAudio.pause();voiceAudio.removeAttribute?.('src');voiceAudio.load?.();}catch(_){}}voiceAudio=null;voiceFailed=false;loading=false;requestedScene=-1;voiceState='off';}
function restingVoice(){return !run?.voice?'off':!run.track?'captions':voiceFailed?'unavailable':run.paused?'paused':'ready';}
function stopVoice(){clearClipTimer();voiceAttempt++;if(voiceAudio){try{voiceAudio.pause();}catch(_){}}loading=false;requestedScene=-1;voiceState=restingVoice();}
function voiceTrack(filmKey,data){
 const canonical=narration.clips[filmKey==='moon'?'forest':filmKey];
 if(canonical)return {source:narration.source,clips:canonical};
 const id=CHRONICLE_KEY.exec(filmKey),v=data.voice;
 if(!id||v?.approved!==true||!Array.isArray(v.clips)||v.clips.length!==data.scenes.length)return null;
 const base='assets/v1.1/chronicles/'+id[1]+'/'+id[2]+'/'+id[3]+'-'+id[4];
 if(!['.wav','.mp3','.ogg'].some(ext=>v.source===base+ext))return null;
 if(v.clips.some((c,i)=>!Array.isArray(c)||c.length!==2||!c.every(Number.isFinite)||c[0]<0||c[1]<=c[0]||c[1]-c[0]>data.scenes[i][3]+.25||(i&&c[0]<v.clips[i-1][1])))return null;
 return {source:v.source,clips:v.clips};
}
function segment(){return run?.track?.clips[run.index]||null;}
function reportFailure(a){if(a!==voiceAudio||!run||!run.voice)return;clearClipTimer();voiceAttempt++;voiceFailed=true;loading=false;voiceState='unavailable';try{a.pause();}catch(_){}emit();}
function seek(a,clip){if(!run||!clip)return false;let target=clip[0]+Math.max(0,run.elapsed-.18);if(target>=clip[1]-.025)return false;try{if(Math.abs(a.currentTime-target)>.22)a.currentTime=target;return true;}catch(_){return false;}}
function requestVoice(force=false){
 if(!run||run.waiting||!run.voice||run.paused||voiceFailed)return;
 const clip=segment();if(!clip||run.elapsed>clip[1]-clip[0]+.18){if(voiceAudio)voiceAudio.pause();clearClipTimer();voiceState=restingVoice();return;}
 try{
  if(!voiceAudio){const AudioClass=window.Audio;if(!AudioClass){voiceState='unavailable';voiceFailed=true;return;}const a=new AudioClass();voiceAudio=a;a.preload='metadata';a.volume=.94;a.src=run.track.source;
    a.addEventListener('loadedmetadata',()=>{if(a!==voiceAudio||!run?.voice||run.paused)return;seek(a,segment());});
    a.addEventListener('error',()=>reportFailure(a));a.addEventListener('playing',()=>{if(a===voiceAudio&&run?.voice&&!run.paused&&!voiceFailed){loading=false;voiceState='playing';enforceClip(a);}});
    a.addEventListener('waiting',()=>{if(a===voiceAudio&&run?.voice&&!run.paused&&!voiceFailed){voiceState='loading';}});
    a.addEventListener('timeupdate',()=>{if(a===voiceAudio)enforceClip(a);});
    a.addEventListener('seeked',()=>{if(a===voiceAudio)enforceClip(a);});
  }
  let a=voiceAudio;const changed=requestedScene!==run.index;
  if(changed||force){requestedScene=run.index;seek(a,clip);}
  if(!force&&!changed)return;
  let attempt=++voiceAttempt;loading=true;voiceState='loading';let p=a.play();
  if(p&&typeof p.then==='function'){p.then(()=>{if(attempt!==voiceAttempt||a!==voiceAudio)return;if(!run?.voice||run.paused){a.pause();return;}if(voiceFailed)return;loading=false;seek(a,segment());voiceState='playing';enforceClip(a);}).catch(()=>{if(attempt===voiceAttempt)reportFailure(a);});}else{loading=false;voiceState='playing';}
 }catch(_){if(voiceAudio)reportFailure(voiceAudio);else{voiceState='unavailable';voiceFailed=true;}}
}
function syncVoice(){
 if(!run||!run.voice||run.paused||voiceFailed||!voiceAudio)return;
 let a=voiceAudio,clip=segment();if(!clip){stopVoice();return;}
 if(run.elapsed>=clip[1]-clip[0]+.18||a.currentTime>=clip[1]){if(!a.paused)a.pause();clearClipTimer();voiceState='ready';return;}
 if(a.readyState>=1&&!a.paused&&!loading)seek(a,clip);
}
function stop(){serial++;releaseAudio();run=null;}
function finish(result){if(!run)return;let cb=run.done;stop();if(result)cb(result);else cb();}
function setPaused(value){if(!run)return false;if(run.paused===value)return value;run.paused=value;run.last=null;if(value)stopVoice();else requestVoice(true);emit();return value;}
function pause(){return setPaused(!run?.paused);}
function voice(v){if(!run)return;run.voice=!!v;if(!v)stopVoice();else{if(voiceFailed)releaseAudio();voiceFailed=false;voiceState=restingVoice();requestVoice(true);}emit();}
window.document?.addEventListener('visibilitychange',()=>{if(window.document.hidden&&run)setPaused(true);});
function voices(){return [];}
function play(key,canvas,update,done,narrationEnabled=true){
 stop();const data=films[key];if(!data){done();return;}
 const alternate=typeof key==='string'&&key.startsWith('chronicle:'),actor=alternate?chronicleActor(key,data):null;
 if(alternate&&!actor){done({status:'unavailable'});return;}
 const id=++serial;
 run={id,key,data,actor,waiting:!!actor,track:voiceTrack(key,data),newScenery:actor?null:window.PrinceLateFilmScenery?.prepare(key),ctx:canvas.getContext('2d'),index:0,elapsed:0,last:null,lastPaint:-Infinity,paused:window.document?.hidden===true,voice:!!narrationEnabled,update,done};
 function start(){if(run?.id!==id)return;run.waiting=false;if(run.voice){voiceState=restingVoice();requestVoice(true);}emit();requestAnimationFrame(t=>tick(t,id));}
 if(!actor){start();return;}
 Promise.all([chronicleAtlas(actor),chronicleStage(actor.stage)]).then(([image,plate])=>{
  if(run?.id!==id)return;actor.atlas=image;actor.plate=plate;start();
 },()=>{if(run?.id===id)finish({status:'unavailable'});});
}
function emit(){let f=run;if(!f)return;let d=f.data.scenes,sc=d[f.index],total=d.reduce((a,b)=>a+b[3],0),spent=d.slice(0,f.index).reduce((a,b)=>a+b[3],0)+f.elapsed;f.update({title:sc[1],line:sc[2],index:f.index+1,count:d.length,percent:cl(100*spent/total,0,100),paused:f.paused,voiceEnabled:f.voice,voiceState});}
function tick(now,id){if(!run||run.id!==id)return;let f=run,dt=f.last==null?0:cl((now-f.last)/1000,0,.12);f.last=now;if(!f.paused)f.elapsed+=dt;let sc=f.data.scenes[f.index];if(f.elapsed>=sc[3]){f.elapsed-=sc[3];f.index++;if(f.index>=f.data.scenes.length){finish();return;}sc=f.data.scenes[f.index];requestVoice(true);f.lastPaint=-Infinity;}syncVoice();if(!f.paused&&now-f.lastPaint>=32){f.lastPaint=now;emit();const progress=cl(f.elapsed/sc[3],0,1);if(f.actor)paintChronicle(f.ctx,f.actor,sc[0],f.elapsed,progress);else paint(f.ctx,sc[0],f.elapsed,progress);}requestAnimationFrame(t=>tick(t,id));}
function paint(c,kind,t,u){
const q=ease(u),desert=/rabbit|desert|moon/.test(kind),dark=/witch|curse|abduct|omen|moon/.test(kind),outside=/journey|abduct|omen/i.test(kind),ground=F;
c.save();c.setTransform?.(2,0,0,2,0,0);c.imageSmoothingEnabled=true;c.clearRect(0,0,W,H);
const gradient=(x,y,xx,yy,stops)=>{let g=c.createLinearGradient(x,y,xx,yy);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g;};
const rad=(x,y,r,a,b='#ffffff00')=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function ellipse(x,y,rx,ry,col,stroke=null,lw=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
function path(d,col,stroke=null,lw=1){let p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p);}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke(p);}}
function line(x,y,xx,yy,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();}
function glow(x,y,r,col){rect(x-r,y-r,r*2,r*2,rad(x,y,r,col));}
function arch(x,y,w,h){return 'M'+x+' '+(y+h)+' V'+(y+w*.6)+' Q'+x+' '+(y+w*.14)+' '+(x+w*.5)+' '+y+' Q'+(x+w)+' '+(y+w*.14)+' '+(x+w)+' '+(y+w*.6)+' V'+(y+h)+' Z';}
const newPlate=run?.newScenery?.(c,kind);
if(kind.startsWith('owl')){
 if(!newPlate){
  window.PrinceArt.background(c,'celestial',kind==='owlguardian'?2:kind==='owlflight'?1:0,90+q*160,t,W,H,{});
  const island=(x,y,w)=>{path('M'+x+' '+y+' H'+(x+w)+' L'+(x+w-18)+' '+(y+22)+' L'+(x+w*.52)+' '+(y+39)+' L'+(x+16)+' '+(y+20)+' Z','#49547e','#8195bb',1.4);rect(x,y,w,4,'#d8e9ff');};
  island(20,ground,180);island(270,ground-12,190);if(kind==='owlflight')island(192,ground-96,94);
 }
}else if(!newPlate&&!window.PrinceCinemaScenery?.paint(c,kind,run?.key||'',t,u)){
const forest=/fox|promise|princeabduct/i.test(kind);const sky=gradient(0,0,0,H,dark?['#18142e','#54344e','#a26778']:desert?['#9d6578','#eeb081','#ffe4b3']:['#283650','#81677b','#eab48f']);rect(0,0,W,H,sky);
if(forest&&window.PrinceArt){window.PrinceArt.background(c,'forest',kind==='foxomen'?2:0,80+q*130,t,W,H,{});}else if(desert&&outside&&window.PrinceArt){window.PrinceArt.background(c,'desert',kind==='moonomen'?2:0,60+q*95,t,W,H,{});}else if(outside){let sx=355,sy=68;glow(sx,sy,100,dark?'#d4bcff85':'#ffe1a99b');ellipse(sx,sy,28,28,dark?'#f5e5ee':'#fff0c8');if(dark){for(let j=0;j<39;j++){let x=(j*127+11)%W,y=(j*53+19)%164;c.globalAlpha=.35+.6*Math.abs(Math.sin(t*.7+j));ellipse(x,y,j%8===0?1.5:.65,j%8===0?1.5:.65,'#fff2dc');}c.globalAlpha=1;}
 for(let z=0;z<4;z++){let y=145+z*42,d='M -20 360 L -20 '+y;for(let x=-20;x<=500;x+=20)d+=' L '+x+' '+(y+Math.sin(x/(61+z*14)+z*2+q*.32)*24+Math.cos(x/32+z)*5);d+=' L 500 360 Z';path(d,(desert?['#d0a08a','#b68270','#926052','#674653']:['#756479','#57536f','#3f3e59','#292d49'])[z]);}
 function castle(x,y,w,col){rect(x,y,w,ground-y,col);path('M'+(x-5)+' '+y+' L'+(x+w/2)+' '+(y-49)+' L'+(x+w+5)+' '+y+' Z',dark?'#32213f':'#654c67','#302c42',1);rect(x-3,y,w+6,6,'#c19b8b60');for(let j=0;j<4;j++){let yy=y+18+j*31;if(yy>ground-20)break;path(arch(x+w*.4,yy,w*.18,18),'#e9b97b');glow(x+w*.49,yy+9,15,'#e9b67b42');}rect(x+w*.2,ground-3,w*.6,3,'#241c30');}
 castle(278-q*7,107,56,desert?'#916753':'#40384e');castle(225-q*5,150,43,desert?'#b17e63':'#65516a');castle(342-q*8,132,48,desert?'#7e5b57':'#47354e');castle(391-q*5,170,34,desert?'#a17059':'#5b4960');
}else{
 rect(0,0,W,ground,gradient(0,0,W,ground,dark?['#2c253d','#594059','#2b223c']:['#625063','#9a7780','#55415e']));
 for(let y=12;y<ground;y+=25)for(let x=-46+((y/25|0)%2)*24;x<W;x+=48){rect(x,y,47,24,'#21192f27');rect(x+1,y+1,45,1,'#edc9b51c');rect(x+1,y+22,45,1,'#130f2540');}
 for(let x of [44,204,364]){path(arch(x-8,37,88,188),'#251d34','#af8b9577',2);path(arch(x,44,72,174),gradient(x,44,x,218,['#354665','#827b9d','#ddab9b']));c.save();c.clip(new Path2D(arch(x,44,72,174)));ellipse(x+47,83,12,12,'#ffe0b8');path('M'+x+' 183 L'+(x+15)+' 138 L'+(x+37)+' 170 L'+(x+63)+' 132 L'+(x+85)+' 178 V225 H'+x+' Z','#43445f');rect(x+34,44,4,174,'#4a3a53');rect(x,134,72,4,'#4a3a53');c.restore();rect(x-9,219,90,6,'#ba9190');rect(x-9,225,90,4,'#44334c');path('M'+(x+6)+' 95 L'+(x+64)+' 95 L'+(x+135)+' 297 L'+(x+28)+' 297 Z',gradient(x,95,x+90,290,['#f9d2b022','#e0b7d000']));}
 for(let x of [8,151,311,472]){rect(x-6,11,12,276,gradient(x-6,0,x+6,0,['#3b2d46','#b59399','#60475f']));rect(x-10,17,20,8,'#ac8c91');rect(x-12,279,24,9,'#9d7d89');}
 for(let x of [122,358]){let f=Math.sin(t*13+x)*3;glow(x,174,69,'#ffc27769');path('M'+(x-6)+' 188 L'+(x+5)+' 188 L'+(x+3)+' 210 L'+(x-3)+' 210 Z','#79533d','#d19c68',1);path('M'+(x-7)+' 188 Q'+(x-12)+' 177 '+(x-3)+' 166 Q'+(x+f)+' 157 '+(x+2)+' 151 Q'+(x+10)+' 169 '+(x+7)+' 182 Q'+(x+5)+' 190 '+(x-7)+' 188 Z',gradient(x,153,x,190,['#fff4b7','#ffc85c','#e76a3f']));}
}
rect(0,ground,W,H-ground,gradient(0,ground,0,H,forest?['#385c4e','#172b38']:desert?['#79534d','#473347']:['#51445d','#241d36']));rect(0,ground,W,2,'#b99a8a');for(let j=0;j<9;j++)line(j*60-12,ground+18,j*60+20,H,'#bfa3a327',1);
}
function actor(type,x,y,scale=1,flip=false,moving=false,emotion='normal',action=null,phase=u){
 c.save();c.translate(x,y);c.scale((flip?-1:1)*scale,scale);
 let motion=action||(moving?'walk':'idle'),b=motion==='walk'?-Math.abs(Math.sin(t*Math.PI*2))*3.4:motion==='float'?Math.sin(t*3.6)*4:Math.sin(t*2.3+x*.02)*.7;
 ellipse(0,2,type==='witch'?36:30,5,'#110c2531');c.translate(0,b);
 if(type==='guardian'||type==='moonMage'||type==='emeraldGuard'){let n=type==='guardian'?Math.floor(t*5)%4:8+Math.floor(t*5)%4,sz=type==='guardian'?142:132;if(window.PrinceArt?.frame(c,'enemy',n,-sz/2,-sz*.94,sz,sz,false,'real')){c.restore();return;}}

 let animal=['sapo','coelho','raposa','coruja'].includes(type);
 if(animal&&window.PrinceArt){let ph=((t*1.38)%1+1)%1,n=motion==='fly'?8+Math.floor(t*9)%4:motion==='hop'?(ph<.18?8:ph<.45?9:ph<.71?10:ph<.89?11:12):motion==='walk'?4+Math.floor(t*12)%4:motion==='react'?15:Math.floor(t*4)%4;let size=type==='coelho'?122:110;if(window.PrinceArt.frame(c,type,n,-size/2,-size*.94,size,size,false,'real')){c.restore();return;}}
 if(['prince','princess','witch'].includes(type)){
  let pose=['cast','reach','react'].includes(motion)||emotion==='sad'?'react':'idle',im=portraits[type+'/'+pose];
  if(im?.naturalWidth){let hh=type==='witch'?190:174,ww=hh*im.naturalWidth/im.naturalHeight;let baseFacesRight=type==='prince'||(type==='princess'&&pose==='react');c.save();if(!baseFacesRight)c.scale(-1,1);
    c.imageSmoothingEnabled=true;let a=motion==='walk'?Math.sin(t*Math.PI*2)*.022:motion==='float'?Math.sin(t*3)*.025:motion==='cast'?-Math.sin(Math.PI*phase)*.025:motion==='react'?-Math.sin(Math.PI*phase)*.038:0;c.rotate(a);
    if(!window.PrinceRig?.draw(c,im,type,pose,motion,t,cl(phase,0,1),ww,hh))c.drawImage(im,-ww/2,-hh,ww,hh);
    c.restore();c.restore();return;
  }
 }
 let ink='#302238',blink=Math.sin(t*1.8+x)>.995,step=moving?Math.sin(t*9)*7:0;
 if(type==='sapo'||type==='coelho'){let rabbit=type==='coelho',fur=rabbit?['#d6b8a6','#ad877d','#795960']:['#c4d66c','#76a74e','#416b42'],belly=rabbit?'#f6ddc5':'#d7e5a0';if(rabbit){path('M-17 -49 Q-38 -95 -22 -105 Q-8 -99 -7 -53 Z',gradient(-30,-100,-9,-48,fur),ink,2);path('M10 -53 Q12 -110 29 -106 Q45 -96 23 -49 Z',gradient(10,-108,28,-50,fur),ink,2);path('M-20 -60 Q-31 -94 -22 -96 Q-16 -90 -13 -61 Z','#d8949a');path('M16 -59 Q18 -95 27 -97 Q33 -90 21 -60 Z','#d8949a');}
 ellipse(0,-22,28,24,gradient(-22,-45,20,0,fur),ink,2);ellipse(0,-16,18,18,belly);ellipse(-20,-5,17,9,fur[1],ink,1.4);ellipse(20,-5,17,9,fur[1],ink,1.4);ellipse(0,-48,31,25,gradient(-20,-72,22,-24,fur),ink,2);
 for(let d of [-1,1]){ellipse(d*13,-54,10,13,'#f9efd4',ink,1.2);if(blink)line(d*13-7,-52,d*13+7,-52,ink,2);else{ellipse(d*13+2,-53,5.4,8,'#34263b');ellipse(d*13+3.5,-56,2,2.6,'#fff7dc');}ellipse(d*20,-40,5,2.5,'#da947b85');}
 path('M-12 -37 Q0 -28 12 -37',null,'#514342',1.7);if(rabbit){ellipse(0,-43,4,2.8,'#bc707c');for(let d of [-1,1]){line(d*12,-37,d*28,-39,'#a88a86',.8);line(d*12,-35,d*29,-33,'#a88a86',.8);}}
 c.save();c.translate(-3,rabbit?-70:-71);c.rotate(-.13);path('M-15 6 L-18 -12 L-8 -5 L0 -17 L9 -5 L19 -12 L15 6 Z',gradient(0,-17,0,6,['#fff3a5','#e5b34f','#96643d']),ink,1.3);ellipse(0,-1,3.1,4,'#ba567d');c.restore();c.restore();return;}
 if(type==='witch'){
 let cloak=gradient(-30,-108,35,0,['#654675','#36263f','#20192f']),hair=gradient(-23,-133,25,-63,['#a69ac7','#6b5b98','#493b68']);
 path('M-28 -106 Q-48 -91 -54 -6 Q-30 5 -3 -2 Q25 9 48 -3 Q40 -83 27 -106 Z',cloak,ink,2);
 path('M-31 -133 Q-43 -93 -26 -68 Q-19 -89 -7 -96 Q18 -77 34 -72 Q49 -114 26 -137 Z',hair,ink,1.5);
 path('M-22 -126 Q-30 -109 -18 -91 Q-8 -83 6 -88 Q28 -94 26 -119 Q17 -133 -2 -135 Z',gradient(-20,-135,22,-86,['#f2d6b0','#c8b29f','#9d7f99']),ink,1.6);
 path('M-23 -128 Q-4 -151 26 -133 Q32 -120 20 -108 Q14 -122 7 -126 Q-2 -111 -21 -110 Z',hair,ink,1.3);
 for(let d of [-1,1]){path('M'+(d*10-6)+' -110 Q'+(d*10)+' -116 '+(d*10+6)+' -110 Q'+(d*10)+' -104 '+(d*10-6)+' -110 Z','#efe9af',ink,1);ellipse(d*10+1,-110,2.7,4,'#76584b');line(d*10-6,-117,d*10+5,-119,'#4b325d',1.6);}
 path('M4 -110 Q5 -103 10 -100 L3 -99',null,'#a17b88',1.3);path('M-8 -96 Q3 -90 12 -97',null,'#674157',2);
 path('M-46 -131 Q-23 -142 -8 -140 Q0 -160 14 -179 Q10 -188 22 -194 Q21 -159 35 -140 Q54 -137 58 -129 Q12 -113 -46 -131 Z',gradient(-40,-179,45,-120,['#6c4e82','#43304f','#251b37']),ink,2);path('M-13 -142 Q7 -136 34 -140 L30 -148 Q7 -143 -10 -149 Z','#9b6888');ellipse(8,-144,4,3,'#f0bd83');
 path('M21 -105 Q35 -95 46 -76 L36 -68 Q25 -80 13 -90 Z',cloak,ink,1.5);ellipse(44,-74,6,8,'#cbb39e',ink,1.2);line(50,-121,50,0,'#8b604d',5);line(48,-121,48,-3,'#c69a77',1.8);glow(50,-121,28,'#c89fff90');path('M50 -135 L59 -121 L50 -109 L41 -121 Z','#c8afff','#f0dcff',1.5);ellipse(0,-86,5,6,'#c699b6',ink,1);c.restore();return;}
 let princess=type==='princess',hair=princess?gradient(-30,-145,28,-84,['#ffdc8b','#c88b48','#805035']):gradient(-30,-145,28,-84,['#956849','#61423f','#392b3c']),fabric=princess?gradient(-45,-108,47,-1,['#f0b4c7','#c66c9a','#843b70']):gradient(-30,-105,30,0,['#8cb8ce','#477ca5','#304e78']),skin=gradient(-21,-138,22,-91,['#ffdfb9','#efb78f','#c98577']);
 if(princess)path('M-27 -143 Q-44 -112 -37 -72 Q-20 -51 -11 -90 L22 -85 Q46 -62 38 -113 Q38 -147 8 -151 Z',hair,ink,1.8);
 else path('M-20 -105 Q-42 -95 -40 -44 L-58 -5 Q-25 9 -8 -12 L14 -99 Z',gradient(-55,-96,0,0,['#b25f77','#75394f','#472a49']),ink,1.8);
 if(princess){path('M-15 -100 Q-28 -95 -29 -75 Q-20 -61 -20 -49 Q-47 -25 -48 0 Q0 16 48 0 Q43 -28 20 -49 Q22 -67 29 -75 Q28 -95 15 -100 Z',fabric,ink,2);path('M-12 -49 Q-19 -24 -22 1 Q0 9 22 1 Q19 -24 12 -49 Z',gradient(-20,-50,22,0,['#f9d0d4','#e8a4be','#b56c97']),'#f6c8c6',1);path('M-24 -89 Q0 -76 24 -89 L18 -99 Q0 -89 -18 -99 Z','#f9d2d9','#e4aeb7',1);path('M-20 -49 Q0 -44 20 -49',null,'#e6bb83',3);}
 else{path('M-19 -40 L-20 '+(-3+step)+' Q-6 4 -4 '+(-3+step)+' L-2 -40 Z','#38445f',ink,1.6);path('M3 -40 L5 '+(-3-step)+' Q20 4 20 '+(-3-step)+' L19 -40 Z','#38445f',ink,1.6);path('M-20 -102 Q-33 -89 -25 -42 L25 -42 Q33 -89 20 -102 Z',fabric,ink,2);path('M-13 -99 L0 -78 L13 -99','#e6c286','#6e6178',1.2);path('M-25 -49 Q0 -44 25 -49 L25 -42 H-25 Z','#a27c52','#46344d',1.4);rect(-4,-49,8,8,'#f1c878');}
 for(let d of [-1,1]){let yy=-68+d*step*.45;path('M'+(d*22)+' -96 Q'+(d*34)+' -85 '+(d*31)+' '+yy+' Q'+(d*25)+' '+(yy+4)+' '+(d*22)+' '+(yy-5)+' L'+(d*17)+' -89 Z',fabric,ink,1.3);ellipse(d*28,yy,5,7,skin,ink,1);}
 path('M-8 -109 L-9 -96 Q0 -91 9 -96 L8 -109 Z',skin,ink,1);
 ellipse(0,-124,25,30,skin,ink,1.8);ellipse(-25,-122,4.5,7,skin,ink,1);ellipse(25,-122,4.5,7,skin,ink,1);
 path(princess?'M-25 -125 Q-34 -146 -9 -153 Q15 -161 30 -139 Q35 -127 24 -115 Q19 -138 2 -141 Q-5 -131 -25 -125 Z':'M-25 -124 Q-33 -145 -13 -155 Q8 -164 28 -142 Q35 -130 23 -115 Q20 -134 6 -139 Q-9 -131 -25 -124 Z',hair,ink,1.5);
 for(let d of [-1,1]){let a=d*10;if(blink){line(a-6,-121,a+6,-121,'#51334e',1.5);}else{path('M'+(a-6)+' -121 Q'+a+' -126 '+(a+6)+' -121 Q'+a+' -116 '+(a-6)+' -121 Z','#fff5e8','#5d4053',.9);ellipse(a+1,-121,2.6,3.7,princess?'#446a81':'#594a57');ellipse(a+2,-122.5,.9,1.1,'#fff');}path('M'+(a-5)+' -129 Q'+a+' -132 '+(a+5)+' -129',null,'#684752',1.2);ellipse(d*16,-113,4.5,2.5,'#db888e67');}
 path('M0 -120 Q-3 -115 2 -114',null,'#c78c7d',1);path(emotion==='sad'?'M-5 -107 Q0 -111 5 -107':'M-5 -108 Q0 -104 5 -108',null,'#9e5367',1.5);
 c.save();c.translate(0,-153);path('M-20 6 L-24 -15 L-10 -7 L0 -22 L11 -7 L24 -15 L20 6 Z',gradient(0,-22,0,6,['#fff4b1','#e9ba56','#b28148']),ink,1.6);path('M-20 2 H20',null,'#fce3a0',1.2);ellipse(0,-4,4,5,princess?'#bb6389':'#597faa',ink,.7);c.restore();c.restore();
}
function magic(x,y,p){p=cl(p,0,1);if(p<=.005)return;let r=22+p*78;glow(x,y,r,'#d5a8ffb5');for(let j=0;j<32;j++){let a=j*6.283/32+t*2.9,rr=8+p*57+Math.sin(j*3+t*6)*13,xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;let z=1.5+(j%5===0?2:0);path('M'+xx+' '+(yy-z*2)+' L'+(xx+z)+' '+yy+' L'+xx+' '+(yy+z*2)+' L'+(xx-z)+' '+yy+' Z',j%2?'#f3d3ff':'#fff1c1');}if(p>.76){c.globalAlpha=(p-.76)*2.3;ellipse(x,y,24,34,'#fff5e7');c.globalAlpha=1;}}
function beam(x,y,xx,yy,p){if(p<=0)return;c.save();c.globalAlpha=p;path('M'+x+' '+y+' Q'+((x+xx)/2)+' '+(Math.min(y,yy)-35)+' '+xx+' '+yy,null,'#ad83ed70',16);path('M'+x+' '+y+' Q'+((x+xx)/2)+' '+(Math.min(y,yy)-35)+' '+xx+' '+yy,null,'#ebd7ff',3.5);c.restore();}
const smooth=(a,b,v=u)=>{let x=cl((v-a)/(b-a),0,1);return x*x*(3-2*x);};
const stride=(a,b)=>a+(b-a)*smooth(.07,.72),hopCycle=(t*1.38)%1,hop=Math.max(0,Math.sin(Math.PI*cl((hopCycle-.10)/.80,0,1)))*23;
let focus=240,zoom=1+.05*smooth(0,.9);
if(kind==='wedding'){zoom+=.11*smooth(.52,.85);}
if(/curse|sacrifice/i.test(kind)){zoom+=.10*Math.sin(Math.PI*u);focus=240-24*smooth(.15,.49)+12*smooth(.65,.9);}
if(/abduct/i.test(kind)){focus=240+36*smooth(.26,.8);zoom+=.05*smooth(.30,.8);}
if(/letter/i.test(kind)){zoom+=.12*smooth(.45,.85);focus=245;}
if(/omen/i.test(kind)){zoom+=.06*smooth(.40,.9);focus=254;}
c.save();c.translate(W/2,H/2+4);c.scale(zoom,zoom);c.translate(-focus,-H/2);
if(kind==='wedding'){
 let meet=smooth(.03,.60),px=114+83*meet,rx=365-84*meet,walking=u<.60,curtsy=u>.63&&u<.91;
 actor('prince',px,F,1.08,false,walking,'normal',walking?'walk':curtsy?'bow':'idle',smooth(.62,.92));
 actor('princess',rx,F,1.07,true,walking,'normal',walking?'walk':curtsy?'bow':'idle',smooth(.64,.94));
 if(u>.56){glow(240,177,60,'#ffdbba30');for(let j=0;j<5;j++){let v=(t*.45+j*.2)%1;ellipse(240+Math.sin(j*3+v*4)*24,206-v*46,1.5,1.5,'#f7db9c');}}
}else if(kind==='witch'){
 let arrival=smooth(.09,.68),anger=smooth(.55,.94);
 actor('prince',132-13*anger,F,1.0,false,false,'normal',u>.62?'react':'idle',anger);
 actor('princess',211-9*anger,F,1.0,false,false,'normal',u>.59?'reach':'idle',anger);
 let wx=516-157*arrival,wy=F-6*(1-arrival);
 actor('witch',wx,wy,1.05,true,u<.68,'normal',u<.66?'float':u>.72?'cast':'idle',anger);
 if(u>.60)magic(wx-48,155,(u-.60)*2.4);
}else if(kind==='curse'||kind==='rabbitcurse'){
 let a=smooth(.16,.51),power=Math.sin(Math.PI*cl((u-.15)/.58,0,1));
 actor('witch',358,F,1.03,true,false,'normal',u>.12&&u<.83?'cast':'idle',smooth(.13,.81));
 actor('princess',218+18*a,F,1.0,true,false,'normal',u>.18&&u<.88?'reach':'idle',smooth(.16,.90));
 let before=u<.48,form=kind==='curse'?(before?'prince':'sapo'):(before?'sapo':'coelho'),x=134-16*a;
 actor(form,x,F-power*14,1.10,false,false,'normal',before&&form==='prince'?'react':power>.4?'react':'idle',smooth(.14,.65));
 beam(308,160,x,219,power);magic(x,218,power);
 if(power>.86){c.globalAlpha=(power-.86)*1.0;rect(0,0,W,H,'#f8deff');c.globalAlpha=1;}
}else if(kind==='sacrifice'){
 let advance=smooth(.08,.45),power=Math.sin(Math.PI*cl((u-.27)/.57,0,1));
 actor('princess',136-11*power,F,1.03,false,false,'normal','reach',smooth(.15,.90));
 actor('coelho',190+72*advance,F-(u<.45?hop:power*10),1.10,false,u<.45,'normal',u<.45?'hop':power>.4?'react':'idle');
 actor('witch',372,F,1.04,true,false,'normal','cast',smooth(.2,.88));
 beam(321,158,248,237,power);magic(248,235,power);
}else if(kind==='princeabduct'||kind==='abduct'||kind==='desertabduct'){
 let leave=smooth(.20,.92),xx=333+132*leave,yy=F-140*leave;
 if(kind==='princeabduct')actor('princess',130+16*smooth(.02,.23),F,1.04,false,false,'normal','reach',smooth(.08,.92));
 else actor(kind==='abduct'?'sapo':'coelho',109+32*smooth(.05,.32),F-(u<.36?hop*.6:0),1.12,false,u<.36,'normal',u<.36?'hop':'react');
 actor('witch',xx,yy,1.02,true,true,'normal','float');
 actor(kind==='princeabduct'?'coelho':'princess',xx-77,yy+12,.98,true,true,'normal',kind==='princeabduct'?'react':'reach',smooth(.2,.9));
 magic(xx-42,yy-72,.35+leave*.50);
}else if(kind==='owlcurse'){
 let power=Math.sin(Math.PI*cl((u-.12)/.76,0,1)),lift=smooth(.54,.96)*55;
 actor('coelho',88,F,1,false,false);
 actor(u<.49?'raposa':'coruja',240,F-18*power-lift,1.3,false,false,'normal',u<.49?'idle':'fly');
 magic(240,F-65-lift,power);glow(240,F-72-lift,74,'#a8dcff60');
}else if(kind==='owlflight'){
 let x=70+340*smooth(.03,.96),y=F-20-112*Math.sin(Math.PI*u)-34*Math.sin(2*Math.PI*u)**2;
 actor('coruja',x,y,1.18,false,false,'normal','fly');
 c.save();c.globalAlpha=.5;for(let j=0;j<5;j++){let k=(t*.9+j*.2)%1;line(x-28-k*65,y-25+j*4,x-43-k*65,y-20+j*4,'#d6edff',1.5);}c.restore();
}else if(kind==='owlguardian'){
 actor('coruja',115+22*smooth(.02,.7),F-24-12*Math.sin(t*3),1.15,false,false,'normal','fly');
 let g=window.PrinceCelestialEnemies;
 if(g)g.draw(c,{boss:true,kind:'mago',id:100,dir:-1,magicCharge:.4},t,273,F-158,150,150);
 else actor('emeraldGuard',348,F-12,1.18,true,false);
 magic(353,178,.25+.16*Math.sin(t*3)); 
}else if(kind==='foxcurse'){
 let power=Math.sin(Math.PI*cl((u-.13)/.69,0,1));actor(u<.53?'princess':'raposa',240,F-power*13,1.12,false,false,'normal',u<.53?'reach':'idle',smooth(.12,.70));magic(240,218,power);glow(240,266,66,'#a5ffc25c');
}else if(kind==='foxjourney'||kind==='journey'||kind==='rabbitjourney'){
 let form=kind==='foxjourney'?'raposa':kind==='rabbitjourney'?'coelho':'sapo',walk=smooth(.03,.92),move=u>.03&&u<.92,x=44+walk*292;
 actor(form,x,F-(move?hop:0),1.14,false,move,'normal',move?'hop':'idle');
 if(move&&hop<4)for(let j=0;j<4;j++){let v=(t*1.6+j*.25)%1;c.globalAlpha=.28*(1-v);ellipse(x-35-v*20,F-3-v*5,1.4,1.2,'#ead2b1');}c.globalAlpha=1;
}else if(kind==='foxomen'||kind==='omen'||kind==='moonomen'){
 let form=kind==='foxomen'?'raposa':kind==='moonomen'?'coelho':'sapo',guard=kind==='foxomen'?'emeraldGuard':kind==='moonomen'?'moonMage':'guardian';
 actor(form,112+24*smooth(.03,.43),F-(u<.43?hop*.45:0),1.10,false,u<.43,'normal',u<.43?'hop':'idle');
 let gx=337-8*smooth(.34,.82);actor(guard,gx,F,1.14,true,false);
 if(u>.35)glow(gx,221,58,kind==='foxomen'?'#a6e9cc38':'#c8a5f835');
 if(u>.50)magic(gx,210,.23+.12*Math.sin(t*2));
}else if(kind==='foxrescue'||kind==='promise'||kind==='rescue'||kind==='rabbitrescue'){
 let arrive=smooth(.03,.66),moving=u<.66;
 let form=kind==='foxrescue'||kind==='promise'?'raposa':kind==='rescue'?'sapo':'coelho',other=kind==='foxrescue'||kind==='promise'?'coelho':'princess';
 actor(form,99+100*arrive,F-(moving?hop*.6:0),1.13,false,moving,'normal',moving?'hop':'idle');
 actor(other,360-80*arrive,F,1.10,true,moving,'normal',moving?(other==='coelho'?'hop':'walk'):other==='princess'?'bow':'idle',smooth(.65,.92));
 if(u>.64){let y=191-24*smooth(.63,.93);path('M240 '+(y+11)+' C214 '+(y-10)+' 231 '+(y-25)+' 240 '+(y-9)+' C249 '+(y-25)+' 266 '+(y-10)+' 240 '+(y+11)+' Z','#f1a9bc');glow(240,y,32,'#ffd9c641');}
}else if(kind==='letter'||kind==='rabbitletter'){
 let reach=smooth(.06,.55),form=kind==='letter'?'sapo':'coelho';actor(form,126+82*reach,F-(u<.55?hop*.5:0),1.16,false,u<.55,'normal',u<.55?'hop':'idle');
 let by=262-24*smooth(.55,.78)+4*Math.sin(t*2)*smooth(.54,.85);path('M276 '+by+' L320 '+by+' L320 '+(by+28)+' L276 '+(by+28)+' Z','#f3e3bc','#9f7e72',1.5);path('M276 '+by+' L298 '+(by+16)+' L320 '+by,null,'#bca18a',1);ellipse(298,by+16,4.5,4.5,'#b45e78');glow(298,by+15,42,'#ffe1a95c');
}else{
 actor('sapo',116,F,1.10,false,false);actor('witch',356-q*40,F-q*50,1.04,true,true,'normal','float');magic(289,169,.36+Math.sin(Math.PI*u)*.34);
}
c.restore();for(let j=0;j<7;j++){c.globalAlpha=.12+.2*Math.abs(Math.sin(j+t));ellipse((j*137+t*9)%W,((j*79-t*7)%H+H)%H,j%7===0?1.8:.8,j%7===0?1.8:.8,'#ffefcf');}c.globalAlpha=1;
rect(0,0,W,H,rad(W/2,H*.46,330,'#00000000','#1a102b55'));rect(0,0,W,9,'#130e20');rect(0,H-9,W,9,'#130e20');let fade=cl(Math.max(1-u*10,1-(1-u)*10),0,1);if(fade>0){c.globalAlpha=fade;rect(0,0,W,H,'#130e20');c.globalAlpha=1;}c.restore();
}
function skip(){finish(run?.actor?{status:'skipped'}:undefined);}
window.PrinceCinema={films,play,pause,voice,voices,stop,finish:skip,get active(){return !!run;},get voiceState(){return voiceState;},get narrationSource(){return narration.source;}};
})();
