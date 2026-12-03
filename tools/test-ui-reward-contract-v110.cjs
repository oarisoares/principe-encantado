// UI and reward visual contracts; no real browser, save or pixel validation.
const fs=require('node:fs'),path=require('node:path');
function exercise(html,effect,baseline=false){
 const checks=[];const ok=(name,v)=>{if(!v)throw Error(name);checks.push(name)};
 const part=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i+1);if(i<0||j<=i)throw Error('Missing '+a);return html.slice(i,j)};
 function hudFixture(){
  let created=0,clears=0,labels=0;
  const el={dataset:{},children:[],style:{},attrs:{},set textContent(v){this.children=[];clears++},appendChild(v){this.children.push(v)},setAttribute(k,v){this.attrs[k]=v;labels++}};
  const nodes={hearts:el},stage={textContent:''};
  const document={createElement(){created++;return {}},querySelector(){return stage}};
  const $=id=>nodes[id]??(nodes[id]={style:{}});
  const source=part('function updateHUD()','function burst(');
  const g=new Function('document','$',source+"\nlet hearts=2,runBaseHearts=2,temporaryHearts=1,luckyHearts=0,bonusKind='assist',collected=0,gemCount=0,customTower=null,p={y:500},currentTower={base:1000,goal:100,stage:0,worldIndex:0},towerIndex=0,endlessPeak=0;const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),runCapacity=()=>runBaseHearts+temporaryHearts+luckyHearts;return {updateHUD,set:(v)=>{if(v.hearts!==undefined)hearts=v.hearts;if(v.temp!==undefined)temporaryHearts=v.temp;if(v.lucky!==undefined)luckyHearts=v.lucky;if(v.kind!==undefined)bonusKind=v.kind;if(v.base!==undefined)runBaseHearts=v.base;}}")(document,$);
  return {g,el,counts:()=>({created,clears,labels})};
 }
 const h=hudFixture();h.g.updateHUD();const first=h.el.children[0];for(let j=0;j<120;j++)h.g.updateHUD();
 if(baseline)return {hudRebuilt:h.counts().created,initial:3,actual:h.counts().created===363};
 ok('unchanged lives reuse the same DOM nodes',h.counts().created===3&&h.counts().clears===1&&h.counts().labels===1&&h.el.children[0]===first);
 ok('initial full and empty state',h.el.children.map(x=>x.textContent).join('')==='♥♥♡'&&h.el.children[2].className==='heart-empty heart-temporary assist');
 h.g.set({hearts:3});h.g.updateHUD();ok('healing redraws once',h.counts().created===6&&h.el.children.every(x=>x.textContent==='♥'));
 h.g.set({hearts:4,lucky:1});h.g.updateHUD();ok('lucky slot labelled distinctly',h.el.children.length===4&&h.el.children[3].className==='heart-full heart-temporary lucky'&&h.el.attrs['aria-label']==='4 de 4 corações, 2 temporários');
 h.g.set({hearts:2,lucky:0,temp:1,kind:'victory'});h.g.updateHUD();ok('victory kind refreshed',h.el.children[2].className==='heart-empty heart-temporary victory');
 h.g.set({hearts:1,temp:0,base:1,kind:''});h.g.updateHUD();ok('new attempt capacity restored',h.el.children.length===1&&h.el.attrs['aria-label']==='1 de 1 corações');
 const src=part('function canEquipReward','function previewSkin(');
 function ceremony(owned,available=true,equipResult=true){
  const save={animal:'raposa',seen:[]},calls=[],screen={innerHTML:'origin',querySelectorAll:()=>[]},overlay={classList:{contains:()=>false}},r={id:'skin:tesoureiro',kind:'skin',item:'tesoureiro',accent:'#fff',name:'Tesoureiro',subtitle:'Legado',desc:'Recompensa'};
  const F=new Function('save','calls','screen','overlay','reward','owned','available','equipResult',src+"\nlet view='wardrobe',rewardOrigin=null,rewardCurrent=null;const S={pending:s=>s.seen.includes(reward.id)?[]:[reward],acknowledge(s,id){s.seen.push(id);calls.push('ack');return true}};const P={owns:(s,id,k)=>owned,equip:(s,id,k)=>{calls.push(['equip',id,k]);return equipResult},equipped:()=> 'real'};const Art={portraitHtml:(id,k)=>{calls.push(['portrait',id,k]);return 'portrait'}};const G={setMode(){}},$=()=>({classList:{add(){}}}),gi=()=>'<svg></svg>',btn=(t,a)=>'<button data-action=\"'+a+'\">'+t+'</button>';function availableAnimal(){return available}function show(name,html){view=name;screen.innerHTML=html;}function wardrobe(){view='wardrobe'}function home(){view='home'}function collection(){view='collection'}function persist(){calls.push('persist')}return {revealRewards,acceptReward,canEquipReward,view:()=>view}")(save,calls,screen,overlay,r,owned,available,equipResult);
  return {F,save,calls,screen,r};
 }
 const bad=ceremony(false);bad.F.revealRewards();
 ok('unowned legacy item has no equip action',!bad.screen.innerHTML.includes('data-action="rewardEquip"')&&bad.screen.innerHTML.includes('não pertence')&&!bad.calls.some(x=>Array.isArray(x)&&x[0]==='portrait'));
 bad.F.acceptReward(true);ok('stale equip action cannot acknowledge or persist',bad.save.seen.length===0&&bad.calls.length===0&&bad.F.view()==='rewardReveal');
 bad.F.acceptReward(false);ok('explicit conclusion acknowledges legacy item',bad.save.seen[0]===bad.r.id&&bad.calls.includes('persist')&&bad.F.view()==='wardrobe');
 const good=ceremony(true);good.F.revealRewards();ok('owned skin shows proper form and equip action',good.screen.innerHTML.includes('data-action="rewardEquip"')&&good.calls.some(x=>Array.isArray(x)&&x.join(':')==='portrait:raposa:tesoureiro'));
 good.F.acceptReward(true);ok('owned skin equips only current form',good.calls.some(x=>Array.isArray(x)&&x.join(':')==='equip:raposa:tesoureiro')&&good.save.seen.length===1);
 const fail=ceremony(true,true,false);fail.F.revealRewards();fail.F.acceptReward(true);ok('failed equip does not consume reward',fail.save.seen.length===0&&!fail.calls.includes('persist'));
 ok('form guard preserves availability',good.F.canEquipReward({kind:'form',item:'coruja'})&&!ceremony(true,false).F.canEquipReward({kind:'form',item:'coruja'}));
 function effects(reduced=false){
  const motion={matches:reduced},images=[],draws=[];
  class Im{set src(v){this.url=v;images.push(this)}}
  const win={Image:Im,matchMedia:()=>motion};new Function('window',effect)(win);
  const ctx={globalAlpha:1,save(){},restore(){},translate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){draws.push('stroke')},drawImage(...a){draws.push(a)}};
  return {R:win.PrinceRewardEffect,images,motion,draws,ctx,load(i,w=512,h=256){Object.assign(images[i],{naturalWidth:w,naturalHeight:h});images[i].onload()}};
 }
 const e=effects(true),R=e.R,p={kind:'collect',x:120,y:200,at:1};
 ok('reduced motion avoids request and cue',!R.prime(true)&&!R.supports('collect')&&!R.supports('impact')&&e.images.length===0);
 e.motion.matches=false;ok('enable motion after launch starts load',!R.supports('collect')&&e.images.length===1);
 for(let j=0;j<20;j++)R.supports('collect');ok('no duplicate loading requests',e.images.length===1);
 e.load(0);ok('atlas ready after preference change',R.ready()&&R.supports('collect'));
 ok('collection first frame',R.draw(e.ctx,p,1)&&e.draws.at(-1)[1]===0&&e.draws.at(-1)[2]===0);
 ok('collection last frame',R.draw(e.ctx,p,1.359)&&e.draws.at(-1)[1]===384&&e.draws.at(-1)[2]===128);
 ok('expired effect not drawn',!R.draw(e.ctx,p,1.4));
 e.motion.matches=true;ok('live motion preference suppresses all cues',!R.draw(e.ctx,p,1.1)&&!R.supports('return'));
 e.motion.matches=false;ok('ready atlas reused',R.supports('collect')&&e.images.length===1);
 const f=effects();f.R.prime(true);f.images[0].onerror();for(let j=0;j<30;j++)f.R.supports('collect');ok('failed image does not retry on each pickup',f.images.length===1&&!f.R.ready());
 ok('impact and return remain available without atlas',f.R.supports('impact')&&f.R.supports('return')&&f.R.draw(f.ctx,{kind:'return',x:1,y:2,at:0},.2));
 f.R.prime(true);ok('next attempt retries failed atlas once',f.images.length===2);f.load(1);ok('next attempt restores art',f.R.ready()&&f.R.supports('collect'));
 const z=effects();z.R.prime(true);z.load(0,128,128);ok('invalid dimensions rejected',!z.R.ready());z.R.prime(true);z.load(1);ok('invalid atlas can recover next attempt',z.R.ready());
 ok('launch explicitly retries effect',html.includes('window.PrinceRewardEffect?.prime(true)'));
 return {checks:checks.length,status:'pass',scope:'actual HUD and reward-journal functions and effect renderer; simulated DOM, image and canvas events'};
}
try{const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));const read=f=>fs.readFileSync(path.join(root,f),'utf8');console.log(JSON.stringify(exercise(read('index.html'),read('reward-effect-v110.js')),null,2))}catch(e){console.error(e);process.exitCode=1}
