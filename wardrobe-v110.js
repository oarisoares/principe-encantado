/* V1.1 per-form wardrobe. Legacy shared entitlements migrate once, never charged twice. */
(()=>{
'use strict';
const C=window.PRINCE,launch=['real','aventureiro','dourado','lunar'],forms=()=>C.worlds.map(w=>w.animal),known=k=>C.skins.some(x=>x.id===k),validTower=i=>Number.isInteger(i)&&i>=0&&i<C.towers.length;
function normalize(s){
 const old=s.formWardrobe&&typeof s.formWardrobe==='object'?s.formWardrobe:null;
 const legacy=(Array.isArray(s.ownedSkins)?s.ownedSkins:[]).filter(known);
 const out={};
 for(const id of forms()){
  const row=old?.[id],owned=[...new Set(['real',...(old?(Array.isArray(row?.owned)?row.owned.filter(known):[]):legacy)])];
  const equipped=old?row?.equipped:s.skin;
  out[id]={owned,equipped:owned.includes(equipped)?equipped:'real',wins:[...new Set((Array.isArray(row?.wins)?row.wins:[]).filter(validTower))]};
 }
 s.formWardrobe=out;
 sync(s);return out;
}
function row(s,id){return s.formWardrobe?.[id];}
function owns(s,id,k){return !!row(s,id)?.owned.includes(k);}
function equipped(s,id){const r=row(s,id);return r&&r.owned.includes(r.equipped)?r.equipped:'real';}
function sync(s){s.skin=equipped(s,s.animal);}
function catalog(s,id){return [...new Set([...launch,...(row(s,id)?.owned||[])])];}
function grant(s,id,k){const r=row(s,id);if(!r||!known(k)||owns(s,id,k))return false;r.owned.push(k);return true;}
function equip(s,id,k){if(!owns(s,id,k))return false;row(s,id).equipped=k;sync(s);return true;}
function campaignDone(s){return C.towers.every((_,i)=>s.bestTime?.[i]!=null)&&C.worlds.every(w=>s.completedWorlds?.includes(w.id));}
function refresh(s){const fresh=[];for(const id of forms()){if((id==='sapo'?campaignDone(s):campaignDone(s)&&row(s,id)?.wins.length===C.towers.length)&&grant(s,id,'aventureiro'))fresh.push({id,skin:'aventureiro'});}return fresh;}
function win(s,id,i){const r=row(s,id);if(r&&validTower(i)&&!r.wins.includes(i))r.wins.push(i);return refresh(s);}
function requirement(s,id,k){if(owns(s,id,k))return 'Já pertence a este personagem';if(k==='aventureiro')return id==='sapo'?'Conclua a campanha principal':'Conclua as '+C.towers.length+' torres com esta forma ('+(row(s,id)?.wins.length||0)+'/'+C.towers.length+')';if(k==='dourado')return 'Recompensa de desafios individuais · critérios em validação';if(k==='lunar')return 'Domínio individual + 1.000 gemas · critérios em validação';return 'Traje reservado à expansão';}
window.PrinceWardrobe={normalize,owns,equipped,sync,catalog,grant,equip,refresh,win,requirement,launch};
})();
