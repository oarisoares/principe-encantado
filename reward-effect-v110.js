/* V1.1: visual-only cues for collection, impact and checkpoint return. */
(()=>{
 'use strict';
 const W=128,COLS=4,FRAMES=8,DURATION=.36,SIZE=68;
 const sources=Object.freeze({collect:'collect',impact:'damage',return:'teleport'});
 const cueTimes=Object.freeze({collect:DURATION,impact:.38,return:.48});
 const atlases=Object.create(null);
 const states=Object.create(null);
 const motion=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
 function load(kind){
  if(!Object.hasOwn(sources,kind)||motion?.matches||states[kind]||typeof window.Image!=='function')return false;
  states[kind]='loading';
  const img=new window.Image();
  img.onload=()=>{if(img.naturalWidth!==512||img.naturalHeight!==256){states[kind]='unavailable';return;}atlases[kind]=img;states[kind]='ready';};
  img.onerror=()=>{states[kind]='unavailable';};
  img.src='assets/v1.1/rewards/effects/'+sources[kind]+'/atlas.webp';
  return true;
 }
 function prime(){return Object.keys(sources).map(load).some(Boolean);}
 function ready(kind='collect'){return !motion?.matches&&states[kind]==='ready';}
 // p is visual state only: x and y are already in screen space; at and now use the same game clock.
 // Missing art, changed system motion preference or expired pulse leaves the caller's legacy visual intact.
 function pulseDuration(kind){return Object.hasOwn(cueTimes,kind)?cueTimes[kind]:0;}
 function supports(kind){return !!pulseDuration(kind)&&!motion?.matches&&(kind!=='collect'||ready());}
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
  if(!ready(p.kind)){load(p.kind);return p.kind!=='collect'&&simpleCue(ctx,p,elapsed/duration);}
  const index=Math.min(FRAMES-1,Math.floor(elapsed/duration*FRAMES));
  ctx.drawImage(atlases[p.kind],(index%COLS)*W,Math.floor(index/COLS)*W,W,W,
    Math.round(p.x-SIZE/2),Math.round(p.y-SIZE/2),SIZE,SIZE);
  return true;
 }
 window.PrinceRewardEffect=Object.freeze({prime,ready,draw,duration:DURATION,pulseDuration,supports});
})();
