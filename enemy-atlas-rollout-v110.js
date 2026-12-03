/* One source for runtime and export. A draft opt-in may be used only on a review branch. */
(()=>{
'use strict';
const proposals={celestial:{arqueiro:'pilot-1',mago:'pilot-1'},shadow:{}};
const roles=new Set(['guarda','arqueiro','mago','guardian']);
const selected={};
for(const [realm,entries] of Object.entries(proposals)){
 const active={};
 for(const [role,revision] of Object.entries(entries)){
  if(!roles.has(role)||typeof revision!=='string'||!/^[a-z0-9][a-z0-9-]{0,31}$/.test(revision))throw Error('Invalid atlas revision for '+realm+':'+role);
  active[role]=revision;
 }
 if(Object.keys(active).length)selected[realm]=Object.freeze(active);
}
Object.freeze(selected);
if(typeof window!=='undefined')window.PrinceEnemyAtlasRollout=selected;
if(typeof module!=='undefined')module.exports=selected;
})();
