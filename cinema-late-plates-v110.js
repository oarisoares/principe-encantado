/* Review-only chapter IV/V scenery. Story, clips, simulation and actor posing stay in Cinema V0.7. */
(()=>{
'use strict';
const base=new URL('assets/v1.1/cinema/',document.currentScript?.src||document.baseURI);
const plates=Object.freeze({
 'celestial:owlcurse':'celestial/transformation.webp',
 'celestial:owlflight':'celestial/first-flight.webp',
 'bridge9:owlflight':'celestial/suspended-towers.webp',
 'bridge10:owlguardian':'celestial/last-portal.webp',
 'shadow:witch':'shadow/hidden-past.webp',
 'bridge12:witch':'shadow/hall-of-mirrors.webp',
 'bridge13:witch':'shadow/last-choice.webp',
 'shadowEnd:promise':'shadow/new-beginning.webp',
});
const films=new Set(Object.keys(plates).map(id=>id.split(':')[0]));
const entries=new Map();
function load(id){
 if(entries.has(id))return entries.get(id);
 const image=new Image(),entry={image,state:'loading'};
 entries.set(id,entry);
 image.fetchPriority='low';
 image.onload=()=>{
  if(image.naturalWidth!==960||image.naturalHeight!==720){entry.state='fallback';return;}
  if(image.decode)image.decode().then(()=>{entry.state='ready';},()=>{entry.state='fallback';});
  else entry.state='ready';
 };
 image.onerror=()=>{entry.state='fallback';};
 const path=new URL(plates[id],base);
 path.searchParams.set('v','pilot-1');
 image.src=path.href;
 return entry;
}
function prepare(key){
 // Warm the next realm during the preceding bridge, without changing sound/timing.
 if(key==='forestEnd')prefetch('celestial');
 if(key==='bridge10')prefetch('shadow');
 if(!films.has(key))return null;
 const frames=new Map();
 for(const id of Object.keys(plates))if(id.startsWith(key+':'))load(id);
 return (ctx,kind)=>{
  const id=key+':'+kind;
  if(!Object.hasOwn(plates,id))return false;
  // Pin the decision at the first render of each scene; do not flash to new art mid-take.
  if(!frames.has(id)){
   const scored=load(id);
   frames.set(id,scored.state==='ready'?scored.image:null);
  }
  const scene=frames.get(id);
  if(!scene)return false;
  ctx.drawImage(scene,0,0,480,360);
  return true;
 };
}
function prefetch(realm){for(const [id,path] of Object.entries(plates))if(path.startsWith(realm+'/'))load(id);}
function afterPageLoad(){
 let tower;
 try{tower=JSON.parse(localStorage.getItem('principe-encantado-v1'))?.lastTower;}catch(_){}
 if(!(tower>=9))return;
 const warm=()=>prefetch(tower>=12?'shadow':'celestial');
 if(typeof window.requestIdleCallback==='function')window.requestIdleCallback(warm,{timeout:1800});
 else setTimeout(warm,80);
}
if(document.readyState==='complete')afterPageLoad();
else window.addEventListener('load',afterPageLoad,{once:true});
window.PrinceLateFilmScenery=Object.freeze({prepare,hasFilm:key=>films.has(key),inspect:()=>Object.fromEntries([...entries].map(([id,v])=>[id,v.state]))});
})();
