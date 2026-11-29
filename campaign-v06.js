/* V0.6 campaign catalogue and validation. Add future worlds via registerWorld(). */
(()=>{
'use strict';
const C=window.PRINCE, allowed=new Set(Object.keys(C.platforms));
const existing=C.towers.slice();
C.worlds=[];
C.animals.raposa={name:'Raposa encantada',jump:875,speed:284,desc:'Agilidade e controle lateral',unlockWorld:2};
C.animals.sapo.unlockWorld=0;C.animals.coelho.unlockWorld=1;
function validateTower(t){if(!t.id||!t.name||!Array.isArray(t.route)||t.route.length<4||!(t.height>t.base&&t.base>t.goal))throw Error('Torre inválida: '+t.id);let gap=(t.base-t.goal)/t.route.length;if(gap<70||gap>(t.biome==='celestial'?250:170))throw Error('Espaçamento inválido: '+t.id);for(const [x,w,k] of t.route){if(!Number.isFinite(x)||!Number.isFinite(w)||x<10||w<65||x+w>374||!allowed.has(k))throw Error('Plataforma inválida: '+t.id);}for(const b of t.branches||[]){if(!Number.isInteger(b.step)||b.step<0||b.step>=t.route.length-1||b.x<10||b.x+b.w>374||!allowed.has(b.type))throw Error('Rota lateral inválida: '+t.id);}for(const k of ['guards','gems'])if((t[k]||[]).some(i=>!Number.isInteger(i)||i<0||i>=t.route.length-1))throw Error('Objeto inválido: '+t.id);return t;}
function registerWorld(meta,levels){if(!meta.id||C.worlds.some(w=>w.id===meta.id)||levels.length!==3)throw Error('Reino inválido');const start=C.towers.length,index=C.worlds.length;for(let i=0;i<3;i++){const t=validateTower({...levels[i],worldId:meta.id,worldIndex:index,stage:i,biome:meta.biome,boss:i===2?{hp:meta.bossHP||3,name:meta.bossName||'GUARDIÃO',kind:meta.bossKind||'guarda'}:null});if(C.towers.some(q=>q.id===t.id))throw Error('ID duplicado: '+t.id);C.towers.push(t);}C.worlds.push({...meta,start,count:3,index});}
C.towers.length=0;
registerWorld({id:'castle',name:'Reino Encantado',subtitle:'A maldição das três torres',biome:'castle',animal:'sapo',film:'prologue',bossName:'GUARDIÃO REAL',bossHP:3,bossKind:'guarda'},existing.slice(0,3));
const A='sand',S='stone',M='moving',B='wood',G='moss';
function tower(id,name,theme,route,branches,guards,gems,goalLabel,gap=104){let base=300+route.length*gap;return {id,name,theme,route,branches:branches.map(([step,x,w,type])=>({step,x,w,type})),guards,gems,goalLabel,base,goal:300,height:base+110};}
const dunes=tower('2-1','Torre das Dunas',{name:'dunas',sky:['#6e4667','#e2a477','#f6d79c'],dust:'#f8ddad'},[
[28,151,A],[153,151,S],[244,116,A],[130,146,S],[31,135,A],[118,124,M],[247,113,S],[136,133,A],[37,146,S],[19,105,A],[133,145,B],[252,106,S],[180,158,A],[64,137,M],[20,109,S],[129,146,A],[247,110,S],[170,160,M],[37,153,A],[21,112,B],[135,135,S],[248,113,A],[139,141,S],[26,127,A],[115,147,M],[241,119,S],[163,140,A],[54,147,S],[104,176,A]],
[[4,250,105,S],[10,20,101,A],[16,21,101,M],[22,249,102,B]], [3,8,13,17,22,26],[4,14,24],'PORTÃO DO OÁSIS',104);
const solar=tower('2-2','Torre do Sol',{name:'sol',sky:['#884b52','#dda36b','#f4d395'],dust:'#ffe8a8'},[
[26,137,S],[138,148,A],[249,111,M],[168,139,S],[48,141,B],[20,107,A],[126,138,M],[247,108,S],[170,140,M],[41,139,S],[20,107,A],[123,144,S],[250,105,M],[162,151,B],[32,131,A],[120,142,M],[246,117,S],[154,126,S],[27,128,A],[18,105,M],[132,143,S],[249,111,B],[158,141,A],[31,132,S],[119,134,M],[243,117,S],[154,146,A],[42,134,M],[18,113,S],[137,133,B],[246,113,M],[103,178,A]],
[[3,20,104,A],[9,251,104,S],[15,20,99,A],[21,20,102,M],[27,249,101,A]], [4,8,12,17,21,25,29],[6,16,28],'CÂMARA SOLAR',110);
const lunar=tower('2-3','Palácio da Lua',{name:'lua',sky:['#181a36','#64567f','#a593b5'],dust:'#e6d5ff'},[
[34,145,A],[160,132,S],[246,112,M],[140,137,S],[27,127,A],[20,107,S],[130,139,M],[250,111,S],[157,141,A],[43,138,B],[20,108,M],[132,137,S],[249,108,A],[151,148,M],[37,132,S],[124,134,B],[250,112,A],[164,141,S],[36,134,M],[20,110,A],[132,141,S],[251,109,M],[156,138,B],[29,127,A],[119,140,S],[248,112,M],[160,140,A],[33,141,S],[20,107,B],[127,139,M],[250,111,S],[164,140,A],[35,136,M],[103,178,A]],
[[5,250,102,A],[10,245,106,B],[16,20,103,M],[23,249,104,S],[28,250,101,A]], [3,7,11,15,20,24,28,31],[5,17,30],'PORTAL DA LUA',113);
registerWorld({id:'desert',name:'Reino das Areias',subtitle:'Oásis, ruínas e magia lunar',biome:'desert',animal:'coelho',film:'desert',bossName:'MAGO DA LUA',bossHP:4,bossKind:'mago'},[dunes,solar,lunar]);
const forest=tower('3-1','Torre das Raízes',{name:'roots',sky:['#183c43','#43746b','#8da681'],dust:'#e0e5a5'},[
[24,148,G],[144,147,B],[245,111,S],[136,144,G],[23,135,B],[18,110,G],[133,139,M],[248,111,B],[158,141,G],[33,133,S],[123,134,B],[245,114,G],[154,147,M],[34,136,G],[20,108,B],[128,139,S],[246,114,G],[156,139,M],[35,135,B],[119,142,G],[246,112,S],[153,147,M],[34,137,G],[20,106,B],[135,134,G],[248,110,M],[159,139,S],[31,142,G],[104,176,G]],
[[5,250,100,G],[11,18,100,M],[17,250,101,G],[23,250,100,B]],[3,8,12,17,22,26],[4,13,24],'ARCO DAS RAÍZES',108);
const canopy=tower('3-2','Torre das Copas',{name:'canopy',sky:['#21575b','#6ea88a','#b2ca93'],dust:'#e9f0a8'},[
[26,136,G],[141,143,M],[248,110,B],[160,135,S],[38,137,G],[20,110,B],[129,141,M],[249,108,G],[159,143,B],[39,133,M],[20,108,G],[125,144,S],[248,110,B],[160,137,M],[36,140,G],[129,134,B],[249,110,S],[155,142,M],[31,131,G],[20,108,B],[133,141,M],[248,110,S],[159,138,G],[31,136,B],[126,141,M],[246,114,G],[153,147,S],[34,134,M],[20,111,B],[133,134,G],[249,110,M],[104,176,G]],
[[4,248,105,G],[10,250,100,B],[16,20,101,M],[22,18,106,G],[28,250,102,G]],[4,8,12,17,21,25,29],[5,15,27],'PONTE DAS COPAS',112);
const temple=tower('3-3','Templo Esmeralda',{name:'emerald',sky:['#152a3c','#3c6668','#749885'],dust:'#adf5c5'},[
[28,137,G],[147,136,S],[246,111,M],[157,137,B],[33,135,G],[19,110,S],[128,143,M],[248,110,G],[153,145,S],[34,135,B],[120,138,M],[248,110,S],[157,139,G],[28,131,M],[20,106,S],[132,142,B],[246,114,G],[160,135,M],[34,133,S],[126,133,G],[248,109,B],[155,143,M],[27,134,G],[20,110,S],[130,140,M],[250,110,B],[158,135,S],[35,139,G],[119,140,M],[246,111,S],[155,143,B],[32,133,G],[127,140,M],[105,174,G]],
[[4,250,102,G],[10,18,102,B],[16,20,101,M],[22,249,104,G],[28,18,103,S]],[3,7,11,15,20,24,28,31],[5,17,30],'PORTAL ESMERALDA',115);
registerWorld({id:'forest',name:'Floresta Encantada',subtitle:'Raízes antigas e o templo esmeralda',biome:'forest',animal:'raposa',film:'forest',bossName:'GUARDIÃO ESMERALDA',bossHP:5,bossKind:'mago'},[forest,canopy,temple]);
C.registerWorld=registerWorld;
window.PrinceCampaign={validateTower,registerWorld,worldFor:i=>C.worlds.find(w=>i>=w.start&&i<w.start+w.count),isWorldEnd:i=>C.towers[i]?.stage===2,worldCount:()=>C.worlds.length};
})();
