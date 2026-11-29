/* V0.8.5 - owl flight ability and animated wing-beat overlay. */
(()=>{
'use strict';
const C=window.PRINCE,A=window.PrinceArt,owl=C.animals.coruja;
if(!owl||!A)return;
Object.assign(owl,{owner:'princess',unlockWorld:3,secret:false,doubleJump:720,desc:'Salto duplo com batida de asas · planagem'});
const form=window.PrinceSecrets?.byId('coruja');
if(form)Object.assign(form,{owner:'princess',desc:owl.desc});
if(!C.heroes.princess.forms.includes('coruja'))C.heroes.princess.forms.push('coruja');
const old=A.hero;
A.hero=function(c,id,skin,p,t,x,y,w,h,flip){
 if(id!=='coruja'||!(p.wingFlap>0))return old.apply(this,arguments);
 const phase=Math.max(0,Math.min(1,1-p.wingFlap/.30));
 const n=8+Math.min(3,Math.floor(phase*4));
 const ok=A.frame(c,id,n,x,y,w,h,flip,skin);
 if(!ok)return old.apply(this,arguments);
 c.save();c.translate(x+w/2,y+h*.55);c.scale(w/64,h/64);
 c.globalAlpha=.85*(1-phase);c.strokeStyle='#d9f1ff';c.lineWidth=1.5;c.lineCap='round';
 for(const dir of [-1,1])for(let j=0;j<3;j++){
 const offset=phase*12+j*4;c.beginPath();c.moveTo(dir*(18+offset),5+j*3);c.quadraticCurveTo(dir*(27+offset),-3+j*3,dir*(32+offset),-9+j*3);c.stroke();
 }
 c.restore();return true;
};
})();