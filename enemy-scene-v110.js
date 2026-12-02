/* V1.1 castle enemy presentation. The engine remains the source of truth for encounters and hits. */
(()=>{
'use strict';
const root=new URL('assets/v1.1/',document.currentScript?.src||document.baseURI);
const roles=Object.freeze({
  guarda:['enemies/castle/guarda','patrol'],
  arqueiro:['enemies/castle/arqueiro','archer'],
  mago:['enemies/castle/mago','patrol'],
  guardian:['bosses/guardiao-real','guardian']
});
const entries=new Map(), painted=Object.create(null);
const castle=(tower)=>tower?.biome==='castle'&&['1-1','1-2','1-3'].includes(tower.id)&&!tower.training&&!tower.infinite;
const royal=(name)=>typeof name==='string'&&name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()==='guardiao real';
function role(tower,e){
  if(!castle(tower)||!e)return null;
  if(e.boss)return tower.id==='1-3'&&tower.boss?.kind==='guarda'&&royal(tower.boss.name)&&e.kind==='guarda'&&royal(e.name)?'guardian':null;
  return ['guarda','arqueiro','mago'].includes(e.kind)?e.kind:null;
}
function load(key){
  if(entries.has(key))return entries.get(key);
  const im=new Image(), entry={state:'loading',image:im};
  entries.set(key,entry);
  im.onload=()=>{entry.state=im.naturalWidth===512&&im.naturalHeight===256?'ready':'fallback';};
  im.onerror=()=>{entry.state='fallback';};
  im.src=new URL(roles[key][0]+'/atlas.webp',root).href;
  return entry;
}
const phase=(t,id,hz,count)=>((Math.floor(Math.max(0,t)*hz)+(Number.isFinite(id)?Math.trunc(id):0))%count+count)%count;
function pose(key,e,t){
  if(e.dead)return 7;
  if(e.hitTimer>0)return 6;
  const style=roles[key][1];
  if(style==='archer'){
    if(e.aim>0)return 4;
    if(e.shotAnim>0)return 5;
  }
  // Guardian Royal and normal mages have no separate cast/charge state in Castle.
  // Never fabricate an attack animation from a timer not tied to a game event.
  if(!(e.speed>0))return phase(t,e.id,3,2);
  const count=style==='patrol'?4:2;
  return 2+phase(t,e.id,style==='guardian'?5:7,count);
}
function draw(ctx,tower,e,t,x,y,w,h){
  const key=role(tower,e);
  if(!key||![t,x,y,w,h].every(Number.isFinite)||w<=0||h<=0)return false;
  const entry=load(key);
  if(entry.state!=='ready')return false;
  const frame=pose(key,e,t);
  // Match existing x/y/w/h integration and register pixel [64,116] at the same feet,
  // including in the rotated/faded defeat drawing path.
  const floor=y+h*.94, top=floor-h*(116/128), flip=e.dir<0;
  ctx.save();
  try{
    ctx.imageSmoothingEnabled=true;
    if(flip){ctx.translate(x+w,0);ctx.scale(-1,1);}
    ctx.drawImage(entry.image,(frame%4)*128,Math.floor(frame/4)*128,128,128,flip?0:x,top,w,h);
  } finally {ctx.restore();}
  const before=painted[key]||{count:0};
  painted[key]={count:before.count+1,frame,flip};
  return true;
}
function inspect(){
  return Object.fromEntries(Object.keys(roles).map(key=>{
    const entry=entries.get(key), status=entry?.state||'idle';
    return [key,{status,dimensions:status==='ready'?[entry.image.naturalWidth,entry.image.naturalHeight]:null,...(painted[key]||{count:0})}];
  }));
}
window.PrinceEnemyScene=Object.freeze({draw,inspect});
})();
