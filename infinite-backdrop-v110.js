/* Torre Infinita: paint-only backdrop. The generator, collisions and records stay in the engine. */
(()=>{
'use strict';
const TILE_W=384,TILE_H=1024,ZONES=5,BAND=2500,BLEND=520,FOCUS=.59;
const colors=[
 ['#171527','#30273e','#46516a'],
 ['#261c29','#533448','#70515a'],
 ['#142b33','#29434b','#47605d'],
 ['#182445','#313763','#575c87'],
 ['#22192f','#3c2a50','#594768']
];
const smooth=t=>t*t*(3-2*t), clamp=t=>Math.max(0,Math.min(1,t)), mod=(a,b)=>(a%b+b)%b;
const image=new Image(), source=new URL('assets/v1.1/infinite/backdrops.svg?v=1',document.currentScript?.src||document.baseURI);
let state='loading',chosenFor=null,usingArt=false,current=null;
image.onload=()=>{state=image.naturalWidth===TILE_W*ZONES&&image.naturalHeight===TILE_H?'ready':'fallback';};
image.onerror=()=>{state='fallback';};image.src=source.href;
function draw(ctx,tower,camera,w,h){
 if(!tower?.infinite||!Number.isFinite(camera)||w<=0||h<=0)return false;
 // Pin the look for this attempt. Slow decode or failure never flashes from the legacy background.
 if(chosenFor!==tower){chosenFor=tower;usingArt=state==='ready';}
 if(!usingArt)return false;
 const rise=Math.max(0,tower.base-h*FOCUS-camera),band=Math.floor(rise/BAND);
 const zone=mod(band,ZONES),next=mod(band+1,ZONES);
 const amount=smooth(clamp((rise%BAND-(BAND-BLEND))/BLEND));
 const scale=w/TILE_W,tile=TILE_H*scale,phase=mod(rise*.24,tile);
 function layer(index,alpha){
  if(alpha<=0)return;
  ctx.globalAlpha=alpha;
  const bg=ctx.createLinearGradient(0,0,0,h);
  colors[index].forEach((c,i)=>bg.addColorStop(i*.5,c));
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  ctx.imageSmoothingEnabled=true;
  // Rows use a faded plate edge, overlap by no rounded coordinates, and repeat at the exact intrinsic height.
  for(let y=phase-tile;y<h;y+=tile)ctx.drawImage(image,index*TILE_W,0,TILE_W,TILE_H,0,y,w,tile);
 }
 ctx.save();
 try {layer(zone,1);layer(next,amount);}finally{ctx.restore();}
 current={zone,transition:amount,rise};
 return true;
}
window.PrinceInfiniteBackdrop=Object.freeze({draw,inspect:()=>({state,usingArt,...current})});
})();
