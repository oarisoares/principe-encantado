/* Pure rendering regression: counts Canvas operations with controllable image readiness. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),file=fs.readFileSync(path.join(root,'infinite-backdrop-v110.js'),'utf8'),sheet=fs.readFileSync(path.join(root,'assets/v1.1/infinite/backdrops.svg'),'utf8');
assert.match(sheet,/viewBox="0 0 1920 1024"/);
assert.equal((sheet.match(/mask="url\(#seam\)"/g)||[]).length,5);
const make=()=>{
 let picture;
 const context={window:{},document:{baseURI:'http://localhost/principe-encantado/'},URL,Image:class{constructor(){picture=this}}};
 vm.runInNewContext(file,context);
 return {api:context.window.PrinceInfiniteBackdrop,picture};
};
function ready(picture){picture.naturalWidth=1920;picture.naturalHeight=1024;picture.onload();}
const w=384,h=682,base=1000000;
const site=make(),{api,picture}=site, finite={base}, run={base,infinite:true};
let fills=[],draws=[],depth=0;
const context={globalAlpha:1,save(){depth++;},restore(){depth--;this.globalAlpha=1;},fillRect(){fills.push(this.globalAlpha)},drawImage(image,...args){draws.push([this.globalAlpha,...args]);},createLinearGradient(){return {addColorStop(){}}}};
const paint=(tower,rise)=>{fills=[];draws=[];const ok=api.draw(context,tower,base-h*.59-rise,w,h);assert.equal(depth,0);return ok;};
assert.equal(paint(finite,0),false);assert.equal(draws.length,0);
assert.equal(paint(run,0),false);ready(picture);assert.equal(paint(run,0),false,'late load must not change the same attempt');
const first={...run};assert.equal(paint(first,0),true);
assert.deepEqual(fills,[1]);assert.ok(draws.every(d=>d[1]===0));
for(let z=0;z<5;z++){
 assert(paint(first,z*2500+2240));const info=api.inspect();
 assert.equal(info.zone,z);assert.ok(info.transition>.499&&info.transition<.501);
 assert.deepEqual([...new Set(draws.map(d=>d[1]))],[z*384,((z+1)%5)*384]);
 assert.ok(draws.every(d=>d[3]===384&&d[4]===1024&&d[7]===384&&d[8]===1024));
 assert(paint(first,(z+1)*2500-.01));assert.ok(api.inspect().transition>.99999);
 assert(paint(first,(z+1)*2500+.01));assert.equal(api.inspect().zone,(z+1)%5);assert.equal(api.inspect().transition,0);
}
assert(paint(first,1200000));assert.ok(Number.isFinite(api.inspect().rise));
const bad=make();bad.picture.naturalWidth=384;bad.picture.naturalHeight=682;bad.picture.onload();assert.equal(bad.api.inspect().state,'fallback');
assert.equal(bad.api.draw(context,run,0,w,h),false);
const fail=make();fail.picture.onerror();assert.equal(fail.api.inspect().state,'fallback');
assert.equal(fail.api.draw(context,run,0,w,h),false);
console.log('PASS five zones, bounded crossfade, no scaling or wrap seam, first-run fallback pinned, wrong-sized/missing asset, 120km and campaign isolation');
