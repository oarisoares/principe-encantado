/* V0.8.4: temporary hearts for perseverance and first-attempt victories. */
(()=>{
'use strict';
const LOSS_ONE=3,LOSS_TWO=6;
const clampInt=(v,min,max,fallback=min)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.floor(Number(v)))):fallback;
function normalize(s,n){
 const old=s.streaks&&typeof s.streaks==='object'?s.streaks:{};
 const count=Math.max(1,Math.floor(n)||1),valid=i=>Number.isInteger(i)&&i>=0&&i<count;
 const losses=Array.from({length:count},(_,i)=>clampInt(old.losses?.[i],0,LOSS_TWO));
 const chain=clampInt(old.chain,0,count),last=valid(old.last)?old.last:-1;
 const target=valid(old.target)&&old.target===last+1&&chain>0?old.target:-1;
 s.streaks={losses,chain:last>=0?chain:0,last,target,hearts:target>=0?clampInt(old.hearts,0,2):0};
 if(!s.streaks.hearts)s.streaks.target=-1;
}
function valid(s,i){return !!s.streaks&&Number.isInteger(i)&&i>=0&&i<s.streaks.losses.length;}
function preview(s,i){
 if(!valid(s,i))return {extra:0,kind:'',losses:0,chain:0};
 const x=s.streaks,losses=x.losses[i]||0,assist=losses>=LOSS_TWO?2:losses>=LOSS_ONE?1:0,
 reward=x.target===i?x.hearts:0,extra=Math.max(assist,reward);
 return {extra,kind:reward>0&&reward>=assist?'victory':assist?'assist':'',losses,chain:reward>0?x.chain:0};
}
function start(s,i){
 const p=preview(s,i);if(!valid(s,i))return {...p,tower:i,first:false,newTower:false,settled:true};
 const x=s.streaks,first=(s.towerMissions?.[i]?.attempts||0)===0,newTower=s.bestTime?.[i]==null;
 // Only the designated tower can consume the reward; just viewing the map or replaying another tower cannot.
 if(x.target===i){x.target=-1;x.hearts=0;}
 return {...p,tower:i,first,newTower,settled:false};
}
function finish(s,run,won){
 if(!run||run.settled||!valid(s,run.tower))return null;
 run.settled=true;const i=run.tower,x=s.streaks;
 if(!won){
  x.losses[i]=Math.min(LOSS_TWO,(x.losses[i]||0)+1);
  if(run.newTower){x.chain=0;x.last=-1;x.target=-1;x.hearts=0;}
  return {loss:true,next:preview(s,i),firstVictory:false,chain:0,reward:0};
 }
 x.losses[i]=0;
 // Replays can clear assistance, but never generate first-clear rewards or disturb a saved forward reward.
 if(!run.newTower||s.bestTime?.[i]!=null)return {loss:false,firstVictory:false,chain:0,reward:0};
 if(!run.first){x.chain=0;x.last=-1;x.target=-1;x.hearts=0;return {loss:false,firstVictory:false,chain:0,reward:0};}
 x.chain=x.last===i-1&&x.chain>0?Math.min(x.losses.length,x.chain+1):1;
 x.last=i;const reward=i+1<x.losses.length?Math.min(2,x.chain):0;
 x.target=reward?i+1:-1;x.hearts=reward;
 return {loss:false,firstVictory:true,chain:x.chain,reward,target:x.target};
}
window.PrinceStreaks={normalize,preview,start,finish,LOSS_ONE,LOSS_TWO};
})();
