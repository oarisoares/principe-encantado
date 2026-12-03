/* V1.1 — hall integration: exact Phase 03 assets, legacy fallback, real actions.
   Keep progression and saves in index.html; no changes to campaign physics. */
(()=>{
'use strict';
const legacy=window.PrinceHall;
if(!legacy)throw Error('PrinceHall legacy renderer missing');
const BASE='assets/v1.1/hall/';
const ART_REV='hall-r5-14';
const releaseBase='assets/v1.1/';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const verbs={'ward:shop':'Entrar na loja',daily:'Receber recompensa',story:'Assistir',collection:'Ver conquistas',profile:'Meu perfil','ward:characters':'Visitar heróis',training:'Treinar',infinite:'Entrar na torre infinita',minigames:'Jogar'};
const images=new Map();let last=null,session=null,prepared=null;
function img(url){
 if(images.has(url))return images.get(url);
 const promise=new Promise((resolve,reject)=>{const im=new Image(),timer=setTimeout(()=>reject(Error('Tempo de carregamento: '+url)),12000);
 im.onload=()=>{clearTimeout(timer);resolve(im)};im.onerror=()=>{clearTimeout(timer);reject(Error('Asset indisponível: '+url))};im.src=url.startsWith(BASE)?url+'?v='+ART_REV:url;});
 images.set(url,promise);promise.catch(()=>{if(images.get(url)===promise)images.delete(url)});return promise;
}
async function json(url){const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);try{const r=await fetch(url,{signal:ctrl.signal,cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status+' '+url);return await r.json()}finally{clearTimeout(timer)}}
function load(){
 if(prepared)return prepared;
 prepared=(async()=>{
  const layout=await json(BASE+'layout.json?v='+ART_REV),c=layout.coordinate_system;
  if(layout.schema_version!==2||c.logical_height!==360||c.ground_y!==300||(!Number.isInteger(c.world_width)||c.world_width<1400||c.world_width>4400)||layout.layers.length!==5||layout.rooms.length!==14)throw Error('Layout incompatível');
  if(layout.rooms.some((r,i)=>!Number.isFinite(r.x)||r.x-r.anchor[0]<0||r.x-r.anchor[0]+r.draw_width>c.world_width||(i>0&&r.x-layout.rooms[i-1].x<Math.max(r.interaction_radius+layout.rooms[i-1].interaction_radius,(r.draw_width+layout.rooms[i-1].draw_width)/2))))throw Error('Entradas incompatíveis');
  const paths=[...layout.layers.map(x=>x.asset),...layout.rooms.flatMap(r=>r.kind==='realm'?[r.open_asset,r.locked_asset,r.active_effect,r.teleport_effect]:[r.entry_asset])];
  const map=new Map(await Promise.all([...new Set(paths)].map(async p=>[p,await img(BASE+p)])));
  // NPC/hero atlas are optional here; do not change ownership or equipped skin.
  const npc=await Promise.all(['merchant','guard'].map(async id=>{try{return [id,await img(releaseBase+'npcs/'+id+'/atlas.webp')]}catch(_){return [id,null]}}));
  let spriteIndex=null;try{spriteIndex=await json(releaseBase+'release-sprites.json')}catch(_){}
  return {layout,map,npc:new Map(npc),spriteIndex};
 })();
 prepared.catch(()=>{prepared=null});return prepared;
}
function unmount(){
 const s=session;session=null;if(s){s.stopped=true;s.cleanup?.();s.loading?.remove();}
 legacy.unmount();
}
function mount(root,opts,act){
 unmount();if(!root)return;
 const s={root,opts,act,stopped:false,status:'loading',cleanup:null,state:null};
 session=s;root.dataset.hallRenderer='loading';
 const loading=document.createElement('div');loading.className='hall-v11-loading';loading.setAttribute('role','status');loading.textContent='Abrindo o Salão Real…';root.append(loading);s.loading=loading;
 load().then(async data=>{
  const row=data.spriteIndex?.sets?.find(r=>r.character===opts.animal&&r.skin_id===opts.skin);
  let hero=null;if(row){try{hero=await img(row.runtime+'/atlas.webp')}catch(_){}}
  if(session!==s||s.stopped||!root.isConnected)return;
  loading.remove();s.loading=null;start(s,data,hero);
 }).catch(err=>{
  if(session!==s||s.stopped||!root.isConnected)return;
  loading.remove();s.loading=null;s.status='legacy';s.reason=String(err.message||err);root.dataset.hallRenderer='legacy';
  legacy.mount(root,opts,act);
 });
}
function start(s,data,hero){
 const {root,opts,act}=s,{layout,map,npc}=data,C=window.PRINCE,A=window.PrinceArt;
 const {logical_height:H,ground_y:ground,world_width:length}=layout.coordinate_system;
 const rooms=layout.rooms.map(r=>({...r,title:r.kind==='realm'?(C.worlds[r.world_index]?.name||r.title):r.title,
   locked:r.kind==='realm'&&!opts.openWorlds[r.world_index],
   verb:r.kind==='realm'?(r.world_index===opts.currentWorld?'Continuar':'Explorar reino'):verbs[r.action]||r.title}));
 const first=rooms.find(r=>r.world_index===opts.currentWorld)||rooms.find(r=>r.world_index===0);
 const wrap=document.createElement('div');wrap.className='hall-v11-stage';wrap.tabIndex=0;wrap.setAttribute('aria-label','Salão Real explorável. A e D ou setas para andar. Seta para cima: entrar diante de uma porta aberta ou pular. Espaço sempre pula; Enter interage.');
 const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');wrap.append(cv);
 const controls=document.createElement('div');controls.className='hall-v11-controls';
 const move=document.createElement('div');move.className='hall-v11-move';
 function button(label,aria){const b=document.createElement('button');b.type='button';b.className='hall-v11-key';b.textContent=label;b.setAttribute('aria-label',aria);return b}
 const left=button('◀','Andar para esquerda'),right=button('▶','Andar para direita'),jumpBtn=button('↑','Pular');
 move.append(left,right,jumpBtn);
 const contextual=document.createElement('div');contextual.className='hall-v11-context';
 const hint=document.createElement('div');hint.className='hall-v11-hint';hint.setAttribute('role','status');hint.textContent='Explore o castelo';
 const enter=document.createElement('button');enter.type='button';enter.className='royal-play hall-v11-enter';enter.hidden=true;
 contextual.append(hint,enter);controls.append(move,contextual);root.append(wrap,controls);
 const c=cv.getContext('2d'),keys=new Set(),held=new Map();
 let x=clamp(last??first.x,50,length-50),y=ground,cam=0,view=384,scale=1,ratio=1,vx=0,vy=0,face=1,t=0,prev=0,raf=0,initialized=false,near=null,drag=null,react=0,kind=0,used=false,transition=null,land=0,launch=0;
 let npcDrawn=0,heroSource=hero?'release':'legacy',listeners=[];
 const on=(el,event,fn,opt)=>{el.addEventListener(event,fn,opt);listeners.push(()=>el.removeEventListener(event,fn,opt))};
 const active=()=>session===s&&!s.stopped&&root.isConnected;
 function jump(){if(!active()||transition)return;const a=C.animals[opts.animal]||C.animals.sapo;if(y>=ground-.5){vy=-Math.min(470,(a.jump||800)*.55);used=false;launch=.12}else if(a.doubleJump&&!used){vy=-340;used=true;launch=.12}}
 function roomAtPlayer(){return y>ground-50?rooms.find(r=>Math.abs(r.x-x)<r.interaction_radius)||null:null}
 function activate(){
  if(!active()||transition)return false;
  const r=roomAtPlayer();if(!r||r.locked)return false;
  last=x;keys.clear();held.clear();drag=null;vx=0;
  if(r.kind==='realm'){transition={room:r,elapsed:0};enter.disabled=true;hint.hidden=false;hint.textContent='Atravessando o portal…'}
  else act(r.action);
  return true;
 }
 function contextualUp(){if(!activate())jump()}
 on(enter,'click',activate);
 function down(e){
  const ui=e.target?.closest?.('button,summary,a[href],input,textarea,select,[contenteditable]:not([contenteditable="false"])');
  if(!active()||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||(ui&&!(e.code==='ArrowUp'&&controls.contains(ui)))||document.querySelector('.install-layer:not([hidden])'))return;
  if(e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)contextualUp();return}
  const movement=['ArrowLeft','ArrowRight','KeyA','KeyD','Space','KeyW'];
  if(movement.includes(e.code)){e.preventDefault();keys.add(e.code);if(!e.repeat&&['Space','KeyW'].includes(e.code))jump()}
  if(e.code==='Enter'&&!e.repeat){e.preventDefault();activate()}
 }
 function clear(){keys.clear();held.clear();drag=null;}
 on(window,'keydown',down);on(window,'keyup',e=>keys.delete(e.code));on(window,'blur',clear);on(document,'visibilitychange',()=>{if(document.hidden)clear()});
 function hold(b,dir){on(b,'pointerdown',e=>{e.preventDefault();if(transition)return;held.set(e.pointerId,dir);try{b.setPointerCapture(e.pointerId)}catch(_){}});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])on(b,name,e=>held.delete(e.pointerId));
 on(b,'keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();held.set('key-'+dir,dir)}});
 on(b,'keyup',e=>{if(e.code==='Space'||e.code==='Enter')held.delete('key-'+dir)});
 on(b,'blur',()=>held.delete('key-'+dir));}
 hold(left,-1);hold(right,1);on(jumpBtn,'click',contextualUp);
 function point(e){const r=wrap.getBoundingClientRect();return {x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale}}
 on(wrap,'pointerdown',e=>{
  if(!active()||transition||!e.isPrimary)return;e.preventDefault();const p=point(e),wx=p.x+cam;
  if(Math.abs(wx-x)<33&&p.y>y-65&&p.y<y+12){react=.85;kind=(kind+1)%3;if(kind===1)jump();return}
  drag={id:e.pointerId,sx:p.x,sy:p.y,dx:0,jumped:false};try{wrap.setPointerCapture(e.pointerId)}catch(_){}wrap.focus({preventScroll:true});
 });
 on(wrap,'pointermove',e=>{if(drag?.id!==e.pointerId)return;const p=point(e);drag.dx=p.x-drag.sx;if(!drag.jumped&&p.y<drag.sy-36){drag.jumped=true;jump()}});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])on(wrap,name,e=>{if(drag?.id===e.pointerId)drag=null});
 function drawLayer(l){
  const im=map.get(l.asset),scroll=cam*l.parallax,offset=l.x_offset||0;
  if(l.repeat_x===false){if(im.naturalWidth===1&&im.naturalHeight===1)return;const a=Math.max(0,scroll-offset),b=Math.min(l.width,scroll+view-offset);if(b>a)c.drawImage(im,a/l.width*im.naturalWidth,0,(b-a)/l.width*im.naturalWidth,im.naturalHeight,offset+a-scroll,l.y,b-a,l.height);return;}
  const start=offset+Math.floor((scroll-offset)/l.width)*l.width;
  for(let xx=start;xx<scroll+view+l.width;xx+=l.width)c.drawImage(im,xx-scroll,l.y,l.width,l.height);
 }
function drawRealmSurround(px,r){
 const outline=(l,h,b)=>{c.beginPath();c.moveTo(px-l,b);c.lineTo(px-l,184);c.bezierCurveTo(px-l,165,px-l*.58,h,px,h);c.bezierCurveTo(px+l*.58,h,px+l,165,px+l,184);c.lineTo(px+l,b);c.closePath()};
 if(!r.aperture?.points?.length)return;
 const points=r.aperture.points,xs=points.map(([x])=>x),ys=points.map(([,y])=>y);
 const low=Math.min(...xs),high=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
 const sw=(high-low)/107.767,sh=(bottom-top)/99.639;
 const hues={castle:['#a56851','#dcad72'],desert:['#ab7850','#ecc987'],forest:['#53634c','#b7bb79'],celestial:['#716499','#d3beeb'],shadow:['#62476c','#bc8fae']};
 const [stone,metal]=hues[r.theme]||hues.castle;
 c.save();
 c.translate(px*(1-sw)+(high+low)/2+.4085*sw,bottom-252.347*sh);
 c.scale(sw,sh);
 c.shadowColor='#21142694';c.shadowBlur=9;c.shadowOffsetY=4;
 const body=c.createLinearGradient(px-70,0,px+70,0);
 ['#573449','#9b614d','#7a4a59',stone,'#523145'].forEach((v,i)=>body.addColorStop(i/4,v));
 c.fillStyle=body;outline(68,130,290);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
 c.strokeStyle='#3d2639';c.lineWidth=2;c.stroke();
 for(const [a,b] of [[-68,-53],[53,68]]){
   for(let y=192;y<283;y+=18){c.strokeStyle='#4d3042';c.lineWidth=1;c.beginPath();c.moveTo(px+a,y);c.lineTo(px+b,y);c.stroke();
   c.strokeStyle='#c28d69';c.beginPath();c.moveTo(px+a+1,y+1.5);c.lineTo(px+b-1,y+1.5);c.stroke();}
 }
 const brass=c.createLinearGradient(0,132,0,194);
 brass.addColorStop(0,'#f3d28b');brass.addColorStop(.35,'#b77b4a');brass.addColorStop(.65,metal);brass.addColorStop(1,'#613635');
 outline(59,145,253);c.strokeStyle='#4f302d';c.lineWidth=9;c.stroke();c.strokeStyle=brass;c.lineWidth=5;c.stroke();
 c.fillStyle='#3d2b3f';c.beginPath();c.moveTo(px-54,250);c.lineTo(px+54,250);c.lineTo(px+59,270);c.lineTo(px-59,270);c.closePath();c.fill(); c.fillStyle='#a87766';c.fillRect(px-56,257,112,2); c.fillStyle='#735060';c.fillRect(px-57,259,114,9); c.beginPath();c.moveTo(px-15,146);c.quadraticCurveTo(px,140,px+15,146);c.quadraticCurveTo(px+13,156,px,161);c.quadraticCurveTo(px-13,156,px-15,146);c.closePath();c.fillStyle='#473045';c.fill();c.lineWidth=2;c.strokeStyle=metal;c.stroke();c.fillStyle='#ffeaba';c.beginPath();c.moveTo(px,145);c.lineTo(px+3,151);c.lineTo(px,155);c.lineTo(px-3,151);c.closePath();c.fill();
 for(let i=0;i<3;i++){
  const w=61+i*5, y=269+i*10;
  c.fillStyle=['#875662','#6a4557','#583a50'][i];c.fillRect(px-w,y,w*2,9);
  c.fillStyle='#bc8d75';c.fillRect(px-w,y,w*2,1.5);
  c.fillStyle='#38243a';c.fillRect(px-w,y+8,w*2,1);
 }
 c.restore()
}
 function text(value,x,y,size,color='#fff0cc'){c.font='600 '+size+'px Georgia';c.textAlign='center';c.fillStyle=color;c.fillText(value,x,y)}
 function atlas(im,index,px,py,size,flip){
  if(!im)return false;c.save();c.translate(px,py);if(flip)c.scale(-1,1);
  c.drawImage(im,index%4*128,Math.floor(index/4)*128,128,128,-size/2,-size*117/128,size,size);c.restore();return true;
 }
 function drawNPC(id,px,dir,index){
  if(px<cam-100||px>cam+view+100)return;
  if(atlas(npc.get(id),index,px-cam,ground,65,dir<0))npcDrawn++;
 }
 function paint(){
  c.fillStyle='#282033';c.fillRect(0,0,view,H);
  for(const l of layout.layers.slice(0,4))drawLayer(l);
  for(const r of rooms){
   if(r.x<cam-170||r.x>cam+view+170)continue;
   const px=r.x-cam,path=r.kind==='realm'?(r.locked?r.locked_asset:r.open_asset):r.entry_asset;
   if(r.kind==='realm')drawRealmSurround(px,r);
   const [ax,ay]=r.anchor;c.drawImage(map.get(path),px-ax,ground-ay,r.draw_width,r.draw_height);
   if(r.kind==='realm'&&!r.locked){
    const fx=map.get(r.active_effect);c.save();const a=r.aperture;let size=114;if(a&&Array.isArray(a.points)&&a.points.length>=3){c.beginPath();a.points.forEach(([dx,dy],i)=>i?c.lineTo(px+dx,dy):c.moveTo(px+dx,dy));c.closePath();c.clip();c.translate(px+a.center_x,a.center_y);size=a.effect_size;}else c.translate(px,ground-85);c.globalAlpha=.38+.13*Math.sin(t*2.5);c.rotate(t*.19);c.drawImage(fx,-size/2,-size/2,size,size);c.restore();
   }
   c.save();c.shadowColor='#0a0815';c.shadowBlur=4;c.fillStyle='#25192df2';const plaqueWidth=Math.min(135,view-10);c.fillRect(px-plaqueWidth/2,ground-193,plaqueWidth,18);c.strokeStyle=near===r?'#ffe5a4':'#b59263';c.lineWidth=1;c.strokeRect(px-plaqueWidth/2,ground-193,plaqueWidth,18);c.font='600 10px Georgia';const fontSize=Math.min(10,10*(plaqueWidth-8)/Math.max(1,c.measureText(r.title).width));text(r.title,px,ground-181,fontSize);c.restore();
  }
  npcDrawn=0;
  drawNPC('merchant',rooms[0].x+88,-1,Math.abs(x-rooms[0].x)<115?(Math.floor(t*2)%2?3:2):Math.floor(t*2)%2);
  const guardX=rooms.find(r=>r.action==='training').x-90+Math.sin(t*.75)*29;
  drawNPC('guard',guardX,Math.cos(t*.75)<0?-1:1,Math.abs(x-guardX)<100?2:4+Math.floor(t*5)%2);
  const px=x-cam;c.fillStyle='#100d1e88';c.beginPath();c.ellipse(px,ground+2,18,4,0,0,Math.PI*2);c.fill();
  let n=y<ground-.5?(launch>0?8:vy<-160?9:vy<90?10:11):land>0?(land>.08?12:13):Math.abs(vx)>10?4+Math.floor(t*12)%4:Math.floor(t*3)%4;
  const bob=react>0&&kind===0?Math.sin(Math.PI*(1-react/.85))*8:0;
  if(!atlas(hero,n,px,y-bob,72,face<0))A.frame(c,opts.animal,n,px-36,y-68-bob,72,72,face<0,opts.skin);
  if(react>0){c.globalAlpha=Math.min(1,react*4);text(kind===2?'✦':'♥',px,y-75-(1-react/.85)*20,20,'#ffd0c7');c.globalAlpha=1}
  drawLayer(layout.layers[4]);
  if(transition){let a=transition.elapsed/.48,im=map.get(transition.room.teleport_effect);c.save();c.globalAlpha=Math.sin(Math.PI*clamp(a,0,1));c.drawImage(im,px-85,ground-168,170,170);c.restore()}
 }
 function tick(now){
  if(!active()){if(session===s)unmount();return}
  let dt=prev?Math.min(.05,(now-prev)/1000):0;prev=now;t+=dt;react=Math.max(0,react-dt);land=Math.max(0,land-dt);launch=Math.max(0,launch-dt);
  const r=wrap.getBoundingClientRect();if(r.width<1||r.height<1){raf=requestAnimationFrame(tick);return}
  ratio=Math.min(2,window.devicePixelRatio||1);scale=r.height/H;view=r.width/scale;
  const w=Math.round(r.width*ratio),h=Math.round(r.height*ratio);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  let d=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);
  for(const val of held.values())d+=val;if(drag)d=clamp(drag.dx/38,-1,1);d=transition?0:clamp(d,-1,1);
  vx+=(d*240-vx)*(1-Math.exp(-dt*14));if(Math.abs(vx)>7)face=vx>0?1:-1;x=clamp(x+vx*dt,50,length-50);
  if(y<ground||vy<0){vy+=920*dt;y+=vy*dt;if(y>=ground){y=ground;vy=0;used=false;land=.16}}
  last=x;const target=clamp(x-view*.5,0,Math.max(0,length-view));
  if(!initialized){cam=target;initialized=true}else cam+=(target-cam)*(1-Math.exp(-dt*9));
  cam=clamp(cam,0,Math.max(0,length-view));
  const next=roomAtPlayer();
  if(near!==next||!s.state){
   near=next;enter.hidden=!next||next.locked;enter.disabled=!!transition;hint.hidden=!!next&&!next.locked&&!transition;
   hint.textContent=next?.locked?'Reino bloqueado · conclua o reino anterior':'Arraste para caminhar · toque no herói';if(next&&!next.locked)enter.textContent=next.verb;jumpBtn.setAttribute('aria-label',next&&!next.locked?next.verb:'Pular');
  }
  c.setTransform(ratio*scale,0,0,ratio*scale,0,0);paint();
  s.state={x,y,cam,view,near:near?.action||null,locked:!!near?.locked,enterVisible:!enter.hidden,transition:!!transition,heroSource,npcDrawn,rooms:rooms.length,layerCount:layout.layers.length};
  if(transition){transition.elapsed+=dt;if(transition.elapsed>=.48){const action=transition.room.action;transition=null;act(action);if(!active())return;enter.disabled=false;}}
  raf=requestAnimationFrame(tick);
 }
 s.status='modular';root.dataset.hallRenderer='modular';s.cleanup=()=>{cancelAnimationFrame(raf);clear();for(const f of listeners)f();wrap.remove();controls.remove()};
 raf=requestAnimationFrame(tick);
}
window.PrinceHall={mount,unmount,inspect:()=>session?{status:session.status,reason:session.reason,...session.state}:null};
})();