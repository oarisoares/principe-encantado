/* Draft realm 4 routes. Not registered in the live campaign until the migration,
   cinematic, map art and mission counts have been updated together. */
(()=>{
'use strict';
const route=(count,offset)=>Array.from({length:count},(_,i)=>{
 const widths=[126,120,132,114,140,122], xs=[30,120,228,145,35,118];
 const j=(i+offset)%6,w=widths[j];
 return i===count-1?[104,176,'moss']:[xs[j],w,i%5===3?'moving':'moss'];
});
const stages=[
 {id:'4-1',name:'Torre dos Ventos',gap:220,count:16,offset:0,guards:[3,7,11],gems:[2,8,13]},
 {id:'4-2',name:'Torre das Estrelas',gap:235,count:17,offset:1,guards:[3,7,11,14],gems:[3,9,14]},
 {id:'4-3',name:'Palácio Celestial',gap:245,count:18,offset:2,guards:[3,7,11,15],gems:[3,9,15]}
].map(s=>({...s,route:route(s.count,s.offset),branches:[],goal:300,base:300+s.count*s.gap,height:410+s.count*s.gap}));
function supports(t){
 // Auxiliary platforms are deliberately separate from the route and collectibles.
 // They are intended for revisits with characters that cannot double jump.
 const out=[];let prev=[16,352];
 t.route.forEach((next,i)=>{
  const center=(prev[0]+prev[1]/2+next[0]+next[1]/2)/2;
  out.push({id:'assist'+i,x:Math.max(16,Math.min(248,Math.round(center-60))),w:120,y:Math.round(t.base-(i+.5)*t.gap),type:'moss'});
  prev=next;
 });
 return out;
}
window.PrinceOwlRealmDraft={stages,supports};
})();