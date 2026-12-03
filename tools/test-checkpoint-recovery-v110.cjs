// Deterministic checkpoint regression; no browser or save changes.
const fs=require('node:fs'),path=require('node:path');
function exercise(html,baseline=false){
 const part=(a,b)=>{let i=html.indexOf(a),j=html.indexOf(b,i+1);if(i<0||j<i)throw Error('missing '+a);return html.slice(i,j)};
 const config=Array.from(html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi),m=>m[1]).find(s=>s.includes('window.PRINCE ='));
 const win={};new Function('window',config)(win);
 const code=[part('function safePlatform','function queueRewardCue'),part('function stepDeath','function emitMission'),part('function defeatEnemy','function win()'),part('function canOverlap','function land'),part('function stepGuardFall','function step(dt)')].join('\n');
 const make=new Function('C',`
 let P=C.physics,H=C.H,platforms=[],enemies=[],arrows=[],spells=[],p={},checkpoint=null,mode='playing',deathAnim=null,hearts=2,heartsLost=0,time=0,cam=0,screenShake=0,currentTower={height:1110},missions=[];
 const hooks={},clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function burst(){}function beep(){}function queueRewardCue(){}function updateHUD(){}function updateParticles(){}function toast(){}function emitMission(k){missions.push(k)}function setMode(v){mode=v;}function stats(){return {hearts,heartsLost}}
 `+code+`
 const plat=(id,y,type='stone')=>({id,y,x:30,w:324,type,broken:0,crack:0});
 const guard=q=>({kind:'guarda',boss:false,x:170,plat:q,feet:q.y,dir:1,dead:false});
 function setup(ps,es,saved){platforms=ps;enemies=es;checkpoint={q:saved,offset:55};p={x:170,y:420,dir:1,invul:0};mode='playing';hearts=2;heartsLost=0;time=0;missions=[];deathAnim=null;arrows=[{}];spells=[{}];}
 return {plat,guard,setup,stepGuardFall,die,stepDeath,state:()=>({p,checkpoint,mode,hearts,heartsLost,arrows,spells,missions})};
 `);
 const e=make(win.PRINCE),base=e.plat('base',1000,'moss'),near=e.plat('near',650),saved=e.plat('saved',500),src=e.plat('broken',350,'wood'),above=e.plat('above',300);src.broken=4.2;const g=e.guard(src),checks=[];
 const ok=(name,v)=>{if(!v)throw Error(name);checks.push(name);};
 e.setup([base,near,saved,src,above],[g],saved);for(let i=0;i<240&&!g.dead&&g.plat!==saved;i++)e.stepGuardFall(g,1/120);
 ok('guard lands on former checkpoint',g.plat===saved&&!g.dead);
 e.die('fixture');e.stepDeath(.7);let r=e.state();
 if(baseline)return {reproduced:r.p.ground===base,old:r.p.ground.id};
 ok('nearest safe lower platform',r.p.ground===near&&r.checkpoint.q===near);
 ok('one life used',r.hearts===1&&r.heartsLost===1);
 ok('invulnerability and no leftover projectiles',r.p.invul===1.8&&r.arrows.length===0&&r.spells.length===0&&r.mode==='playing'&&!r.p.dead);
 ok('falling guard not credited',!r.missions.includes('guards'));
 e.setup([base,near,saved],[],saved);e.die('fixture');e.stepDeath(.7);ok('valid checkpoint preserves exact offset',e.state().p.ground===saved&&e.state().p.x===saved.x+55);
 const gBase=e.guard(base),gSaved=e.guard(saved);e.setup([base,near,saved,above],[gBase,gSaved],saved);e.die('fixture');e.stepDeath(.7);ok('occupied base avoided when safe option exists',e.state().p.ground===near);
 e.setup([base,saved,above],[gBase,gSaved],saved);e.die('fixture');e.stepDeath(.7);ok('no skip upward when no safe lower option',e.state().p.ground===base);
 const generated=e.plat('generated',550),wood=e.plat('wood',525,'wood');e.setup([generated,saved,wood,above],[gSaved],saved);e.die('fixture');e.stepDeath(.7);ok('retained generated platform without original base',e.state().p.ground===generated);
 return {checks:checks.length,status:'pass',scope:'actual recovery and guard-fall engine fragments; controlled state, simulated display and audio'};
}
try{console.log(JSON.stringify(exercise(fs.readFileSync(process.argv[2]||path.join(__dirname,'..','index.html'),'utf8')),null,2))}catch(e){console.error(e);process.exitCode=1}
