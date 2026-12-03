/* V1 hub: continuous side-scrolling castle, physical floor and contextual doors. */
(()=>{
'use strict';
const names=[['ward:shop','Loja Real','Entrar na loja','◇'],['daily','Tesouro diário','Receber recompensa','☀'],['story','Cinema Real','Assistir','▶'],['collection','Galeria de troféus','Ver conquistas','★'],['profile','Quarto Real','Meu perfil','♔'],['play','Portal da campanha','Continuar','♜'],['ward:characters','Salão dos heróis','Visitar heróis','♞'],['map','Galeria dos reinos','Explorar reinos','✧'],['training','Pátio de treinamento','Treinar','⚔'],['infinite','Torre Infinita','Entrar na torre infinita','∞'],['minigames','Salão de jogos','Jogar','♟']];
let last=null,cleanup=()=>{};const wall=new Image(),doors=new Image();wall.src='assets/royal-hall-wall.svg?v=101';doors.src='assets/royal-hall-doors.svg?v=101';
function unmount(){cleanup();cleanup=()=>{};}
function mount(root,opts,act){
 unmount();if(!root)return;
 const A=window.PrinceArt,C=window.PRINCE,doc=document;const base=names.filter(r=>r[0]!=='play'&&r[0]!=='map');const rooms=base.map((r,i)=>({action:r[0],title:r[1],verb:r[2],icon:r[3],x:200+i*300}));const first=rooms.length*300+200;C.worlds.forEach((w,i)=>rooms.push({action:'realmPortal:'+i,title:w.name,verb:i===opts.currentWorld?'Continuar':'Explorar reino',x:first+i*300,realm:i,locked:!opts.openWorlds[i]}));const length=first+C.worlds.length*300;
 const wrap=doc.createElement('div');wrap.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:hidden;touch-action:none;background:#23192d';wrap.tabIndex=0;wrap.setAttribute('aria-label','Castelo lateral explorável. Setas ou A/D para andar. Seta para cima: entrar diante de uma porta aberta ou pular. Espaço sempre pula; Enter interage.');
 const cv=doc.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';wrap.append(cv);
 const controls=doc.createElement('div');controls.style.cssText='position:absolute;left:12px;right:12px;bottom:max(24px,env(safe-area-inset-bottom));min-height:54px;display:flex;gap:7px;align-items:center;justify-content:center;z-index:2;pointer-events:none';
 const enter=doc.createElement('button');enter.className='royal-play';enter.style.cssText='min-height:49px;max-width:380px;flex:1;justify-content:center;text-align:center;pointer-events:auto';enter.hidden=true;enter.style.display='none';
 const hint=doc.createElement('small');hint.textContent='Arraste para caminhar · toque no herói para reagir';hint.style.cssText='flex:1;text-align:center;color:#e0ceb4';
 const jumpBtn=doc.createElement('button');jumpBtn.type='button';jumpBtn.className='hall-v11-key';jumpBtn.style.cssText='pointer-events:auto;flex:0 0 49px;min-height:49px';jumpBtn.textContent='↑';jumpBtn.setAttribute('aria-label','Pular');
 controls.append(jumpBtn,hint,enter);root.append(wrap,controls);
 const c=cv.getContext('2d'),keys=new Set(),ground=300;
 let x=last??(first+opts.currentWorld*300),y=ground,vx=0,vy=0,cam=0,t=0,prev=0,raf=0,face=1,near=null,stopped=false,drag=null,react=0,kind=0,used=false,scale=1,view=384,offset=0,initialized=false;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
 function roomAtPlayer(){return y>ground-50?rooms.find(r=>Math.abs(r.x-x)<65)||null:null;}
 function activate(){if(stopped||!root.isConnected)return false;const r=roomAtPlayer();if(!r||r.locked)return false;last=x;act(r.action);return true;}
 enter.addEventListener('click',activate);
 function jump(){const a=C.animals[opts.animal]||C.animals.sapo;if(y>=ground-.5){vy=-Math.min(470,(a.jump||800)*.55);used=false;}else if(a.doubleJump&&!used){vy=-340;used=true;}}
 function contextualUp(){if(!stopped&&root.isConnected&&!activate())jump();}
 jumpBtn.addEventListener('click',contextualUp);
 function down(e){
  const ui=e.target?.closest?.('button,summary,a[href],input,textarea,select,[contenteditable]:not([contenteditable="false"])');
  if(stopped||!root.isConnected||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||(ui&&!(e.code==='ArrowUp'&&controls.contains(ui)))||doc.querySelector('.install-layer:not([hidden])'))return;
  if(e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)contextualUp();return}
  const movement=['ArrowLeft','ArrowRight','KeyA','KeyD','Space','KeyW'];
  if(movement.includes(e.code)){e.preventDefault();keys.add(e.code);if(!e.repeat&&['Space','KeyW'].includes(e.code))jump()}
  if(e.code==='Enter'&&!e.repeat){e.preventDefault();activate()}
 }
 function up(e){keys.delete(e.code);}
 function blur(){keys.clear();drag=null;}
 window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);
 function point(e){const r=wrap.getBoundingClientRect();return {x:(e.clientX-r.left)/scale+cam,y:(e.clientY-r.top-offset)/scale};}
 wrap.addEventListener('pointerdown',e=>{e.preventDefault();const p=point(e);if(Math.abs(p.x-x)<31&&p.y>y-65&&p.y<y+12){react=.85;kind=(kind+1)%3;if(kind===1)jump();return;}drag={id:e.pointerId,start:p.x,target:p.x,sy:p.y,jumped:false};try{wrap.setPointerCapture(e.pointerId);}catch(_){}wrap.focus({preventScroll:true});});
 wrap.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const p=point(e);drag.target=p.x;if(!drag.jumped&&p.y<drag.sy-36){drag.jumped=true;jump();}});
 function release(e){if(drag?.id===e.pointerId)drag=null;}
 wrap.addEventListener('pointerup',release);wrap.addEventListener('pointercancel',release);wrap.addEventListener('lostpointercapture',release);
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
 function path(d,fill,stroke){const p=new Path2D(d);c.fillStyle=fill;c.fill(p);if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke(p);}}
 function arch(x,y,w,h,fill,stroke){path('M'+x+' '+(y+h)+'V'+(y+w/2)+'Q'+x+' '+y+' '+(x+w/2)+' '+y+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+w/2)+'V'+(y+h)+'Z',fill,stroke);}
 function text(s,x,y,size,col='#f7e4c4'){c.fillStyle=col;c.font='600 '+size+'px Georgia';c.textAlign='center';c.fillText(s,x,y);}
 function paint(){
 rect(0,0,view,360,'#272131');
 c.save();c.translate(-cam*.85,0);
 if(wall.complete&&wall.naturalWidth){for(let i=Math.floor(cam*.85/400);i<=Math.ceil((cam*.85+view)/400);i++)c.drawImage(wall,i*400,0,400,360);}
 c.restore();c.save();c.translate(-cam,0);
 for(const r of rooms){if(r.x<cam-180||r.x>cam+view+180)continue;let a=r.x,sel=near===r,portal=r.realm!=null,open=portal&&!r.locked;
 if(doors.complete&&doors.naturalWidth)c.drawImage(doors,(portal?(r.locked?200:0):400),0,200,240,a-75,ground-180,150,180);
 if(open){c.save();c.beginPath();c.moveTo(a-45,ground);c.lineTo(a-45,ground-102);c.quadraticCurveTo(a-45,ground-151,a,ground-155);c.quadraticCurveTo(a+45,ground-151,a+45,ground-102);c.lineTo(a+45,ground);c.closePath();c.clip();let color=['#f9d38b','#ffc27c','#8decb4','#bddbff','#e1a4ff'][r.realm%5];let glow=c.createRadialGradient(a,ground-80,4,a,ground-80,78);glow.addColorStop(0,color);glow.addColorStop(1,'#31254d00');c.globalAlpha=.65+.15*Math.sin(t*2);rect(a-55,ground-160,110,160,glow);c.globalAlpha=1;for(let k=0;k<28;k++){let f=(t*.4+k*.037)%1,xx=a+Math.sin(k*2.4+t*1.5)*42;c.fillStyle=color;c.globalAlpha=Math.sin(f*Math.PI);c.beginPath();c.arc(xx,ground-8-f*145,1+(k%3)*.6,0,Math.PI*2);c.fill();}c.restore();}
 if(!portal)text(r.icon,a,ground-96,25,'#e6c48d');
 c.save();c.shadowColor='#0a0914';c.shadowBlur=4;rect(a-84,ground-206,168,24,'#39212c');c.strokeStyle=sel?'#ffdf9a':'#b58a55';c.strokeRect(a-84,ground-206,168,24);text(r.title,a,ground-190,12);c.restore();
 for(const side of [-1,1]){let b=a+side*98;rect(b-3,ground-107,6,19,'#a77b47');let g=c.createRadialGradient(b,ground-111,1,b,ground-111,34);g.addColorStop(0,'#ffb96388');g.addColorStop(1,'#ff9b3900');rect(b-35,ground-146,70,70,g);c.fillStyle='#ffdf99';c.beginPath();c.ellipse(b,ground-111,3+Math.sin(t*12+b)*.8,8,0,0,Math.PI*2);c.fill();}
 }
 rect(cam,ground,view,24,'#8a2638');rect(cam,ground,view,3,'#e2b978');rect(cam,ground+20,view,3,'#c28b4d');for(let i=Math.floor(cam/38);i<Math.ceil((cam+view)/38);i++){path('M'+(i*38)+' 311l9 -5 10 5 -10 5Z','#ca8c5166');}
 rect(cam,324,view,36,'#403745');for(let i=Math.floor(cam/54);i<Math.ceil((cam+view)/54);i++){rect(i*54,326,52,15,i%2?'#776671':'#655661');rect(i*54+26,343,52,16,'#4f4454');}
 c.fillStyle='#100d1e77';c.beginPath();c.ellipse(x,ground+2,19,4,0,0,Math.PI*2);c.fill();
 let frame=y<ground-1?8+Math.floor(t*8)%4:Math.abs(vx)>10?4+Math.floor(t*12)%4:Math.floor(t*3)%4;
 let bob=react>0&&kind===0?Math.sin(Math.PI*(1-react/.85))*9:0;
 A.frame(c,opts.animal,frame,x-34,y-64-bob,68,68,face<0,opts.skin);
 if(react>0){c.globalAlpha=Math.min(1,react*4);text(kind===2?'✦':'♥',x,y-76-(1-react/.85)*20,19,'#ffd0c7');c.globalAlpha=1;}
 c.restore();
 
 }
 function tick(now){if(stopped||!root.isConnected){unmount();return;}let dt=prev?Math.min(.05,(now-prev)/1000):0;prev=now;t+=dt;react=Math.max(0,react-dt);
 const r=wrap.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height),ratio=Math.min(2,devicePixelRatio||1);scale=h/360;view=w/scale;offset=0;
 if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(h*ratio)){cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);}
 let d=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);if(drag)d=clamp((drag.target-x)/35,-1,1);
 vx=mix(vx,d*200,1-Math.exp(-dt*13));if(Math.abs(vx)>7)face=vx>0?1:-1;x=clamp(x+vx*dt,50,length-50);vy+=920*dt;y+=vy*dt;if(y>=ground){y=ground;vy=0;used=false;}
 last=x;let target=clamp(x-view*.5,0,Math.max(0,length-view));if(!initialized){cam=target;initialized=true;}else cam=mix(cam,target,1-Math.exp(-dt*7));
 const n=roomAtPlayer();if(n!==near){near=n;enter.hidden=!n||n.locked;enter.style.display=n&&!n.locked?'flex':'none';hint.style.display=n&&!n.locked?'none':'block';hint.textContent=n?.locked?'Reino bloqueado · conclua o reino anterior':'Arraste para caminhar · toque no herói para reagir';if(n&&!n.locked)enter.textContent=n.verb;jumpBtn.setAttribute('aria-label',n&&!n.locked?n.verb:'Pular');}
 c.setTransform(ratio*scale,0,0,ratio*scale,0,0);paint();raf=requestAnimationFrame(tick);}
 cleanup=()=>{stopped=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);};raf=requestAnimationFrame(tick);
}
window.PrinceHall={mount,unmount};
})();