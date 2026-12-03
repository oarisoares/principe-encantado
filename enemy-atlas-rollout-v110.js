/* One source for runtime and export. A draft opt-in may be used only on a review branch. */
(()=>{
'use strict';
const proposals={
 celestial:{
  guarda:'pilot-1',arqueiro:'pilot-1',
  mago:{revision:'pilot-2',x:[64,64,64,64,64,51,64,64]},
  guardian:{revision:'pilot-1',x:[64,64,64,64,64,43,64,64]}
 },
 shadow:{
  guarda:'pilot-1',arqueiro:'pilot-1',
  mago:{revision:'pilot-1',x:[64,64,64,64,64,55,64,64]},
  guardian:{revision:'pilot-1',x:[64,64,64,64,64,57,64,64]}
 }
};
const roles=new Set(['guarda','arqueiro','mago','guardian']);
const selected={};
const axes={};
for(const [realm,entries] of Object.entries(proposals)){
 const active={};
 for(const [role,spec] of Object.entries(entries)){
  const revision=typeof spec==='string'?spec:spec.revision;
  if(!roles.has(role)||typeof revision!=='string'||!/^[a-z0-9][a-z0-9-]{0,31}$/.test(revision))throw Error('Invalid atlas revision for '+realm+':'+role);
  if(typeof spec==='object'&&spec.x){
   if(!Array.isArray(spec.x)||spec.x.length!==8||spec.x.some(v=>!Number.isInteger(v)||v<2||v>126))throw Error('Invalid pivot array for '+realm+':'+role);
   axes[realm+':'+role]=Object.freeze([...spec.x]);
  }
  active[role]=revision;
 }
 if(Object.keys(active).length)selected[realm]=Object.freeze(active);
}
Object.freeze(selected);
if(typeof window!=='undefined'){
 window.PrinceEnemyAtlasRollout=selected;
 window.PrinceEnemyAtlasPivots=Object.freeze(axes);
}
if(typeof module!=='undefined')module.exports=selected;
})();
