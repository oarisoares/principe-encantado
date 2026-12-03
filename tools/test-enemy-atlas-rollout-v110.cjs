/* Verify the conditional renderer before approved late-realm assets are ready. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),A=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const rolloutCode=fs.readFileSync(path.join(root,'enemy-atlas-rollout-v110.js'),'utf8');
const renderCode=fs.readFileSync(path.join(root,'enemy-scene-v110.js'),'utf8');
function make(flags,mode='loaded',axes={}){
 const observed=[],windows={};
 class Image {
  set src(url){
   observed.push(url);
   this.naturalWidth=mode==='bad-dimensions'?256:512;
   this.naturalHeight=256;
   if(mode==='missing')this.onerror();else this.onload();
  }
 }
 const base='https://example.invalid/path/enemy-scene-v110.js';
 const context={URL,Image,window:windows,document:{currentScript:{src:base},baseURI:base}};
 vm.createContext(context);vm.runInContext(rolloutCode,context);
 if(flags){windows.PrinceEnemyAtlasRollout=flags;windows.PrinceEnemyAtlasPivots=axes;}
 vm.runInContext(renderCode,context);
 return {observed,scene:windows.PrinceEnemyScene,configuration:windows.PrinceEnemyAtlasRollout};
}
const castle={id:'1-3',biome:'castle',boss:{kind:'guarda',name:'Guardião Real'}};
const forest={id:'3-1',biome:'forest'};
const sky={id:'4-2',biome:'celestial'};
const skyBoss={id:'4-3',biome:'celestial',boss:{kind:'mago',name:'GUARDIÃO CELESTIAL'}};
const shade={id:'5-3',biome:'shadow',boss:{kind:'mago',name:'Guardião do Abismo'}};
const normal={kind:'mago',id:3,speed:38,dir:1};
let drawRect,translated;
const fake={save(){},restore(){},translate(x){translated=x;},scale(){},drawImage(...args){drawRect=args.slice(-4);}};
const draw=(suite,tower,actor)=>suite.scene.draw(fake,tower,actor,1,0,0,60,60);

const packagingConfig=require(path.join(root,'enemy-atlas-rollout-v110.js'));
const loadedConfig=make().configuration;
A.deepEqual(JSON.parse(JSON.stringify(loadedConfig)),JSON.parse(JSON.stringify(packagingConfig)),'Node export and browser use the same opt-in');
const defaults=make({});
A.equal(Object.keys(defaults.configuration).length,0);
A.equal(draw(defaults,sky,{...normal,magicCharge:.2}),false);
A.equal(draw(defaults,shade,normal),false);
A.deepEqual(defaults.observed,[]);
A.equal(draw(defaults,forest,normal),true);
A.equal(draw(defaults,castle,{...normal,boss:true,name:'Guardião Real',kind:'guarda'}),true);
A.match(defaults.observed[0],/enemies\/forest\/mago\/atlas\.webp\?v=clear-shards-1$/);
A.match(defaults.observed[1],/bosses\/guardiao-real\/atlas\.webp\?v=clear-backing-1$/);

const optionalRoles=['guarda','arqueiro','mago','guardian'];
const family=revision=>Object.fromEntries(optionalRoles.map(k=>[k,revision]));
const pilot=make({celestial:{mago:'pilot-a',arqueiro:'pilot-a'}});
A.equal(draw(pilot,sky,{...normal,kind:'guarda'}),false);
A.equal(draw(pilot,skyBoss,{...normal,boss:true,name:'Guardião Celestial'}),false);
A.equal(draw(pilot,sky,{...normal,magicCharge:.2}),true);
A.match(pilot.observed[0],/enemies\/celestial\/mago\/atlas\.webp\?v=pilot-a$/);
A.equal(pilot.observed.length,1);
const [left,top,width,height]=drawRect;
A.ok(Math.abs(width-70.8)<1e-9&&Math.abs(height-70.8)<1e-9);
A.ok(Math.abs(left+width/2-30)<1e-9);
A.ok(Math.abs(top+height*116/128-60*.94)<1e-9,'opt-in artwork retains exact feet');
A.equal(draw(pilot,sky,{...normal,dir:-1,magicCharge:.2}),true);
A.ok(Math.abs(translated-drawRect[2]/2-30)<1e-9,'mirror retains starting center');
const opted=make({celestial:family('approved-a')});
A.equal(draw(opted,{...sky,training:true},normal),false);
A.equal(draw(opted,{...sky,infinite:true},normal),false);
A.equal(draw(opted,{...sky,id:'sandbox'},normal),false);
A.equal(draw(opted,shade,normal),false,'opt in to one realm independently');
A.equal(draw(opted,sky,{...normal,boss:true,name:'Guardião Celestial'}),false);
A.equal(draw(opted,skyBoss,{...normal,boss:true,name:'Not the right actor'}),false);
A.deepEqual(opted.observed,[]);
A.equal(draw(opted,sky,{...normal,magicCharge:.2}),true);
A.equal(opted.scene.inspect()['celestial:mago'].frame,4);
A.equal(draw(opted,sky,{...normal,shotAnim:.2}),true);
A.equal(opted.scene.inspect()['celestial:mago'].frame,5);
A.equal(draw(opted,sky,{...normal,kind:'arqueiro',aim:.2}),true);
A.equal(opted.scene.inspect()['celestial:arqueiro'].frame,4);
A.equal(draw(opted,sky,{...normal,kind:'guarda',dead:true}),true);
A.equal(opted.scene.inspect()['celestial:guarda'].frame,7);
A.equal(draw(opted,skyBoss,{...normal,boss:true,name:'Guardião Celestial'}),true);
A.match(opted.observed.at(-1),/bosses\/guardiao-celestial\/atlas\.webp\?v=approved-a$/);

const all=make({celestial:family('approved-sky'),shadow:family('approved-shade')});
A.equal(draw(all,shade,{...normal,boss:true,name:'Guardião do Abismo'}),true);
A.match(all.observed[0],/bosses\/guardiao-abismo\/atlas\.webp\?v=approved-shade$/);
const wide=make({celestial:{guardian:'wide'}},'loaded',{'celestial:guardian':[64,64,64,64,64,43,64,64]});
const guardian={...normal,boss:true,name:'Guardião Celestial',shotAnim:.24};
A.equal(draw(wide,skyBoss,guardian),true);
A.ok(Math.abs(drawRect[0]+drawRect[2]*43/128-30)<1e-9);
A.ok(Math.abs(drawRect[1]+drawRect[3]*116/128-60*.94)<1e-9);
A.equal(draw(wide,skyBoss,{...guardian,dir:-1}),true);
A.ok(Math.abs(translated-drawRect[2]*43/128-30)<1e-9);
for(const failure of ['bad-dimensions','missing']){
 const low=make({celestial:{mago:'broken-test'}},failure);
 A.equal(draw(low,sky,normal),false);
 A.equal(low.scene.inspect()['celestial:mago'].status,'fallback');
}
console.log('Disabled defaults use original renderers; realm isolation, safe atlas fallback, role and pose contract: PASS');
