/* 04.7 exact-match cinematic routing. Missing alternate films never play canonical footage. */
(()=>{
'use strict';
const C=window.PRINCE,P=window.PrinceWardrobe,Q=window.PrinceProgress;
const forms=()=>C.worlds.map(w=>w.animal),skins=['real','aventureiro','dourado','lunar'];
const events=['enter','win','ending'];
const valid=i=>Number.isInteger(i)&&i>=0&&i<C.towers.length;
const registry=Object.create(null);
function key(mode,id,skin,i,event){return [mode,id,skin,i,event].join(':');}
function register(id,skin,i,event,film){if(!forms().includes(id)||!skins.includes(skin)||!valid(i)||!events.includes(event)||film!==key('chronicle',id,skin,i,event))return false;registry[key('free',id,skin,i,event)]=film;return true;}
function resolve({mode,animal,skin,tower,event='enter'},films=window.PrinceCinema.films){if(!valid(tower)||!events.includes(event))return null;const w=C.worlds[C.towers[tower].worldIndex];let k=null;if(mode==='campaign'&&animal===w.animal){if(event==='enter')k=C.towers[tower].stage===0?w.film:'bridge'+(tower-1);else if(event==='ending'&&tower===C.towers.length-1)k='shadowEnd';else if(event==='win'&&tower===8)k='forestEnd';}else if(mode==='free')k=registry[key(mode,animal,skin,tower,event)];return k&&films[k]?k:null;}
function normalize(s){const v=s.cinemaV110||{};s.cinemaV110={seen:[...new Set((Array.isArray(v.seen)?v.seen:[]).filter(x=>typeof x==='string'&&x.length<=120))].slice(0,1000),revealSeen:v.revealSeen===true};}
function mark(s,k,outcome){
 if(outcome?.status==='unavailable'||outcome?.status==='skipped'||typeof k!=='string'||!k||k.length>120||s.cinemaV110.seen.includes(k))return false;
 s.cinemaV110.seen.push(k);return true;
}
function library(s,id,skin){const open=Q.done(s)&&P.owns(s,id,skin)&&forms().includes(id);if(!open)return {open,films:[]};const list=Object.entries(registry).filter(([k,v])=>k.startsWith('free:'+id+':'+skin+':')&&window.PrinceCinema.films[v]).map(([k,v])=>({tower:Number(k.split(':')[3]),event:k.split(':')[4],film:v,seen:s.cinemaV110.seen.includes(v)}));return {open,films:list};}
window.PrinceNarrative={key,register,resolve,normalize,mark,library};
})();
