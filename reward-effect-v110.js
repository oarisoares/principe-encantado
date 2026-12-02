/* V1.1 development pilot: visual-only, opt-out collection cue. */
(()=>{
 'use strict';
 const W=128,COLS=4,FRAMES=8,DURATION=.36,SIZE=68;
 const path='assets/v1.1/rewards/effects/collect/atlas.webp';
 const motion=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
 let atlas=null, state='idle';
 function prime(){
  if(motion?.matches||state!=='idle'||typeof window.Image!=='function')return false;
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
 function draw(ctx,p,now){
  if(!p||p.kind!=='collect'||!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.at)||!Number.isFinite(now))return false;
  const elapsed=now-p.at;
  if(elapsed<0||elapsed>=DURATION||motion?.matches)return false;
  if(!ready()){prime();return false;}
  const index=Math.min(FRAMES-1,Math.floor(elapsed/DURATION*FRAMES));
  ctx.drawImage(atlas,(index%COLS)*W,Math.floor(index/COLS)*W,W,W,
    Math.round(p.x-SIZE/2),Math.round(p.y-SIZE/2),SIZE,SIZE);
  return true;
 }
 window.PrinceRewardEffect=Object.freeze({prime,ready,draw,duration:DURATION});
})();
