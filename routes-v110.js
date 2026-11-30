/* 04.4 geometry audit and optional route supports. Preserves original route IDs and collectibles. */
(()=>{
'use strict';
const C=window.PRINCE,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function main(t){const gap=(t.base-t.goal)/t.route.length;return [{id:'base',x:16,w:352,y:t.base,type:'moss'},...t.route.map(([x,w,type],i)=>({id:'p'+i,x,w,type,y:Math.round(t.base-(i+1)*gap)}))];}
function reachable(a,b,h){const g=C.physics.gravity,dy=a.y-b.y,v=h.jump,disc=v*v-2*g*dy;if(dy<=0||disc<0)return false;const flight=(v+Math.sqrt(disc))/g,acc=C.physics.airAccel*(h.accelScale||1),ramp=h.speed/acc,travel=flight<ramp?.5*acc*flight*flight:h.speed*(flight-ramp/2);const edge=q=>q.type==='moving'?31:0;const horizontal=Math.max(0,b.x+edge(b)-(a.x+a.w-edge(a)),a.x+edge(a)-(b.x+b.w-edge(b)));return horizontal+12<=travel;}
function supports(t,id){const h=C.animals[id];if(!h)return [];if(t.biome==='celestial'&&id!=='coruja')return window.PrinceOwlRealmDraft.supports(t);const p=main(t),out=[];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];if(reachable(a,b,h)||t.biome==='celestial'&&id==='coruja')continue;const center=(a.x+a.w/2+b.x+b.w/2)/2;out.push({id:'routeAssist'+i,x:cl(Math.round(center-60),16,248),w:120,y:Math.round((a.y+b.y)/2),type:'moss'});}return out;}
function audit(t,id){const h=C.animals[id],p=main(t),extra=supports(t,id),errors=[];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],mid=extra.find(q=>q.y<a.y&&q.y>b.y);if(mid){if(!reachable(a,mid,h)||!reachable(mid,b,h))errors.push(b.id);}else if(!reachable(a,b,h)){if(!(id==='coruja'&&h.doubleJump&&a.y-b.y<=h.jump*h.jump/(2*C.physics.gravity)+h.doubleJump*h.doubleJump/(2*C.physics.gravity)-12))errors.push(b.id);}}return {tower:t.id,animal:id,steps:p.length-1,supports:extra.length,errors};}
window.PrinceRoutes={main,supports,audit};
})();
