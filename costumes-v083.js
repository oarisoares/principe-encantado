/* V0.8.3: bespoke themed costumes for every playable form.
 * Frame-aligned gear, species-specific recoloring and animated accessories.
 * Cosmetic only: physics and ownership stay unchanged. */
(()=>{
'use strict';
const C=window.PRINCE,A=window.PrinceArt;
const themes={
 aventureiro:['explorer','#a96c43','#e1b780',null,0,'Chapéu de explorador, lenço e bolsa de viagem'],
 ninja:['ninja','#34334c','#c1bad8','#706680',.56,'Pelagem escurecida, capuz, máscara e faixa ninja'],
 mago:['wizard','#73549d','#efdbab',null,0,'Chapéu de feiticeiro, cajado e runas arcanas'],
 gelado:['ice','#78b9df','#e1f8ff','#a3dfff',.83,'Pele glacial, cristais e armadura de gelo'],
 dourado:['gold','#b98732','#ffe6a1','#eab447',.78,'Pelagem dourada, elmo e armadura de ouro'],
 rubi:['ruby','#a73853','#ffb2b6','#d85768',.76,'Pelagem carmesim, tiara de rubis e armadura rubra'],
 esmeralda:['leaf','#30825e','#ddf2a7','#4cbe90',.74,'Pelagem esmeralda, coroa de folhas e proteção vegetal'],
 lunar:['moon','#687ba5','#f1f5ff','#c1d6f3',.79,'Pelagem prateada, diadema lunar e estrelas'],
 solar:['sun','#d96a35','#ffe19a','#ef9b43',.84,'Pelagem flamejante, coroa solar e chamas'],
 nebulosa:['cosmic','#6b50a1','#e4b9ff','#8864ce',.83,'Pelagem cósmica, tiara astral e constelações'],
 tesoureiro:['treasure','#97633b','#f7d48b',null,0,'Coroa de moedas, medalhão e bolsa de tesouros'],
 sentinela:['steel','#70869b','#dce8ed','#a9b5c7',.52,'Elmo de aço, escudo e placas de armadura'],
 conquistador:['laurel','#a23f69','#e8cf91',null,0,'Coroa de louros, armadura real e insígnia'],
 lenda:['legend','#387f8e','#bdf7e5','#70dacc',.86,'Pelagem etérea, cristais ancestrais e aura mágica']
};
const styles=Object.fromEntries(Object.entries(themes).map(([id,[gear,primary,metal,tint,strength,desc]])=>[id,{gear,primary,metal,tint,strength,desc}]));
for(const k of C.skins)if(styles[k.id])k.styleDesc=styles[k.id].desc;
const base={frame:A.frame,hero:A.hero,portrait:A.portrait,portraitHtml:A.portraitHtml};
const cache=new Map(),portraits=new Map();
const heads={
 sapo:[[39,8],[39,9],[39,12],[39,10],[39,13],[39,10],[39,11],[39,11],[39,19],[39,9],[39,13],[39,7],[39,14],[39,8],[39,13],[39,9]],
 coelho:[[44,19],[44,20],[44,20],[44,20],[44,24],[44,19],[44,18],[44,20],[44,27],[44,18],[44,19],[44,18],[44,24],[44,19],[44,20],[44,18]],
 raposa:[[43,14],[43,13],[43,14],[43,14],[43,19],[43,12],[43,12],[43,13],[43,23],[43,11],[43,12],[43,11],[43,19],[43,14],[43,16],[43,14]],
 tatu:Array.from({length:16},(_,n)=>[47,n===12||n===13?12:n>=4&&n<=7?8:6]),
 coruja:Array.from({length:16},(_,n)=>[32,n===12||n===13?9:5])
};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function tint(c,id,k,n){
 if(!k.tint)return;
 const im=c.getImageData(0,0,64,64),d=im.data,target=[1,3,5].map(i=>parseInt(k.tint.slice(i,i+2),16)),head=heads[id]?.[n]||[40,10];
 for(let i=0;i<d.length;i+=4){
  const r=d[i],g=d[i+1],b=d[i+2],a=d[i+3],y=Math.floor(i/4/64),x=i/4%64,l=r*.3+g*.45+b*.25,sat=Math.max(r,g,b)-Math.min(r,g,b);
  if(a<70||l<50)continue;
  let fur=id==='sapo'?g>r*1.02&&g>b*1.22&&sat>21:id==='raposa'?r>g*1.15&&g>b*1.1&&r>b*1.5:id==='coelho'?r>125&&g>120&&b>125&&sat<52:id==='tatu'?r>g*1.04&&g>b*1.02&&sat<100:id==='coruja'?b>r*1.04&&g>r*.94&&sat<95:false;
  if(y<head[1]+7&&Math.abs(x-head[0])<10&&r>150&&r>g*1.12&&g>b*1.35)fur=false;
  // Preserve high-contrast eye highlights in the face.
  if(x>head[0]-3&&y>head[1]+4&&y<head[1]+23&&r>235&&g>235&&b>235)fur=false;
  if(!fur)continue;
  let ratio=clamp(l/155,.42,1.48),f=k.strength||.6;
  if(k.gear==='cosmic')ratio*=.86+.19*Math.sin(x*.21+y*.14);
  for(let j=0;j<3;j++)d[i+j]=Math.round(clamp(d[i+j]*(1-f)+target[j]*ratio*f,0,255));
 }
 c.putImageData(im,0,0);
}
function gear(c,id,n,k){
 const [hx,hy]=heads[id]?.[n]||[41,12],owl=id==='coruja',bx=owl?32:id==='tatu'?29:23,by=owl?44:id==='tatu'?43:42+(n===8||n===12?4:0),p=k.primary,m=k.metal;
 const P=(d,fill,stroke='#30293c',lw=1)=>{const q=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(q);}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke(q);}};
 const E=(x,y,rx,ry,fill,stroke=null,lw=1)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}};
 const L=(x,y,X,Y,col,lw=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.stroke();};
 const diamond=(x,y,r,col=m)=>P('M'+x+' '+(y-r)+' '+(x+r*.65)+' '+y+' '+x+' '+(y+r)+' '+(x-r*.65)+' '+y+'Z',col,'#574353',.7);
 const star=(x,y,r,col=m)=>P('M'+x+' '+(y-r)+' L'+(x+r*.26)+' '+(y-r*.26)+' L'+(x+r)+' '+y+' L'+(x+r*.26)+' '+(y+r*.26)+' L'+x+' '+(y+r)+' L'+(x-r*.26)+' '+(y+r*.26)+' L'+(x-r)+' '+y+' L'+(x-r*.26)+' '+(y-r*.26)+'Z',col,null);
 c.save();c.translate(hx,Math.max(11,hy));if(id==='coelho')c.scale(.78,.78);else if(owl)c.scale(.9,.9);
 switch(k.gear){
  case 'explorer':P('M-15 3 Q-16 0 -10 -2 L-7 -9 Q0 -13 7 -8 L11 -2 Q17 0 15 4 Q0 7 -15 3Z',p);P('M-9 -2 Q0 0 11 -2 L11 2 Q0 4 -10 1Z','#5c493b');E(3,0,2.5,1.8,m);break;
  case 'ninja':P('M-13 5 Q-14 -7 -5 -9 Q5 -12 12 -4 L14 4 Q7 1 2 3 L-6 4Z',p);P('M-13 3 Q0 -1 13 1 L13 5 Q0 3 -13 7Z','#a35b79');P('M-11 4 -21 1 -17 10 -11 7Z','#a35b79');diamond(0,2,2.3,m);P('M-8 14 Q0 10 12 13 L12 18 Q1 20 -8 17Z','#39364d','#514961',.8);break;
  case 'wizard':P('M-16 4 Q-7 0 -5 -3 L0 -13 5 -9 11 -1 17 4 Q2 9 -16 4Z',p,'#392d50',1.3);P('M-7 0 Q3 3 11 0 L13 3 Q2 6 -10 3Z','#b6a1cf');star(3,-3,3.2);break;
  case 'ice':P('M-14 5 -12 -3 -7 0 -5 -12 0 -7 4 -14 8 -4 13 -6 14 5Z','#99d6ed','#e8fcff',1);L(-5,-10,-5,3,'#f1fbff');L(4,-12,5,3,'#f1fbff');diamond(0,2,3.2,'#438fca');break;
  case 'gold':P('M-14 5 Q-14 -7 -5 -10 Q7 -12 14 -3 L15 5 8 3 4 -1 -3 -1 -8 4Z',m,'#785331');P('M-3 -9 2 -14 5 -9 5 3 -3 3Z',p,'#ffe9a6');diamond(0,0,3.5,'#fff4c1');break;
  case 'ruby':P('M-13 5 -15 -3 -8 0 -4 -8 0 -4 5 -11 9 -3 15 -5 13 5Z',p,m,1.2);for(let j of [-8,0,8])diamond(j,1,j===0?4:3,'#ff9baa');break;
  case 'leaf':P('M-14 5 Q-16 -6 -9 -10 Q-8 -5 -1 0 Q-2 -12 6 -13 Q8 -6 5 0 Q13 -9 16 -4 Q12 3 12 5Z','#397d55',m,1);L(-11,-7,-7,1,'#e0ecb1');L(5,-10,3,1,'#e0ecb1');diamond(0,2,3,'#75e6ad');break;
  case 'moon':P('M-14 4 Q0 -2 14 4 L12 7 Q0 3 -12 7Z','#aabed8',m);P('M0 -11 Q-10 -10 -10 -2 Q-9 6 1 4 Q-4 0 -2 -4 Q0 -9 6 -9Z','#e6efff','#8592ba',.7);star(9,-4,3.5);break;
  case 'sun':for(let j=0;j<7;j++){let a=Math.PI+j*Math.PI/6;L(Math.cos(a)*9,Math.sin(a)*8+1,Math.cos(a)*15,Math.sin(a)*14+1,m,2.4);}P('M-13 5 Q-12 -5 0 -8 Q12 -5 13 5Z',p,m,1.2);E(0,-2,5,5,'#ffe6a2','#a85b36');star(0,-2,3.7,'#fff7c8');break;
  case 'cosmic':P('M-14 5 -14 -5 -7 -2 -3 -12 2 -5 8 -10 10 -3 15 -7 13 5Z',p,m,1);star(-6,-1,3);star(5,-4,4);diamond(0,3,3,'#e99cff');break;
  case 'treasure':P('M-14 5 -14 -3 14 -3 14 5Z',p,m);for(let j of [-10,0,10]){E(j,-4,j===0?5:4,j===0?6:4,'#d2a14f','#ffe9b1');diamond(j,-4,2,'#fff0aa');}break;
  case 'steel':P('M-14 6 -14 -3 Q0 -15 14 -3 L14 6 8 8 7 1 -7 1 -8 8Z',p,m,1.3);P('M-2 -10 2 -10 3 3 -3 3Z','#bfcbd3','#f6f4e2');L(-12,-1,-8,-5,'#eef5f7',1.5);break;
  case 'laurel':P('M-14 5 Q0 -1 14 5 L13 7 Q0 3 -13 7Z',m,p);for(let j=0;j<3;j++){let x=12-j*4,y=3-j*2;for(let d of [-1,1])P('M'+(d*x)+' '+y+' Q'+(d*(x+5))+' '+(y-7)+' '+(d*(x-3))+' '+(y-6)+' Q'+(d*(x-4))+' '+(y-4)+' '+(d*x)+' '+y+'Z',m,p,.7);}diamond(0,1,4,'#eb8ba7');break;
  case 'legend':P('M-14 5 -17 -7 -11 -4 -8 -14 -4 -7 0 -12 4 -7 9 -15 12 -4 17 -7 14 5Z',p,m,1.1);diamond(0,-2,5,'#cbfff0');star(-12,-7,3);star(12,-7,3);break;
 }
 c.restore();
 c.save();c.translate(bx,by);
 if(k.gear==='explorer'||k.gear==='treasure'){
  P('M-13 -5 Q-7 -8 -1 -4 L4 7 Q-4 12 -12 8Z',p,m,1.1);P('M-13 -4 -1 -4 0 0 -12 1Z','#d9ad70');E(-5,2,2.3,2.3,m);L(-13,-10,6,4,'#795742',2);
  if(k.gear==='treasure'){E(-10,6,3.2,3.2,'#f5cd73','#a06e42');E(-3,8,3,3,'#e8b75d','#a06e42');}
 }else if(k.gear==='ninja'){P('M-10 -6 Q0 -4 10 -9 L13 -5 Q0 0 -10 -2Z','#5b4e77');P('M-9 -3 -22 1 -17 6 -6 1Z','#a35b79');}
 else if(k.gear==='wizard'){L(-15,12,-15,-14,'#b99a6f',2.6);E(-15,-16,3.8,3.8,'#c4a8fa','#efe3ff');star(3,0,4.2);}
 else if(['steel','gold','ruby','laurel'].includes(k.gear)){
  P('M-14 -7 -7 -11 7 -7 13 0 10 8 -9 9 -14 4Z',p,m,1.2);P('M-12 -5 -5 -8 6 -5 10 0 5 2 -7 2Z',m,'#68515b',.7);L(-9,4,8,4,m,1.3);diamond(2,0,3,k.gear==='ruby'?'#ff7a95':k.gear==='gold'?'#fff2ac':'#a8c9de');
  if(k.gear==='steel'){P('M-19 -1 -9 -5 -3 -1 -4 8 -10 12 -18 8Z','#536f8d',m,1);L(-11,-1,-11,8,m,1.7);L(-15,3,-7,3,m,1.7);}
 }else if(k.gear==='ice'){P('M-14 4 -13 -6 -8 -9 -5 -4 0 -13 5 -5 11 -9 12 4 1 8Z','#8ecbe8',m,1);diamond(-3,1,5,'#d6f7ff');star(-17,-10,3,'#e4fbff');}
 else if(k.gear==='leaf'){P('M-15 3 Q-13 -11 -2 -7 Q3 -15 9 -7 Q15 -5 12 2 Q0 9 -15 3Z',p,m);L(-11,2,9,-6,'#cde99f');diamond(1,1,4,'#8af1bd');}
 else if(k.gear==='moon'){P('M-12 -4 Q-18 5 -7 9 Q2 12 8 5 Q-6 8 -6 -2Z',m,'#7387a6');star(7,-5,4);star(-15,8,2);}
 else if(k.gear==='sun'){P('M-13 7 -18 -2 -10 0 -10 -10 -4 -4 1 -14 5 -5 11 -9 12 0 16 3 6 8Z',p,m,1);E(1,0,5,5,'#ffde8b');star(1,0,3,'#fff5cb');}
 else if(k.gear==='cosmic'){P('M-15 -6 Q-1 -14 12 -3 L14 7 Q0 13 -16 5Z','#493c83',m,.8);for(let j=0;j<6;j++)star(-11+j*4,-3+(j%3)*3,j%2?1.5:2.1);L(-11,-3,-3,3,'#dfbaff',.6);L(-3,3,5,-3,'#dfbaff',.6);}
 else if(k.gear==='legend'){P('M-15 -6 -8 -12 0 -7 7 -12 14 -5 10 5 0 10 -12 5Z',p,m,1.15);diamond(0,-1,5,'#d2ffed');star(-17,2,3);star(15,-3,3);}
 c.restore();
 if(['cosmic','legend','ice','sun'].includes(k.gear)){let col=k.gear==='sun'?'#ffed9c':m;star(8,9+(n%3)*4,2,col);star(57,22+(n%4)*3,1.7,col);}
}
function sprite(id,n,skin){
 const k=styles[skin],key=id+':'+n+':'+skin;if(!k)return null;if(cache.has(key))return cache.get(key);
 try{const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');if(!c||!base.frame(c,id,n,0,0,64,64,false,skin))return null;tint(c,id,k,n);gear(c,id,n,k);cache.set(key,cv);if(cache.size>200)cache.delete(cache.keys().next().value);return cv;}catch(_){return null;}
}
A.frame=function(c,id,n,x,y,w,h,flip=false,skin='real'){if(!styles[skin])return base.frame(c,id,n,x,y,w,h,flip,skin);let v=sprite(id,n,skin);if(!v)return base.frame(c,id,n,x,y,w,h,flip,skin);c.save();c.imageSmoothingEnabled=false;if(flip){c.translate(x+w,y);c.scale(-1,1);c.drawImage(v,0,0,w,h);}else c.drawImage(v,x,y,w,h);c.restore();return true;};
A.hero=function(c,id,skin,p,t,x,y,w,h,flip){if(!styles[skin])return base.hero(c,id,skin,p,t,x,y,w,h,flip);let n=p.stun>0?15:p.ground&&p.land>0?(p.land>.14?12:13):p.ground&&Math.abs(p.vx)>18?4+Math.floor(t*12)%4:p.ground?(p.idle>4&&(p.idle-4)%8<.6?14:Math.floor(p.idle*4)%4):p.launch>.16?8:p.vy<-300?9:p.vy<100?10:11;return A.frame(c,id,n,x,y,w,h,flip,skin);};
A.portrait=function(id,skin='real'){if(!styles[skin])return base.portrait(id,skin);let key=id+':'+skin;if(portraits.has(key))return portraits.get(key);let v=sprite(id,0,skin);if(!v)return base.portrait(id,skin);let url=v.toDataURL('image/png');portraits.set(key,url);if(portraits.size>100)portraits.delete(portraits.keys().next().value);return url;};
A.portraitHtml=function(id,skin='real',klass=''){if(!styles[skin])return base.portraitHtml(id,skin,klass);let url=A.portrait(id,skin);return url?'<img class="'+klass+'" src="'+url+'" alt="">':base.portraitHtml(id,skin,klass);};
window.PrinceCostumes={styles,gear,tint};
})();
