/* 04.2.2: release atlas renderer; legacy art remains fallback. */
(()=>{
'use strict';
const A=window.PrinceArt,rows=[["sapo","real","assets/v1.1/sprites/sapo/sapo-01-real-16-poses-candidate-v2-runtime-launch-v1"],["sapo","aventureiro","assets/v1.1/sprites/sapo/sapo-02-aventureiro-16-poses-candidate-v2-runtime-launch-v1"],["sapo","dourado","assets/v1.1/sprites/sapo/sapo-06-dourado-16-poses-candidate-v2-runtime-launch-v1"],["sapo","lunar","assets/v1.1/sprites/sapo/sapo-09-lunar-16-poses-candidate-v2-runtime-launch-v1"],["coelho","real","assets/v1.1/sprites/coelho/coelho-01-real-16-poses-candidate-v2-runtime-launch-v1"],["coelho","aventureiro","assets/v1.1/sprites/coelho/coelho-02-aventureiro-16-poses-candidate-v2-runtime-launch-v1"],["coelho","dourado","assets/v1.1/sprites/coelho/coelho-06-dourado-16-poses-candidate-v2-runtime-launch-v1"],["coelho","lunar","assets/v1.1/sprites/coelho/coelho-09-lunar-16-poses-candidate-v2-runtime-launch-v1"],["raposa","real","assets/v1.1/sprites/raposa/raposa-01-real-16-poses-official-v1.1-runtime-launch-v1"],["raposa","aventureiro","assets/v1.1/sprites/raposa/raposa-02-aventureiro-16-poses-candidate-v2-runtime-launch-v1"],["raposa","dourado","assets/v1.1/sprites/raposa/raposa-06-dourado-16-poses-candidate-v2-runtime-launch-v1"],["raposa","lunar","assets/v1.1/sprites/raposa/raposa-09-lunar-16-poses-candidate-v2-runtime-launch-v1"],["coruja","real","assets/v1.1/sprites/coruja/coruja-01-real-16-poses-candidate-v2-runtime-launch-v1"],["coruja","aventureiro","assets/v1.1/sprites/coruja/coruja-02-aventureiro-16-poses-candidate-v2-runtime-launch-v1"],["coruja","dourado","assets/v1.1/sprites/coruja/coruja-06-dourado-16-poses-candidate-v2-runtime-launch-v1"],["coruja","lunar","assets/v1.1/sprites/coruja/coruja-09-lunar-16-poses-candidate-v2-runtime-launch-v1"],["bruxa","real","assets/v1.1/sprites/bruxa/bruxa-01-real-16-poses-candidate-v2-runtime-launch-v1"],["bruxa","aventureiro","assets/v1.1/sprites/bruxa/bruxa-02-aventureiro-16-poses-candidate-v2-runtime-launch-v1"],["bruxa","dourado","assets/v1.1/sprites/bruxa/bruxa-06-dourado-16-poses-candidate-v2-runtime-launch-v1"],["bruxa","lunar","assets/v1.1/sprites/bruxa/bruxa-09-lunar-16-poses-candidate-v2-runtime-launch-v1"]];
const entries=new Map(rows.map(([id,skin,path])=>[id+':'+skin,{path,im:null}]));
const old={frame:A.frame,hero:A.hero,portrait:A.portrait,portraitHtml:A.portraitHtml};
function entry(id,skin){return entries.get(id+':'+skin);}
function load(e){if(!e||e.im)return;e.im=new Image();e.im.src=e.path+'/atlas.webp';}
function ready(e){return e?.im?.naturalWidth===512&&e.im.naturalHeight===512;}
// The 128px cell has support_y=116 inclusive; the visible lower edge is 117.
// Match the Hall's cell-to-floor convention, keeping legacy artwork coordinates unchanged.
const supportRatio=117/128,legacySupportRatio=.94;
function supportTop(y,h){return y-h*supportRatio;}
function paint(c,e,n,x,y,w,h,flip){c.save();c.imageSmoothingEnabled=true;if(flip){c.translate(x+w,y);c.scale(-1,1);x=0;y=0;}c.drawImage(e.im,n%4*128,Math.floor(n/4)*128,128,128,x,y,w,h);c.restore();return true;}
A.frame=function(c,id,n,x,y,w,h,flip=false,skin='real'){const e=entry(id,skin);load(e);return ready(e)&&Number.isInteger(n)&&n>=0&&n<16?paint(c,e,n,x,y,w,h,flip):old.frame.apply(this,arguments);};
function frameAtSupport(c,id,skin,n,cx,feet,w,h,flip=false){const e=entry(id,skin);load(e);return ready(e)&&Number.isInteger(n)&&n>=0&&n<16?paint(c,e,n,cx-w/2,supportTop(feet,h),w,h,flip):false;}
A.hero=function(c,id,skin,p,t,x,y,w,h,flip){
 const e=entry(id,skin);load(e);if(!ready(e))return old.hero.apply(this,arguments);
 const feet=y+h*legacySupportRatio,top=supportTop(feet,h);
 // Keep the existing owl wing-beat overlay, but place its release frame at the same support.
 if(id==='coruja'&&p.wingFlap>0)return old.hero.call(this,c,id,skin,p,t,x,top,w,h,flip);
 // Witch poses 8–11 also represent launch/rise/apex/fall, not a timed loop.
 const n=p.stun>0?15:p.ground&&p.land>0?(p.land>.14?12:13):p.ground&&Math.abs(p.vx)>18?4+Math.floor(t*12)%4:p.ground?(p.idle>4&&(p.idle-4)%8<.6?14:Math.floor(p.idle*4)%4):p.launch>.16?8:p.vy<-300?9:p.vy<100?10:11;
 return paint(c,e,n,x,top,w,h,flip);
};
A.portrait=function(id,skin='real'){const e=entry(id,skin);load(e);return ready(e)?e.path+'/frames/00-idle0.webp':old.portrait.apply(this,arguments);};
A.portraitHtml=function(id,skin='real',klass=''){const e=entry(id,skin);if(!e)return old.portraitHtml.apply(this,arguments);load(e);if(!ready(e))return old.portraitHtml.apply(this,arguments);return '<img class="'+klass+'" src="'+e.path+'/frames/00-idle0.webp" alt="">';};
for(const e of entries.values())load(e);
window.PrinceReleaseArt={frameAtSupport,inspect:()=>rows.map(([id,skin])=>({id,skin,ready:ready(entry(id,skin))}))};
})();
