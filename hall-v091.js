/* V0.9.6: playable royal hub. Doors are scenery; only proximity enables entry. */
(()=>{
'use strict';
const rooms=[
 {action:'play',title:'Torre da campanha',verb:'Continuar',x:50,y:15,ax:50,ay:27,icon:'♜'},
 {action:'map',title:'Mapa dos reinos',verb:'Explorar reinos',x:17,y:24,ax:30,ay:24,icon:'✧'},
 {action:'ward:characters',title:'Heróis',verb:'Visitar heróis',x:83,y:24,ax:70,ay:24,icon:'♔'},
 {action:'ward:shop',title:'Loja',verb:'Entrar na loja',x:17,y:43,ax:30,ay:43,icon:'◇'},
 {action:'collection',title:'Conquistas',verb:'Ver conquistas',x:83,y:43,ax:70,ay:43,icon:'★'},
 {action:'daily',title:'Check-in',verb:'Receber recompensa',x:17,y:62,ax:30,ay:62,icon:'☀'},
 {action:'story',title:'Cinema',verb:'Assistir histórias',x:83,y:62,ax:70,ay:62,icon:'▶'},
 {action:'minigames',title:'Minigames',verb:'Jogar minigames',x:17,y:81,ax:30,ay:81,icon:'♟'},
 {action:'infinite',title:'Torre Infinita',verb:'Entrar na torre infinita',x:83,y:81,ax:70,ay:81,icon:'∞'}
];
let last={x:50,y:88},dispose=()=>{};
function unmount(){dispose();dispose=()=>{};}
function mount(root,opts,act){
 unmount();if(!root)return;
 const A=window.PrinceArt,doc=document;
 const wrap=doc.createElement('div');wrap.style.cssText='position:relative;width:100%;height:clamp(380px,62dvh,680px);border:1px solid #9e7957;border-radius:14px;overflow:hidden;background:#21182d;touch-action:none;user-select:none;outline:none';wrap.tabIndex=0;wrap.setAttribute('aria-label','Salão real. Use setas ou toque no chão para caminhar e Enter para entrar.');
 const canvas=doc.createElement('canvas');canvas.style.cssText='display:block;width:100%;height:100%;pointer-events:none';wrap.append(canvas);
 const controls=doc.createElement('div');controls.style.cssText='min-height:68px;display:flex;align-items:center;justify-content:center;padding:8px 0';
 const enter=doc.createElement('button');enter.type='button';enter.className='royal-play';enter.style.cssText='width:100%;min-height:52px;justify-content:center;text-align:center';enter.hidden=true;enter.style.display='none';controls.append(enter);
 const note=doc.createElement('p');note.style.cssText='margin:0;text-align:center;color:#c9b6a0;font-size:12px';note.textContent='Toque no chão ou use as setas para caminhar.';controls.append(note);
 root.append(wrap,controls);
 const c=canvas.getContext('2d');let x=last.x,y=last.y,target=null,near=null,raf=0,prev=0,walking=false,dir=1,held=new Set(),clock=0,stopped=false,reaction=0;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function activate(){if(!near)return;last={x,y};act(near.action);}
 enter.addEventListener('click',activate);
 function updateNear(){const n=rooms.find(r=>Math.hypot(x-r.ax,y-r.ay)<8);if(n===near)return;near=n;enter.hidden=!n;enter.style.display=n?'flex':'none';note.style.display=n?'none':'block';if(n)enter.textContent=n.verb;}
 function down(e){if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){e.preventDefault();held.add(e.code);target=null;}else if((e.code==='Enter'||e.code==='Space')&&!e.repeat&&near){e.preventDefault();activate();}}
 function up(e){held.delete(e.code);}
 function blur(){held.clear();target=null;}
 window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);
 wrap.addEventListener('pointerdown',e=>{e.preventDefault();const r=wrap.getBoundingClientRect();const px=(e.clientX-r.left)/r.width*100,py=(e.clientY-r.top)/r.height*100;const size=Math.max(46,Math.min(78,r.width*.14));if(Math.abs((px-x)*r.width/100)<size*.48&&(py-y)*r.height/100>-size&&(py-y)*r.height/100<size*.15){reaction=.72;target=null;held.clear();}else target={x:clamp(px,25,75),y:clamp(py,23,94)};wrap.focus({preventScroll:true});});
 function paint(w,h){
 const X=v=>w*v/100,Y=v=>h*v/100;
 let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#30263f');g.addColorStop(1,'#171321');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle='#55445b';c.fillRect(X(23),Y(8),X(54),Y(88));
 for(let j=0;j<14;j++)for(let i=0;i<8;i++){c.fillStyle=(i+j)%2?'#5e4f64':'#51435b';c.fillRect(X(23+i*6.75),Y(8+j*6.3),X(6.5),Y(6.1));}
 c.fillStyle='#8d4558';c.fillRect(X(42),Y(8),X(16),Y(88));c.strokeStyle='#c79f69';c.lineWidth=2;c.strokeRect(X(42),Y(8),X(16),Y(88));
 for(let j=0;j<8;j++){c.fillStyle='#c79f6944';c.fillRect(X(44),Y(15+j*10),X(12),1);}
 for(const r of rooms){
 const dx=X(r.x),dy=Y(r.y),dw=X(r.action==='play'?25:22),dh=Y(r.action==='play'?14:13);
 c.save();c.translate(dx,dy);c.beginPath();c.moveTo(-dw/2,dh/2);c.lineTo(-dw/2,-dh*.1);c.quadraticCurveTo(-dw/2,-dh*.65,0,-dh*.65);c.quadraticCurveTo(dw/2,-dh*.65,dw/2,-dh*.1);c.lineTo(dw/2,dh/2);c.closePath();c.fillStyle=r===near?'#715439':'#21192f';c.fill();c.strokeStyle=r===near?'#ffe0a0':'#9e805f';c.lineWidth=r===near?3:1.5;c.stroke();
 c.fillStyle=r===near?'#ffe6af':'#bd9a76';c.font='bold '+Math.max(15,Math.min(30,w*.06))+'px Georgia';c.textAlign='center';c.fillText(r.icon,0,2);
 c.font='600 '+Math.max(9,Math.min(13,w*.028))+'px system-ui';c.fillStyle='#f4e7d0';c.fillText(r.title,0,dh*.32,dw-4);c.restore();
 c.beginPath();c.ellipse(X(r.ax),Y(r.ay),X(3.2),Y(1.1),0,0,Math.PI*2);c.fillStyle=r===near?'#f9d38388':'#d7b98b30';c.fill();
 }
 const size=Math.max(46,Math.min(78,w*.14)),px=X(x),py=Y(y),bob=walking?Math.sin(clock*15)**2*3:0;
 c.fillStyle='#17111f88';c.beginPath();c.ellipse(px,py,size*.29,size*.08,0,0,Math.PI*2);c.fill();
 const hop=reaction>0?Math.sin(Math.PI*(1-reaction/.72))*size*.36:0;const frame=reaction>0?8+Math.min(3,Math.floor((1-reaction/.72)*4)):walking?4+Math.floor(clock*12)%4:Math.floor(clock*3)%4;
 A.frame(c,opts.animal,frame,px-size/2,py-size*.9-bob-hop,size,size,dir<0,opts.skin);if(reaction>0){c.save();c.globalAlpha=Math.min(1,reaction*4);c.fillStyle='#f6b5ca';c.font='bold 18px system-ui';c.textAlign='center';c.fillText('♥',px,py-size-hop-8);c.restore();}
 }
 function tick(now){if(stopped||!root.isConnected){unmount();return;}const dt=prev?Math.min(.05,(now-prev)/1000):0;prev=now;clock+=dt;reaction=Math.max(0,reaction-dt);
 let vx=(held.has('ArrowRight')||held.has('KeyD')?1:0)-(held.has('ArrowLeft')||held.has('KeyA')?1:0),vy=(held.has('ArrowDown')||held.has('KeyS')?1:0)-(held.has('ArrowUp')||held.has('KeyW')?1:0);
 if(target){vx=target.x-x;vy=target.y-y;if(Math.hypot(vx,vy)<1){target=null;vx=vy=0;}}
 let d=Math.hypot(vx,vy);walking=d>0;if(d){if(Math.abs(vx)>.1)dir=vx>0?1:-1;let speed=32*dt,step=target?Math.min(speed,d):speed;x=clamp(x+vx/d*step,25,75);y=clamp(y+vy/d*step,23,94);last={x,y};}
 updateNear();const rect=wrap.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height),ratio=Math.min(2,window.devicePixelRatio||1);if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);}c.setTransform(ratio,0,0,ratio,0,0);paint(w,h);raf=requestAnimationFrame(tick);}
 dispose=()=>{stopped=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);};
 updateNear();raf=requestAnimationFrame(tick);
}
window.PrinceHall={mount,unmount};
})();