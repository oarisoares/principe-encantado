/* Repeatable, dependency-free QA of the actual economy modules and day/week boundaries. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),A=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const s=vm.createContext({console});s.window=s;
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
const evalInline=(needle)=>vm.runInContext(inline.find(x=>x.includes(needle)),s);
const moduleFile=f=>vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),s,{filename:f});
evalInline("window.PRINCE = {");
moduleFile("campaign-v06.js");
evalInline("Narrative owner and reusable forms");
for(const f of ["owl-realm-draft-v085.js","shadow-realm-v090.js","extras-v080.js","wardrobe-v110.js","progress-v110.js","form-stats-v110.js","economy-v110.js","infinite-v095.js"])moduleFile(f);
const {PRINCE:C,PrinceExtras:E,PrinceWardrobe:P,PrinceProgress:Q,PrinceFormStats:D,PrinceEconomy:X,PrinceInfinite:I}=s;
const monday=E.day(new Date(2026,11,7,12));A.equal((monday+3)%7,0);
function fresh(winCount=15,fragments=0){
 const save={animal:'sapo',skin:'real',ownedSkins:['real'],gemBonus:0,gemSpent:0,unlockedTower:Math.min(14,winCount),bestTime:Array.from({length:15},(_,i)=>i<winCount?100+i:null),bestGems:Array.from({length:15},(_,i)=>i<winCount?fragments:0),completedWorlds:C.worlds.filter(w=>winCount>=w.start+w.count).map(w=>w.id)};
 P.normalize(save);Q.normalize(save);P.refresh(save);D.normalize(save);X.normalize(save);E.normalize(save);return save;
}
const run=(i,id='sapo',heartsLost=0)=>({tower:i,animal:id,seconds:80,gems:3,heartsLost,custom:false});
const finish=(save,i,d,id,heartsLost)=>{const w=run(i,id,heartsLost);D.finish(save,w,true);return X.record(save,w,d);};
{
 const save=fresh(14);
 A.equal(Q.done(save),false);A.equal(X.record(save,run(0),monday),false);
 A.equal(X.claim(save,'daily',monday),0);A.equal(X.grantGold(save,'sapo'),false);A.equal(X.buyLunar(save,'sapo'),false);
}
{
 const save=fresh(),one=run(0);
 A.equal(X.record(save,{...one,custom:true},monday),false);
 for(let i=0;i<12;i++)A.equal(finish(save,0,monday),true);
 A.equal(D.summary(save,'sapo').noHeartLoss,1);
 A.equal(save.challengeEconomy.weeklyTowers.length,1);
 A.equal(save.challengeEconomy.mastery.length,1);
 A.equal(E.gemBalance(save),10);
 A.equal(X.claim(save,'weekly',monday),0);
 A.equal(X.claim(save,'daily',monday),20);A.equal(X.claim(save,'daily',monday),0);
 // The same tower with a distinct form is a separate combination but its best-time ledger stays canonical.
 A.equal(finish(save,0,monday,'coelho'),true);A.equal(save.challengeEconomy.weeklyTowers.length,2);
 for(let i=1;i<4;i++)finish(save,i,monday,'sapo',1);
 A.equal(X.claim(save,'weekly',monday),100);A.equal(X.claim(save,'weekly',monday),0);
 const bonus=E.gemBalance(save);
 A.equal(X.claim(save,'daily',monday+1),0);A.equal(X.claim(save,'weekly',monday+1),0);
 A.equal(X.claim(save,'daily',monday),0);
 A.equal(E.gemBalance(save),bonus);
 A.equal(X.period(save,monday+6).weeklyTowers.length,5,'Sunday retains that week');
 A.equal(X.period(save,monday+7).weeklyTowers.length,0,'next Monday starts empty');
 A.equal(X.claim(save,'weekly',monday+7),0);
 A.equal(E.gemBalance(save),bonus);
 A.equal(I.reward(save,'sapo',250),20);A.equal(I.reward(save,'sapo',250),0);
 A.equal(I.reward(save,'coelho',250),20);
 A.equal(I.reward(save,'sapo',500),10);
}
{
 const save=fresh();
 // Simulation only: ten unique perfect wins and five unique combinations per week.
 for(let i=0;i<10;i++)finish(save,i,monday,'sapo',0);
 A.equal(X.grantGold(save,'sapo'),true);A.equal(X.grantGold(save,'sapo'),false);
 A.equal(E.gemBalance(save),100);A.equal(X.status(save,'sapo').lunar,true);
 let firstDay=0;
 for(let offset=0;offset<28;offset++){
  const day=monday+offset;if(offset>0)finish(save,offset%7,day,'sapo',1);
  X.claim(save,'daily',day);X.claim(save,'weekly',day);
  if(!firstDay&&E.gemBalance(save)>=1000)firstDay=offset+1;
 }
 A.equal(firstDay,26);A.equal(E.gemBalance(save),1060);
 A.equal(X.buyLunar(save,'coelho'),false);
 A.equal(X.buyLunar(save,'sapo'),true);A.equal(save.gemSpent,1000);A.equal(E.gemBalance(save),60);
 A.equal(X.buyLunar(save,'sapo'),false);A.equal(save.gemSpent,1000);
 A.equal(P.owns(save,'sapo','lunar'),true);A.equal(P.owns(save,'coelho','lunar'),false);
 const before=JSON.stringify(save), reloaded=JSON.parse(before);
 E.normalize(reloaded);P.normalize(reloaded);D.normalize(reloaded);X.normalize(reloaded);
 A.equal(JSON.stringify(reloaded),before);A.equal(E.gemBalance(reloaded),60);
 console.log('Simulation: Lunar threshold on day 26; starting without fragments and not relying on purchases, daily check-in or Infinita. Threshold is a modeled scenario, not a time guarantee.');
}
{
 const save=fresh();
 save.challengeEconomy={day:monday,week:Math.floor((monday+3)/7),weeklyTowers:["fantasma:1","sapo:99","sapo:01","bruxa:999","gato:0","raposa:1","raposa:1"],mastery:["bruxa:999","coruja:14"]};
 X.normalize(save);
 A.deepEqual(Array.from(save.challengeEconomy.weeklyTowers),["raposa:1"],"only real form/tower pairs count toward the weekly reward");
 A.deepEqual(Array.from(save.challengeEconomy.mastery),["coruja:14"]);
 A.equal(X.claim(save,"weekly",monday),0);
 A.equal(Q.clear(save,run(0,"raposa")).accepted,false);
}
console.log('Economy PASS: separate weekly combinations, duplicate rejection, calendar rollover, per-form milestones and ownership, persistence.');
