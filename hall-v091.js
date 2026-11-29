/* V1 hub: continuous side-scrolling castle, physical floor and contextual doors. */
(()=>{
'use strict';
const names=[['ward:shop','Loja Real','Entrar na loja','◇'],['daily','Tesouro diário','Receber recompensa','☀'],['story','Cinema Real','Assistir','▶'],['collection','Galeria de troféus','Ver conquistas','★'],['profile','Quarto Real','Meu perfil','♔'],['play','Portal da campanha','Continuar','♜'],['ward:characters','Salão dos heróis','Visitar heróis','♞'],['map','Galeria dos reinos','Explorar reinos','✧'],['training','Pátio de treinamento','Treinar','⚔'],['infinite','Torre Infinita','Entrar na torre infinita','∞'],['minigames','Salão de jogos','Jogar','♟']];
const rooms=names.map((r,i)=>({action:r[0],title:r[1],verb:r[2],icon:r[3],x:170+i*300}));
const length=3340;let last=rooms[5].x,cleanup=()=>{};
function unmount(){cleanup();cleanup=()=>{};}
function mount(root,opts,act){
 unmount();if(!root)return;
 const A=window.PrinceArt,C=window.PRINCE,doc=document;
 const wrap=doc.createElement('div');wrap.style.cssText='position:relative;height:clamp(330px,60dvh,680px);width:100%;overflow:hidden;touch-action:none;border:1px solid #92765b;border-radius:12px;background:#23192d';wrap.tabIndex=0;wrap.setAttribute('aria-label','Castelo lateral explorável. Setas ou WASD para andar, espaço para pular, Enter para entrar.');
 const cv=doc.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';wrap.append(cv);
 const controls=doc.createElement('div');controls.style.cssText='min-height:60px;display:flex;gap:7px;align-items:center;justify-content:center';
 const enter=doc.createElement('button');enter.className='royal-play';enter.style.cssText='min-height:49px;flex:1;justify-content:center;text-align:center';enter.hidden=true;enter.style.display='none';
 const hint=doc.createElement('small');hint.textContent='Arraste para caminhar · toque no herói para reagir';hint.style.cssText='flex:1;text-align:center;color:#e0ceb4';
 controls.append(hint,enter);root.append(wrap,controls);
 const c=cv.getContext('2d'),keys=new Set(),ground=300;
 let x=last,y=ground,vx=0,vy=0,cam=0,t=0,prev=0,raf=0,face=1,near=null,stopped=false,drag=null,react=0,kind=0,used=false,scale=1,view=384,offset=0,initialized=false;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
 function activate(){if(near){last=x;act(near.action);}}
 enter.addEventListener('click',activate);
 function jump(){const a=C.animals[opts.animal]||C.animals.sapo;if(y>=ground-.5){vy=-Math.min(470,(a.jump||800)*.55);used=false;}else if(a.doubleJump&&!used){vy=-340;used=true;}}
 function down(e){if(['ArrowLeft','ArrowRight','KeyA','KeyD','Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();keys.add(e.code);if(!e.repeat&&['Space','ArrowUp','KeyW'].includes(e.code))jump();}if(e.code==='Enter'&&!e.repeat){e.preventDefault();activate();}}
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
 let g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,'#1c172f');g.addColorStop(1,'#604553');rect(0,0,view,360,g);
 c.save();c.translate(-cam*.35,0);
 for(let j=0;j<18;j++){const a=j*230+40;arch(a,26,112,204,'#1f2544','#9d8185');arch(a+8,36,96,190,'#43577c','#897a92');c.fillStyle='#e3d4a9';c.beginPath();c.arc(a+66,75,16,0,Math.PI*2);c.fill();path('M'+(a+8)+' 190 L'+(a+41)+' 120 L'+(a+65)+' 159 L'+(a+93)+' 110 L'+(a+104)+' 190Z','#333b59');rect(a+54,42,5,180,'#a38a8a');rect(a+10,110,92,5,'#a38a8a');}
 c.restore();c.save();c.translate(-cam*.73,0);
 for(let i=0;i<17;i++){let a=i*235;rect(a,0,18,300,'#34283e');rect(a+4,0,4,300,'#9a7c7d');rect(a-8,280,34,20,'#715762');}
 c.restore();c.save();c.translate(-cam,0);
 for(const r of rooms){if(r.x<cam-160||r.x>cam+view+160)continue;let a=r.x,sel=near===r;rect(a-125,80,250,220,'#33263eaa');arch(a-66,105,132,195,'#21192e',sel?'#ffdf9a':'#a78665');arch(a-57,114,114,186,r.action==='play'?'#465a83':'#382a49',sel?'#e9c585':'#65506c');
 if(r.action==='play'||r.action==='infinite'){let glow=c.createRadialGradient(a,218,4,a,218,92);glow.addColorStop(0,r.action==='play'?'#b8d9ffcc':'#d1a1ffcc');glow.addColorStop(1,'#a9a2ff00');rect(a-92,126,184,184,glow);for(let i=0;i<10;i++){let q=(t*.35+i*.1)%1;rect(a+Math.sin(i*7+t)*35,270-q*110,2,3,'#f6dbb3');}}
 text(r.icon,a,201,36,sel?'#ffe3a0':'#d7b280');rect(a-85,84,170,26,'#36273b');c.strokeStyle='#a98c68';c.strokeRect(a-85,84,170,26);text(r.title,a,101,13);
 for(const side of [-1,1]){let b=a+side*104;rect(b-3,167,6,21,'#b79a6a');c.fillStyle='#ffcd80';c.beginPath();c.ellipse(b,164,4+Math.sin(t*12+b)*1.5,10,0,0,Math.PI*2);c.fill();}
 if(['ward:shop','daily','collection','ward:characters'].includes(r.action)){rect(a-115,260,35,40,'#78544b');rect(a-118,256,41,7,'#c7a477');text(r.action==='daily'?'◆':r.action==='collection'?'★':'♙',a-98,251,21);}
 }
 rect(cam,ground,view,60,'#2c2333');rect(cam,ground,view,5,'#c3a17b');for(let i=Math.floor(cam/48);i<Math.ceil((cam+view)/48);i++){rect(i*48,ground+6,46,20,i%2?'#655260':'#584655');rect(i*48+22,ground+28,46,20,'#4c3e50');}
 c.fillStyle='#100d1e77';c.beginPath();c.ellipse(x,ground+2,19,4,0,0,Math.PI*2);c.fill();
 let frame=y<ground-1?8+Math.floor(t*8)%4:Math.abs(vx)>10?4+Math.floor(t*12)%4:Math.floor(t*3)%4;
 let bob=react>0&&kind===0?Math.sin(Math.PI*(1-react/.85))*9:0;
 A.frame(c,opts.animal,frame,x-34,y-64-bob,68,68,face<0,opts.skin);
 if(react>0){c.globalAlpha=Math.min(1,react*4);text(kind===2?'✦':'♥',x,y-76-(1-react/.85)*20,19,'#ffd0c7');c.globalAlpha=1;}
 c.restore();
 rect(10,12,view-20,4,'#31243b');rect(10,12,(view-20)*x/length,4,'#d4ae79');
 }
 function tick(now){if(stopped||!root.isConnected){unmount();return;}let dt=prev?Math.min(.05,(now-prev)/1000):0;prev=now;t+=dt;react=Math.max(0,react-dt);
 const r=wrap.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height),ratio=Math.min(2,devicePixelRatio||1);scale=h/360;view=w/scale;offset=0;
 if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(h*ratio)){cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);}
 let d=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);if(drag)d=clamp((drag.target-x)/35,-1,1);
 vx=mix(vx,d*200,1-Math.exp(-dt*13));if(Math.abs(vx)>7)face=vx>0?1:-1;x=clamp(x+vx*dt,50,length-50);vy+=920*dt;y+=vy*dt;if(y>=ground){y=ground;vy=0;used=false;}
 last=x;let target=clamp(x-view*.5,0,Math.max(0,length-view));if(!initialized){cam=target;initialized=true;}else cam=mix(cam,target,1-Math.exp(-dt*7));
 const n=rooms.find(q=>Math.abs(q.x-x)<48&&y>ground-50)||null;if(n!==near){near=n;enter.hidden=!n;enter.style.display=n?'flex':'none';hint.style.display=n?'none':'block';if(n)enter.textContent=n.verb;}
 c.setTransform(ratio*scale,0,0,ratio*scale,0,0);paint();raf=requestAnimationFrame(tick);}
 cleanup=()=>{stopped=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);};raf=requestAnimationFrame(tick);
}
window.PrinceHall={mount,unmount};
})();