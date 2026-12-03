/* 04.5 candidate economy; values remain configurable until playtest approval. */
(()=>{'use strict';
const C=window.PRINCE,P=window.PrinceWardrobe,D=window.PrinceFormStats,E=window.PrinceExtras,Q=window.PrinceProgress;
const rules=Object.freeze({gold:5,lunar:10,price:1000,daily:20,weekly:100,mastery:10});
const num=v=>Math.max(0,Math.min(1000000,Math.floor(Number(v)||0)));
const combination=(id,tower)=>id+':'+tower;
function cleanCombinations(rows){const valid=new Set(C.worlds.flatMap(w=>C.towers.map((_,i)=>combination(w.animal,i))));return Array.isArray(rows)?[...new Set(rows.filter(k=>valid.has(k)))]:[];}
function normalize(s){const r=s.challengeEconomy||{};s.challengeEconomy={day:num(r.day),week:num(r.week),dailyClaim:r.dailyClaim===true,weeklyClaim:r.weeklyClaim===true,weeklyTowers:cleanCombinations(r.weeklyTowers),dailyWin:r.dailyWin===true,mastery:cleanCombinations(r.mastery)};}
function period(s,day=E.day()){const r=s.challengeEconomy;if(day>r.day){r.day=day;r.dailyWin=false;r.dailyClaim=false;}const week=Math.floor((day+3)/7);if(week>r.week){r.week=week;r.weeklyTowers=[];r.weeklyClaim=false;}return r;}
function record(s,run,day=E.day()){if(!Q.done(s)||run.custom||!C.worlds.some(w=>w.animal===run.animal)||!Number.isInteger(run.tower)||!C.towers[run.tower])return false;const r=period(s,day);if(day<r.day)return false;const key=combination(run.animal,run.tower);r.dailyWin=true;if(!r.weeklyTowers.includes(key))r.weeklyTowers.push(key);if(run.heartsLost===0&&!r.mastery.includes(key)){r.mastery.push(key);s.gemBonus=num(s.gemBonus)+rules.mastery;}return true;}
function claim(s,kind,day=E.day()){if(!Q.done(s))return 0;const r=period(s,day);if(day<r.day)return 0;let amount=0;if(kind==='daily'&&r.dailyWin&&!r.dailyClaim){r.dailyClaim=true;amount=rules.daily;}if(kind==='weekly'&&r.weeklyTowers.length>=5&&!r.weeklyClaim){r.weeklyClaim=true;amount=rules.weekly;}s.gemBonus=num(s.gemBonus)+amount;return amount;}
function status(s,id){const n=D.summary(s,id).noHeartLoss;return {n,gold:n>=rules.gold,lunar:n>=rules.lunar&&P.owns(s,id,'dourado'),balance:E.gemBalance(s)};}
function buyLunar(s,id){if(!Q.done(s)||!C.worlds.some(w=>w.animal===id)||P.owns(s,id,'lunar'))return false;const q=status(s,id);if(!q.lunar||q.balance<rules.price||!P.grant(s,id,'lunar'))return false;s.gemSpent=num(s.gemSpent)+rules.price;return true;}
function grantGold(s,id){return Q.done(s)&&status(s,id).gold&&P.grant(s,id,'dourado');}
window.PrinceEconomy={rules,normalize,period,record,claim,status,buyLunar,grantGold};
})();