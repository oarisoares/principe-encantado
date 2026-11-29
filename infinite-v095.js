/* Endless tower: bounded streaming route, isolated local records. */
(()=>{
'use strict';
const KEY='principe-infinite-v1';
function record(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return {height:Math.max(0,Number(v.height)||0),coins:Math.max(0,Number(v.coins)||0)};}catch(_){return {height:0,coins:0};}}
function saveRecord(height,coins){const v=record();v.height=Math.max(v.height,Math.floor(height)||0);v.coins=Math.max(v.coins,Math.floor(coins)||0);try{localStorage.setItem(KEY,JSON.stringify(v));}catch(_){}return v;}
function make(){return {id:'infinite',infinite:true,name:'Torre Infinita',themeIndex:0,worldIndex:0,biome:'castle',theme:{name:'infinite',sky:['#24263e','#4c3b59','#211c37'],dust:'#e0d8fa'},route:Array.from({length:18},(_,i)=>[36+(i%4)*42,140,i%6===4?'moving':'moss']),branches:[],guards:[4,8,12,16],gems:[],base:1000000,goal:1000000-18*105,height:1000110,goalLabel:'SUBA SEM LIMITES'};}
function next(i,base){const gap=Math.min(132,105+Math.floor(i/25)*3),w=Math.max(100,150-Math.floor(i/20)*4),x=20+((i*71)%Math.max(1,344-w));return {id:'endless'+i,x,w,y:base-gap,type:i%7===5?'moving':'moss',oldX:x,baseX:x,phase:i*1.17,broken:0,crack:0};}
window.PrinceInfinite={make,next,record,saveRecord};
})();