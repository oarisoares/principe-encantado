/* V0.7: restrained, coherent stage art. Distant scenery is cached; the play corridor stays clear. */
(()=>{
'use strict';
const Art=window.PrinceArt,mod=(x,n)=>(x%n+n)%n,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const cache=new Map();
const schemes={
 castle:[
 {sky:['#191c35','#323148','#211e34'],far:'#35344e',near:'#232237',edge:'#2b253d',rim:'#7b647b',wall:'#352b43',light:'#f4bd83',dust:'#e6c8a3'},
 {sky:['#17263a','#354656','#222d40'],far:'#37475b',near:'#243447',edge:'#253346',rim:'#68818d',wall:'#2c3b4d',light:'#eac384',dust:'#c9d8d5'},
 {sky:['#261c36','#4c344b','#2a2138'],far:'#4e364e',near:'#34283f',edge:'#39283f',rim:'#90738a',wall:'#3f2d47',light:'#f5c089',dust:'#ead0b2'}],
 desert:[
 {sky:['#555a77','#9b7883','#bd967a'],far:'#9b7e7f',mid:'#846b77',near:'#66566b',edge:'#59485a',rim:'#c0a08a',wall:'#786171',light:'#fbd6a1',dust:'#ffe3bb'},
 {sky:['#523c51','#825b63','#a07a69'],far:'#8c6765',mid:'#765359',near:'#553f50',edge:'#4c3849',rim:'#bd9577',wall:'#6f5155',light:'#ffd18a',dust:'#f5d1a2'},
 {sky:['#191c3a','#49476c','#6c5e7c'],far:'#59516f',mid:'#454361',near:'#30334e',edge:'#302d49',rim:'#93839d',wall:'#433b58',light:'#c9c0f4',dust:'#e1dbff'}],
 forest:[
 {sky:['#183b43','#3d625f','#29494a'],far:'#436968',mid:'#2c5151',near:'#1e3c43',edge:'#1e363a',rim:'#76958a',wall:'#34524b',light:'#d0edae',dust:'#d1e9bc'},
 {sky:['#254b57','#5c8580','#395d58'],far:'#628985',mid:'#466e69',near:'#294e4e',edge:'#294244',rim:'#91a89a',wall:'#426b60',light:'#e4f1b9',dust:'#e5edc1'},
 {sky:['#172b3b','#365b61','#28484e'],far:'#3d6464',mid:'#2c4e52',near:'#1d3945',edge:'#213d43',rim:'#6a9993',wall:'#32565b',light:'#a4edd1',dust:'#c6ebd0'}]
};
function gradient(c,x,y,xx,yy,stops){let g=c.createLinearGradient(x,y,xx,yy);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g;}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function disk(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill();}
function light(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffffff00');rect(c,x-r,y-r,r*2,r*2,g);}
function hill(c,W,H,y,a,b,col){c.beginPath();c.moveTo(-15,H);c.lineTo(-15,y+a);c.bezierCurveTo(W*.12,y-a,W*.28,y-b,W*.48,y+a*.1);c.bezierCurveTo(W*.68,y+a,W*.78,y-b,W+15,y-a*.3);c.lineTo(W+15,H);c.closePath();c.fillStyle=col;c.fill();}
function arch(c,x,y,w,h,fill,stroke=null,lw=1){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w*.61);c.quadraticCurveTo(x,y+w*.08,x+w*.5,y);c.quadraticCurveTo(x+w,y+w*.08,x+w,y+w*.61);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
function tower(c,x,y,w,H,color,style){rect(c,x,y,w,H-y,color);c.beginPath();c.moveTo(x-4,y);if(style==='desert'){c.bezierCurveTo(x-7,y-13,x+w*.13,y-33,x+w*.5,y-43);c.bezierCurveTo(x+w*.87,y-33,x+w+7,y-13,x+w+4,y);}else{c.lineTo(x+w*.5,y-w*.82);c.lineTo(x+w+4,y);}c.closePath();c.fillStyle=color;c.fill();rect(c,x-3,y,w+6,3,color);}
function baseLayer(c,biome,stage,W,H,s){
 rect(c,0,0,W,H,gradient(c,0,0,0,H,s.sky));
 if(biome==='desert'){
   const sx=stage===1?W*.74:W*.30,sy=H*.15,r=stage===2?24:28;
   light(c,sx,sy,r*3.3,stage===2?'#dcd7ff38':'#ffdaad41');disk(c,sx,sy,r,stage===2?'#d8d4e8':'#e4c4a2');
   if(stage===2){for(let j=0;j<22;j++){let x=mod(j*83+19,W),y=mod(j*47+7,H*.39);c.globalAlpha=.2+(j%4)*.08;disk(c,x,y,j%6===0?1.1:.55,'#efe7ff');}c.globalAlpha=1;}
   hill(c,W,H,H*.44,42,69,s.far);hill(c,W,H,H*.58,65,40,s.mid);hill(c,W,H,H*.76,52,90,s.near);
   // A distant, connected skyline instead of repeating floating ruins.
   c.globalAlpha=.52;let ground=H*.70;hill(c,W,ground,ground-39,12,28,s.mid);
   for(let j=0;j<4;j++){let x=W*(.07+j*.23),w=24+(j%2)*13,y=ground-62-(j%3)*16;tower(c,x,y,w,ground,s.mid,'desert');}
   rect(c,W*.05,ground-10,W*.8,13,s.mid);c.globalAlpha=1;
   let haze=gradient(c,0,H*.30,0,H,['#f2d3ae00','#e6c3a411','#19162955']);rect(c,0,H*.30,W,H*.7,haze);
 }else if(biome==='forest'){
   light(c,W*.67,H*.13,160,stage===2?'#95e1bc2d':'#e8e2a931');
   for(let layer=0;layer<3;layer++){let color=[s.far,s.mid,s.near][layer];c.globalAlpha=.45+layer*.14;
     for(let j=0;j<5;j++){let x=(j+.1)*W/4.5+(layer%2?20:-18),width=8+layer*6;c.beginPath();c.moveTo(x-8,H);c.bezierCurveTo(x+8,H*.58,x-12,H*.22,x+2,-20);c.lineTo(x+width,-20);c.bezierCurveTo(x+width-7,H*.3,x+width+9,H*.63,x+width+12,H);c.closePath();c.fillStyle=color;c.fill();
       c.beginPath();c.moveTo(x+width*.5,H*.30);c.quadraticCurveTo(x-25,H*.22,x-48,H*.14);c.lineTo(x-38,H*.13);c.quadraticCurveTo(x-11,H*.19,x+width*.6,H*.24);c.closePath();c.fill();
     }}c.globalAlpha=1;
   hill(c,W,H,H*.81,34,50,s.near);let veil=gradient(c,0,0,0,H,['#b0c9b318','#122e3900','#10263366']);rect(c,0,0,W,H,veil);
 }else{
   // Continuous masonry with low contrast, no floating foreground objects.
   for(let y=0;y<H;y+=37){for(let x=-56+(Math.floor(y/37)%2)*28;x<W;x+=56){rect(c,x+1,y+1,54,35,'#12101e18');rect(c,x+2,y+1,51,1,'#c1b2bd0a');rect(c,x+1,y+35,54,1,'#0b0b1c28');}}
   light(c,W*.5,H*.28,230,stage===1?'#8bb8cf1b':'#9c779722');
 }
 // Keep center luminance calm enough for bright platforms and projectiles.
 let calm=gradient(c,0,0,W,0,['#10122555','#1012250a','#10122500','#1012250a','#10122555']);rect(c,0,0,W,H,calm);
}
function getBase(c,biome,stage,W,H,s){
 const key=[biome,stage,W,H].join(':');if(cache.has(key))return cache.get(key);
 try{let cv=document.createElement('canvas');cv.width=W;cv.height=H;let ctx=cv.getContext('2d');baseLayer(ctx,biome,stage,W,H,s);if(cache.size>=14)cache.delete(cache.keys().next().value);cache.set(key,cv);return cv;}catch(_){return null;}
}
function torch(c,biome,x,y,t,s){
 c.save();let f=.90+.1*Math.sin(t*9+x);
 light(c,x,y-13,52+f*8,biome==='forest'?'#a5d6a12d':'#eec38e32');
 c.globalAlpha=.60;Art.draw(c,biome+'/torch',x-10,y-32,20,47);c.globalAlpha=1;
 c.restore();
}
function structure(c,biome,stage,cam,t,W,H,s){
 // Structural pillars and openings belong to continuous side walls, not to platforms.
 const outer=biome==='desert'?(stage===0?29:40):biome==='castle'?33:28,inner=outer-10;
 for(const right of [false,true]){
   let x=right?W-outer:0,edge=right?x:x+outer-1;
   if(biome==='forest'){
     let side=right?W-32:0;let g=gradient(c,side,0,side+32,0,right?['#27424700','#18383d','#172b34']:['#172b34','#18383d','#27424700']);
     rect(c,side,0,32,H,g);
     let yy=mod(cam*.54,329);for(let j=-1;j<=Math.ceil(H/329);j++){let y=j*329-yy+68;
       c.save();c.globalAlpha=.34;Art.draw(c,'forest/vines',right?W-22:3,y,20,84);c.restore();
       if(stage===2&&(j+Math.floor(cam*.54/329))%2===0){light(c,right?W-16:16,y+123,48,'#8cebc828');}
     }continue;
   }
   let sideGradient=gradient(c,x,0,x+outer,0,right?[s.wall,s.edge,'#1b1a2d']:['#1b1a2d',s.edge,s.wall]);rect(c,x,0,outer,H,sideGradient);rect(c,edge,0,1,H,s.rim+'55');
   let joint=mod(cam*.87,43);for(let y=-joint;y<H;y+=43){rect(c,x+2,y,outer-4,1,'#1917294d');rect(c,x+3,y+1,outer-6,1,s.rim+'16');}
   // Repeating architecture is intentionally sparse, vertically aligned and dim.
   const interval=biome==='desert'?356:310,scroll=cam*.88,base=mod(scroll,interval),step=Math.floor(scroll/interval);
   for(let j=-1;j<=Math.ceil(H/interval);j++){
     let y=j*interval-base+54;
     if(y<-180||y>H+100)continue;
     let use=(j+step+(right?1:0))%2===0;
     if(!use)continue;
     let px=right?W-outer-48:outer+4;
     if(biome==='desert'&&stage===0){
       // Only worn arch ruins, against the outer wall.
       c.save();c.globalAlpha=.31;arch(c,px,y,43,108,s.edge,s.rim,2);c.restore();
       rect(c,right?W-outer-3:outer-1,y+104,4,17,s.wall+'a0');
     }else{
       c.save();c.globalAlpha=.40;arch(c,px,y,45,118,s.edge,s.rim,2);
       c.globalAlpha=.33;Art.draw(c,biome+'/window',px+6,y+11,33,80);
       c.restore();rect(c,px-2,y+117,49,4,s.edge+'cc');
     }
     if(stage!==0||biome==='castle')torch(c,biome,right?W-18:18,y+174,t,s);
   }
 }
}
function background(c,biome,stage,cam,t,W,H,theme){
 const b=schemes[biome]?biome:'castle',n=cl(Number(stage)||0,0,2),s=schemes[b][n];
 c.save();c.imageSmoothingEnabled=true;let bg=getBase(c,b,n,W,H,s);if(bg)c.drawImage(bg,0,0,W,H);else baseLayer(c,b,n,W,H,s);
 // Low-opacity depth drift only at the margins; gameplay space remains stable.
 structure(c,b,n,cam,t,W,H,s);
 let vignette=gradient(c,0,0,0,H,['#13132322','#13132300','#13132311']);rect(c,0,0,W,H,vignette);
 for(let j=0;j<9;j++){
   let x=mod(j*101+Math.sin(t*.21+j)*7+(b==='desert'?t*2:0),W),y=mod(j*137-cam*.18-t*(2+j%2),H);
   c.globalAlpha=.12+.15*Math.abs(Math.sin(j+t*.45));rect(c,x,y,j%5===0?1.5:1,1,s.dust);
 }
 c.globalAlpha=1;c.restore();
}
Art.background=background;
window.PrinceScenery={background,schemes,get cachedLayers(){return cache.size;}};
})();
