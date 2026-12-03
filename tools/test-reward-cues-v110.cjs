'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const game=read('index.html');
assert.match(game,/queueRewardCue\('collect',c\.x,c\.y\)/);
assert.match(game,/queueRewardCue\('impact',deathAnim\.x,deathAnim\.y-16\)/);
assert.match(game,/queueRewardCue\('return',p\.x,p\.y-16\)/);
const make=(reduced=false)=>{
 const images=[];const media={matches:reduced};
 class Image{constructor(){this.naturalWidth=512;this.naturalHeight=256;images.push(this);}}
 const window={Image,matchMedia:()=>media};
 vm.runInNewContext(read('reward-effect-v110.js'),{window});
 return {fx:window.PrinceRewardEffect,images,media};
};
const canvas=()=>{
 const calls=[];
 const ctx={globalAlpha:1};
 for(const k of ['drawImage','save','translate','beginPath','moveTo','lineTo','stroke','restore']) ctx[k]=(...xs)=>calls.push([k,...xs]);
 return {calls,ctx};
};
const pulse=(kind)=>({kind,x:120,y:180,at:2});
const a=make();
assert.equal(a.fx.prime(),true);
assert.equal(a.fx.prime(),false);
assert.deepEqual(a.images.map(i=>i.src.split('/').at(-2)),['collect','damage','teleport']);
const before=canvas();
assert.equal(a.fx.draw(before.ctx,pulse('impact'),2.18),true);
assert(before.calls.some(c=>c[0]==='stroke'),'original fallback visible while loading');
assert.equal(a.fx.draw(before.ctx,pulse('collect'),2.10),false,'collection retains ordinary particles when not ready');
a.images.forEach(i=>i.onload());
for (const [index,kind,duration] of [[0,'collect',.36],[1,'impact',.38],[2,'return',.48]]) {
 const c=canvas();
 assert.equal(a.fx.ready(kind),true);
 assert.equal(a.fx.draw(c.ctx,pulse(kind),2.001),true);
 assert.deepEqual(c.calls,[['drawImage',a.images[index],0,0,128,128,86,146,68,68]]);
 assert.equal(a.fx.draw(c.ctx,pulse(kind),2+duration-.005),true);
 assert.deepEqual(c.calls.at(-1).slice(2,6),[384,128,128,128]);
 assert.equal(a.fx.draw(c.ctx,pulse(kind),2+duration+.001),false);
}
a.media.matches=true;
assert.equal(a.fx.supports('impact'),false);
assert.equal(a.fx.draw(canvas().ctx,pulse('return'),2.10),false);
const failure=make();
failure.fx.prime();
failure.images[0].onerror();failure.images[1].naturalHeight=512;failure.images[1].onload();failure.images[2].onerror();
const fallback=canvas();
assert.equal(failure.fx.draw(fallback.ctx,pulse('impact'),2.10),true);
assert.equal(failure.fx.draw(fallback.ctx,pulse('return'),2.10),true);
assert.equal(failure.fx.draw(fallback.ctx,pulse('collect'),2.10),false);
assert(!fallback.calls.some(c=>c[0]==='drawImage'));
const quiet=make(true);
assert.equal(quiet.fx.prime(),false);
assert.equal(quiet.images.length,0);
console.log('Coleta, impacto, retorno: atlas no evento correto, 8 quadros, fallback e movimento reduzido OK.');
