/* V0.7: lightweight 2D mesh animation for the original cinema illustrations.
   The deformed frames are cached; no external animation engine is needed. */
(()=>{
'use strict';
const cache=new Map(),PI=Math.PI,MAX=76,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
let built=0,hits=0;
const anatomy={
 prince:{idle:{head:[.66,.17],eyes:[.70,.16],hands:[[.45,.53],[.87,.57]],feet:[.55,.78],cloak:'left'},react:{head:[.37,.17],eyes:[.40,.16],hands:[[.59,.28],[.82,.19]],feet:[.35,.77],cloak:'both'}},
 princess:{idle:{head:[.53,.17],eyes:[.47,.15],hands:[[.49,.43],[.60,.46]],feet:[.40,.62],cloak:'both'},react:{head:[.62,.15],eyes:[.65,.14],hands:[[.87,.23],[.61,.32]],feet:[.38,.68],cloak:'both'}},
 witch:{idle:{head:[.47,.18],eyes:[.40,.17],hands:[[.15,.45],[.70,.62]],feet:[.37,.68],cloak:'both'},react:{head:[.58,.24],eyes:[.52,.22],hands:[[.31,.25],[.85,.51]],feet:[.38,.68],cloak:'both'}}
};
function bell(x,y,cx,cy,rx,ry){let a=(x-cx)/rx,b=(y-cy)/ry;return Math.exp(-2.0*(a*a+b*b));}
function smooth(a,b,x){let v=cl((x-a)/(b-a),0,1);return v*v*(3-2*v);}
function phaseFor(action,t,progress){if(action==='walk')return ((Math.floor(t*12)%12)+12)%12;
 if(action==='idle')return Math.floor(t*8)%24;
 if(action==='float')return Math.floor(t*10)%16;
 return cl(Math.floor(progress*12),0,11);}
function deform(x,y,type,pose,action,k){
 const p=anatomy[type][pose],n=action==='idle'?24:action==='float'?16:12,f=k/n,theta=f*PI*2,sn=Math.sin(theta),cs=Math.cos(theta);
 const walking=action==='walk',hover=action==='float',casting=action==='cast',reaching=action==='reach',reacting=action==='react',bow=action==='bow';
 let dx=0,dy=0,top=1-y,hem=smooth(.39,1,y),shoulder=bell(x,y,.56,.34,.40,.35),face=bell(x,y,p.head[0],p.head[1],.18,.17);
 // Breathing at the torso, head anticipation and counter-movement.
 dx+=(x-.56)*shoulder*.026*sn;
 dy-=top*.008*sn;
 dx+=face*.009*Math.sin(theta+.7);dy+=face*.006*Math.cos(theta+.7);
 let eyelid=action==='idle'?Math.max(0,1-Math.abs(f-.79)/.055):0;
 dy-=(y-p.eyes[1])*bell(x,y,p.eyes[0],p.eyes[1],.095,.042)*.65*eyelid;
 // Walking: alternating legs, opposing arms and actual weight transfer.
 if(walking){
   let foot= smooth(.62,.92,y),left=bell(x,y,p.feet[0],.90,.22,.27),right=bell(x,y,p.feet[1],.90,.20,.27);
   dx+=foot*.083*sn*(right-left);dy-=foot*.047*(Math.max(0,sn)*left+Math.max(0,-sn)*right);
   dx+=top*.014+shoulder*.014*sn;dy+=shoulder*.008*cs;
   p.hands.forEach(([hx,hy],i)=>{let h=bell(x,y,hx,hy,.19,.19);dx+=h*(i?1:-1)*.036*sn;dy+=h*(i?1:-1)*.025*cs;});
   if(type!=='prince')dx+=hem*.032*Math.sin(theta+y*3);
 }
 if(hover){dx+=hem*.035*Math.sin(theta+y*4);dy+=hem*.021*Math.cos(theta+x*3);dx+=top*.016*sn;}
 // Action envelopes are non-looping: prepare, act, recover.
 const a=Math.sin(PI*cl(f*1.09,0,1)),anticipation=Math.sin(2*PI*cl(f,0,1));
 if(casting){let hand=bell(x,y,p.hands[0][0],p.hands[0][1],.29,.32);dx-=hand*.045*a;dy-=hand*.055*a;dx+=shoulder*.022*anticipation;dy-=face*.012*a;}
 if(reaching){p.hands.forEach(([hx,hy],i)=>{let hand=bell(x,y,hx,hy,.21,.23);dx+=(i===0?.063:.021)*hand*a;dy-=hand*.041*a;});dx+=face*.021*a;}
 if(reacting){dx-=top*.025*a;dy-=face*.023*a;p.hands.forEach(([hx,hy],i)=>{let hand=bell(x,y,hx,hy,.22,.22);dx+=hand*.043*a;dy-=hand*.032*a;});}
 if(bow){dy+=face*.031*a;dx+=face*.027*a;}
 // Capes, hair and dresses lag behind the torso instead of being rigid cards.
 let cloth=p.cloak==='left'?smooth(.54,.05,x):Math.pow(Math.abs(x-.52)*2,.8);
 // smooth() above supports decreasing ranges, producing a left-hand weight.
 let swing=(walking?.032:hover?.042:casting||reaching||reacting?.027:.012);
 dx+=hem*cloth*swing*Math.sin(theta-y*5);dy+=hem*cloth*swing*.45*Math.cos(theta-y*4);
 return [x+dx,y+dy];
}
function triangle(c,img,sw,sh,src,dst){
 let [a,b,d]=src,[u,v,w]=dst,den=(b[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(b[1]-a[1]);if(Math.abs(den)<.00001)return;
 let A=((v[0]-u[0])*(d[1]-a[1])-(w[0]-u[0])*(b[1]-a[1]))/den,
 B=((v[1]-u[1])*(d[1]-a[1])-(w[1]-u[1])*(b[1]-a[1]))/den,
 C=((b[0]-a[0])*(w[0]-u[0])-(d[0]-a[0])*(v[0]-u[0]))/den,
 D=((b[0]-a[0])*(w[1]-u[1])-(d[0]-a[0])*(v[1]-u[1]))/den,
 E=u[0]-A*a[0]-C*a[1],F=u[1]-B*a[0]-D*a[1];
 let center=[(u[0]+v[0]+w[0])/3,(u[1]+v[1]+w[1])/3],pad=.7;
 let pts=dst.map(([x,y])=>{let dx=x-center[0],dy=y-center[1],len=Math.hypot(dx,dy)||1;return [x+dx*pad/len,y+dy*pad/len];});
 c.save();c.beginPath();c.moveTo(...pts[0]);c.lineTo(...pts[1]);c.lineTo(...pts[2]);c.closePath();c.clip();c.transform(A,B,C,D,E,F);c.drawImage(img,0,0,sw,sh);c.restore();
}
function createFrame(img,type,pose,action,k){
 const sh=300,sw=Math.max(64,Math.round(sh*img.naturalWidth/img.naturalHeight)),pad=19,cv=document.createElement('canvas');cv.width=sw+pad*2;cv.height=sh+pad*2;
 const c=cv.getContext('2d');if(!c||!c.transform||!c.clip)return null;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const nx=6,ny=10,points=[];
 for(let j=0;j<=ny;j++){let row=[];for(let i=0;i<=nx;i++){let x=i/nx,y=j/ny,[xx,yy]=deform(x,y,type,pose,action,k);row.push({src:[x*sw,y*sh],dst:[pad+xx*sw,pad+yy*sh]});}points.push(row);}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let a=points[j][i],b=points[j][i+1],d=points[j+1][i],e=points[j+1][i+1];for(let tri of [[a,b,e],[a,e,d]])triangle(c,img,sw,sh,tri.map(x=>x.src),tri.map(x=>x.dst));}
 built++;return {cv,sw,sh,pad};
}
function draw(c,img,type,pose,action,t,progress,w,h){
 if(!img?.naturalWidth||!anatomy[type]?.[pose])return false;let k=phaseFor(action,t,progress),key=[type,pose,action,k].join(':');let fr=cache.get(key);
 if(fr){hits++;cache.delete(key);cache.set(key,fr);}else{try{fr=createFrame(img,type,pose,action,k);if(!fr)return false;cache.set(key,fr);if(cache.size>MAX){const first=cache.keys().next().value;cache.delete(first);}}catch(_){return false;}}
 let px=fr.pad*w/fr.sw,py=fr.pad*h/fr.sh;
 c.imageSmoothingEnabled=true;c.drawImage(fr.cv,-w/2-px,-h-py,w+2*px,h+2*py);return true;
}
window.PrinceRig={draw,deform,phaseFor,get stats(){return {built,hits,cached:cache.size};}};
})();
