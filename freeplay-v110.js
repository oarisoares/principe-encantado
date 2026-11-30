/* 04.2.5 — independent free-play sessions by character and costume. */
(()=>{
'use strict';
const C=window.PRINCE,P=window.PrinceWardrobe,Q=window.PrinceProgress;
const validTower=i=>Number.isInteger(i)&&i>=0&&i<C.towers.length;
function valid(s,id,skin){return Q.done(s)&&C.worlds.some(w=>w.animal===id)&&P.owns(s,id,skin);}
function normalize(s){
 const old=s.freePlay&&typeof s.freePlay==='object'?s.freePlay:{},out={};
 for(const w of C.worlds)for(const skin of P.catalog(s,w.animal)){
  if(!P.owns(s,w.animal,skin))continue;
  const key=w.animal+':'+skin,r=old[key];if(!r)continue;
  out[key]={wins:[...new Set((Array.isArray(r.wins)?r.wins:[]).filter(validTower))],last:validTower(r.last)?r.last:0};
 }
 s.freePlay=out;
}
function select(s,i,id,skin){if(!validTower(i)||!valid(s,id,skin))return null;return {mode:'free',tower:i,animal:id,skin,key:id+':'+skin};}
function record(s,session,won){if(!session||!validTower(session.tower)||!valid(s,session.animal,session.skin)||session.key!==session.animal+':'+session.skin)return false;
 const r=s.freePlay[session.key]||(s.freePlay[session.key]={wins:[],last:0});if(won&&!r.wins.includes(session.tower))r.wins.push(session.tower);
 r.last=won?Math.min(C.towers.length-1,session.tower+1):session.tower;return true;
}
function next(s,session){return session&&session.tower+1<C.towers.length?select(s,session.tower+1,session.animal,session.skin):null;}
window.PrinceFreePlay={normalize,select,record,next,valid};
})();
