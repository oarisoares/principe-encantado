/* Royal hall: interactive exploration, accessible destinations, no save mutation. */
(()=>{
'use strict';
const rooms=[['ward:characters','Heróis','paw',18,25],['ward:shop','Loja','shop',82,25],['collection','Conquistas','trophy',18,53],['daily','Check-in','calendar',82,53],['story','Cinema','book',18,80],['infinite','Torre infinita','tower',82,80]];
function mount(root,portrait,act){
 const wrap=document.createElement('div');wrap.style.cssText='position:relative;min-height:370px;height:52vh;max-height:520px;border:2px solid #b99b69;border-radius:18px;overflow:hidden;background:linear-gradient(90deg,#261d37 0%,#584363 16%,#322840 50%,#584363 84%,#261d37 100%);touch-action:none';
 wrap.setAttribute('aria-label','Salão real explorável');wrap.tabIndex=0;
 const floor=document.createElement('div');floor.style.cssText='position:absolute;inset:10% 27%;background:linear-gradient(90deg,#91604b,#753a55,#91604b);border:2px solid #b38d62;border-radius:40% 40% 12px 12px;pointer-events:none';wrap.append(floor);
 const hero=document.createElement('div');hero.innerHTML=portrait;hero.style.cssText='position:absolute;width:54px;height:54px;transform:translate(-50%,-50%);z-index:3;pointer-events:none';let im=hero.querySelector('img');if(im)im.style.cssText='width:100%;height:100%;object-fit:contain';wrap.append(hero);
 let x=50,y=88;const pos=()=>{hero.style.left=x+'%';hero.style.top=y+'%';};pos();
 function move(X,Y){x=Math.max(8,Math.min(92,X));y=Math.max(9,Math.min(93,Y));pos();}
 for(const [action,title,icon,rx,ry] of rooms){let b=document.createElement('button');b.type='button';b.textContent=title;b.style.cssText='position:absolute;left:'+rx+'%;top:'+ry+'%;transform:translate(-50%,-50%);width:29%;min-height:49px;border:1px solid #c3a77e;border-radius:8px;background:#352842;color:#fff1d5;font:600 12px system-ui;z-index:2';b.addEventListener('click',()=>{move(rx,ry);act(action);});wrap.append(b);}
 wrap.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;let r=wrap.getBoundingClientRect();move((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);});
 wrap.addEventListener('keydown',e=>{const d={ArrowUp:[0,-8],ArrowDown:[0,8],ArrowLeft:[-8,0],ArrowRight:[8,0],KeyW:[0,-8],KeyS:[0,8],KeyA:[-8,0],KeyD:[8,0]}[e.code];if(d){e.preventDefault();e.stopPropagation();move(x+d[0],y+d[1]);}if(e.code==='Enter'&&e.target===wrap){let near=rooms.find(q=>Math.hypot(x-q[3],y-q[4])<18);if(near){e.preventDefault();act(near[0]);}}});
 root.append(wrap);
}
window.PrinceHall={mount};
})();