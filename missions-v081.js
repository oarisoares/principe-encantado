/* V0.8.1 - tower objectives and collectible achievements. */
(()=>{
'use strict';
const C=window.PRINCE,KEYS=['attempts','coins','bestCoins','guards','mages','archers','bosses','gems','bestGems','wins'];
const int=(v,max=1000000)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));
const skinList=[
 {id:'tesoureiro',name:'Tesouro ancestral',color:'#c68c42',mission:'gold100'},
 {id:'sentinela',name:'Sentinela de aço',color:'#83a6be',mission:'guard20'},
 {id:'conquistador',name:'Conquistador real',color:'#c6457b',mission:'seal3'},
 {id:'lenda',name:'Lenda dos reinos',color:'#77e1d3',mission:'seal9'}
];
function totals(t){let coins=0,guards=0,mages=0,archers=0;for(let i=0;i<t.route.length-1;i++){
 if(i%2===0||i%3===1)coins+=i%4===0?3:2;
 if(t.guards.includes(i)){if(t.biome==='castle'||i%3===2)guards++;else if(i%3===0)mages++;else archers++;}
 }coins+=3*t.branches.length;return {coins,guards,mages,archers,bosses:t.boss?1:0};}
const specs=C.towers.map(t=>{
 let n=totals(t),goals=[
 {id:'wins',label:'Concluir a torre',icon:'flag',target:1},
 {id:'coins',label:'Moedas coletadas',icon:'coin',target:Math.ceil(n.coins*1.5)},
 {id:'bestCoins',label:'Todas as moedas em uma jogada',icon:'chest',target:n.coins},
 {id:'bestGems',label:'Três fragmentos em uma jogada',icon:'gem',target:3},
 {id:'gems',label:'Fragmentos coletados',icon:'gem',target:6},
 {id:'attempts',label:'Jogar a torre',icon:'sword',target:3}
 ];
 for(const [k,label,icon] of [['guards','Guardas derrotados','shield'],['mages','Magos derrotados','magic'],['archers','Arqueiros derrotados','bow'],['bosses','Chefão derrotado','crown']])if(n[k])goals.push({id:k,label,icon,target:k==='bosses'?1:n[k]*2});
 return {totals:n,goals};
});
function normalize(s){
 let pins=Array.isArray(s.missionPins)?s.missionPins:[];s.missionPins=specs.map((t,i)=>typeof pins[i]==='string'&&t.goals.some(g=>g.id===pins[i])?pins[i]:'');
 let old=Array.isArray(s.towerMissions)?s.towerMissions:[];
 s.towerMissions=C.towers.map((_,i)=>{let row={};for(let k of KEYS)row[k]=int(old[i]?.[k]);
  row.bestCoins=Math.min(row.bestCoins,specs[i].totals.coins);row.bestGems=Math.min(3,Math.max(row.bestGems,int(s.bestGems?.[i],3)));row.gems=Math.max(row.gems,row.bestGems);
  if(s.bestTime?.[i]!=null){row.wins=Math.max(1,row.wins);row.attempts=Math.max(1,row.attempts);}
  return row;});
}
function goals(s,i){return (specs[i]?.goals||[]).map(g=>({...g,value:int(s.towerMissions?.[i]?.[g.id]),done:int(s.towerMissions?.[i]?.[g.id])>=g.target}));}
function togglePin(s,i,id){
 if(!Number.isInteger(i)||!specs[i]||!Array.isArray(s.missionPins))return false;
 if(id===''){s.missionPins[i]='';return true;}
 const g=goals(s,i).find(g=>g.id===id);if(!g)return false;
 if(s.missionPins[i]===id){s.missionPins[i]='';return true;}
 if(g.done)return false;s.missionPins[i]=id;return true;
}
function tracked(s,i,run=null){
 let id=s.missionPins?.[i];if(!id)return null;
 let g=goals(s,i).find(g=>g.id===id);if(!g)return null;
 let single=id==='bestCoins'||id==='bestGems',current=g.value;
 if(single&&run&&run.tower===i)current=id==='bestCoins'?int(run.mapCoins):int(run.gems,3);
 if(g.done)current=g.target;
 return {...g,single,current:Math.min(g.target,current),best:Math.min(g.value,g.target)};
}
function completeCount(s,i){return goals(s,i).filter(g=>g.done).length;}
function seal(s,i){let g=goals(s,i);return g.length>0&&g.every(x=>x.done);}
function summary(s){let rows=s.towerMissions||[],sum=k=>rows.reduce((n,r)=>n+int(r?.[k]),0);return {coins:sum('coins'),guards:sum('guards'),mages:sum('mages'),archers:sum('archers'),bosses:sum('bosses'),gems:sum('gems'),attempts:sum('attempts'),wins:sum('wins'),towers:rows.filter(r=>r.wins>0).length,seals:rows.filter((_,i)=>seal(s,i)).length,goals:rows.reduce((n,_,i)=>n+completeCount(s,i),0),totalGoals:specs.reduce((n,x)=>n+x.goals.length,0)};}
const medals=[
 {id:'first',name:'Primeiro passo',desc:'Conclua uma torre.',key:'towers',target:1,icon:'flag'},
 {id:'gold100',name:'Caçador de tesouros',desc:'Colete 100 moedas nas torres.',key:'coins',target:100,icon:'chest',skin:'tesoureiro'},
 {id:'gold500',name:'Fortuna do reino',desc:'Colete 500 moedas nas torres.',key:'coins',target:500,icon:'coin'},
 {id:'guard20',name:'Sentinela real',desc:'Derrote 20 guardas comuns.',key:'guards',target:20,icon:'shield',skin:'sentinela'},
 {id:'mage15',name:'Quebra-feitiços',desc:'Derrote 15 magos comuns.',key:'mages',target:15,icon:'magic'},
 {id:'archer15',name:'Mestre dos desvios',desc:'Derrote 15 arqueiros.',key:'archers',target:15,icon:'bow'},
 {id:'boss3',name:'Desafiante dos gigantes',desc:'Derrote três chefões.',key:'bosses',target:3,icon:'crown'},
 {id:'gem27',name:'Colecionador de cristais',desc:'Colete 27 fragmentos nas torres, contando novas jogadas.',key:'gems',target:27,icon:'gem'},
 {id:'try25',name:'Persistência real',desc:'Inicie 25 partidas da campanha.',key:'attempts',target:25,icon:'sword'},
 {id:'seal1',name:'Torre dominada',desc:'Conquiste um selo de torre.',key:'seals',target:1,icon:'seal'},
 {id:'seal3',name:'Conquistador',desc:'Conquiste três selos de torre.',key:'seals',target:3,icon:'seal',skin:'conquistador'},
 {id:'seal6',name:'Protetor dos reinos',desc:'Conquiste seis selos de torre.',key:'seals',target:6,icon:'seal'},
 {id:'all9',name:'A jornada completa',desc:'Conclua as nove torres.',key:'towers',target:9,icon:'flag'},
 {id:'seal9',name:'Lenda dos reinos',desc:'Conquiste os nove selos.',key:'seals',target:9,icon:'crown',skin:'lenda'}
];
function achievements(s){let z=summary(s);return medals.map(m=>({...m,value:z[m.key]||0,done:(z[m.key]||0)>=m.target}));}
function refresh(s){let fresh=[];for(const m of achievements(s)){if(m.done&&m.skin&&!s.ownedSkins.includes(m.skin)){s.ownedSkins.push(m.skin);fresh.push(m.skin);}}return fresh;}
function record(s,kind,data,awardSkins=true){
 if(!data||data.custom||!Number.isInteger(data.tower)||!s.towerMissions?.[data.tower])return null;
 const i=data.tower,r=s.towerMissions[i],before=completeCount(s,i),oldSeal=seal(s,i),previous=achievements(s).filter(m=>m.done).map(m=>m.id);
 if(kind==='attempt')r.attempts=int(r.attempts+1);else if(kind==='coin')r.coins=int(r.coins+1);else if(kind==='gem')r.gems=int(r.gems+1);else if(kind==='win')r.wins=int(r.wins+1);else if(['guards','mages','archers','bosses'].includes(kind))r[kind]=int(r[kind]+1);else return null;
 r.bestCoins=Math.min(specs[i].totals.coins,Math.max(r.bestCoins,int(data.mapCoins)));r.bestGems=Math.min(3,Math.max(r.bestGems,int(data.gems)));
 let skins=awardSkins?refresh(s):[],newMedals=achievements(s).filter(m=>m.done&&!previous.includes(m.id)),newGoals=Math.max(0,completeCount(s,i)-before);
 return {newGoals,newSeal:!oldSeal&&seal(s,i),newMedals,skins};
}
for(const skin of skinList)if(!C.skins.some(k=>k.id===skin.id))C.skins.push(skin);
window.PrinceMissions={normalize,specs,goals,completeCount,seal,summary,achievements,refresh,record,skinList,togglePin,tracked};
})();
