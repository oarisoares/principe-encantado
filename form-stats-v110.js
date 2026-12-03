/* 04.2.6 — per-form performance, independent of campaign ledger. */
(()=>{
'use strict';
const C=window.PRINCE;
const count=v=>Math.max(0,Math.min(1e9,Math.floor(Number(v)||0)));
const time=v=>v!=null&&Number.isFinite(Number(v))?count(v):null;
const keys=['attempts','wins','losses','coins','gems','guards','mages','archers','bosses','heartsLost'];
function normalize(s){const old=s.formStats||{},out={};for(const w of C.worlds){const id=w.animal,r=old[id]||{};out[id]={towers:C.towers.map((_,i)=>{const t=r.towers?.[i]||{},o={};for(const k of keys)o[k]=count(t[k]);o.bestTime=time(t.bestTime);o.bestGems=Math.min(3,count(t.bestGems));o.noHeartLoss=t.noHeartLoss===true&&o.wins>0;return o;})};}s.formStats=out;}
function row(s,id,i){return Number.isInteger(i)?s.formStats?.[id]?.towers?.[i]:null;}
function event(s,id,i,k){const r=row(s,id,i);if(!r||!['attempts','coins','gems','guards','mages','archers','bosses','heartsLost'].includes(k))return false;r[k]=count(r[k]+1);return true;}
function finish(s,run,won){const r=row(s,run.animal,run.tower);if(!r||run.custom)return false;r[won?'wins':'losses']=count(r[won?'wins':'losses']+1);if(won){const t=time(run.seconds);if(t!=null)r.bestTime=r.bestTime==null?t:Math.min(t,r.bestTime);r.bestGems=Math.max(r.bestGems,Math.min(3,count(run.gems)));if(run.heartsLost===0)r.noHeartLoss=true;}return true;}
function summary(s,id){const rows=s.formStats?.[id]?.towers||[],o={};for(const k of keys)o[k]=rows.reduce((n,r)=>n+r[k],0);o.cleared=rows.filter(r=>r.wins>0).length;o.noHeartLoss=rows.filter(r=>r.noHeartLoss).length;o.perfectGems=rows.filter(r=>r.bestGems===3).length;return o;}
function achievements(s,id){const z=summary(s,id);return [{name:'Primeira vitória',value:z.cleared,target:1},{name:'Explorador dos reinos',value:z.cleared,target:C.towers.length},{name:'Três fragmentos em todas as torres',value:z.perfectGems,target:C.towers.length},{name:'Cinco torres sem perder corações',value:z.noHeartLoss,target:5},{name:'Dez torres sem perder corações',value:z.noHeartLoss,target:10}].map(a=>({...a,done:a.value>=a.target}));}
window.PrinceFormStats={normalize,event,finish,summary,achievements};
})();
