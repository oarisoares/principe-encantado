/* V0.6: illustrated character poses, original sprite atlas and layered cinematics. */
(()=>{
'use strict';
const W=480,H=360,F=296,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=v=>v*v*(3-2*v);
const films=window.PrinceCinema.films;
films.forest={title:'Capítulo III · A coragem da princesa',scenes:[
 ['rabbitrescue','O reencontro','Depois de vencer o Mago da Lua, o príncipe reencontrou a princesa.',7],
 ['sacrifice','O último feitiço','A bruxa lançou outro feitiço. O príncipe se colocou à frente da princesa para protegê-la.',8],
 ['princeabduct','O príncipe capturado','A bruxa levou o príncipe para o Templo Esmeralda, escondido na Floresta Encantada.',8],
 ['foxcurse','Uma nova heroína','A princesa encontrou um fragmento de magia. Com ele, escolheu se transformar em uma raposa.',8],
 ['foxjourney','A promessa da princesa','Desta vez, era ela quem partiria em uma jornada para salvá-lo.',7.5]]};
films.moon=films.forest;
films.bridge6={title:'A voz das raízes',scenes:[['foxjourney','A trilha das copas','As raízes antigas revelaram o caminho até a Torre das Copas. A princesa seguiu adiante.',7]]};
films.bridge7={title:'O guardião esmeralda',scenes:[['foxomen','A última passagem','O Guardião Esmeralda protege o templo. Cinco golpes por cima podem quebrar sua defesa.',8]]};
films.forestEnd={title:'A promessa dos dois',scenes:[['foxrescue','Um novo reencontro','A princesa encontrou o príncipe e quebrou a prisão de magia. Os dois estavam juntos novamente.',8],['foxomen','O mistério continua','A bruxa havia desaparecido. O mistério da maldição ainda não estava resolvido.',7],['promise','Uma aventura compartilhada','O príncipe e a princesa prometeram descobrir juntos a origem daquele feitiço.',7]]};
const portraits={};for(const [k,v] of Object.entries(window.PRINCE_CINEMA_ART||{})){if(k.startsWith('cover/'))continue;const i=new Image();i.src=v;portraits[k]=i;}
let run=null,serial=0;
function stopVoice(){try{window.speechSynthesis?.cancel();}catch(_){}}
function voices(){try{return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^pt(?:-|_)/i.test(v.lang));}catch(_){return [];}}
function speak(){stopVoice();if(!run||run.paused||!run.voice)return;try{let u=new window.SpeechSynthesisUtterance(run.data.scenes[run.index][2]);let list=voices(),v=list.find(x=>x.voiceURI===run.voiceId)||list.find(x=>/^pt[-_]BR$/i.test(x.lang)&&/premium|enhanced|natural|neural|google|microsoft/i.test(x.name))||list.find(x=>/^pt[-_]BR$/i.test(x.lang))||list[0];if(v)u.voice=v;u.lang=v?.lang||'pt-BR';u.rate=.88;u.pitch=1;u.volume=.9;window.speechSynthesis.speak(u);}catch(_){}}
function stop(){serial++;run=null;stopVoice();}
function finish(){if(!run)return;let cb=run.done;stop();cb();}
function pause(){if(!run)return false;run.paused=!run.paused;if(run.paused)stopVoice();else speak();return run.paused;}
function voice(v,id){if(!run)return;run.voice=!!v;if(id!==undefined)run.voiceId=id;if(v)speak();else stopVoice();}
function play(key,canvas,update,done,narration=false,voiceId=''){stop();const data=films[key];if(!data){done();return;}run={id:++serial,data,ctx:canvas.getContext('2d'),index:0,elapsed:0,last:null,paused:false,voice:!!narration,voiceId,update,done};emit();speak();let id=run.id;requestAnimationFrame(t=>tick(t,id));}
function emit(){let f=run;if(!f)return;let d=f.data.scenes,sc=d[f.index],total=d.reduce((a,b)=>a+b[3],0),spent=d.slice(0,f.index).reduce((a,b)=>a+b[3],0)+f.elapsed;f.update({title:sc[1],line:sc[2],index:f.index+1,count:d.length,percent:cl(100*spent/total,0,100),paused:f.paused});}
function tick(now,id){if(!run||run.id!==id)return;let f=run,dt=f.last==null?0:cl((now-f.last)/1000,0,.12);f.last=now;if(!f.paused)f.elapsed+=dt;let sc=f.data.scenes[f.index];if(f.elapsed>=sc[3]){f.elapsed-=sc[3];f.index++;if(f.index>=f.data.scenes.length){finish();return;}sc=f.data.scenes[f.index];speak();}emit();paint(f.ctx,sc[0],f.elapsed,cl(f.elapsed/sc[3],0,1));requestAnimationFrame(t=>tick(t,id));}
function paint(c,kind,t,u){
const q=ease(u),desert=/rabbit|desert|moon/.test(kind),dark=/witch|curse|abduct|omen|moon/.test(kind),outside=/journey|abduct|omen/i.test(kind),ground=F;
c.save();c.setTransform?.(2,0,0,2,0,0);c.imageSmoothingEnabled=true;c.clearRect(0,0,W,H);
const gradient=(x,y,xx,yy,stops)=>{let g=c.createLinearGradient(x,y,xx,yy);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g;};
const rad=(x,y,r,a,b='#ffffff00')=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function ellipse(x,y,rx,ry,col,stroke=null,lw=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
function path(d,col,stroke=null,lw=1){let p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p);}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke(p);}}
function line(x,y,xx,yy,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();}
function glow(x,y,r,col){rect(x-r,y-r,r*2,r*2,rad(x,y,r,col));}
function arch(x,y,w,h){return 'M'+x+' '+(y+h)+' V'+(y+w*.6)+' Q'+x+' '+(y+w*.14)+' '+(x+w*.5)+' '+y+' Q'+(x+w)+' '+(y+w*.14)+' '+(x+w)+' '+(y+w*.6)+' V'+(y+h)+' Z';}
const forest=/fox|promise|princeabduct/i.test(kind);const sky=gradient(0,0,0,H,dark?['#18142e','#54344e','#a26778']:desert?['#9d6578','#eeb081','#ffe4b3']:['#283650','#81677b','#eab48f']);rect(0,0,W,H,sky);
if(forest&&window.PrinceArt){window.PrinceArt.background(c,'forest',kind==='foxomen'?2:0,80+q*130,t,W,H,{});}else if(outside){let sx=355,sy=68;glow(sx,sy,100,dark?'#d4bcff85':'#ffe1a99b');ellipse(sx,sy,28,28,dark?'#f5e5ee':'#fff0c8');if(dark){for(let j=0;j<39;j++){let x=(j*127+11)%W,y=(j*53+19)%164;c.globalAlpha=.35+.6*Math.abs(Math.sin(t*.7+j));ellipse(x,y,j%8===0?1.5:.65,j%8===0?1.5:.65,'#fff2dc');}c.globalAlpha=1;}
 for(let z=0;z<4;z++){let y=145+z*42,d='M -20 360 L -20 '+y;for(let x=-20;x<=500;x+=20)d+=' L '+x+' '+(y+Math.sin(x/(61+z*14)+z*2+q*.32)*24+Math.cos(x/32+z)*5);d+=' L 500 360 Z';path(d,(desert?['#d0a08a','#b68270','#926052','#674653']:['#756479','#57536f','#3f3e59','#292d49'])[z]);}
 function castle(x,y,w,col){rect(x,y,w,ground-y,col);path('M'+(x-5)+' '+y+' L'+(x+w/2)+' '+(y-49)+' L'+(x+w+5)+' '+y+' Z',dark?'#32213f':'#654c67','#302c42',1);rect(x-3,y,w+6,6,'#c19b8b60');for(let j=0;j<4;j++){let yy=y+18+j*31;if(yy>ground-20)break;path(arch(x+w*.4,yy,w*.18,18),'#e9b97b');glow(x+w*.49,yy+9,15,'#e9b67b42');}rect(x+w*.2,ground-3,w*.6,3,'#241c30');}
 castle(278-q*7,107,56,desert?'#916753':'#40384e');castle(225-q*5,150,43,desert?'#b17e63':'#65516a');castle(342-q*8,132,48,desert?'#7e5b57':'#47354e');castle(391-q*5,170,34,desert?'#a17059':'#5b4960');
}else{
 rect(0,0,W,ground,gradient(0,0,W,ground,dark?['#2c253d','#594059','#2b223c']:['#625063','#9a7780','#55415e']));
 for(let y=12;y<ground;y+=25)for(let x=-46+((y/25|0)%2)*24;x<W;x+=48){rect(x,y,47,24,'#21192f27');rect(x+1,y+1,45,1,'#edc9b51c');rect(x+1,y+22,45,1,'#130f2540');}
 for(let x of [44,204,364]){path(arch(x-8,37,88,188),'#251d34','#af8b9577',2);path(arch(x,44,72,174),gradient(x,44,x,218,['#354665','#827b9d','#ddab9b']));c.save();c.clip(new Path2D(arch(x,44,72,174)));ellipse(x+47,83,12,12,'#ffe0b8');path('M'+x+' 183 L'+(x+15)+' 138 L'+(x+37)+' 170 L'+(x+63)+' 132 L'+(x+85)+' 178 V225 H'+x+' Z','#43445f');rect(x+34,44,4,174,'#4a3a53');rect(x,134,72,4,'#4a3a53');c.restore();rect(x-9,219,90,6,'#ba9190');rect(x-9,225,90,4,'#44334c');path('M'+(x+6)+' 95 L'+(x+64)+' 95 L'+(x+135)+' 297 L'+(x+28)+' 297 Z',gradient(x,95,x+90,290,['#f9d2b022','#e0b7d000']));}
 for(let x of [8,151,311,472]){rect(x-6,11,12,276,gradient(x-6,0,x+6,0,['#3b2d46','#b59399','#60475f']));rect(x-10,17,20,8,'#ac8c91');rect(x-12,279,24,9,'#9d7d89');}
 for(let x of [122,358]){let f=Math.sin(t*13+x)*3;glow(x,174,69,'#ffc27769');path('M'+(x-6)+' 188 L'+(x+5)+' 188 L'+(x+3)+' 210 L'+(x-3)+' 210 Z','#79533d','#d19c68',1);path('M'+(x-7)+' 188 Q'+(x-12)+' 177 '+(x-3)+' 166 Q'+(x+f)+' 157 '+(x+2)+' 151 Q'+(x+10)+' 169 '+(x+7)+' 182 Q'+(x+5)+' 190 '+(x-7)+' 188 Z',gradient(x,153,x,190,['#fff4b7','#ffc85c','#e76a3f']));}
}
rect(0,ground,W,H-ground,gradient(0,ground,0,H,forest?['#385c4e','#172b38']:desert?['#79534d','#473347']:['#51445d','#241d36']));rect(0,ground,W,2,'#b99a8a');for(let j=0;j<9;j++)line(j*60-12,ground+18,j*60+20,H,'#bfa3a327',1);
function actor(type,x,y,scale=1,flip=false,moving=false,emotion='normal'){
 c.save();c.translate(x,y);c.scale((flip?-1:1)*scale,scale);let b=moving?Math.sin(t*8)*2:Math.sin(t*2.3+x*.02)*.7;c.translate(0,b);ellipse(0,2,31,6,'#110c253b');
 let animal=['sapo','coelho','raposa'].includes(type);
 if(animal&&window.PrinceArt){let n=moving?4+Math.floor(t*9)%4:Math.floor(t*3)%4;let size=type==='coelho'?122:110;if(window.PrinceArt.frame(c,type,n,-size/2,-size*.94,size,size,false,'real')){c.restore();return;}}
 if(['prince','princess','witch'].includes(type)){let react=(/curse|abduct|sacrifice/i.test(kind)&&u>.23&&u<.9)||emotion==='sad',im=portraits[type+'/'+(react?'react':'idle')];if(im?.naturalWidth){let hh=type==='witch'?190:174,ww=hh*im.naturalWidth/im.naturalHeight;let baseFacesRight=type==='prince'||(type==='princess'&&react);let desiredRight=!flip;c.save();if(baseFacesRight!==desiredRight)c.scale(-1,1);c.imageSmoothingEnabled=true;c.rotate(moving?Math.sin(t*5)*.016:Math.sin(t*2)*.005);c.drawImage(im,-ww/2,-hh,ww,hh);c.restore();c.restore();return;}}
 let ink='#302238',blink=Math.sin(t*1.8+x)>.995,step=moving?Math.sin(t*9)*7:0;
 if(type==='sapo'||type==='coelho'){let rabbit=type==='coelho',fur=rabbit?['#d6b8a6','#ad877d','#795960']:['#c4d66c','#76a74e','#416b42'],belly=rabbit?'#f6ddc5':'#d7e5a0';if(rabbit){path('M-17 -49 Q-38 -95 -22 -105 Q-8 -99 -7 -53 Z',gradient(-30,-100,-9,-48,fur),ink,2);path('M10 -53 Q12 -110 29 -106 Q45 -96 23 -49 Z',gradient(10,-108,28,-50,fur),ink,2);path('M-20 -60 Q-31 -94 -22 -96 Q-16 -90 -13 -61 Z','#d8949a');path('M16 -59 Q18 -95 27 -97 Q33 -90 21 -60 Z','#d8949a');}
 ellipse(0,-22,28,24,gradient(-22,-45,20,0,fur),ink,2);ellipse(0,-16,18,18,belly);ellipse(-20,-5,17,9,fur[1],ink,1.4);ellipse(20,-5,17,9,fur[1],ink,1.4);ellipse(0,-48,31,25,gradient(-20,-72,22,-24,fur),ink,2);
 for(let d of [-1,1]){ellipse(d*13,-54,10,13,'#f9efd4',ink,1.2);if(blink)line(d*13-7,-52,d*13+7,-52,ink,2);else{ellipse(d*13+2,-53,5.4,8,'#34263b');ellipse(d*13+3.5,-56,2,2.6,'#fff7dc');}ellipse(d*20,-40,5,2.5,'#da947b85');}
 path('M-12 -37 Q0 -28 12 -37',null,'#514342',1.7);if(rabbit){ellipse(0,-43,4,2.8,'#bc707c');for(let d of [-1,1]){line(d*12,-37,d*28,-39,'#a88a86',.8);line(d*12,-35,d*29,-33,'#a88a86',.8);}}
 c.save();c.translate(-3,rabbit?-70:-71);c.rotate(-.13);path('M-15 6 L-18 -12 L-8 -5 L0 -17 L9 -5 L19 -12 L15 6 Z',gradient(0,-17,0,6,['#fff3a5','#e5b34f','#96643d']),ink,1.3);ellipse(0,-1,3.1,4,'#ba567d');c.restore();c.restore();return;}
 if(type==='witch'){
 let cloak=gradient(-30,-108,35,0,['#654675','#36263f','#20192f']),hair=gradient(-23,-133,25,-63,['#a69ac7','#6b5b98','#493b68']);
 path('M-28 -106 Q-48 -91 -54 -6 Q-30 5 -3 -2 Q25 9 48 -3 Q40 -83 27 -106 Z',cloak,ink,2);
 path('M-31 -133 Q-43 -93 -26 -68 Q-19 -89 -7 -96 Q18 -77 34 -72 Q49 -114 26 -137 Z',hair,ink,1.5);
 path('M-22 -126 Q-30 -109 -18 -91 Q-8 -83 6 -88 Q28 -94 26 -119 Q17 -133 -2 -135 Z',gradient(-20,-135,22,-86,['#f2d6b0','#c8b29f','#9d7f99']),ink,1.6);
 path('M-23 -128 Q-4 -151 26 -133 Q32 -120 20 -108 Q14 -122 7 -126 Q-2 -111 -21 -110 Z',hair,ink,1.3);
 for(let d of [-1,1]){path('M'+(d*10-6)+' -110 Q'+(d*10)+' -116 '+(d*10+6)+' -110 Q'+(d*10)+' -104 '+(d*10-6)+' -110 Z','#efe9af',ink,1);ellipse(d*10+1,-110,2.7,4,'#76584b');line(d*10-6,-117,d*10+5,-119,'#4b325d',1.6);}
 path('M4 -110 Q5 -103 10 -100 L3 -99',null,'#a17b88',1.3);path('M-8 -96 Q3 -90 12 -97',null,'#674157',2);
 path('M-46 -131 Q-23 -142 -8 -140 Q0 -160 14 -179 Q10 -188 22 -194 Q21 -159 35 -140 Q54 -137 58 -129 Q12 -113 -46 -131 Z',gradient(-40,-179,45,-120,['#6c4e82','#43304f','#251b37']),ink,2);path('M-13 -142 Q7 -136 34 -140 L30 -148 Q7 -143 -10 -149 Z','#9b6888');ellipse(8,-144,4,3,'#f0bd83');
 path('M21 -105 Q35 -95 46 -76 L36 -68 Q25 -80 13 -90 Z',cloak,ink,1.5);ellipse(44,-74,6,8,'#cbb39e',ink,1.2);line(50,-121,50,0,'#8b604d',5);line(48,-121,48,-3,'#c69a77',1.8);glow(50,-121,28,'#c89fff90');path('M50 -135 L59 -121 L50 -109 L41 -121 Z','#c8afff','#f0dcff',1.5);ellipse(0,-86,5,6,'#c699b6',ink,1);c.restore();return;}
 let princess=type==='princess',hair=princess?gradient(-30,-145,28,-84,['#ffdc8b','#c88b48','#805035']):gradient(-30,-145,28,-84,['#956849','#61423f','#392b3c']),fabric=princess?gradient(-45,-108,47,-1,['#f0b4c7','#c66c9a','#843b70']):gradient(-30,-105,30,0,['#8cb8ce','#477ca5','#304e78']),skin=gradient(-21,-138,22,-91,['#ffdfb9','#efb78f','#c98577']);
 if(princess)path('M-27 -143 Q-44 -112 -37 -72 Q-20 -51 -11 -90 L22 -85 Q46 -62 38 -113 Q38 -147 8 -151 Z',hair,ink,1.8);
 else path('M-20 -105 Q-42 -95 -40 -44 L-58 -5 Q-25 9 -8 -12 L14 -99 Z',gradient(-55,-96,0,0,['#b25f77','#75394f','#472a49']),ink,1.8);
 if(princess){path('M-15 -100 Q-28 -95 -29 -75 Q-20 -61 -20 -49 Q-47 -25 -48 0 Q0 16 48 0 Q43 -28 20 -49 Q22 -67 29 -75 Q28 -95 15 -100 Z',fabric,ink,2);path('M-12 -49 Q-19 -24 -22 1 Q0 9 22 1 Q19 -24 12 -49 Z',gradient(-20,-50,22,0,['#f9d0d4','#e8a4be','#b56c97']),'#f6c8c6',1);path('M-24 -89 Q0 -76 24 -89 L18 -99 Q0 -89 -18 -99 Z','#f9d2d9','#e4aeb7',1);path('M-20 -49 Q0 -44 20 -49',null,'#e6bb83',3);}
 else{path('M-19 -40 L-20 '+(-3+step)+' Q-6 4 -4 '+(-3+step)+' L-2 -40 Z','#38445f',ink,1.6);path('M3 -40 L5 '+(-3-step)+' Q20 4 20 '+(-3-step)+' L19 -40 Z','#38445f',ink,1.6);path('M-20 -102 Q-33 -89 -25 -42 L25 -42 Q33 -89 20 -102 Z',fabric,ink,2);path('M-13 -99 L0 -78 L13 -99','#e6c286','#6e6178',1.2);path('M-25 -49 Q0 -44 25 -49 L25 -42 H-25 Z','#a27c52','#46344d',1.4);rect(-4,-49,8,8,'#f1c878');}
 for(let d of [-1,1]){let yy=-68+d*step*.45;path('M'+(d*22)+' -96 Q'+(d*34)+' -85 '+(d*31)+' '+yy+' Q'+(d*25)+' '+(yy+4)+' '+(d*22)+' '+(yy-5)+' L'+(d*17)+' -89 Z',fabric,ink,1.3);ellipse(d*28,yy,5,7,skin,ink,1);}
 path('M-8 -109 L-9 -96 Q0 -91 9 -96 L8 -109 Z',skin,ink,1);
 ellipse(0,-124,25,30,skin,ink,1.8);ellipse(-25,-122,4.5,7,skin,ink,1);ellipse(25,-122,4.5,7,skin,ink,1);
 path(princess?'M-25 -125 Q-34 -146 -9 -153 Q15 -161 30 -139 Q35 -127 24 -115 Q19 -138 2 -141 Q-5 -131 -25 -125 Z':'M-25 -124 Q-33 -145 -13 -155 Q8 -164 28 -142 Q35 -130 23 -115 Q20 -134 6 -139 Q-9 -131 -25 -124 Z',hair,ink,1.5);
 for(let d of [-1,1]){let a=d*10;if(blink){line(a-6,-121,a+6,-121,'#51334e',1.5);}else{path('M'+(a-6)+' -121 Q'+a+' -126 '+(a+6)+' -121 Q'+a+' -116 '+(a-6)+' -121 Z','#fff5e8','#5d4053',.9);ellipse(a+1,-121,2.6,3.7,princess?'#446a81':'#594a57');ellipse(a+2,-122.5,.9,1.1,'#fff');}path('M'+(a-5)+' -129 Q'+a+' -132 '+(a+5)+' -129',null,'#684752',1.2);ellipse(d*16,-113,4.5,2.5,'#db888e67');}
 path('M0 -120 Q-3 -115 2 -114',null,'#c78c7d',1);path(emotion==='sad'?'M-5 -107 Q0 -111 5 -107':'M-5 -108 Q0 -104 5 -108',null,'#9e5367',1.5);
 c.save();c.translate(0,-153);path('M-20 6 L-24 -15 L-10 -7 L0 -22 L11 -7 L24 -15 L20 6 Z',gradient(0,-22,0,6,['#fff4b1','#e9ba56','#b28148']),ink,1.6);path('M-20 2 H20',null,'#fce3a0',1.2);ellipse(0,-4,4,5,princess?'#bb6389':'#597faa',ink,.7);c.restore();c.restore();
}
function magic(x,y,p){p=cl(p,0,1);if(p<=.005)return;let r=22+p*78;glow(x,y,r,'#d5a8ffb5');for(let j=0;j<32;j++){let a=j*6.283/32+t*2.9,rr=8+p*57+Math.sin(j*3+t*6)*13,xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;let z=1.5+(j%5===0?2:0);path('M'+xx+' '+(yy-z*2)+' L'+(xx+z)+' '+yy+' L'+xx+' '+(yy+z*2)+' L'+(xx-z)+' '+yy+' Z',j%2?'#f3d3ff':'#fff1c1');}if(p>.76){c.globalAlpha=(p-.76)*2.3;ellipse(x,y,24,34,'#fff5e7');c.globalAlpha=1;}}
function beam(x,y,xx,yy,p){if(p<=0)return;c.save();c.globalAlpha=p;path('M'+x+' '+y+' Q'+((x+xx)/2)+' '+(Math.min(y,yy)-35)+' '+xx+' '+yy,null,'#ad83ed70',16);path('M'+x+' '+y+' Q'+((x+xx)/2)+' '+(Math.min(y,yy)-35)+' '+xx+' '+yy,null,'#ebd7ff',3.5);c.restore();}
let hop=Math.abs(Math.sin(t*3.8))*21;c.save();let zoom=1+q*.055;c.translate(W/2,H/2);c.scale(zoom,zoom);c.translate(-W/2,-H/2);
if(kind==='wedding'){actor('prince',122+q*70,F,1.12,false,true);actor('princess',350-q*70,F,1.1,true,true);if(u>.7)glow(240,191,42,'#ffdbba45');}
else if(kind==='witch'){actor('prince',129,F,1.02);actor('princess',217,F,1.02,true,false,'sad');actor('witch',525-q*156,F,1.05,true,true);if(u>.6)magic(303,167,(u-.6)*2.5);}
else if(kind==='curse'||kind==='rabbitcurse'){actor('witch',355,F,1.05,true);actor('princess',224,F,1.02,true,false,'sad');let power=Math.sin(cl((u-.18)/.55,0,1)*Math.PI);beam(302,169,125,213,power);actor(kind==='curse'?(u<.48?'prince':'sapo'):(u<.48?'sapo':'coelho'),126,F-power*15,1.06,false);magic(125,212,power);}
else if(kind==='sacrifice'){actor('princess',145,F,1.06,false,false,'sad');actor('coelho',204+q*52,F-Math.abs(Math.sin(t*3))*10,1.08,false,true);actor('witch',368,F,1.05,true);let power=Math.sin(Math.PI*cl((u-.15)/.7,0,1));beam(318,169,233,244,power);magic(233,244,power);}
else if(kind==='princeabduct'){actor('princess',112,F,1.05,false,false,'sad');let xx=328+q*155,yy=F-q*156;actor('witch',xx,yy,1.04,true,true);actor('coelho',xx-68,yy+6,1.03,true);magic(xx-44,yy-50,.7);}
else if(kind==='foxcurse'){let power=Math.sin(cl((u-.12)/.73,0,1)*Math.PI);actor(u<.52?'princess':'raposa',240,F-power*10,1.12,false);magic(240,218,power);glow(240,267,65,'#a5ffc269');}
else if(kind==='foxjourney'){actor('raposa',40+q*300,F-hop,1.18,false,true);}
else if(kind==='foxomen'){actor('raposa',105,F,1.1);actor('witch',350-q*42,F-q*45,1.05,true);magic(300,160,.45+.5*Math.sin(Math.PI*u));}
else if(kind==='foxrescue'||kind==='promise'){actor(kind==='promise'?'princess':'raposa',105+q*68,F,1.12,false,true);actor('coelho',355-q*77,F,1.13,true);glow(240,218,60,'#e7cf9b50');}
else if(kind==='abduct'||kind==='desertabduct'){let x=351+q*163,y=F-q*167;actor(kind==='abduct'?'sapo':'coelho',112,F-hop*.2,1.16);actor('witch',x,y,1.0,true,true);actor('princess',x-81,y+10,.98,true,true,'sad');magic(x-48,y-67,.44+q*.4);}
else if(kind==='journey'||kind==='rabbitjourney'){actor(kind==='journey'?'sapo':'coelho',43+q*278,F-hop,1.15,false,true);}
else if(kind==='rescue'||kind==='rabbitrescue'){actor(kind==='rescue'?'sapo':'coelho',98+q*97,F-hop*.35,1.16,false,true);actor('princess',356-q*81,F,1.12,true,true);if(u>.64){let y=177-14*Math.sin(q*3);path('M240 '+(y+11)+' C210 '+(y-11)+' 230 '+(y-25)+' 240 '+(y-9)+' C250 '+(y-25)+' 270 '+(y-11)+' 240 '+(y+11)+' Z','#f1a9bc');}}
else if(kind==='letter'||kind==='rabbitletter'){actor(kind==='letter'?'sapo':'coelho',121+q*79,F-hop*.25,1.2,false,true);path('M276 262 L320 262 L320 290 L276 290 Z','#f3e3bc','#9f7e72',1.5);path('M276 262 L298 278 L320 262',null,'#bca18a',1);ellipse(298,278,4.5,4.5,'#b45e78');glow(298,277,42,'#ffe1a95c');}
else{actor(kind==='moonomen'?'coelho':'sapo',116,F,1.15);actor('witch',356-q*52,F-q*57,1.04,true,true);magic(289,169,.4+Math.sin(Math.PI*u)*.6);}
c.restore();for(let j=0;j<29;j++){c.globalAlpha=.12+.2*Math.abs(Math.sin(j+t));ellipse((j*137+t*9)%W,((j*79-t*7)%H+H)%H,j%7===0?1.8:.8,j%7===0?1.8:.8,'#ffefcf');}c.globalAlpha=1;
rect(0,0,W,H,rad(W/2,H*.46,330,'#00000000','#1a102b55'));rect(0,0,W,9,'#130e20');rect(0,H-9,W,9,'#130e20');let fade=cl(Math.max(1-u*10,1-(1-u)*10),0,1);if(fade>0){c.globalAlpha=fade;rect(0,0,W,H,'#130e20');c.globalAlpha=1;}c.restore();
}
window.PrinceCinema={films,play,pause,voice,voices,stop,finish,get active(){return !!run;}};
})();
