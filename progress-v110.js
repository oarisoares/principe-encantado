/* 04.2.4 — canonical campaign cursor, ordered world gates, legacy-safe progress. */
(()=>{
'use strict';
const C=window.PRINCE;
const valid=i=>Number.isInteger(i)&&i>=0&&i<C.towers.length;
function done(s){return C.towers.every((_,i)=>s.bestTime?.[i]!=null)&&C.worlds.every(w=>s.completedWorlds?.includes(w.id));}
function cursor(s){const i=C.towers.findIndex((_,j)=>s.bestTime?.[j]==null);return i<0?C.towers.length-1:i;}
function normalize(s){s.lastTower=cursor(s);return s.lastTower;}
function open(s,i){return valid(i)&&i<=Math.max(cursor(s),Math.min(C.towers.length-1,Number(s.unlockedTower)||0))&&(C.towers[i].worldIndex===0||s.completedWorlds.includes(C.worlds[C.towers[i].worldIndex-1].id));}
function clear(s,run){
 const i=run.tower;if(!open(s,i)||run.animal!==C.worlds[C.towers[i].worldIndex].animal&&!done(s))return {accepted:false};
 const first=s.bestTime[i]==null,wasDone=done(s),w=C.worlds[C.towers[i].worldIndex];
 s.bestTime[i]=first?run.seconds:Math.min(s.bestTime[i],run.seconds);
 s.bestGems[i]=Math.max(s.bestGems[i]||0,run.gems);
 let worldNew=false;
 if(w&&C.towers.slice(w.start,w.start+w.count).every((_,j)=>s.bestTime[w.start+j]!=null)&&!s.completedWorlds.includes(w.id)){s.completedWorlds.push(w.id);worldNew=true;}
 s.unlockedTower=Math.max(s.unlockedTower,Math.min(C.towers.length-1,i+1));normalize(s);
 return {accepted:true,first,worldNew,campaignNew:!wasDone&&done(s),next:worldNew?C.worlds[w.index+1]?.animal:null};
}
window.PrinceProgress={done,cursor,normalize,open,clear};
})();
