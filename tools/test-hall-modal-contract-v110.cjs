// Deterministic renderer contract tests. Canvas/images and DOM are mocked; not browser/visual QA.
const fs=require('node:fs'),path=require('node:path');
async function exercise(source,layout,sprites){
 let checks=0,failures=[];
 const expect=(name,ok,detail)=>{checks++;if(!ok)failures.push({name,detail})};
 async function setup(width,height,open=[true,true,true,true,true],animal='sapo',skin='real'){
  let raf=null,now=100,dialog=false,actions=[],draws=0;
  const canvas=new Proxy({measureText:s=>({width:String(s).length*6}),createLinearGradient:()=>({addColorStop(){}}),drawImage(){draws++}},{get(t,k){return k in t?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
  class El{
   constructor(tag='DIV'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.attrs={};this.isConnected=true;}
   append(...children){this.children.push(...children);children.forEach(c=>c.parent=this)}
   remove(){this.isConnected=false;if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this)}
   addEventListener(k,f){(this.listeners[k]??=[]).push(f)}
   removeEventListener(k,f){this.listeners[k]=(this.listeners[k]||[]).filter(g=>g!==f)}
   emit(k,props={}){const e={target:this,defaultPrevented:false,repeat:false,preventDefault(){this.defaultPrevented=true},...props};for(const f of [...(this.listeners[k]||[])])f(e);return e}
   setAttribute(k,v){this.attrs[k]=v}
   getBoundingClientRect(){return {width,height,left:0,top:0}}
   getContext(){return canvas}
   contains(e){return e===this||this.children.some(c=>c.contains(e))}
   closest(){return ['BUTTON','INPUT','TEXTAREA','SUMMARY','A'].includes(this.tagName)?this:null}
   focus(){} setPointerCapture(){}
  }
  const doc=new El();doc.createElement=t=>new El(t.toUpperCase());doc.querySelector=()=>dialog?{}:null;
  const win=new El();win.devicePixelRatio=1;win.PrinceHall={mount(){},unmount(){}};
  win.PRINCE={worlds:layout.rooms.filter(r=>r.kind==='realm').map(r=>({name:r.title})),animals:{sapo:{jump:735},coelho:{jump:910},raposa:{jump:775},coruja:{jump:800,doubleJump:720},bruxa:{jump:820}}};win.PrinceArt={frame(){}};
  class Im{set src(v){this.url=v;this.naturalWidth=v.includes('/layers/far-wall')?7858:v.includes('/layers/')?1:512;this.naturalHeight=this.naturalWidth===7858?720:this.naturalWidth;Promise.resolve().then(()=>this.onload?.())}}
  new Function('window','document','Image','fetch','requestAnimationFrame','cancelAnimationFrame','setTimeout','clearTimeout','AbortController',source)(win,doc,Im,async url=>({ok:true,json:async()=>url.includes('layout.json')?layout:sprites}),f=>{raf=f;return 1},()=>{raf=null},()=>1,()=>{},class{constructor(){this.signal={}}abort(){}});
  const root=new El();const opts={animal,skin,currentWorld:0,openWorlds:open};
  const mount=async()=>{root.isConnected=true;win.PrinceHall.mount(root,opts,a=>{actions.push(a);win.PrinceHall.unmount()});for(let i=0;i<40;i++)await Promise.resolve();};
  const step=(n=1)=>{for(let i=0;i<n;i++){const f=raf;now+=1000/60;if(f)f(now)}};
  const key=(code,type='keydown',target=root)=>win.emit(type,{code,target});
  const state=()=>win.PrinceHall.inspect();
  const find=(cls,node=root)=>node.className===cls?node:node.children.map(c=>find(cls,c)).find(Boolean);
  await mount();step(2);
  return {mount,step,key,state,actions,root,find,dialog:v=>{dialog=v},draws:()=>draws};
 }
 for(const [label,w,h] of [['mobile',390,694],['desktop',1280,720]]){
  const e=await setup(w,h);
  expect(label+' mount',e.state()?.status==='modular'&&e.state().rooms===14&&e.state().heroSource==='release',e.state());
  const go=async x=>{let i=0;while(Math.abs(e.state().x-x)>9&&i++<3500){let dir=e.state().x>x?'ArrowLeft':'ArrowRight';e.key(dir);e.step();e.key(dir,'keyup')}e.step(16);return Math.abs(e.state().x-x)<32};
  for(const room of layout.rooms){
   expect(label+' reach '+room.action,await go(room.x),e.state());
   expect(label+' context '+room.action,e.state().near===room.action&&e.state().enterVisible===true,e.state());
   const n=e.actions.length;e.key('ArrowUp');e.step(40);expect(label+' dispatch '+room.action,e.actions.length===n+1&&e.actions.at(-1)===room.action,e.actions.at(-1));
   await e.mount();e.step(2);expect(label+' return '+room.action,Math.abs(e.state().x-room.x)<40,e.state());
  }
  expect(label+' draws',e.draws()>0,e.draws());
  const locked=await setup(w,h,[true,false,false,false,false]);locked.key('ArrowRight');locked.step(67);locked.key('ArrowRight','keyup');locked.step(20);
  expect(label+' locked context',locked.state().near==='realmPortal:1'&&locked.state().locked&&!locked.state().enterVisible,locked.state());
  locked.key('Enter');locked.step(40);expect(label+' locked no dispatch',locked.actions.length===0,locked.actions);
  locked.key('ArrowUp');locked.step(5);expect(label+' locked up jumps',locked.state().y<300,locked.state());
  const modal=await setup(w,h);modal.key('ArrowLeft');modal.step(15);const before=modal.state().x;modal.dialog(true);modal.step(35);const after=modal.state().x;
  expect(label+' modal freezes held movement',Math.abs(after-before)<1,{before,after,delta:after-before});
  modal.dialog(false);modal.step(40);expect(label+' no stale key after closing',Math.abs(modal.state().x-after)<1,modal.state());
  modal.key('ArrowRight');modal.step(20);modal.key('ArrowRight','keyup');expect(label+' controls resume',modal.state().x>after+20,modal.state());
  const modal2=await setup(w,h);modal2.key('Enter');modal2.step(4);modal2.dialog(true);modal2.step(40);expect(label+' modal cancels portal transition',modal2.actions.length===0,modal2.actions);
  modal2.dialog(false);modal2.step(2);expect(label+' portal context restored',modal2.state()?.enterVisible&&!modal2.state().transition,modal2.state());modal2.key('Enter');modal2.step(40);expect(label+' fresh portal works',modal2.actions.length===1&&modal2.actions[0]==='realmPortal:0',modal2.actions);
  const touch=await setup(w,h);const move=touch.find('hall-v11-move');const button=move.children[0];const start=touch.state().x;button.emit('pointerdown',{pointerId:1});touch.step(30);button.emit('pointercancel',{pointerId:1});touch.step(60);const stopped=touch.state().x;touch.step(45);expect(label+' pointer cancel',stopped<start-50&&Math.abs(touch.state().x-stopped)<1,{start,stopped,after:touch.state().x});
  const pointer=await setup(w,h);const b=pointer.find('hall-v11-move').children[0];const x=pointer.state().x;pointer.dialog(true);b.emit('pointerdown',{pointerId:2});pointer.find('hall-v11-move').children[2].emit('click');pointer.step(40);expect(label+' modal blocks touch and up',pointer.actions.length===0&&Math.abs(pointer.state().x-x)<1&&pointer.state().y===300,pointer.state());
  pointer.dialog(false);pointer.step(35);expect(label+' no stale touch after closing',Math.abs(pointer.state().x-x)<1,pointer.state());
 }
 return {checks,failures};
}
(async()=>{const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));const read=p=>fs.readFileSync(path.join(root,p),'utf8');const result=await exercise(read('hall-v110.js'),JSON.parse(read('assets/v1.1/hall/layout.json')),JSON.parse(read('assets/v1.1/release-sprites.json')));console.log(JSON.stringify(result,null,2));if(result.failures.length)process.exitCode=1})().catch(e=>{console.error(e);process.exitCode=1});
