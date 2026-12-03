/* Endless tower: bounded streaming route, isolated local records. */
(()=>{
'use strict';
const KEY='principe-infinite-v1';
const forms=['sapo','coelho','raposa','coruja','bruxa'];
const num=v=>Math.max(0,Math.min(Number.MAX_SAFE_INTEGER,Math.floor(Number(v)||0)));
const clean=r=>({height:num(r?.height),coins:num(r?.coins),runs:num(r?.runs)});
function read(){let v={};try{v=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(_){}const byForm={};for(const id of forms)byForm[id]=clean(v.byForm?.[id]);return {height:num(v.height),coins:num(v.coins),legacy:clean(v.legacy||(!v.byForm?v:{})),byForm};}
function record(id){const v=read();return forms.includes(id)?v.byForm[id]:{height:v.height,coins:v.coins};}
function saveRecord(height,coins,id){const v=read();height=num(height);coins=num(coins);v.height=Math.max(v.height,height);v.coins=Math.max(v.coins,coins);if(forms.includes(id)){const r=v.byForm[id];r.height=Math.max(r.height,height);r.coins=Math.max(r.coins,coins);r.runs=num(r.runs+1);}else{v.legacy.height=Math.max(v.legacy.height,height);v.legacy.coins=Math.max(v.legacy.coins,coins);}try{localStorage.setItem(KEY,JSON.stringify(v));}catch(_){}return forms.includes(id)?v.byForm[id]:{height:v.height,coins:v.coins};}
function ranking(){const v=read();return forms.map(id=>({id,...v.byForm[id]})).filter(r=>r.runs>0).sort((a,b)=>b.height-a.height||b.coins-a.coins||forms.indexOf(a.id)-forms.indexOf(b.id));}
function legacy(){return read().legacy;}
function importRecords(v){if(!v||typeof v!=='object')return false;const byForm=Object.fromEntries(forms.map(id=>[id,clean(v.byForm?.[id])]));const l=clean(v.legacy);const out={height:Math.max(num(v.height),l.height,...Object.values(byForm).map(r=>r.height)),coins:Math.max(num(v.coins),l.coins,...Object.values(byForm).map(r=>r.coins)),legacy:l,byForm};try{localStorage.setItem(KEY,JSON.stringify(out));return true;}catch(_){return false;}}
function make(){return {id:'infinite',infinite:true,name:'Torre Infinita',themeIndex:0,worldIndex:0,biome:'castle',theme:{name:'infinite',sky:['#24263e','#4c3b59','#211c37'],dust:'#e0d8fa'},route:Array.from({length:18},(_,i)=>[36+(i%4)*42,140,i%6===4?'moving':'moss']),branches:[],guards:[4,8,12,16],gems:[],base:1000000,goal:1000000-18*105,height:1000110,goalLabel:'SUBA SEM LIMITES'};}
const milestones=Object.freeze([100,250,500,1000,2000,4000,8000]);
const realms=['castle','desert','forest','celestial','shadow'];
function zone(height){const band=Math.floor(num(height)/250);return {index:band%5,biome:realms[band%5],tier:Math.min(12,Math.floor(num(height)/125)),band};}
function next(i,base,previous,hero){const h=hero||{jump:735,speed:245},z=zone((1000000-base)/10),tier=z.tier,gap=Math.min(140,105+tier*3,Math.floor(h.jump*h.jump/2900*.72)),w=Math.max(108,150-tier*3),prev=previous||{x:100,w:140},center=prev.x+prev.w/2,delta=((i*71)%181)-90,x=Math.max(16,Math.min(368-w,Math.round(center+delta-w/2))),type=i%7===5&&tier>=1?'moving':i%11===7&&tier>=3?'wood':z.biome==='desert'?'sand':'moss';return {id:'endless'+i,x,w,y:base-gap,type,oldX:x,baseX:x,phase:i*1.17,broken:0,crack:0,zone:z.biome};}
function enemy(i,height){const z=zone(height),interval=Math.max(3,7-Math.floor(z.tier/3));return i%interval===0?{kind:z.tier>=4&&i%3===0?'arqueiro':'guarda',speed:Math.min(86,42+z.tier*3)}:null;}
function reward(s,id,height){if(!forms.includes(id))return 0;const old=s.infiniteMilestones||{},arr=Array.isArray(old[id])?old[id]:[],valid=[...new Set(arr.filter(x=>milestones.includes(x)))],fresh=milestones.filter(x=>x<=height&&!valid.includes(x));s.infiniteMilestones={...old,[id]:[...valid,...fresh]};const gems=fresh.reduce((n,x)=>n+(x>=1000?20:10),0);s.gemBonus=Math.min(1000000,num(s.gemBonus)+gems);return gems;}
window.PrinceInfinite={make,next,record,saveRecord,ranking,legacy,exportRecords:read,importRecords,zone,enemy,milestones,reward};
})();