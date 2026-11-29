/* V0.7.2 - cinematic backgrounds, composed independently of the playable towers. */
(()=>{
'use strict';
const W=480,H=360,F=296,cache=new Map();
const palettes={
 chapel:['#3c445a','#a08b96','#f2d2ac','#524257','#a99299','#f5d6a3','#837386','#41364e'],
 throne:['#252039','#73506c','#c891a4','#392944','#886579','#e7b6bc','#71576d','#30273f'],
 clock:['#26394b','#71868c','#d5c5a7','#394b58','#83979a','#e3c18d','#72848a','#354654'],
 royal:['#2b243d','#78627a','#d9b1a4','#4b3854','#927989','#f1cf91','#817084','#48344e'],
 castle:['#34445c','#9c8d9c','#efc2a0','#425268','#788696','#f8dca9','#6f7583','#384258'],
 dunes:['#64516c','#c98d80','#ffdbab','#8b646f','#c59d86','#ffe3a1','#be9179','#72545b'],
 moon:['#1a2242','#576589','#a5b4ce','#313e5c','#7c8dad','#e2e8fa','#596b8b','#283650'],
 forest:['#193940','#548174','#a7bda0','#2e5554','#68927a','#d8e7ba','#577b65','#254044'],
 emerald:['#19343f','#4d8276','#a4c9a3','#2c5656','#6a9886','#d1f4c5','#587f71','#28484c']
};
function location(kind,key){
 if(kind==='wedding')return 'chapel';
 if(kind==='witch'||kind==='curse')return 'throne';
 if(kind==='letter'||(kind==='journey'&&key==='bridge0'))return 'clock';
 if(['omen','rescue','rabbitcurse'].includes(kind))return 'royal';
 if(['desertabduct','rabbitjourney','rabbitletter'].includes(kind))return 'dunes';
 if(['moonomen','rabbitrescue','sacrifice'].includes(kind))return 'moon';
 if(['foxomen','foxrescue','promise'].includes(kind))return 'emerald';
 if(['foxcurse','foxjourney','princeabduct'].includes(kind))return 'forest';
 return 'castle';
}
function render(c,set){
 const [top,mid,light,shadow,stone,accent,floor,edge]=palettes[set];
 const grad=(x,y,X,Y,cols)=>{let z=c.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>z.addColorStop(i/(cols.length-1),v));return z};
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const el=(x,y,rx,ry,col,stroke=null,lw=1)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}};
 const path=(d,col,stroke=null,lw=1)=>{let z=new Path2D(d);if(col){c.fillStyle=col;c.fill(z)}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke(z)}};
 const line=(x,y,X,Y,col,lw=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=lw;c.strokeStyle=col;c.lineCap='round';c.stroke()};
 const glow=(x,y,r,col)=>{let z=c.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,col);z.addColorStop(1,'#ffffff00');rect(x-r,y-r,2*r,2*r,z)};
 const arch=(x,y,w,h)=>'M'+x+' '+(y+h)+' V'+(y+w*.53)+' Q'+x+' '+(y+w*.11)+' '+(x+w/2)+' '+y+' Q'+(x+w)+' '+(y+w*.11)+' '+(x+w)+' '+(y+w*.53)+' V'+(y+h)+' Z';
 const rand=n=>{let v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
 const outdoor=['castle','dunes','forest'].includes(set);
 rect(0,0,W,H,grad(0,0,0,H,[top,mid,light]));
 if(outdoor){
  const sx=set==='forest'?298:346,sy=set==='forest'?57:70;
  glow(sx,sy,110,accent+'88');el(sx,sy,24,24,accent+'db');
  for(let j=0;j<9;j++)el(j*65-40,33+rand(j)*105,75+rand(j+4)*47,5+rand(j+7)*7,light+'21');
  for(let j=0;j<4;j++){let y=146+j*36,d='M-20 360 L-20 '+y;for(let x=-20;x<=500;x+=12)d+=' L'+x+' '+(y+Math.sin(x/(53+j*18)+j*2.1)*18+Math.sin(x/28+j)*5);path(d+' L500 360 Z',[mid,stone,floor,shadow][j])}
  if(set==='castle'||set==='dunes'){
   const sand=set==='dunes';
   function tower(x,y,w,roof){rect(x,y,w,F-y,grad(x,y,x+w,y,[edge,stone,shadow]));path(sand?'M'+(x-4)+' '+y+' Q'+(x-6)+' '+(y-roof*.66)+' '+(x+w/2)+' '+(y-roof)+' Q'+(x+w+6)+' '+(y-roof*.66)+' '+(x+w+4)+' '+y+' Z':'M'+(x-5)+' '+y+' L'+(x+w/2)+' '+(y-roof)+' L'+(x+w+5)+' '+y+' Z',grad(x,y-roof,x+w,y,[accent,mid,edge]),shadow,1.2);rect(x-3,y,w+6,5,stone);for(let j=0;j<5;j++){let yy=y+15+j*24;if(yy>F-16)break;path(arch(x+w*.36,yy,w*.28,16),edge,light+'55',.6);line(x+2,yy+20,x+w-2,yy+20,shadow+'55',.8)}}
   rect(279,192,170,104,stone);tower(262,151,40,42);tower(325,94,63,57);tower(414,151,38,44);path(arch(339,226,35,70),edge);
   for(let j=0;j<8;j++)rect(285+j*20,186,12,9,stone);
   if(sand){path('M0 274 Q105 230 245 271 Q355 292 480 246 V360 H0Z',grad(0,246,0,360,[light,floor,edge]));el(77,287,57,10,'#749b9999');el(77,286,47,5,'#f6e1b755');
    for(let j=0;j<3;j++){let x=17+j*33,y=278,h=70+j%2*16;path('M'+(x-3)+' '+y+' Q'+(x+9)+' '+(y-h/2)+' '+(x+9)+' '+(y-h)+' L'+(x+14)+' '+(y-h)+' Q'+(x+14)+' '+(y-h/2)+' '+(x+3)+' '+y+' Z',edge);for(let k=0;k<6;k++){let a=k*Math.PI/3,xx=x+11+Math.cos(a)*33,yy=y-h+Math.sin(a)*16;path('M'+(x+11)+' '+(y-h)+' Q'+(x+11+Math.cos(a)*22)+' '+(y-h-17)+' '+xx+' '+yy+' Q'+(x+11+Math.cos(a)*7)+' '+(y-h-3)+' '+(x+11)+' '+(y-h)+' Z',k%2?'#547865':'#82947a')}}}
   else path('M145 296 Q210 244 317 247 L368 296 Z',floor+'c0');
  }else{
   for(let j=0;j<15;j++){let x=j*36-10,y=45+rand(j+9)*80,w=6+rand(j+20)*13;path('M'+(x-w)+' 296 Q'+(x+w)+' 197 '+x+' '+y+' L'+(x+w)+' '+y+' Q'+(x+2*w)+' 183 '+(x+w)+' 296 Z',j%2?stone:shadow);for(let k=0;k<4;k++)el(x-16+k*12,y-rand(j*4+k)*22,28+rand(k+j)*18,22,j%2?mid:shadow)}
   path('M106 360 Q165 280 240 270 Q320 280 396 360 Z',grad(0,270,0,360,[stone,floor,edge]));
  }
 }else{
  rect(0,0,W,F,grad(0,0,W,F,[shadow,stone,shadow]));
  for(let y=10;y<F;y+=26)for(let x=-47+((y/26|0)%2)*23;x<W;x+=48){rect(x+1,y+1,46,24,top+'24');line(x+2,y+1,x+45,y+1,light+'28',.7);line(x,y+25,x+47,y+25,top+'45',.8)}
  for(let j=0;j<3;j++){
   let x=35+160*j,y=29,w=90,h=205;
   path(arch(x-10,y-10,w+20,h+20),edge,accent+'55',2);path(arch(x,y,w,h),grad(x,y,x,y+h,[top,mid,light]),stone,1.5);
   c.save();c.clip(new Path2D(arch(x,y,w,h)));
   if(set==='chapel'){for(let k=0;k<5;k++){let xx=x+k*23;path('M'+xx+' '+(y+8)+' L'+(xx+17)+' '+(y+75)+' L'+xx+' '+(y+140)+' L'+(xx-17)+' '+(y+75)+' Z',[accent+'a9','#c783a2bb','#80a1bbad'][k%3],edge,1.1)}el(x+w/2,y+67,22,22,accent+'b0',edge,2);for(let k=0;k<8;k++){let a=k*Math.PI/4;line(x+w/2,y+67,x+w/2+21*Math.cos(a),y+67+21*Math.sin(a),edge,1)}}
   else if(set==='moon'||set==='emerald'){glow(x+w*.62,y+48,53,accent+'95');el(x+w*.62,y+48,15,15,accent);if(set==='moon')el(x+w*.68,y+44,13,13,top);for(let k=0;k<16;k++)el(x+5+rand(k+j*21)*(w-10),y+11+rand(k+19)*110,.65,.65,accent)}
   else{el(x+w*.62,y+63,13,13,accent+'cc');path('M'+x+' '+(y+180)+' L'+(x+26)+' '+(y+117)+' L'+(x+51)+' '+(y+162)+' L'+(x+79)+' '+(y+102)+' L'+(x+w)+' '+(y+164)+' V'+(y+h)+' H'+x+' Z',shadow+'ce')}
   line(x+w/2,y+12,x+w/2,y+h,edge,3);line(x,y+111,x+w,y+111,edge,3);c.restore();rect(x-10,y+h,110,7,stone);rect(x-12,y+h+7,114,3,edge);
  }
  for(let j=0;j<4;j++){let x=5+j*157;rect(x-8,0,22,F,grad(x-8,0,x+14,0,[edge,stone,light,shadow]));for(let k=0;k<4;k++)rect(x-4+5*k,32,1,F-55,edge+'55');rect(x-13,13,34,8,stone);rect(x-17,21,42,4,edge);rect(x-16,F-16,38,8,stone);rect(x-20,F-8,46,8,edge)}
  if(set==='clock'){let x=240,y=94;glow(x,y,88,accent+'33');el(x,y,51,51,edge,accent,2);el(x,y,44,44,stone,accent,1.2);for(let j=0;j<12;j++){let a=j*Math.PI/6;line(x+36*Math.cos(a),y+36*Math.sin(a),x+41*Math.cos(a),y+41*Math.sin(a),edge,2)}line(x,y,x-17,y-23,edge,3);line(x,y,x+26,y-10,edge,2);el(x,y,4,4,accent)}
  else if(set!=='chapel'){let x=240,y=100;glow(x,y,77,accent+'35');path(arch(x-35,y-36,70,110),edge,accent+'99',2);path(arch(x-26,y-26,52,90),grad(x-26,y-26,x+26,y+64,[top,shadow]),stone,1);path('M240 96 L258 119 L240 141 L222 119 Z',accent+'c5',light,1.2);rect(x-42,y+76,84,5,stone)}
  else for(let x of [125,355])for(let j=0;j<13;j++){let a=j*.6;el(x+Math.cos(a)*20,68+Math.sin(a)*9,7,4,'#769781');el(x+Math.cos(a)*20,68+Math.sin(a)*9,3,3,'#f7c3be')}
  for(let x of [125,355]){glow(x,180,66,accent+'45');path('M'+(x-6)+' 193 L'+(x+6)+' 193 L'+(x+3)+' 211 L'+(x-3)+' 211 Z',edge,accent+'99',1);path('M'+x+' 165 Q'+(x-13)+' 182 '+(x-6)+' 191 Q'+(x+10)+' 198 '+(x+7)+' 181 Q'+(x+3)+' 175 '+x+' 165 Z',grad(x,165,x,193,[light,accent,mid]))}
 }
 rect(0,F,W,H-F,grad(0,F,0,H,[floor,edge]));
 if(!outdoor){path('M183 296 H297 L367 360 H113 Z',grad(0,F,0,H,[set==='chapel'?'#b57688':shadow,edge]),accent+'55',1);for(let x=-60;x<560;x+=52)line(240+(x-240)*.35,F,x,H,stone+'55',.9);for(let y of [305,319,338,357])line(0,y,W,y,stone+'55',.8)}
 else for(let j=0;j<35;j++){let x=rand(j+40)*480,y=F+4+rand(j+81)*60;line(x,y,x+4+rand(j)*13,y-1,stone+'66',.8)}
 rect(0,F,W,1.5,light+'66');
 if(set==='forest'||set==='emerald')for(let j=0;j<8;j++){let x=j<4?j*10:480-(j-3)*10,y=355-rand(j)*16;for(let k=0;k<4;k++)path('M'+x+' '+y+' Q'+(x-16+k*10)+' '+(y-26)+' '+(x-24+k*16)+' '+(y-33)+' Q'+(x-9+k*7)+' '+(y-14)+' '+x+' '+y+' Z',k%2?shadow:stone)}
 const v=c.createRadialGradient(240,156,90,240,156,300);v.addColorStop(0,'#00000000');v.addColorStop(1,top+'88');rect(0,0,W,H,v);
}
function paint(c,kind,key,t,u){
 let set=location(kind,key),tile=cache.get(set);
 c.save();
 try{
  if(!tile&&typeof document!=='undefined'&&document.createElement){let a=document.createElement('canvas');a.width=960;a.height=720;let k=a.getContext('2d');if(k){k.scale(2,2);render(k,set);tile=a;cache.set(set,tile);if(cache.size>6)cache.delete(cache.keys().next().value)}}
  if(tile){let drift=Math.sin(u*Math.PI)*3;c.drawImage(tile,-5-drift,-3,490,366)}else render(c,set);
  let col=['chapel','castle','dunes'].includes(set)?'#ffdfb4':['forest','emerald'].includes(set)?'#d2efb6':'#d0d9f5';
  for(let j=0;j<12;j++){let x=(j*139+t*(set==='dunes'?12:3))%480,y=((j*71-t*(2+j%3))%286+286)%286;c.globalAlpha=.06+.17*Math.abs(Math.sin(j+t*.7));c.fillStyle=col;c.beginPath();c.ellipse(x,y,j%6===0?1.6:.7,j%6===0?1.3:.7,0,0,Math.PI*2);c.fill()}
  if(['chapel','royal','moon','emerald'].includes(set)){c.globalAlpha=.065+.03*Math.sin(t*.6);c.fillStyle=col;c.fill(new Path2D('M58 57 L91 57 L187 295 L143 295 Z M381 57 L411 57 L335 295 L293 295 Z'))}
  return true;
 }catch(_){return false}finally{c.restore()}
}
window.PrinceCinemaScenery={paint,location,get cacheSize(){return cache.size}};
})();
