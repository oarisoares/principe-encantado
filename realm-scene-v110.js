/* V1.1 tower art pilot: decor only, scoped to the original Castle 1-1. */
(()=>{
'use strict';
const root=new URL('assets/v1.1/realms/castle/',document.currentScript?.src||document.baseURI);
const layerSpecs=[
 ['far',.18],['middle',.42],['foreground',.72]
];
const tileSpecs=new Set(['stone','moss','wood','moving','sand']);
const images=Object.create(null);
const draws={background:0,platform:0};
let state='idle', reason=null;
function load(key,path,w,h){
 return new Promise((resolve,reject)=>{
  const im=new Image();
  im.onload=()=>{
   if(im.naturalWidth!==w||im.naturalHeight!==h){reject(new Error('Unexpected geometry: '+key));return;}
   images[key]=im;resolve();
  };
  im.onerror=()=>reject(new Error('Missing image: '+key));
  im.src=new URL(path,root).href;
 });
}
function ready(tower){
 if(tower?.id!=='1-1'||tower.biome!=='castle'||tower.infinite||tower.training)return false;
 if(state==='idle'){
  state='loading';
  const all=[
   ...layerSpecs.map(([name])=>load(name,'towers/1-1/'+name+'.webp',768,1364)),
   load('tiles','tiles/atlas.webp',960,64)
  ];
  Promise.all(all).then(()=>{state='ready';},error=>{state='fallback';reason=error.message;});
 }
 return state==='ready';
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function background(ctx,tower,cam,width,height){
 if(!Number.isFinite(cam)||!(width>0&&height>0)||!ready(tower))return false;
 // All three painted planes remain behind the physical platforms and actors.
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 ctx.fillStyle='#221b2c';ctx.fillRect(0,0,width,height);
 // Source endpoints do not tile seamlessly. Pan within a single modest overscan,
 // with different travel per plane, instead of repeating mismatched stonework.
 const scale=Math.max(width/768,height/1364)*1.16;
 const frameW=768*scale,frameH=1364*scale,x=(width-frameW)*.5;
 const progress=clamp(cam/Math.max(1,(tower.height||3900)-height),0,1);
 for(const [key,speed] of layerSpecs){
  const top=-(frameH-height)*(.5+(progress-.5)*speed/.72);
  ctx.drawImage(images[key],x,top,frameW,frameH);
 }
 ctx.fillStyle='rgba(22,15,33,.16)';ctx.fillRect(0,0,width,height);
 ctx.restore();
 draws.background++;
 return true;
}
const tileIndex={stone:0,moss:1,wood:2,moving:3,sand:4};
function platform(ctx,tower,q,y){
 if(!q||!tileSpecs.has(q.type)||!Number.isFinite(y)||!(q.w>0)||!ready(tower))return false;
 if(q.broken>0)return true;
 // Keep the first drawn row at the collider top. Tiling only the base avoids stretching art over the whole floor.
 const x=Math.round(q.x),py=Math.round(y);
 const height=q.type==='wood'?24:q.type==='moving'?25:30;
 const sx=tileIndex[q.type]*192;
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 for(let off=0;off<q.w;off+=(q.ground?96:q.w)){
  const width=Math.min(q.w-off,q.ground?96:q.w);
  const cutWidth=q.ground?Math.max(1,Math.round(width*2)):192;
  ctx.drawImage(images.tiles,sx,0,cutWidth,64,x+off,py,width,height);
 }
 ctx.fillStyle=q.type==='moss'?'#d1e6a39c':'#f2dca08c';
 ctx.fillRect(x+1,py,Math.max(0,q.w-2),1);
 if(q.type==='wood'&&q.crack>0){
  const cx=x+q.w*.52;
  ctx.strokeStyle='#301c2a';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(cx,py);ctx.lineTo(cx-4,py+7);ctx.lineTo(cx+2,py+13);ctx.lineTo(cx-3,py+height);ctx.stroke();
 }
 ctx.restore();
 draws.platform++;
 return true;
}
function inspect(){
 return {tower:'1-1',state,reason,draws:{...draws},
  assets:Object.fromEntries(Object.entries(images).map(([key,img])=>[key,[img.naturalWidth,img.naturalHeight]]))};
}
window.PrinceRealmScene={background,platform,inspect};
})();
