#!/usr/bin/env node
/* Deterministic campaign-engine regression; uses the actual functions and collision loop. */
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const part=(start,end)=>{
 const i=html.indexOf(start),j=html.indexOf(end,i+1);
 assert.ok(i>=0&&j>i,'Cannot locate engine fragment: '+start);
 return html.slice(i,j);
};
const code=[
 part('function bossMagic','function step(dt)'),
 'function moveSpells(dt){\n'+part(' for(const m of spells){'," if(mode!=='playing')return;")+'\n}',
 part('function defeatEnemy','function win()'),
].join('\n');
const make=new Function(`
 let p={x:0,y:0,invul:0},cam=0,spells=[],enemies=[],time=0,H=682,W=384,
     currentTower={worldIndex:1},C={player:{w:28,h:42}},hit=0;
 function burst(){} function beep(){} function die(){hit++;} function emitMission(){}
 ${code}
 return {p,setCam:v=>cam=v,ordinaryMagic,bossMagic,moveSpells,defeatEnemy,spells:()=>spells,hit:()=>hit};
`);
const enemy=(boss=false)=>({id:3,x:192,feet:340,boss,kind:'mago',dir:-1,magicCooldown:0,dead:false,hitTimer:0});
function start(g,e,dir){
 Object.assign(g.p,{x:e.x+dir*77,y:e.feet,invul:0});
 assert.ok((e.boss?g.bossMagic:g.ordinaryMagic)(e,.01)&&e.magicCharge>0);
}
function complete(g,e,dt,type='ordinaryMagic'){
 for(let i=0;i<80&&e.magicCharge>0;i++)g[type](e,dt);
}
for(const dir of [-1,1]){
 const g=make(),e=enemy();
 Object.assign(g.p,{x:e.x,y:e.feet});
 assert.equal(g.ordinaryMagic(e,.05),false,'must detect a target before casting');
 start(g,e,dir);
 g.setCam(1200);
 Object.assign(g.p,{x:e.x-dir*190,y:900,invul:2});
 complete(g,e,.035);
 assert.equal(g.spells().length,1,'committed cast releases exactly one bolt');
 const p=g.spells()[0],x0=p.x;
 assert.equal(p.vx,108*dir,'preserve original direction and speed');
 assert.equal(Math.abs(p.endX-x0),120);
 for(let i=0;i<45;i++)g.ordinaryMagic(e,.04);
 assert.equal(g.spells().length,1,'do not restart the cast during recovery');
 for(const dt of [.217,.448,.40,.90])g.moveSpells(dt);
 assert.equal(Math.abs(p.x-x0),120,'clip last tick to two 60-unit sprite widths');
 assert.equal(g.spells().length,0,'expire at cutoff');
 assert.equal(g.hit(),0);
 for(const [delta,hits] of [[119,1],[134.25,0]]){
  const z=make(),m=enemy();
  start(z,m,dir);
  complete(z,m,.07);
  Object.assign(z.p,{x:z.spells()[0].x+dir*delta,y:m.feet,invul:0});
  z.moveSpells(2.7);
  assert.equal(z.hit(),hits,'sweep only up to cutoff, including at large dt');
 }
}
const bossQA=make(),boss=enemy(true);
start(bossQA,boss,1);
Object.assign(bossQA.p,{x:0,y:9999});
complete(bossQA,boss,.13,'bossMagic');
const large=bossQA.spells()[0];
assert.deepEqual([large.vx,large.life,large.r,large.ordinary],[157,2.6,18,undefined]);
const death=make(),defeated=enemy();
start(death,defeated,1);
death.defeatEnemy(defeated);
assert.ok(defeated.dead&&defeated.magicCharge===0&&death.spells().length===0,'defeated mage cannot finish');
console.log('Committed casts, original aiming/speed, both directions, exact 120-unit range, clipped damage, defeat and unchanged boss projectile: PASS');
