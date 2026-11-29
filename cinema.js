/* Animated, original in-engine story sequences. No video downloads or CDN. */
(()=>{
'use strict';
const W=320,H=360, FLOOR=284,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x);
const films={
prologue:{title:'Prólogo · A maldição',scenes:[
 ['wedding','Era uma vez','Em um reino distante, um príncipe e uma princesa preparavam seu casamento.',7.0],
 ['witch','A bruxa','Mas uma bruxa surgiu no castelo, tomada pela inveja. Ela ergueu seu cajado e lançou uma maldição.',9],
 ['curse','O feitiço','Em uma explosão de magia, o príncipe foi transformado em um pequeno sapo.',7.5],
 ['abduct','O sequestro','A bruxa sequestrou a princesa e a levou para a fortaleza das três torres.',7.5],
 ['journey','A promessa','Mesmo transformado, o príncipe decidiu resgatá-la. Sua aventura estava apenas começando.',8]]},
bridge0:{title:'Capítulo 2 · A carta',scenes:[['letter','Uma nova pista','No topo da primeira torre, o sapinho encontrou uma carta. A princesa estava além da Torre do Relógio.',8],['journey','A Torre do Relógio','Ele seguiu em frente, em direção às enormes engrenagens.',6]]},
bridge1:{title:'Capítulo 3 · A Torre Real',scenes:[['omen','O guardião','A bruxa deixou um guardião real no último portal. Três golpes por cima poderão derrotá-lo.',8]]},
desert:{title:'Capítulo 4 · O Reino das Areias',scenes:[['rescue','O reencontro','Depois de derrotar o guardião, o príncipe finalmente reencontrou a princesa.',7],['rabbitcurse','Uma nova maldição','A bruxa reapareceu. Dessa vez, seu feitiço transformou o príncipe em um coelho.',8],['desertabduct','Além das dunas','Ela levou a princesa para um reino distante, entre três fortalezas nas areias.',8],['rabbitjourney','Uma nova aventura','Com suas novas pernas e saltos mais altos, o coelho partiu em direção ao deserto.',7.5]]},
bridge3:{title:'Capítulo 5 · A Torre do Sol',scenes:[['rabbitletter','O mapa solar','No oásis, o príncipe encontrou um mapa que indicava a Torre do Sol.',7],['rabbitjourney','Entre as dunas','Ele atravessou as dunas, seguindo a luz do sol.',6]]},
bridge4:{title:'Capítulo 6 · O Palácio da Lua',scenes:[['moonomen','O Mago da Lua','O palácio era protegido por um mago encantado. Quatro golpes por cima poderão vencê-lo.',8]]},
moon:{title:'Epílogo · A lua',scenes:[['rabbitrescue','O segundo resgate','Depois de vencer o Mago da Lua, o príncipe encontrou novamente sua princesa.',7],['moonomen','O portal','A bruxa desapareceu por um portal misterioso. Sua magia ainda ameaçava o reino.',8],['rabbitjourney','Continua...','O príncipe reuniu coragem. A próxima aventura estava prestes a começar.',7]]}
};
let run=null,serial=0;const images={};
function image(key){if(!images[key]){let a=new Image();a.src=window.assetURL(key);images[key]=a;}return images[key];}
function silence(){try{window.speechSynthesis?.cancel();}catch(_){}}
function narrate(){silence();if(!run||run.paused||!run.voice)return;try{let u=new window.SpeechSynthesisUtterance(run.data.scenes[run.index][2]);u.lang='pt-BR';u.rate=.94;u.pitch=.98;u.volume=.95;let v=(window.speechSynthesis.getVoices?.()||[]).find(x=>x.lang==='pt-BR');if(v)u.voice=v;window.speechSynthesis.speak(u);}catch(_){}}
function stop(){serial++;run=null;silence();}
function finish(){if(!run)return;let f=run.done;stop();f();}
function pause(){if(!run)return false;run.paused=!run.paused;if(run.paused)silence();else narrate();return run.paused;}
function voice(v){if(!run)return;run.voice=!!v;if(v)narrate();else silence();}
function play(key,canvas,update,done,narration=true){stop();let data=films[key];if(!data){done();return;}let ctx=canvas.getContext('2d');run={id:++serial,data,ctx,index:0,elapsed:0,last:null,paused:false,voice:!!narration,update,done};emit();narrate();let id=run.id;requestAnimationFrame(t=>tick(t,id));}
function emit(){if(!run)return;let f=run,d=f.data.scenes,sc=d[f.index],total=d.reduce((a,b)=>a+b[3],0),spent=d.slice(0,f.index).reduce((a,b)=>a+b[3],0)+f.elapsed;f.update({title:sc[1],line:sc[2],index:f.index+1,count:d.length,percent:clamp(100*spent/total,0,100),paused:f.paused});}
function tick(now,id){if(!run||run.id!==id)return;let f=run,dt=f.last==null?0:clamp((now-f.last)/1000,0,.1);f.last=now;if(!f.paused)f.elapsed+=dt;let scene=f.data.scenes[f.index];if(f.elapsed>=scene[3]){f.index++;f.elapsed=0;if(f.index>=f.data.scenes.length){finish();return;}scene=f.data.scenes[f.index];narrate();}emit();render(f.ctx,scene[0],f.elapsed,clamp(f.elapsed/scene[3],0,1));requestAnimationFrame(t=>tick(t,id));}
function render(c,k,t,u){const desert=/rabbit|desert|moon/.test(k),night=/moon|omen|witch|curse|abduct/.test(k),outdoor=/journey|abduct|omen/.test(k),walk=Math.sin(t*10),q=ease(u);
c.imageSmoothingEnabled=false;c.globalAlpha=1;c.clearRect(0,0,W,H);
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function poly(a,col){c.fillStyle=col;c.beginPath();c.moveTo(a[0][0],a[0][1]);for(let i=1;i<a.length;i++)c.lineTo(a[i][0],a[i][1]);c.closePath();c.fill();}
function disc(x,y,a,col){c.fillStyle=col;c.beginPath();c.arc(x,y,a,0,Math.PI*2);c.fill();}
function glow(x,y,a,col){let g=c.createRadialGradient(x,y,1,x,y,a);g.addColorStop(0,col);g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(x-a,y-a,2*a,2*a);}
function arch(x,y,w,h){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w*.6);c.quadraticCurveTo(x,y,x+w/2,y);c.quadraticCurveTo(x+w,y,x+w,y+w*.6);c.lineTo(x+w,y+h);c.closePath();}
let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,night?'#20172f':desert?'#b87868':'#51405c');g.addColorStop(1,night?'#654361':desert?'#ffd298':'#d6a099');c.fillStyle=g;c.fillRect(0,0,W,H);
if(outdoor){let sx=236,sy=65;glow(sx,sy,74,night?'#cbbbf27a':'#ffe2a88c');disc(sx,sy,22,night?'#e9daf1':'#fff0bd');if(night)for(let j=0;j<35;j++){c.globalAlpha=.35+.55*Math.abs(Math.sin(t*.6+j));r((j*79+17)%W,(j*43)%154,j%7===0?2:1,1,'#f6e6c8');}c.globalAlpha=1;
for(let layer=0;layer<3;layer++){let y=152+layer*45,pts=[[-10,H],[-10,y]];for(let x=0;x<=340;x+=10)pts.push([x,y+Math.sin(x/(44+layer*19)+layer*2+u*.45)*23]);pts.push([340,H]);poly(pts,(desert?['#cf986d','#a87358','#754a49']:['#6b4f68','#4a3d58','#352d49'])[layer]);}
function castle(x,y,w,col){r(x,y,w,FLOOR-y,col);r(x-3,y-8,w+6,10,col);for(let j=0;j<4;j++)r(x-3+j*(w+6)/4,y-15,8,11,col);for(let j=0;j<3;j++){r(x+w*.4,y+18+j*32,5,11,'#f2be7688');}r(x+w*.35,FLOOR-23,w*.3,23,'#20182a');}
castle(214-q*7,110,49,desert?'#896050':'#39324e');castle(183-q*5,148,37,desert?'#a17759':'#4c3c58');castle(267-q*10,132,39,desert?'#79524d':'#30283f');
}else{r(0,55,W,229,night?'#3d3046':'#6e536b');for(let y=59;y<281;y+=20)for(let x=-35+(y%40?17:0);x<W;x+=36){r(x,y,35,19,night?'#50405a':'#7a6074');r(x+1,y+1,33,1,'#e7b6aa23');r(x+1,y+17,33,1,'#211a2c40');}
for(let x of [26,133,240]){arch(x-5,64,62,152);c.fillStyle='#2c223c';c.fill();arch(x,69,52,142);c.fillStyle='#685c87';c.fill();c.save();arch(x+2,71,48,138);c.clip();let a=c.createLinearGradient(0,71,0,211);a.addColorStop(0,'#303953');a.addColorStop(1,'#ad7e8a');c.fillStyle=a;c.fillRect(x,69,52,142);disc(x+31,103,9,'#f9ddb3');poly([[x,178],[x+9,142],[x+29,171],[x+45,139],[x+56,176],[x+56,212],[x,212]],'#37354e');r(x+24,74,3,140,'#423448');r(x,141,52,3,'#423448');c.restore();r(x-7,215,66,5,'#a78986');}
for(let x of [10,310]){r(x-4,46,8,235,'#a48687');r(x-7,47,14,7,'#d0a998');r(x-7,270,14,8,'#d0a998');}
for(let x of [74,246]){glow(x,175,55,'#ffc47c4f');r(x-2,174,4,26,'#946341');let f=Math.sin(t*14+x)*3;poly([[x-7,179],[x-5,165],[x+f,152],[x+6,169],[x+5,179]],'#ed823c');poly([[x-3,178],[x+f*.4,163],[x+3,178]],'#ffe49b');}}
r(0,FLOOR,W,H-FLOOR,desert?'#775044':'#30263c');r(0,FLOOR,W,3,desert?'#e1b779':'#a68389');for(let x=0;x<W;x+=32)r(x,FLOOR+17,31,1,'#b79a8755');
function actor(type,x,y,size=1,flip=false,moving=false,pose=0){c.save();c.translate(Math.round(x),Math.round(y));c.scale((flip?-1:1)*size,size);let b=moving?Math.abs(walk)*1.5:Math.sin(t*3+x*.02)*.7;function R(a,d,w,h,col){r(a,d-b,w,h,col);}
c.globalAlpha=.28;disc(0,1,14,'#160f1d');c.globalAlpha=1;
if(type==='sapo'||type==='coelho'){let key=type==='sapo'?(moving?'sapo/pulo_0'+(1+Math.floor(t*7)%4)+'.png':'sapo/idle_0'+(1+Math.floor(t*3)%4)+'.png'):'animais/coelho.png',i=image(key);let ww=64,hh=64*(1+(moving?Math.sin(t*8)*.07:Math.sin(t*3)*.025));if(i.naturalWidth)c.drawImage(i,-ww/2,-hh*.91-b,ww,hh);else{R(-14,-19,28,19,'#77bd67');R(-9,-27,8,10,'#a8d992');R(3,-27,8,10,'#a8d992');}c.restore();return;}
if(type==='witch'){let sway=Math.sin(t*3)*3;poly([[-20,0],[-13,-42],[13,-42],[23+sway,0]],'#292038');poly([[-17,-41],[-5,-71],[9,-86],[16,-42]],'#231a31');poly([[-16,-41],[-6,-70],[4,-61],[4,-42]],'#40304e');R(-25,-43,50,6,'#21182e');R(-9,-37,18,18,'#b9bd8c');R(-8,-35,15,2,'#e2d7a1');R(-6,-30,3,2,'#33243c');R(5,-30,3,2,'#33243c');R(7,-26,5,3,'#939a76');R(-2,-21,8,2,'#625273');R(12,-39,6,20,'#56406d');R(18,-54,3,54,'#987151');R(20,-55,2,25,'#d4a872');glow(20,-57,18,'#c79aff8c');disc(20,-57,5,'#c8afff');c.restore();return;}
let princess=type==='princess',hair=princess?'#c88b49':'#65432e',cloth=princess?'#bb6486':'#416c9e';
R(-10,-65,20,19,hair);R(-8,-61,16,18,'#e5ad83');R(-7,-59,14,4,'#f1c5a3');R(-5,-54,2,2,'#3b2a38');R(4,-54,2,2,'#3b2a38');R(-2,-47,4,1,'#ac6d64');R(-12,-65,24,3,'#e5b06b');R(-11,-70,5,6,'#eac06e');R(-2,-73,4,10,'#ffdb88');R(6,-70,5,6,'#eac06e');R(-1,-67,2,3,'#aa5b85');
if(princess){R(-12,-59,4,23,hair);R(8,-59,4,23,hair);poly([[-8,-43],[8,-43],[20+Math.sin(t*2)*2,0],[-20,0]],cloth);poly([[-4,-42],[4,-42],[10,0],[-10,0]],'#e4a3b3');R(-9,-42,18,6,'#f5c5cf');R(-8,-26,16,3,'#e7b67a');R(-11,-41,5,15,'#e5ad83');R(7,-41,5,15,'#e5ad83');}else{poly([[-12,-42],[-14,-10],[-23+Math.sin(t*2)*3,0],[-20,-36]],'#ae5268');R(-10,-43,20,29,cloth);R(-8,-41,16,4,'#85a4bf');R(-10,-19,20,4,'#bca06b');R(-8,-15,6,15+(moving?walk*2:0),'#302c42');R(2,-15,6,15-(moving?walk*2:0),'#302c42');R(-11,-43,5,16+(moving?walk*3:0),'#e5ad83');R(7,-43,5,16-(moving?walk*3:0),'#e5ad83');}
c.restore();}
function magic(x,y,str){str=clamp(str,0,1);let rad=15+str*64;glow(x,y,rad,'#dfb6ffa8');for(let j=0;j<25;j++){let a=j*6.283/25+t*3.2,rr=8+str*43+Math.sin(t*7+j)*8;let sz=j%5===0?3:2;r(x+Math.cos(a)*rr,y+Math.sin(a)*rr,sz,sz,j%2?'#f6d4ff':'#fff3af');}if(str>.7){c.globalAlpha=(str-.7)*1.4;disc(x,y,18+str*5,'#fff0dc');c.globalAlpha=1;}}
function beam(x,y,xx,yy,amt){if(amt<=0)return;c.save();c.globalAlpha=clamp(amt,0,1);c.strokeStyle='#ad83ef';c.lineWidth=9;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+xx)/2,Math.min(y,yy)-20,xx,yy);c.stroke();c.strokeStyle='#ffe9ff';c.lineWidth=2;c.stroke();c.restore();}
let hop=Math.abs(Math.sin(t*4.6))*16;
c.save();let zoom=1+(k==='curse'||k==='rabbitcurse'?Math.sin(Math.PI*u)*.13:q*.035);c.translate(W/2,H/2);c.scale(zoom,zoom);c.translate(-W/2,-H/2);
if(k==='wedding'){actor('prince',91+q*41,FLOOR,1.15,false,true);actor('princess',228-q*44,FLOOR,1.15,true,true);if(u>.7)glow(160,215,28,'#ffd6b852');}
else if(k==='witch'){actor('prince',108,FLOOR,1.1);actor('princess',158,FLOOR,1.1);actor('witch',349-q*105,FLOOR,1.18,true,true);if(u>.65)magic(222,217,(u-.65)*2.8);}
else if(k==='curse'||k==='rabbitcurse'){actor('witch',247,FLOOR,1.15,true);actor('princess',163,FLOOR,1.1);let progress=clamp((u-.24)/.42,0,1),power=Math.sin(progress*Math.PI);beam(229,218,107,245,power);actor(k==='curse'?(u<.51?'prince':'sapo'):(u<.51?'sapo':'coelho'),106,FLOOR-(power*12),1.12,false,false);magic(107,241,power);}
else if(k==='abduct'||k==='desertabduct'){let x=220+q*107,y=FLOOR-q*137;actor(k==='abduct'?'sapo':'coelho',87,FLOOR-hop*.35,1.1);actor('witch',x,y,1.04,true,true);actor('princess',x-43,y+9,1.0,true,true);magic(x-11,y-32,.42+q*.4);}
else if(k==='journey'||k==='rabbitjourney'){actor(k==='journey'?'sapo':'coelho',25+q*192,FLOOR-hop,1.1,false,true);}
else if(k==='rescue'||k==='rabbitrescue'){actor(k==='rescue'?'sapo':'coelho',66+q*67,FLOOR-hop*.45,1.12,false,true);actor('princess',230-q*47,FLOOR,1.15,true,true);if(u>.67){let h=209-Math.sin((u-.67)*8)*15;disc(157,h,3,'#f6a8b8');disc(163,h,3,'#f6a8b8');poly([[154,h],[166,h],[160,h+8]],'#f6a8b8');}}
else if(k==='letter'||k==='rabbitletter'){actor(k==='letter'?'sapo':'coelho',83+q*51,FLOOR-hop*.25,1.16,false,true);r(182,251,30,22,'#d5b388');r(184,252,26,18,'#f5e4b7');poly([[184,253],[210,253],[197,264]],'#c3a57c');r(195,262,4,4,'#a65368');glow(196,263,29,'#ffe3a850');}
else{actor(k==='moonomen'?'coelho':'sapo',85,FLOOR,1.12);actor('witch',237-q*35,FLOOR-q*65,1.1,true,true);magic(196,190,.4+Math.sin(Math.PI*u)*.6);}
c.restore();
for(let j=0;j<23;j++){c.globalAlpha=.12+.24*Math.abs(Math.sin(j+t));r((j*97+t*8)%W,((j*59-t*9)%H+H)%H,j%7===0?2:1,1,'#ffe6be');}c.globalAlpha=1;
r(0,0,W,9,'#110d1a');r(0,H-9,W,9,'#110d1a');let fade=clamp(Math.max(1-u*8,1-(1-u)*8),0,1);if(fade>0){c.globalAlpha=fade;r(0,0,W,H,'#110d1a');c.globalAlpha=1;}}
window.PrinceCinema={films,play,pause,voice,stop,finish,get active(){return !!run;}};
})();
