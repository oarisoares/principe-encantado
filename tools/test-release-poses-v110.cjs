'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),A=require('node:assert/strict');
const js=fs.readFileSync(path.resolve(__dirname,'../release-art-v110.js'),'utf8');
const parsedAssets=[];
class Image{constructor(){this.naturalWidth=512;this.naturalHeight=512;parsedAssets.push(this);}}
let oldCalls=[];
const art={
 frame(...args){oldCalls.push(['frame',...args]);return 'legacy-frame';},
 hero(...args){oldCalls.push(['hero',...args]);return 'legacy-hero';},
 portrait(){return 'legacy-portrait';},portraitHtml(){return 'legacy-image';},
};
const window={PrinceArt:art};
vm.runInNewContext(js,{window,Image});
const forms=['sapo','coelho','raposa','coruja','bruxa'],trajes=['real','aventureiro','dourado','lunar'];
const sets=window.PrinceReleaseArt.inspect();
A.equal(sets.length,20);A.equal(new Set(parsedAssets.map(x=>x.src)).size,20);
const motion=[
 ['parado',{},0,0],['andando',{vx:32},0,4],
 ['impulso',{ground:false,launch:.2},0,8],['subindo',{ground:false,vy:-400},0,9],
 ['ar',{ground:false,vy:-60},0,10],['caindo',{ground:false,vy:200},0,11],
 ['pouso forte',{land:.17},0,12],['pouso leve',{land:.10},0,13],
 ['descanso',{idle:4.15},0,14],['atordoado',{stun:.2},0,15],
];
const mock=()=>{
 const out=[];
 return {out,c:{save(){out.push(['save']);},restore(){out.push(['restore']);},
  translate(...args){out.push(['translate',...args]);},scale(...args){out.push(['scale',...args]);},
  drawImage(...args){out.push(['draw',...args]);}}};
};
for(const id of forms)for(const traje of trajes){
 const found=sets.findIndex(s=>s.id===id&&s.skin===traje);
 A(found>=0&&sets[found].ready,id+' '+traje);
 const file=parsedAssets[found];
 A.match(file.src,new RegExp('/sprites/'+id+'/'));
 for(let n=0;n<16;n++){
  const {out,c}=mock();
  A.equal(art.frame(c,id,n,3,9,70,70,n%2===1,traje),true);
  const draw=out.find(o=>o[0]==='draw');
  A.equal(draw[1],file);
  A.deepEqual(draw.slice(2,6),[(n%4)*128,Math.floor(n/4)*128,128,128]);
  A.equal(out.some(o=>o[0]==='scale'),n%2===1);
  A.equal(out[0][0],'save');A.equal(out.at(-1)[0],'restore');
 }
 for(const [label,props,t,expected] of motion){
  const {out,c}=mock(),p={ground:true,idle:0,vx:0,vy:0,land:0,launch:0,stun:0,wingFlap:0,...props};
  A.equal(art.hero(c,id,traje,p,t,0,0,64,64,false),true,label);
  const actual=out.find(o=>o[0]==='draw');
  A.equal(actual[1],file);
  const n=id==='bruxa'&&!p.ground?8:expected;
  A.deepEqual(actual.slice(2,4),[n%4*128,Math.floor(n/4)*128],id+' '+label);
 }
 A(art.portrait(id,traje).endsWith('/frames/00-idle0.webp'));
}
const {c}=mock();
A.equal(oldCalls.length,0);
A.equal(art.hero(c,'coruja','real',{wingFlap:.2},0,0,0,64,64,false),'legacy-hero');
parsedAssets[0].naturalWidth=0;
A.equal(art.frame(c,'sapo',0,0,0,64,64,false,'real'),'legacy-frame');
A.equal(art.portrait('sapo','real'),'legacy-portrait');
console.log('5 formas, 20 trajes e 320 poses: seleção, espelhamento e fallback conferidos; 200 casos de estado do renderizador.');
