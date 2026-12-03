/* V1.1 realm enemy presentation. The engine remains the source of truth for encounters and hits. */
(()=>{
'use strict';
const root=new URL('assets/v1.1/',document.currentScript?.src||document.baseURI);
const rollout=window.PrinceEnemyAtlasRollout||{};
const pivots=window.PrinceEnemyAtlasPivots||{};
const realmSpecs=Object.freeze({
  castle:{prefix:1,bossFile:'guardiao-real',bossLabel:'guardiao real',bossKind:'guarda'},
  desert:{prefix:2,bossFile:'mago-da-lua',bossLabel:'mago da lua',bossKind:'mago'},
  forest:{prefix:3,bossFile:'guardiao-esmeralda',bossLabel:'guardiao esmeralda',bossKind:'mago'},
  ...(rollout.celestial?{celestial:{prefix:4,bossFile:'guardiao-celestial',bossLabel:'guardiao celestial',bossKind:'mago'}}:{}),
  ...(rollout.shadow?{shadow:{prefix:5,bossFile:'guardiao-abismo',bossLabel:'guardiao do abismo',bossKind:'mago'}}:{})
});
// Keep the established dedicated renderers until each realm's complete art is approved and opted in.
const actorKey=(biome,name)=>biome==='castle'?name:biome+':'+name;
const atlasAllowed=(biome,role)=>!['celestial','shadow'].includes(biome)||Boolean(rollout[biome]?.[role]);
const roles=Object.freeze(Object.fromEntries(Object.entries(realmSpecs).flatMap(([biome,spec])=>[
  ...[['guarda','patrol'],['arqueiro','archer'],['mago',rollout[biome]?'caster':'contact-mage']].filter(([kind])=>atlasAllowed(biome,kind)).map(([kind,style])=>[actorKey(biome,kind),['enemies/'+biome+'/'+kind,style]]),
  ...(atlasAllowed(biome,'guardian')?[[actorKey(biome,'guardian'),['bosses/'+spec.bossFile,spec.bossKind==='mago'?'caster':'guardian']]]:[])
])));
// Refresh only the five atlases whose decorative backing was removed.
const refreshedAtlases=new Set(['guardian','desert:guardian','desert:guarda','desert:arqueiro','desert:mago']);
const entries=new Map(), painted=Object.create(null);
const normalize=(name)=>typeof name==='string'?name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim():'';
function role(tower,e){
  const realm=tower?.biome;
  if(!e||!Object.prototype.hasOwnProperty.call(realmSpecs,realm)||tower.training||tower.infinite)return null;
  const spec=realmSpecs[realm],last=spec.prefix+'-3';
  if(![spec.prefix+'-1',spec.prefix+'-2',last].includes(tower.id))return null;
  if(e.boss)return atlasAllowed(realm,'guardian')&&tower.id===last&&tower.boss?.kind===spec.bossKind&&normalize(tower.boss.name)===spec.bossLabel&&e.kind===spec.bossKind&&normalize(e.name)===spec.bossLabel?actorKey(realm,'guardian'):null;
  return ['guarda','arqueiro','mago'].includes(e.kind)&&atlasAllowed(realm,e.kind)?actorKey(realm,e.kind):null;
}
function load(key){
  if(entries.has(key))return entries.get(key);
  const im=new Image(), entry={state:'loading',image:im};
  entries.set(key,entry);
  im.onload=()=>{entry.state=im.naturalWidth===512&&im.naturalHeight===256?'ready':'fallback';};
  im.onerror=()=>{entry.state='fallback';};
  const asset=new URL(roles[key][0]+'/atlas.webp',root);
  const [biome,kind]=key.split(':');
  if(refreshedAtlases.has(key))asset.searchParams.set('v','clear-backing-1');
  else if(key.startsWith('forest:'))asset.searchParams.set('v','clear-shards-1');
  else if(rollout[biome]?.[kind])asset.searchParams.set('v',rollout[biome][kind]);
  im.src=asset.href;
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
  if(style==='caster'){
    if(e.magicCharge>0)return 4;
    if(e.shotAnim>0)return 5;
  }
  // A normal mage has contact only; skip the idle/walk cells that imitate a cast.
  if(style==='contact-mage')return e.speed>0?2+phase(t,e.id,7,3):0;
  // No spurious charge on the contact-only Royal Guardian.
  if(!(e.speed>0))return phase(t,e.id,3,2);
  const count=style==='patrol'?4:2;
  return 2+phase(t,e.id,style==='guardian'||style==='caster'?5:7,count);
}
function draw(ctx,tower,e,t,x,y,w,h){
  const key=role(tower,e);
  if(!key||![t,x,y,w,h].every(Number.isFinite)||w<=0||h<=0)return false;
  const entry=load(key);
  if(entry.state!=='ready')return false;
  const frame=pose(key,e,t);
  // Register each body at the same point, even when a wide weapon pose packs off-center.
  // The vertical support is always cell pixel 116, including the defeat drawing path.
  // Enlarge the opt-in art only. The origin, collision footprint and projectiles stay in engine units.
  const fitted=rollout[key.split(':')[0]]?1.18:1;
  const width=w*fitted,height=h*fitted,center=x+w/2;
  const floor=y+h*.94,top=floor-height*(116/128),flip=e.dir<0;
  const pivotX=(pivots[key]?.[frame]??64)*width/128;
  ctx.save();
  try{
    ctx.imageSmoothingEnabled=true;
    if(flip){ctx.translate(center+pivotX,0);ctx.scale(-1,1);}
    ctx.drawImage(entry.image,(frame%4)*128,Math.floor(frame/4)*128,128,128,flip?0:center-pivotX,top,width,height);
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
