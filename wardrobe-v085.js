/* V0.8.5 — individual ownership, loadout and achievement counters per animal.
   Coins/gems and story progress remain account-wide. */
(()=>{
'use strict';
const C=window.PRINCE,E=window.PrinceExtras,M=window.PrinceMissions,S=window.PrinceSecrets;
const ids=()=>Object.keys(C.animals),validSkin=id=>C.skins.some(k=>k.id===id),unique=a=>[...new Set(a)];
function available(s,id){
 const a=C.animals[id];return !!a&&(a.secret?S.unlocked(s,id):a.unlockWorld===0||s.completedWorlds?.includes(C.worlds[a.unlockWorld-1]?.id));
}
function normalize(s){
 const legacy=!s.animalWardrobe||typeof s.animalWardrobe!=='object'||Array.isArray(s.animalWardrobe);
 const old=legacy?{}:s.animalWardrobe,chosen=available(s,s.animal)?s.animal:(C.worlds[C.towers[s.lastTower||0]?.worldIndex]?.animal||'sapo');
 const owner=available(s,chosen)?chosen:'sapo',oldSkins=Array.isArray(s.ownedSkins)?s.ownedSkins.filter(validSkin):[],oldEquipped=s.skin,oldSeen=Array.isArray(s.rewardSeen)?s.rewardSeen:[];
 s.animalWardrobe={};
 for(const id of ids()){
  let r=old[id]&&typeof old[id]==='object'?old[id]:{},owned=unique(['real',...(Array.isArray(r.owned)?r.owned.filter(validSkin):[]),...(legacy&&id===owner?oldSkins:[])]);
  const equipped=legacy&&id===owner?oldEquipped:r.skin;
  let row={owned,skin:owned.includes(equipped)?equipped:'real',towerMissions:Array.isArray(r.towerMissions)?r.towerMissions:legacy&&id===owner&&Array.isArray(s.towerMissions)?s.towerMissions:[]};
  M.normalize(row);delete row.missionPins;let local={towerMissions:row.towerMissions,ownedSkins:row.owned};M.refresh(local);
  s.animalWardrobe[id]=row;
 }
 s.animal=owner;
 const validRewards=new Set([...S.forms.map(a=>'form:'+a.id),...ids().flatMap(id=>M.skinList.map(k=>'skin:'+id+':'+k.id))]);
 s.rewardSeen=unique(oldSeen.map(k=>legacy&&typeof k==='string'&&/^skin:[a-z]+$/.test(k)?'skin:'+owner+':'+k.slice(5):k).filter(k=>validRewards.has(k)));
 sync(s);
}
function row(s,id){return s.animalWardrobe?.[id];}
function owned(s,id,k){return !!row(s,id)?.owned.includes(typeof k==='string'?k:k?.id);}
function skin(s,id){let r=row(s,id);return r&&r.owned.includes(r.skin)?r.skin:'real';}
function sync(s){let r=row(s,s.animal);s.skin=skin(s,s.animal);s.ownedSkins=r?r.owned.slice():['real'];}
function select(s,id){if(!available(s,id))return false;s.animal=id;sync(s);return true;}
function canBuy(s,id,k){return !!k&&validSkin(k.id)&&available(s,id)&&(owned(s,id,k)||(!k.mission&&(k.gemCost!=null?E.gemBalance(s)>=k.gemCost:Number.isFinite(k.cost)&&s.coins>=k.cost)));}
function equip(s,id,k){
 if(!canBuy(s,id,k))return false;
 let r=row(s,id);if(!r)return false;
 if(!r.owned.includes(k.id)){if(k.gemCost!=null)s.gemSpent+=k.gemCost;else s.coins-=k.cost;r.owned.push(k.id);}
 r.skin=k.id;sync(s);return true;
}
function achievements(s,id){return M.achievements(row(s,id)||{towerMissions:[]});}
function record(s,kind,data){
 if(!data||data.custom||!available(s,data.animal))return null;
 let r=row(s,data.animal);if(!r)return null;
 // The mission engine operates on this animal's own rows and inventory.
 const local={towerMissions:r.towerMissions,ownedSkins:r.owned};
 const out=M.record(local,kind,data,true);if(out)sync(s);return out;
}
function rewards(s){
 let forms=S.rewardList(s).filter(r=>r.kind==='form');
 let skins=ids().flatMap(id=>M.skinList.filter(k=>owned(s,id,k)).map(k=>({id:'skin:'+id+':'+k.id,kind:'skin',animal:id,item:k.id,name:k.name,subtitle:'Traje de conquista · '+C.animals[id].name,desc:achievements(s,id).find(m=>m.id===k.mission)?.desc||'',accent:k.color})));
 return [...forms,...skins];
}
function pending(s){return rewards(s).filter(r=>!s.rewardSeen.includes(r.id));}
function acknowledge(s,id){if(!rewards(s).some(r=>r.id===id)||s.rewardSeen.includes(id))return false;s.rewardSeen.push(id);return true;}
window.PrinceWardrobe={normalize,available,row,owned,skin,sync,select,canBuy,equip,achievements,record,rewards,pending,acknowledge};
})();
