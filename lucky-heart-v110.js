/* Optional attempt-local healing pickup. Does not affect map generation or the save. */
(()=>{
'use strict';
const CHANCE=.07;
const STABLE=new Set(['stone','moss','sand']);
const PIXELS=[
 '  ##    ##  ',
 ' #++#  #++# ',
 '#+*++##++++#',
 '#+*+++++++o#',
 '#++++++++oo#',
 ' #++++++oo# ',
 '  #++++oo#  ',
 '   #++oo#   ',
 '    #oo#    ',
 '     ##     '
];
const COLORS={'#':'#4d263f','+':'#fa778e','*':'#ffe0e3',o:'#be4267'};
function spawn({tower,platforms,goal,enemies,coins,gems,audit,isCustom=false},rng=Math.random){
 if(isCustom||tower?.infinite||tower?.training||!/^([1-5])-[1-3]$/.test(tower?.id)||rng()>=CHANCE)return null;
 // Route audit includes the supports for the chosen form. Never place the pickup beyond an unverified jump.
 const errors=audit?.();
 if(!Array.isArray(errors)||errors.some(id=>!/^p\d+$/.test(id)))return null;
 const firstBlocked=Math.min(Infinity,...errors.map(id=>Number(id.slice(1))));
 const occupied=new Set([...enemies,...coins,...gems].map(item=>item.plat));
 const candidates=platforms.filter(q=>q!==goal&&!q.ground&&/^p\d+$/.test(q.id)&&
   Number(q.id.slice(1))<firstBlocked&&STABLE.has(q.type)&&q.w>=52&&!q.broken&&!occupied.has(q));
 if(!candidates.length)return null;
 const plat=candidates[Math.floor(rng()*candidates.length)];
 return {plat,x:plat.x+plat.w/2,y:plat.y-22};
}
function collect(item,player,hearts,capacity,hardCap){
 if(!item||player.dead||hearts<=0||hearts>=hardCap)return null;
 if(Math.abs(player.x-item.x)>=18||Math.abs(player.y-16-item.y)>=20)return null;
 return {hearts:hearts+1,addSlot:hearts>=capacity};
}
function draw(ctx,item,camera,time,viewHeight,full){
 const y=item.y-camera+Math.sin(time*3)*2;
 if(y<-20||y>viewHeight+20)return;
 const ox=Math.round(item.x)-12,oy=Math.round(y)-10;
 ctx.save();
 if(full)ctx.globalAlpha*=.65;
 for(let row=0;row<PIXELS.length;row++){
  for(let col=0;col<PIXELS[row].length;col++){
   const color=COLORS[PIXELS[row][col]];
   if(color){ctx.fillStyle=color;ctx.fillRect(ox+2*col,oy+2*row,2,2);}
  }
 }
 ctx.restore();
}
window.PrinceLuckyHeart=Object.freeze({spawn,collect,draw,chance:CHANCE});
})();
