/* V1.1 development pilot: visual-only, opt-out collection cue. */
(()=>{
 'use strict';
 const W=128,COLS=4,FRAMES=8,DURATION=.36,SIZE=68;
 const path='assets/v1.1/rewards/effects/collect/atlas.webp';
 const cueTimes=Object.freeze({collect:DURATION,impact:.38,return:.48});
 const motion=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
 let atlas=null, state='idle';
 function prime(retry=false){
  if(motion?.matches||(state!=='idle'&&!(retry&&state==='unavailable'))||typeof window.Image!=='function')return false;
  state='loading';
  const img=new window.Image();
  img.onload=()=>{if(img.naturalWidth!==512||img.naturalHeight!==256){state='unavailable';return;} atlas=img;state='ready';};
  img.onerror=()=>{state='unavailable';};
  img.src=path;
  return true;
 }
 function ready(){return !motion?.matches&&state==='ready';}
 // p is visual state only: x and y are already in screen space; at and now use the same game clock.
 // Missing art, changed system motion preference or expired pulse leaves the caller's legacy visual intact.
 function pulseDuration(kind){return Object.hasOwn(cueTimes,kind)?cueTimes[kind]:0;}
 function supports(kind){
  if(!pulseDuration(kind)||motion?.matches)return false;
  if(kind==='collect'&&state==='idle')prime();
  return kind!=='collect'||ready();
 }
 function simpleCue(ctx,p,u){
  ctx.save();
  try{
   ctx.translate(p.x,p.y);
   ctx.globalAlpha*=Math.sin(Math.PI*u)*.76;
   ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=2;
   ctx.strokeStyle=p.kind==='impact'?'#ffb89b':'#fff0af';
   ctx.beginPath();
   if(p.kind==='impact'){
    const rise=8+u*9, reach=12+u*18;
    for(const direction of [-1,1]){
     ctx.moveTo(direction*(reach+12),-rise);
     ctx.lineTo(direction*reach,0);
     ctx.lineTo(direction*(reach+12),rise);
    }
   }else{
    const lift=-8-u*23;
    for(const [x,y,r] of [[-17,lift+6,4],[0,lift-3,7],[17,lift+6,4]]){
     ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.moveTo(x,y-r);ctx.lineTo(x,y+r);
    }
   }
   ctx.stroke();
  }finally{ctx.restore();}
  return true;
 }
 function draw(ctx,p,now){
  if(!p||!pulseDuration(p.kind)||!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.at)||!Number.isFinite(now))return false;
  const elapsed=now-p.at;
  const duration=pulseDuration(p.kind);
  if(elapsed<0||elapsed>=duration||motion?.matches)return false;
  if(p.kind!=='collect')return simpleCue(ctx,p,elapsed/duration);
  if(!ready()){prime();return false;}
  const index=Math.min(FRAMES-1,Math.floor(elapsed/DURATION*FRAMES));
  ctx.drawImage(atlas,(index%COLS)*W,Math.floor(index/COLS)*W,W,W,
    Math.round(p.x-SIZE/2),Math.round(p.y-SIZE/2),SIZE,SIZE);
  return true;
 }
 window.PrinceRewardEffect=Object.freeze({prime,ready,draw,duration:DURATION,pulseDuration,supports});
})();
