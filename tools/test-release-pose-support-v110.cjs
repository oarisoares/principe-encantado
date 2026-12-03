// Pose and anchor contract tests. No pixel inspection or physics simulation.
const fs=require('node:fs'),path=require('node:path');
function exercise(source,owl,manifest,index){
 const checks=[];function test(name,ok){if(!ok)throw Error(name);checks.push(name)}
 const equal=(a,b)=>Math.abs(a-b)<1e-7;
 function setup(loaded=true,src=source){
  const events=[],images=[];
  const C={animals:{coruja:{}},heroes:{princess:{forms:[]}}};
  const old={frame(){events.push({fallback:'frame',args:[...arguments]});return true},hero(){events.push({fallback:'hero',args:[...arguments]});return true},portrait(){return 'legacy'},portraitHtml(){return 'legacy'}};
  const win={PRINCE:C,PrinceArt:old};
  class Im{constructor(){this.naturalWidth=loaded?512:0;this.naturalHeight=loaded?512:0;images.push(this)}set src(v){this.url=v}}
  new Function('window',owl)(win);
  new Function('window','Image',src)(win,Im);
  const ctx={save(){},restore(){},translate(x,y){events.push({translate:[x,y]})},scale(x,y){events.push({scale:[x,y]})},drawImage(im,...args){events.push({image:im.url,args})},beginPath(){},moveTo(){},quadraticCurveTo(){},stroke(){events.push({wing:true})}};
  return {win,ctx,events,images,draw:()=>events.find(e=>e.image),reset:()=>events.splice(0)};
 }
 test('20 release combinations',manifest.sets.length===20&&new Set(manifest.sets.map(s=>s.character+':'+s.skin_id)).size===20);
 test('shared atlas anchor',manifest.anchor[0]===64&&manifest.anchor[1]===116&&manifest.pose_order.length===16);
 test('death uses anchored release method',index.includes('PrinceReleaseArt?.frameAtSupport(ctx,animal,skin,15,0,0,w,h,d.dir<0)'));
 const e=setup();const A=e.win.PrinceArt,R=e.win.PrinceReleaseArt;
 test('all atlas requests match manifest',e.images.length===20&&manifest.sets.every(s=>e.images.some(im=>im.url===s.runtime+'/atlas.webp')));
 test('all 20 reported loaded',R.inspect().length===20&&R.inspect().every(s=>s.ready));
 const standing={ground:true,vx:0,vy:0,land:0,launch:0,idle:0,stun:0,wingFlap:0};
 const air={...standing,ground:false};
 const states=[
  ...[0,1,2,3].map(n=>({n,p:{...standing,idle:n/4},t:2})),
  ...[0,1,2,3].map(n=>({n:4+n,p:{...standing,vx:100},t:(n+.1)/12})),
  {n:8,p:{...air,launch:.20,vy:-650},t:.8},
  {n:9,p:{...air,launch:.03,vy:-500},t:.8},
  {n:10,p:{...air,vy:0},t:.8},
  {n:11,p:{...air,vy:300},t:.8},
  {n:12,p:{...standing,land:.24},t:.8},
  {n:13,p:{...standing,land:.07},t:.8},
  {n:14,p:{...standing,idle:4.2},t:.8},
  {n:15,p:{...standing,stun:1},t:.8}
 ];
 function verifyDraw(draw,s,n,w,h,flip,x,y,events){
  if(!draw||draw.image!==s.runtime+'/atlas.webp')return false;
  const a=draw.args;
  if(!(a[0]===n%4*128&&a[1]===Math.floor(n/4)*128&&a[2]===128&&a[3]===128&&a[6]===w&&a[7]===h))return false;
  if(flip)return a[4]===0&&a[5]===0&&events.some(e=>e.translate&&equal(e.translate[0],x+w)&&equal(e.translate[1],y))&&events.some(e=>e.scale&&e.scale[0]===-1&&e.scale[1]===1);
  return equal(a[4],x)&&equal(a[5],y);
 }
 for(const s of manifest.sets){
  const id=s.character,skin=s.skin_id,k=id+':'+skin;
  // Original frame API is top-left based; callers outside towers must not move.
  for(let n=0;n<16;n++)for(const flip of [false,true]){
   e.reset();A.frame(e.ctx,id,n,13,27,64,72,flip,skin);test(k+' raw frame '+n+' '+flip,verifyDraw(e.draw(),s,n,64,72,flip,13,27,e.events));
  }
  for(const q of states)for(const flip of [false,true]){
   const w=64+(q.n%3)*6,h=60+(q.n%4)*8,feet=300,x=100-w/2,oldTop=feet-h*.94,expectedTop=feet-h*117/128;
   e.reset();A.hero(e.ctx,id,skin,q.p,q.t,x,oldTop,w,h,flip);test(k+' animated state '+q.n+' '+flip,verifyDraw(e.draw(),s,q.n,w,h,flip,x,expectedTop,e.events));
  }
  for(const [w,h] of [[64,64],[80,38],[48,92]])for(const flip of [false,true]){
   e.reset();const ok=R.frameAtSupport(e.ctx,id,skin,15,0,0,w,h,flip);test(k+' death support '+w+'x'+h+' '+flip,ok&&verifyDraw(e.draw(),s,15,w,h,flip,-w/2,-h*117/128,e.events));
  }
  test(k+' portrait matches released costume',A.portrait(id,skin)===s.runtime+'/frames/00-idle0.webp'&&A.portraitHtml(id,skin).includes(s.runtime+'/frames/00-idle0.webp'));
  if(id==='coruja')for(let n=0;n<4;n++)for(const flip of [false,true]){
   const wingFlap=.30*(1-(n+.1)/4),w=72,h=76,feet=300,x=100-w/2;
   e.reset();const ok=A.hero(e.ctx,id,skin,{...air,wingFlap,vy:-550},9,x,feet-h*.94,w,h,flip);
   test(k+' wing phase '+n+' '+flip,ok&&verifyDraw(e.draw(),s,8+n,w,h,flip,x,feet-h*117/128,e.events)&&e.events.filter(v=>v.wing).length===6);
  }
 }
 const f=setup(false);const B=f.win.PrinceArt,Q=f.win.PrinceReleaseArt;
 f.reset();B.hero(f.ctx,'sapo','real',standing,0,5,10,64,64,false);test('unloaded atlas uses unchanged legacy coordinates',f.events[0]?.fallback==='hero'&&f.events[0].args[5]===5&&f.events[0].args[6]===10);
 test('unloaded death releases fallback',Q.frameAtSupport(f.ctx,'sapo','real',15,0,0,64,64)===false);
 test('unloaded portrait retains fallback',B.portrait('sapo','real')==='legacy');
 e.reset();A.hero(e.ctx,'sapo','unknown',standing,0,5,10,64,64,false);test('unknown costume stays legacy',e.events[0]?.fallback==='hero');
 e.reset();test('invalid supported frame rejected',R.frameAtSupport(e.ctx,'sapo','real',16,0,0,64,64)===false&&!e.draw());
 return {checks:checks.length,status:'pass',scope:'real renderer and owl wrapper; simulated Image and Canvas calls, not pixel or gameplay validation'};
}
try{const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));const read=f=>fs.readFileSync(path.join(root,f),'utf8');console.log(JSON.stringify(exercise(read('release-art-v110.js'),read('owl-v085.js'),JSON.parse(read('assets/v1.1/release-sprites.json')),read('index.html')),null,2))}catch(e){console.error(e);process.exitCode=1}
