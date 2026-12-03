'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx=vm.createContext({window:{PrinceArt:{},PRINCE_CINEMA_ART:{},PrinceCinema:{films:{}}}});
const define=v=>vm.runInContext(v,ctx);
const run=f=>define(read(f));
const source=read('index.html');
const inline=[...source.matchAll(/<script(?:[^>]+)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
define(inline.find(t=>t.includes('Data-only settings. Coordinates')));
for(const f of ['campaign-v06.js','owl-realm-draft-v085.js','routes-v110.js','shadow-realm-v090.js'])run(f);
define(inline.find(t=>t.includes('Narrative owner and reusable forms')));
run('secrets-v083.js');run('owl-v085.js');run('shadow-art-v090.js');
for(const f of ['extras-v080.js','wardrobe-v110.js','progress-v110.js','freeplay-v110.js','form-stats-v110.js','economy-v110.js'])run(f);
const {PRINCE:C,PrinceRoutes:R,PrinceWardrobe:W,PrinceProgress:P,PrinceFreePlay:F,PrinceFormStats:D,PrinceEconomy:E,PrinceExtras:X}=ctx.window;
const same=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)));
const forms=C.worlds.map(w=>w.animal), worlds=C.worlds.map(w=>w.id), count=C.towers.length;
same(forms,['sapo','coelho','raposa','coruja','bruxa']);
assert.equal(count,15); assert.equal(W.launch.length*forms.length,20);
assert.equal(new Set(C.towers.map(t=>t.id)).size,15);
let edges=0;
for(const t of C.towers) for(const a of forms){const q=R.audit(t,a);edges+=q.steps;assert.equal(q.errors.length,0,t.id+': '+a+': '+q.errors);}
const s={version:16,animal:'sapo',skin:'real',ownedSkins:['real'],bestGems:Array(count).fill(0),bestTime:Array(count).fill(null),completedWorlds:[],unlockedTower:0,lastTower:0,gemBonus:2000,gemSpent:0};
W.normalize(s);F.normalize(s);D.normalize(s);E.normalize(s);
assert.equal(P.open(s,3),false); assert.equal(F.select(s,0,'sapo','real'),null);
assert.equal(E.buyLunar(s,'sapo'),false); assert.equal(P.clear(s,{tower:0,animal:'coruja',seconds:1,gems:3}).accepted,false);
const runFor=(i,a)=>({tower:i,animal:a,seconds:50+i,gems:3,heartsLost:0});
for(let i=0;i<count;i++){
 const w=C.worlds[C.towers[i].worldIndex];
 const q=P.clear(s,runFor(i,w.animal));
 assert.equal(q.accepted,true); assert.equal(q.first,true);
 assert.equal(q.worldNew,i%3===2);assert.equal(q.campaignNew,i===count-1);
 assert.equal(P.clear(s,runFor(i,w.animal)).first,false);
}
same(s.completedWorlds,worlds);
assert.equal(P.done(s),true);
W.refresh(s);
assert.equal(W.owns(s,'sapo','aventureiro'),true);
assert.equal(W.owns(s,'coruja','aventureiro'),false);
assert.equal(W.equip(s,'sapo','lunar'),false);
const canonical=JSON.stringify([s.bestGems,s.bestTime,s.completedWorlds,s.lastTower,s.unlockedTower]);
for(const a of forms) for(let i=0;i<count;i++){
 const session=F.select(s,i,a,'real');
 assert(session);
 assert.equal(F.record(s,session,true),true);
 assert.equal(F.record(s,session,true),true);
 W.win(s,a,i); W.win(s,a,i);
 const rr=runFor(i,a);
 assert.equal(D.finish(s,{...rr,custom:true},true),false);
 assert.equal(D.finish(s,rr,true),true);
}
for(const a of forms) {
 assert.equal(s.freePlay[a+':real'].wins.length,15);
 assert.equal(s.formWardrobe[a].wins.length,15);
 assert.equal(D.summary(s,a).noHeartLoss,15);
 assert.equal(W.owns(s,a,'aventureiro'),true);
}
assert.equal(JSON.stringify([s.bestGems,s.bestTime,s.completedWorlds,s.lastTower,s.unlockedTower]),canonical,'modo livre não avança campanha');
assert.equal(E.grantGold(s,'sapo'),true); assert.equal(E.grantGold(s,'sapo'),false);
assert.equal(E.buyLunar(s,'coelho'),false,'domínio pertence à forma');
const before=X.gemBalance(s);
assert.equal(E.buyLunar(s,'sapo'),true);assert.equal(E.rules.price,1000);
assert.equal(X.gemBalance(s),before-1000);assert.equal(E.buyLunar(s,'sapo'),false);
assert.equal(X.gemBalance(s),before-1000);
assert.equal(W.equip(s,'sapo','lunar'),true);
assert.equal(s.skin,'lunar');
assert.equal(W.owns(s,'coelho','lunar'),false);assert.equal(W.equipped(s,'coelho'),'real');
console.log(`Campanha: 15 torres, 5 formas, 20 trajes ofertados, 75 rotas/${edges} trechos; gates, Modo Livre e Lunar idempotentes.`);
