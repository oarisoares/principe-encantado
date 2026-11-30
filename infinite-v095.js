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
function next(i,base){const gap=Math.min(132,105+Math.floor(i/25)*3),w=Math.max(100,150-Math.floor(i/20)*4),x=20+((i*71)%Math.max(1,344-w));return {id:'endless'+i,x,w,y:base-gap,type:i%7===5?'moving':'moss',oldX:x,baseX:x,phase:i*1.17,broken:0,crack:0};}
window.PrinceInfinite={make,next,record,saveRecord,ranking,legacy,exportRecords:read,importRecords};
})();