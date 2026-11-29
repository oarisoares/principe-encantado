/* V0.9 witch playable form: animated procedural sprites, skins and shadow realm. */
(()=>{
'use strict';
const C=window.PRINCE,A=window.PrinceArt,cin=window.PRINCE_CINEMA_ART;
C.animals.bruxa={name:'Bruxa Má',owner:'witch',unlockWorld:4,jump:820,speed:262,fallGravity:.78,fallCapScale:.9,desc:'Magia de levitação · queda suave'};
C.heroes.witch={name:'Bruxa Má',portrait:'witch/idle',forms:['bruxa']};
const old={frame:A.frame,hero:A.hero,portrait:A.portrait,portraitHtml:A.portraitHtml,background:A.background,tile:A.tile,icon:A.icon,enemy:A.enemy};
const cache=new Map();
function paint(c,n,skin){
 const col=C.skins.find(k=>k.id===skin)?.color||'#6c488b',step=n>=4&&n<=7?Math.sin((n-4)*Math.PI/2)*3:0,air=n>=8&&n<=11;
 const P=(d,f,stroke='#2a203b')=>{let p=new Path2D(d);c.fillStyle=f;c.fill(p);c.strokeStyle=stroke;c.lineWidth=1;c.lineJoin='round';c.stroke(p);};
 const E=(x,y,rx,ry,f)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill();};
 c.save();if(n===12||n===13){c.translate(32,59);c.scale(1.1,.88);c.translate(-32,-59);}
 P('M20 30 Q11 40 '+(9-step)+' 55 Q25 62 32 55 Q43 62 '+(54+step)+' 55 L43 30Z',col);
 P('M24 30 L16 53 30 49 38 55 47 53 40 31Z','#332442');
 P('M22 19 Q12 28 19 38 L44 38 Q52 26 42 19Z','#a69ac8');
 E(32,25,11,12,'#e2baad');E(28,24,2,3,'#432746');E(36,24,2,3,'#432746');
 P('M7 18 Q14 13 23 13 L33 2 41 1 42 13 Q52 13 57 18 Q33 26 7 18Z',col);
 P('M23 13 L42 13 44 17 21 17Z','#d5af78');
 P('M26 35 L32 41 38 35 40 38 32 46 24 38Z','#d5af78');
 c.strokeStyle='#96775c';c.lineWidth=2.5;c.beginPath();c.moveTo(50,57);c.lineTo(50,23);c.stroke();
 E(50,20,4,5,air?'#f4d4ff':'#b6a0eb');if(air){c.globalAlpha=.45;E(50,20,8,8,'#bf99ff');c.globalAlpha=1;}
 c.restore();
}
function sprite(n,skin){let k=n+':'+skin;if(cache.has(k))return cache.get(k);const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.scale(2,2);paint(c,n,skin);cache.set(k,cv);return cv;}
A.frame=function(c,id,n,x,y,w,h,flip=false,skin='real'){if(id!=='bruxa')return old.frame.apply(this,arguments);c.save();if(flip){c.translate(x+w,y);c.scale(-1,1);c.drawImage(sprite(n,skin),0,0,w,h);}else c.drawImage(sprite(n,skin),x,y,w,h);c.restore();return true;};
A.hero=function(c,id,skin,p,t,x,y,w,h,flip){if(id!=='bruxa')return old.hero.apply(this,arguments);let n=p.stun>0?15:p.ground?(p.land>0?12:Math.abs(p.vx)>18?4+Math.floor(t*12)%4:Math.floor(t*4)%4):8+Math.floor(t*8)%4;return A.frame(c,id,n,x,y,w,h,flip,skin);};
A.portrait=function(id,skin='real'){return id==='bruxa'?sprite(0,skin).toDataURL():old.portrait.apply(this,arguments);};
A.portraitHtml=function(id,skin='real',klass=''){return id==='bruxa'?'<img class="'+klass+'" src="'+A.portrait(id,skin)+'" alt="">':old.portraitHtml.apply(this,arguments);};
A.background=function(c,b,stage,cam,t,W,H,theme){if(b!=='shadow')return old.background.apply(this,arguments);let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#150d24');g.addColorStop(1,'#57406c');c.fillStyle=g;c.fillRect(0,0,W,H);c.save();for(let i=0;i<30;i++){let x=(i*97)%W,y=((i*123-cam*.18)%H+H)%H;c.globalAlpha=.2+.2*Math.sin(t+i);c.fillStyle='#d1a1ff';c.fillRect(x,y,2,2);}c.globalAlpha=1;for(const x of [15,W-40]){c.fillStyle='#241a38';c.fillRect(x,0,25,H);for(let i=0;i<5;i++){let y=i*160-((cam*.7)%160);c.fillStyle='#71518c';c.fillRect(x-5,y,35,8);}}c.restore();};
A.tile=function(c,b,q,y){if(b!=='shadow')return old.tile.apply(this,arguments);if(q.broken>0)return true;c.fillStyle='#30223f';c.fillRect(q.x,y,q.w,22);c.fillStyle=q.type==='moving'?'#c48cea':q.type==='wood'?'#9d785b':'#8969a5';c.fillRect(q.x,y,q.w,4);c.fillStyle='#50375f';for(let i=10;i<q.w-5;i+=19)c.fillRect(q.x+i,y+7,2,12);return true;};
A.icon=function(k){return old.icon.call(this,k.startsWith('shadow/')?k.replace('shadow/','castle/'):k);};
A.enemy=function(c,e,t,x,y,w,h){if(window.PrinceGame?.tower?.biome!=='shadow')return old.enemy.apply(this,arguments);c.save();c.translate(x+w/2,y+h/2);c.scale(w/64,h/64);c.fillStyle='#25172f';c.beginPath();c.moveTo(-22,27);c.lineTo(-12,-17);c.lineTo(0,-29);c.lineTo(12,-17);c.lineTo(22,27);c.closePath();c.fill();c.fillStyle=e.boss?'#f6c96c':'#ce8aff';c.fillRect(-8,-12,5,4);c.fillRect(3,-12,5,4);c.strokeStyle='#a585c1';c.lineWidth=2;c.beginPath();c.moveTo(18,25);c.lineTo(18,-22);c.stroke();c.restore();return true;};
cin['cover/shadow']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#24152f"/><circle cx="460" cy="80" r="55" fill="#bda0d2"/><path d="M80 360V160L135 105 190 160V220H245V105L320 28 395 105V220H450V160L505 105 560 160V360Z" fill="#3c284e" stroke="#9874b1" stroke-width="3"/><path d="M290 360V220Q320 175 350 220V360" fill="#a36fd1"/></svg>');
const F=window.PrinceCinema.films;
F.shadow={title:'Capítulo V · O segredo da bruxa',scenes:[['witch','O passado oculto','A bruxa retorna ao reino das sombras para enfrentar a origem da maldição.',8]]};
F.bridge12={title:'Os espelhos',scenes:[['witch','Memórias antigas','Os espelhos revelam fragmentos de uma história esquecida.',7]]};
F.bridge13={title:'O guardião do abismo',scenes:[['witch','A última escolha','A bruxa precisa enfrentar a própria magia antes de libertar os reinos.',8]]};
F.shadowEnd={title:'O fim da maldição',scenes:[['promise','Um novo começo','A maldição enfim perde sua força. Uma nova jornada pode começar.',8]]};
})();