/* Realm 4 route catalogue, auxiliary platforms and geometry validation. */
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
].map(s=>({...s,theme:{name:'celestial',sky:['#151a38','#4b548c','#a5b5dc'],dust:'#e0efff'},goalLabel:'PORTAL CELESTIAL',route:route(s.count,s.offset),branches:[],goal:300,base:300+s.count*s.gap,height:410+s.count*s.gap}));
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
function validate(){const errors=[];for(const t of stages){if(t.route.length!==t.count||t.gap<200||t.gap>250)errors.push(t.id+': route');for(const [x,w,k] of t.route)if(x<10||x+w>374||w<65||!['moss','moving'].includes(k))errors.push(t.id+': platform');for(const i of [...t.guards,...t.gems])if(i<0||i>=t.count-1)errors.push(t.id+': item');for(const q of supports(t))if(q.x<10||q.x+q.w>374)errors.push(t.id+': support');}return errors;}
window.PrinceOwlRealmDraft={stages,supports,validate};
const C=window.PRINCE;
if(validate().length)throw Error('Invalid celestial routes');
C.registerWorld({id:'celestial',name:'Reino Celestial',subtitle:'A princesa e os ventos do céu',biome:'celestial',animal:'coruja',film:'celestial',bossName:'GUARDIÃO CELESTIAL',bossHP:5,bossKind:'mago'},stages);
C.worlds[C.worlds.length-1].protagonist='princess';
})();