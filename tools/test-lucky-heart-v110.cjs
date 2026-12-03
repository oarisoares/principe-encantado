#!/usr/bin/env node
/* Regression: actual stage catalogue, route audit and game engine in a disposable DOM. */
'use strict';
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||process.cwd());
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),html=read('index.html');
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const fromHtml=needle=>{const s=scripts.find(p=>p.includes(needle));assert.ok(s,needle);return s;};
const dummy={style:{},dataset:{},classList:{toggle(){},add(){},remove(){}},addEventListener(){},appendChild(){},setAttribute(){},getContext(){return canvas}};
const noOp=()=>{};
const canvas=new Proxy({globalAlpha:1},{get:(target,key)=>target[key]??noOp});
const doc={addEventListener(){},getElementById(){return {...dummy}},querySelector(){return {...dummy}},createElement(){return {...dummy}}};
const dice=[],math=Object.create(Math);
math.random=()=>dice.length?dice.shift():.9;
const win={PRINCE_ART:{},PrinceArt:{hero(){},frame(){return false}},addEventListener(){}};
const context=vm.createContext({window:win,document:doc,Image:class{},Math:math,performance:{now(){return 0}},requestAnimationFrame(){}});
const run=(s,filename)=>vm.runInContext(s,context,{filename});
for(const [name,s] of [
 ['data',fromHtml('Data-only settings')],['campaign',read('campaign-v06.js')],
 ['forms',fromHtml('Narrative owner and reusable')],['owl-draft',read('owl-realm-draft-v085.js')],
 ['routes',read('routes-v110.js')],['shadow',read('shadow-realm-v090.js')],
 ['secrets',read('secrets-v083.js')],['owl',read('owl-v085.js')],
 ['witch',read('shadow-art-v090.js').split('\n').find(x=>x.startsWith('C.animals.bruxa=')).replace(/^C\./,'window.PRINCE.')],
 ['heart',read('lucky-heart-v110.js')],
])run(s,name);
const anchor='window.PrinceGame={start,startCustom';
const hook=`window.__heartQA={
 step:()=>step(1/120),
 position(){Object.assign(p,{x:luckyHeart.x,y:luckyHeart.plat.y,ground:luckyHeart.plat,vx:0,vy:0});},
 health(n){hearts=n;},
 state:()=>({coins:collected,gems:gemCount,seed,heartsLost,enemyCount:enemies.length}),
};`;
const runtime=fromHtml('Standalone Canvas 2D game');
assert.equal(runtime.split(anchor).length,2);
run(runtime.replace(anchor,hook+anchor),'runtime');
const G=win.PrinceGame,Q=win.__heartQA,C=win.PRINCE;
const start=(i=0,values=[])=>{dice.push(...values);G.start(i);assert.equal(dice.length,0,'one rarity roll and one selector on a successful attempt');};
start(0,[.07]);assert.equal(G.inspect().luckyHeart,null);
const before=JSON.stringify(G.inspect().platforms),baseline=JSON.stringify(Q.state());
start(0,[.06999,0]);
const first=G.inspect().luckyHeart;
assert.ok(first);assert.equal(G.hearts,1);assert.equal(JSON.stringify(G.inspect().platforms),before);assert.equal(JSON.stringify(Q.state()),baseline);
Q.position();Q.step();
assert.equal(G.hearts,2);assert.equal(G.maxHearts,2);
assert.equal(G.inspect().luckyHeart,null);assert.equal(G.inspect().luckyHearts,1);
assert.equal(JSON.stringify(Q.state()),baseline,'pickup must not change loot, damage, foes or map RNG');
Q.step();assert.equal(G.hearts,2,'one pickup per attempt');
start(0,[0,.9999]);assert.equal(G.maxHearts,1,'temporary capacity ends at restart');assert.notEqual(G.inspect().luckyHeart.platform,first.platform);
G.setHeartCapacity(4);G.setHooks({prepare:()=>({extra:2,kind:'victory'})});
start(0,[0,.5]);assert.equal(G.hearts,6);assert.equal(G.inspect().temporaryHearts,2);Q.position();Q.step();
assert.ok(G.inspect().luckyHeart,'full 6/6 does not consume the pickup');Q.health(5);Q.step();
assert.equal(G.hearts,6);assert.equal(G.maxHearts,6);assert.equal(G.inspect().luckyHeart,null);
assert.equal(G.inspect().luckyHearts,0,'healing does not create a bonus slot');
const never=()=>{assert.fail('excluded modes must not call RNG')};
for(const cfg of [{tower:{id:'1-1'},isCustom:true},{tower:{id:'infinite',infinite:true}},{tower:{id:'1-1',training:true}}]){
 assert.equal(win.PrinceLuckyHeart.spawn(cfg,never),null);
}
G.setHooks({});G.setHeartCapacity(1);
let validated=0;
for(let i=0;i<C.towers.length;i++)for(const id of Object.keys(C.animals)){
 G.setHero(id,'real');start(i,[0,.4]);const q=G.inspect().luckyHeart;assert.ok(q,C.towers[i].id+' '+id);
 assert.match(q.platform,/^p\d+$/);assert.ok(q.y>G.inspect().goal.y);
 assert.equal(G.inspect().platforms.find(p=>p.id===q.platform).type.match(/^(moss|stone|sand)$/)?.[0]!=null,true);
 validated++;
}
assert.equal(C.towers.length,15);
console.log(validated+' actual tower/form starts: rarity, stable route, +1, max 6, no waste, reset and unchanged map/score passed');
