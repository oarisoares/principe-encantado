/* V0.8.5: nine distinct towers, three smoothly blended elevations per tower. */
(()=>{
'use strict';
const A=window.PrinceArt,old=window.PrinceScenery,cache=new Map(),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),mod=(x,n)=>(x%n+n)%n;
const sets={
castle:[['Muralhas','#28283d','#63576b','#8e7b83','#383347','#b9a18b','gate'],['Relógio','#172e40','#486c7a','#82a0a4','#304753','#d0b185','clock'],['Torre Real','#302139','#75465f','#a27888','#49354f','#e2b47e','royal']],
desert:[['Dunas','#5c506c','#a78180','#d9b38f','#775e68','#f4d9a5','oasis'],['Sol','#63404e','#ac795d','#e0b37e','#805658','#ffd79b','sun'],['Lua','#19213e','#45557b','#8a9cbb','#363f60','#d0d9f1','moon']],
forest:[['Raízes','#19383c','#38655e','#759382','#284949','#c5dba2','roots'],['Copas','#284b5d','#5c877f','#a0bba1','#385e58','#e2e9b5','canopy'],['Templo','#18313e','#3d726d','#8db9a3','#25494d','#a7ebd2','emerald']]
};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
function elevation(cam,height,H,goal){let base=Math.max(0,height-H),top=cl(goal-H*.59,0,base);return base>top?cl((base-cam)/(base-top),0,1):0}
function layers(p){let v=cl(Number(p)||0,0,1)*2,a=Math.min(1,Math.floor(v)),t=v-a;return {a,b:a+1,blend:t*t*(3-2*t)}}
function grad(c,x,y,X,Y,colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function r(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function e(c,x,y,rx,ry,col,stroke=null,width=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(col){c.fillStyle=col;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function p(c,d,col,stroke=null,width=1){let a=new Path2D(d);if(col){c.fillStyle=col;c.fill(a)}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke(a)}}
function l(c,x,y,X,Y,col,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
function arch(x,y,w,h){return 'M'+x+' '+(y+h)+' V'+(y+w*.6)+' Q'+x+' '+y+' '+(x+w/2)+' '+y+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+w*.6)+' V'+(y+h)+' Z'}
function glow(c,x,y,radius,col){let g=c.createRadialGradient(x,y,0,x,y,radius);g.addColorStop(0,col);g.addColorStop(1,'#ffffff00');r(c,x-radius,y-radius,radius*2,radius*2,g)}
function gear(c,x,y,rr,col,edge){c.save();c.translate(x,y);for(let j=0;j<12;j++){c.save();c.rotate(j*Math.PI/6);r(c,-rr*.11,-rr*1.08,rr*.22,rr*.28,col);c.restore()}e(c,0,0,rr*.87,rr*.87,null,col,rr*.22);e(c,0,0,rr*.69,rr*.69,null,edge,1.5);for(let i=0;i<6;i++){let q=i*Math.PI/3;l(c,Math.cos(q)*rr*.18,Math.sin(q)*rr*.18,Math.cos(q)*rr*.69,Math.sin(q)*rr*.69,col,rr*.10)}e(c,0,0,rr*.17,rr*.17,col);c.restore()}
function paint(c,biome,stage,k,W,H){
 const [name,a,b,d,s,accent,type]=sets[biome][stage],warm=mix(a,d,.11*k),far=mix(b,d,.13*k);
 c.save();c.scale(W/384,H/682);
 r(c,0,0,384,682,grad(c,0,0,0,682,[warm,far,mix(s,b,.25)]));
 if(biome==='castle'){
  for(let y=0;y<682;y+=39)for(let x=-57+((y/39|0)%2)*28;x<384;x+=57){r(c,x+1,y+1,55,37,a+'26');l(c,x+2,y+2,x+55,y+2,d+'28');l(c,x,y+38,x+57,y+38,a+'70')}
  let w=52+k*19,h=163+k*68,y=220-k*62;
  for(let x of [49,335-w]){
   p(c,arch(x-8,y-8,w+16,h+16),s,d+'90',2);
   c.save();c.clip(new Path2D(arch(x,y,w,h)));r(c,x,y,w,h,grad(c,x,y,x,y+h,[mix(b,d,.25+k*.18),d,mix(b,s,.45)]));
   if(type==='royal'){for(let j=0;j<4;j++){let xx=x+j*w/3;p(c,'M'+xx+' '+(y+25)+' l'+(w/6)+' 55 l'+(-w/6)+' 65 l'+(-w/6)+' -65 Z',[accent+'80','#b2678890','#7898a090'][j%3],s,1)}e(c,x+w/2,y+66,w*.25,w*.25,accent+'80',s,1.5)}
   else if(k===2){e(c,x+w*.65,y+65,13,13,accent+'9a');p(c,'M'+x+' '+(y+h-36)+' l20 -44 l25 20 l25 -50 l45 70 V'+(y+h)+' H'+x+'Z',s+'a8')}
   else for(let j=1;j<4;j++)l(c,x+w*j/4,y,x+w*j/4,y+h,s+'b0',3);
   l(c,x,y+h*.52,x+w,y+h*.52,s,3);c.restore();r(c,x-6,y+h,w+12,6,d+'99');
  }
  if(type==='gate'){p(c,arch(136,342-k*75,112,205+k*18),a+'a0',d+'60',2);if(k<2)for(let i=0;i<5;i++)l(c,146+i*23,386-k*75,146+i*23,541-k*57,d+'55',3)}
  if(type==='clock'){c.save();c.globalAlpha=.47;gear(c,87,480-k*99,51+k*8,d,accent+'8a');gear(c,297,547-k*110,45+k*8,d,accent+'8a');if(k){let x=192,y=175-k*24;e(c,x,y,56,56,s,accent+'a0',2);for(let j=0;j<12;j++){let t=j*Math.PI/6;l(c,x+44*Math.cos(t),y+44*Math.sin(t),x+51*Math.cos(t),y+51*Math.sin(t),accent,2)}l(c,x,y,x-17,y-23,accent,3);l(c,x,y,x+27,y-7,accent,2);e(c,x,y,4,4,accent)}c.restore()}
  if(type==='royal'){for(let x of [85,299]){let y=333-k*65;p(c,'M'+(x-19)+' '+y+' H'+(x+19)+' V'+(y+120)+' L'+x+' '+(y+104)+' L'+(x-19)+' '+(y+120)+'Z',b+'a0',accent+'77',1.4);l(c,x-25,y-3,x+25,y-3,accent+'b0',3);p(c,'M'+(x-10)+' '+(y+38)+' l-3 -12 l8 7 l5 -11 l5 11 l8 -7 l-3 12 Z',accent+'aa')}if(k===2){e(c,192,156,48,48,b+'75',accent+'78',2);for(let j=0;j<8;j++){let t=j*Math.PI/4;l(c,192,156,192+46*Math.cos(t),156+46*Math.sin(t),accent+'55',1)}}}
 }else if(biome==='desert'){
  let sx=type==='sun'?267:105,sy=155-k*31;glow(c,sx,sy,110,accent+'45');e(c,sx,sy,28,28,accent+'c0');if(type==='moon'){e(c,sx+10,sy-9,26,26,warm);for(let j=0;j<22;j++)e(c,mod(j*113+23,384),mod(j*57+18,252),j%7===0?1.2:.65,j%7===0?1.2:.65,accent+'88')}
  let base=348+k*79;
  for(let j=0;j<3;j++){let y=base+j*71,dd='M-16 700 L-16 '+y;for(let x=-16;x<=400;x+=16)dd+=' L'+x+' '+(y+Math.sin(x/(55+j*14)+j*2+stage)*24+Math.cos(x/31+j)*8);p(c,dd+' L400 700 Z',[mix(b,d,.38),mix(b,s,.45),s][j])}
  let y=base+61;
  if(type==='oasis'){e(c,85+k*13,y+9,65-k*10,10,'#82aaa28a');for(let j=0;j<3;j++){let x=45+j*34,h=66+j%2*17;p(c,'M'+(x-3)+' '+y+' Q'+(x+9)+' '+(y-h/2)+' '+(x+9)+' '+(y-h)+' L'+(x+14)+' '+(y-h)+' Q'+(x+14)+' '+(y-h/2)+' '+(x+3)+' '+y+'Z',s);for(let i=0;i<6;i++){let t=i*Math.PI/3,X=x+11+Math.cos(t)*31,Y=y-h+Math.sin(t)*16;p(c,'M'+(x+11)+' '+(y-h)+' Q'+(x+11+Math.cos(t)*20)+' '+(y-h-18)+' '+X+' '+Y+' Q'+(x+11+Math.cos(t)*7)+' '+(y-h-3)+' '+(x+11)+' '+(y-h)+' Z','#617b69')}}}
  const count=type==='oasis'?3:3;for(let j=0;j<count;j++){let x=type==='oasis'?224+j*46:42+j*125,w=type==='oasis'?27:stage===1?61:j===1?65:36,yy=y-70-(j===1?38:0);r(c,x,yy,w,y-yy,mix(s,d,.23));let roof=type==='sun'?'M'+(x-5)+' '+yy+' L'+(x+w/2)+' '+(yy-37)+' L'+(x+w+5)+' '+yy+' Z':'M'+(x-5)+' '+yy+' Q'+x+' '+(yy-29)+' '+(x+w/2)+' '+(yy-43)+' Q'+(x+w)+' '+(yy-29)+' '+(x+w+5)+' '+yy+' Z';p(c,roof,s);p(c,arch(x+w*.32,yy+16,w*.36,Math.min(44,y-yy-16)),type==='moon'?accent+'80':s);for(let q=0;q<3;q++)l(c,x+2,yy+34+q*15,x+w-2,yy+34+q*15,s+'45')}
 }else{
  glow(c,276,83+k*35,173,accent+'35');for(let layer=0;layer<3;layer++){let col=[mix(b,d,.35),b,s][layer];c.globalAlpha=.42+layer*.16;for(let j=0;j<6;j++){let x=j*79-32+layer*18,w=7+layer*10+(type==='roots'?5:0),y=mod(j*38+layer*19,100)-k*39+44;p(c,'M'+(x-w)+' 682 Q'+(x+w)+' 425 '+x+' '+y+' L'+(x+w)+' '+y+' Q'+(x+w*2)+' 410 '+(x+w)+' 682Z',col);p(c,'M'+x+' '+(y+155)+' Q'+(x-30)+' '+(y+82)+' '+(x-63)+' '+(y+53)+' l18 -2 q40 25 45 69 Z',col);if(k>0||type==='canopy')for(let h=0;h<3;h++)e(c,x-23+h*24,y+mod(j*17+h*30,45),32+layer*7,25+layer*5,col);if(k===0&&type==='roots')p(c,'M'+(x-w)+' 682 Q'+(x-29)+' 607 '+(x-61)+' 623 Q'+(x-22)+' 595 '+x+' 548 L'+(x+w)+' 682Z',col)}}c.globalAlpha=1;
  if(type==='emerald'){let y=370-k*67;p(c,arch(105,y,174,222),s+'b0',d+'aa',2);p(c,arch(128,y+29,128,193),a+'a0',d+'88',1);p(c,'M192 '+(y+70)+' l24 35 l-24 35 l-24 -35 Z',accent+'a0');glow(c,192,y+105,73,accent+'35')}
  if(type==='canopy'&&k>0)for(let j=0;j<4;j++){let x=44+j*100,y=286+k*30+mod(j*51,71);p(c,'M'+(x-35)+' '+(y+7)+' Q'+x+' '+(y-18)+' '+(x+38)+' '+(y+7)+' Q'+x+' '+(y+24)+' '+(x-35)+' '+(y+7)+' Z',s+'aa')}
 }
 r(c,0,0,384,682,grad(c,0,0,384,0,['#13142288','#15152625','#15152617','#15152625','#13142288']));r(c,0,0,384,682,grad(c,0,0,0,682,['#11132122','#17172900','#15152640']));c.restore();
}
function draw(c,b,n,k,W,H,cam){let key=[b,n,k,W,H].join(':'),tile=cache.get(key);
 if(!tile&&typeof document!=='undefined'){try{let cv=document.createElement('canvas');cv.width=W;cv.height=H;let cc=cv.getContext('2d');if(cc){paint(cc,b,n,k,W,H);tile=cv;cache.set(key,cv);if(cache.size>9)cache.delete(cache.keys().next().value)}}catch(_){}}
 if(tile){let drift=Math.sin(cam*.0017+k*.3)*5;c.drawImage(tile,-4,-8+drift,W+8,H+16)}else paint(c,b,n,k,W,H);
}
function details(c,b,n,cam,t,W,H){let [_,a,mid,d,s,accent,type]=sets[b][n],w=b==='forest'?25:29+n*3,step=type==='clock'?248:type==='royal'?330:306;
 for(let side=0;side<2;side++){let x=side?W-w:0,xx=side?W-w-15:w+15;r(c,x,0,w,H,grad(c,x,0,x+w,0,side?[d+'85',s,a]:[a,s,d+'85']));
  for(let j=-1;j<Math.ceil(H/step)+2;j++){let y=j*step-mod(cam*.66,step)+40;c.save();c.globalAlpha=.33;if(type==='clock')gear(c,xx,y+35,24,d,accent+'80');else if(b==='forest'){p(c,'M'+(side?W:0)+' '+y+' Q'+xx+' '+(y+29)+' '+xx+' '+(y+100)+' Q'+(side?W:0)+' '+(y+63)+' '+(side?W:0)+' '+y+'Z',d);if(n===2)glow(c,xx,y+103,42,accent+'55')}else if(type==='royal')p(c,'M'+(xx-12)+' '+y+' H'+(xx+12)+' V'+(y+63)+' L'+xx+' '+(y+53)+' L'+(xx-12)+' '+(y+63)+'Z',d,accent,1);else p(c,arch(xx-18,y,36,94),s,d,1.5);c.restore();}
 }
 for(let j=0;j<8;j++){let x=mod(j*109+Math.sin(t*.23+j)*8+(b==='desert'?t*5:0),W),y=mod(j*131-cam*.2-t*(2+j%3),H);c.globalAlpha=.09+.12*Math.abs(Math.sin(t*.5+j));r(c,x,y,j%5===0?1.5:1,1,accent)}c.globalAlpha=1;
}
function background(c,biome,stage,cam,t,W,H,theme,progress=0){let b=sets[biome]?biome:'castle',n=cl(Math.floor(Number(stage)||0),0,2),q=layers(progress);c.save();try{c.imageSmoothingEnabled=true;draw(c,b,n,q.a,W,H,cam);if(q.blend>.001){c.globalAlpha=q.blend;draw(c,b,n,q.b,W,H,cam);c.globalAlpha=1}details(c,b,n,cam,t,W,H)}catch(_){c.restore();return old.background(c,biome,stage,cam,t,W,H,theme)}c.restore()}
A.background=background;window.PrinceSceneryV085={background,sets,elevation,layers,get cacheSize(){return cache.size}};
})();