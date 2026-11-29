/* V0.9 realm catalogue. Existing tower IDs and positions remain stable. */
(()=>{
'use strict';
const C=window.PRINCE;
const stages=[26,29,32].map((n,j)=>{const gap=108+j*5,base=300+n*gap;return {id:'5-'+(j+1),name:['Torre dos Espelhos','Torre das Maldições','Castelo das Sombras'][j],theme:{name:'shadow',sky:['#170e28','#49305e','#866c99'],dust:'#cf9cff'},route:Array.from({length:n},(_,i)=>i===n-1?[104,176,'moss']:[[28,126,232,146,38,114][i%6], [142,138,124,143,132,145][i%6],i%7===4?'moving':i%9===5?'wood':'moss']),branches:[],guards:Array.from({length:Math.floor((n-2)/4)},(_,i)=>3+i*4),gems:[5,Math.floor(n/2),n-4],goalLabel:'PORTAL DAS SOMBRAS',base,goal:300,height:base+110};});
C.registerWorld({id:'shadow',name:'Reino das Sombras',subtitle:'O segredo da bruxa',biome:'shadow',animal:'bruxa',film:'shadow',bossName:'GUARDIÃO DO ABISMO',bossHP:6,bossKind:'mago'},stages);
C.worlds[C.worlds.length-1].protagonist='witch';
})();