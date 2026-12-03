/* V1.1 numbered-tower art candidate. Decor only, no campaign/collider changes. */
(()=>{
'use strict';
const root=new URL('assets/v1.1/realms/',document.currentScript?.src||document.baseURI);
const layerSpecs=[['far',.18],['middle',.42],['foreground',.72]];
const tileIndex=new Map([['stone',0],['moss',1],['wood',2],['moving',3],['sand',4]]);
// Paths are selected by this fixed campaign catalog, never a custom level name, hash or URL.
const groups=[
 ['castle',['1-1','1-2','1-3']],['desert',['2-1','2-2','2-3']],
 ['forest',['3-1','3-2','3-3']],['celestial',['4-1','4-2','4-3']],
 ['shadow',['5-1','5-2','5-3']]
];
const catalog=new Map(groups.flatMap(([biome,ids])=>ids.map(id=>[id,{
 biome, path:biome+'/towers/'+id+'/', tiles:biome+'/tiles/atlas.webp'
}])));
const cache=new Map(), tiles=new Map(), limit=3;
const timeoutMs=5500;
let current='1-1';
function load(key,path,width,height){
 return new Promise((resolve,reject)=>{
  const im=new Image();
  let settled=false;
  const finish=(error)=>{
   if(settled)return;
   settled=true;clearTimeout(timer);
   im.onload=im.onerror=null;
   if(error)reject(error);else resolve(im);
  };
  const timer=setTimeout(()=>finish(new Error('Image timeout: '+key)),timeoutMs);
  im.onload=()=>{
   if(im.naturalWidth!==width||im.naturalHeight!==height){finish(new Error('Unexpected geometry: '+key));return;}
   if(typeof im.decode==='function')im.decode().then(()=>finish(),()=>finish(new Error('Could not decode: '+key)));
   else finish();
  };
  im.onerror=()=>finish(new Error('Missing image: '+key));
  im.src=new URL(path,root).href;
 });
}
function atlas(spec){
 if(!tiles.has(spec.biome)){
  tiles.set(spec.biome,load('tiles',spec.tiles,960,64).catch(error=>{
   tiles.delete(spec.biome);throw error;
  }));
 }
 return tiles.get(spec.biome);
}
function scene(tower){
 const id=tower?.id,spec=catalog.get(id);
 if(!spec||spec.biome!==tower.biome||tower.infinite||tower.training)return null;
 let entry=cache.get(id);
 if(!entry){
  entry={state:'loading',reason:null,draws:{background:0,platform:0},images:Object.create(null)};
  cache.set(id,entry);
  if(cache.size>limit)cache.delete(cache.keys().next().value);
  const wideArtReview=['celestial','shadow'].includes(spec.biome)?'?v=late-planes-1':'';
  const jobs=layerSpecs.map(([key])=>load(key,spec.path+key+'.webp'+wideArtReview,768,1364).then(im=>{entry.images[key]=im;}));
  jobs.push(atlas(spec).then(im=>{entry.images.tiles=im;}));
  Promise.all(jobs).then(()=>{entry.state='ready';},error=>{entry.state='fallback';entry.reason=error.message;});
 }else if(current!==id){
  cache.delete(id);cache.set(id,entry);
 }
 current=id;
 return entry;
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const prepare=tower=>scene(tower)?.state??'unsupported';
function background(ctx,tower,cam,width,height){
 if(!Number.isFinite(cam)||!(width>0&&height>0))return false;
 const entry=scene(tower);if(entry?.state!=='ready')return false;
 // All three painted planes remain behind the physical platforms and actors.
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 ctx.fillStyle='#221b2c';ctx.fillRect(0,0,width,height);
 // Source endpoints do not tile seamlessly. Pan within a single modest overscan,
 // with different travel per plane, instead of repeating mismatched stonework.
 const scale=Math.max(width/768,height/1364)*1.16;
 const frameW=768*scale,frameH=1364*scale,x=(width-frameW)*.5;
 const progress=clamp(cam/Math.max(1,(tower.height||3900)-height),0,1);
 for(const [key,speed] of layerSpecs){
  const top=-(frameH-height)*(.5+(progress-.5)*speed/.72);
  ctx.drawImage(entry.images[key],x,top,frameW,frameH);
 }
 ctx.fillStyle='rgba(22,15,33,.16)';ctx.fillRect(0,0,width,height);
 ctx.restore();
 entry.draws.background++;
 return true;
}
function platform(ctx,tower,q,y){
 if(!q||!tileIndex.has(q.type)||!Number.isFinite(y)||!(q.w>0))return false;
 const entry=scene(tower);if(entry?.state!=='ready')return false;
 if(q.broken>0)return true;
 // Register the atlas at the collider top without drawing over transparent decorative edges.
 const x=Math.round(q.x),py=Math.round(y);
 const height=q.type==='wood'?24:q.type==='moving'?25:30;
 const sx=tileIndex.get(q.type)*192;
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 for(let off=0;off<q.w;off+=(q.ground?96:q.w)){
  const width=Math.min(q.w-off,q.ground?96:q.w);
  const cutWidth=q.ground?Math.max(1,Math.round(width*2)):192;
  ctx.drawImage(entry.images.tiles,sx,0,cutWidth,64,x+off,py,width,height);
 }
 if(q.type==='wood'&&q.crack>0){
  const cx=x+q.w*.52;
  ctx.strokeStyle='#301c2a';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(cx,py);ctx.lineTo(cx-4,py+7);ctx.lineTo(cx+2,py+13);ctx.lineTo(cx-3,py+height);ctx.stroke();
 }
 ctx.restore();
 entry.draws.platform++;
 return true;
}
function inspect(id=current){
 const entry=cache.get(id),spec=catalog.get(id);
 return {tower:id,biome:spec?.biome??null,state:entry?.state??'idle',reason:entry?.reason??null,
  draws:entry?{...entry.draws}:{background:0,platform:0},
  assets:Object.fromEntries(Object.entries(entry?.images??{}).map(([key,img])=>[key,[img.naturalWidth,img.naturalHeight]])),
  cached:[...cache.keys()]};
}
window.PrinceRealmScene={background,platform,prepare,inspect};
})();
