/* V0.8.3 - bonus forms, original animated sprite drawings and reward journal. */
(()=>{
'use strict';
const C=window.PRINCE,M=window.PrinceMissions,A=window.PrinceArt;
const forms=[
 {id:'tatu',name:'Tatu de Pedra',owner:'prince',secret:true,unlockMedal:'seal3',unlockLabel:'Conquiste 3 selos de maestria.',jump:755,speed:228,impactScale:.84,stunScale:.75,accelScale:1,desc:'Casco resistente · 16% menos impacto e recuperação 25% mais rápida',title:'Guardião das muralhas',lore:'Sua armadura encantada protege contra os impactos mais fortes.',accent:'#dcb781'},
 {id:'coruja',name:'Coruja Lunar',owner:'prince',secret:true,unlockMedal:'gem27',unlockLabel:'Colete 27 fragmentos nas torres.',jump:800,speed:273,impactScale:1,fallGravity:.70,fallCapScale:.91,accelScale:1.10,desc:'Planagem · descida com gravidade 30% menor, sem voo livre',title:'Guardião do luar',lore:'As asas mágicas suavizam a descida e ajudam a alcançar plataformas laterais.',accent:'#a7d6ee'}
];
for(let a of forms)C.animals[a.id]={...a};
const byId=id=>forms.find(a=>a.id===id);
function medal(s,id){return M.achievements(s).find(m=>m.id===id);}
function unlocked(s,id){let a=byId(id);return !!a&&!!medal(s,a.unlockMedal)?.done;}
function eligible(s){return forms.filter(a=>unlocked(s,a.id));}
function rewardList(s){
 const skins=M.skinList.filter(k=>s.ownedSkins.includes(k.id)).map(k=>({id:'skin:'+k.id,kind:'skin',item:k.id,name:k.name,subtitle:'Capa exclusiva de conquista',desc:M.achievements(s).find(m=>m.id===k.mission)?.desc||'',accent:k.color}));
 return [...eligible(s).map(a=>({id:'form:'+a.id,kind:'form',item:a.id,name:a.name,subtitle:a.title,desc:a.desc,accent:a.accent})),...skins];
}
function normalize(s,oldVersion=13){
 let valid=new Set([...forms.map(a=>'form:'+a.id),...M.skinList.map(a=>'skin:'+a.id)]);
 let seen=Array.isArray(s.rewardSeen)?s.rewardSeen.filter(x=>typeof x==='string'&&valid.has(x)):[];
 if(oldVersion<13)for(const k of M.skinList)if(s.ownedSkins.includes(k.id))seen.push('skin:'+k.id);
 s.rewardSeen=[...new Set(seen)];
}
function pending(s){return rewardList(s).filter(r=>!s.rewardSeen.includes(r.id));}
function acknowledge(s,id){if(!rewardList(s).some(r=>r.id===id)||s.rewardSeen.includes(id))return false;s.rewardSeen.push(id);return true;}
function fallPhysics(id,vy,dt,g,cap){let a=C.animals[id]||{};return Math.min(cap*(a.fallCapScale||1),vy+g*(vy>=0?(a.fallGravity||1):1)*dt);}
function stunDuration(id,d){return d*(C.animals[id]?.stunScale||1);}
const cache=new Map();
const colorFor=skin=>C.skins.find(k=>k.id===skin)?.color||'#a56bb5';
function paint(c,id,n,skin){
 const col=colorFor(skin),walk=n>=4&&n<=7,air=n>=8&&n<=11,land=n===12||n===13,stun=n===15;
 const step=walk?Math.sin((n-4)*Math.PI/2):0,flap=air?Math.sin((n-8)*Math.PI*.72):0,bob=walk?Math.abs(step)*1.8:n===1?-.7:n===3?.5:0;
 const P=(d,fill,stroke='#32263b',lw=1.15)=>{let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p);}if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.lineJoin='round';c.lineCap='round';c.stroke(p);}};
 const E=(x,y,rx,ry,fill,stroke=null,lw=1)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}};
 const L=(x,y,X,Y,stroke,lw=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=stroke;c.lineWidth=lw;c.lineCap='round';c.stroke();};
 c.save();c.translate(0,bob);if(land||stun){c.translate(32,59);c.scale(land?1.12:1.04,land?.86:.94);c.translate(-32,-59);}
 E(32,59,23,3,'#18152647');
 if(id==='tatu'){
  // Shell, segmented tail and short legs, with readable dark silhouette at 64px.
  P('M17 45 Q3 43 4 51 Q5 57 15 54 L25 49Z','#9b8065');L(7,49,11,52,'#69523f');L(12,47,16,51,'#69523f');
  P('M17 48 Q14 53 '+(13+step*4)+' 58 L'+(23+step*4)+' 58 L27 50Z','#9f886f');
  P('M35 48 Q34 53 '+(34-step*4)+' 58 L'+(44-step*4)+' 58 L48 48Z','#bda183');
  P('M11 40 Q12 15 34 15 Q46 17 50 37 L50 48 Q31 58 15 49Z','#8d776b','#372f3c',1.6);
  P('M13 39 Q18 19 33 18 Q44 20 48 37 Q35 33 13 39Z','#c9b198','#554a48');
  for(let i=0;i<4;i++){let x=20+i*7;P('M'+x+' 21 Q'+(x-6)+' 34 '+(x-3)+' 49 L'+(x+1)+' 49 Q'+(x-2)+' 35 '+(x+4)+' 23Z',i%2?'#9f8676':'#b89d83','#645547',.7);}
  P('M17 37 Q26 38 34 35 L44 46 Q30 53 15 47Z',col,'#43334a');
  P('M17 38 Q27 40 34 36 L36 39 Q26 43 17 41Z','#f6d38f','#aa7950',.6);
  P('M35 32 Q35 23 41 21 Q47 22 50 32 L59 38 Q63 42 58 46 L44 47 Q38 45 36 40Z','#b49a7e','#3d3037',1.4);
  P('M40 28 37 16 Q37 10 42 13 L48 26 M48 25 49 15 Q53 10 55 16 L54 31','#c5ab93','#3d3037');
  P('M39 17 41 14 44 23 41 23Z','#b97484',null);P('M51 16 53 14 53 24 50 22Z','#bd7e89',null);
  P('M45 37 Q49 35 54 39 L60 42 Q57 46 47 45Z','#e6ccad',null);
  E(58,41,2.7,2.2,'#3b2c37');if(stun){L(43,34,47,38,'#392c34',1.5);L(47,34,43,38,'#392c34',1.5);}else if(n===14){L(43,36,47,36,'#392c34',1.5);}else{E(45.7,35.4,3.3,3.8,'#fff1cc','#574137',.6);E(46.5,35.8,1.9,2.3,'#302d36');E(47,34.7,.7,.8,'#fff8dc');}
  L(51,44,56,44,'#74554b',.8);
  P('M39 16 36 9 43 12 47 5 51 12 57 9 54 18Z','#dca451','#664c46',1.2);P('M39 15 54 15 54 18 39 18Z','#f4ca78','#8c5d3c',.6);E(47,13,1.8,1.8,'#b56c9b');
  E(35,40,2.5,2.5,'#f4cf85','#845c42',.7);
 }else{
  let wing=air?(flap*11):walk?step*3:0;
  P('M15 43 Q10 48 14 55 L23 49Z','#6e829f');
  P('M25 49 24 58 29 59 32 54 36 58 41 57 39 49Z','#b68e61','#59433d');
  L(25,58,21+step*2,58,'#e2b878',1.7);L(38,58,42-step*2,58,'#e2b878',1.7);
  P('M18 28 Q7 '+(27-wing)+' 3 '+(37-wing)+' Q6 '+(45-wing)+' 20 46Z','#829ab5','#354158',1.5);
  P('M47 29 Q56 '+(23-wing)+' 61 '+(34-wing)+' Q60 '+(44-wing)+' 45 48Z','#8ca6c0','#354158',1.5);
  for(let i=0;i<3;i++){L(8+i*3,35-wing,12+i*3,40-wing,'#bdcddd',.85);L(56-i*3,33-wing,52-i*3,40-wing,'#d0dce2',.85);}
  P('M17 35 Q14 52 32 56 Q49 52 48 35Z','#94b0c3','#36465b',1.4);
  P('M22 38 Q32 33 42 39 L45 51 Q32 57 19 50Z',col,'#46394f',1.2);
  P('M22 39 Q32 43 42 39 L42 42 Q32 46 22 42Z','#f7d48f','#996f4e',.7);E(32,43,2.6,2.6,'#f1ca83','#8a5b4e',.6);
  P('M14 25 12 10 Q21 9 26 16 Q32 12 38 16 Q46 9 52 11 L50 25 Q53 39 32 43 Q10 38 14 25Z','#a3bbcb','#384b5c',1.6);
  P('M16 22 Q21 13 31 23 Q40 13 48 22 Q52 34 40 38 Q34 39 32 35 Q26 39 22 38 Q12 34 16 22Z','#e2e6dc','#64798a',.8);
  if(stun){for(let x of [24,40]){L(x-3,26,x+3,32,'#3b4355',1.6);L(x+3,26,x-3,32,'#3b4355',1.6);}}else if(n===14){for(let x of [24,40])L(x-4,29,x+4,29,'#3b4355',1.6);}else{for(let x of [24,40]){E(x,28,6.2,7,'#e7b55e','#705744',.8);E(x+1,28,3,4,'#26394e');E(x+2,26.5,1.2,1.3,'#fff7de');}}
  P('M29 31 35 31 32 37Z','#cf9d57','#75513d',.8);
  P('M23 12 21 5 27 8 32 2 37 8 43 5 41 13Z','#d8b36c','#705946',1.1);P('M23 11H41V14H23Z','#f3d08b','#9c7950',.6);E(32,9,1.8,1.8,'#9c79cf');
 }
 c.restore();
}
function sprite(id,n,skin){
 const key=id+':'+n+':'+skin;if(cache.has(key))return cache.get(key);
 try{const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.scale(2,2);paint(c,id,n,skin);cache.set(key,cv);if(cache.size>160)cache.delete(cache.keys().next().value);return cv;}catch(_){return null;}
}
function frame(c,id,n,x,y,w,h,flip=false,skin='real'){
 const a=sprite(id,n,skin);if(!a)return false;c.save();c.imageSmoothingEnabled=true;if(flip){c.translate(x+w,y);c.scale(-1,1);c.drawImage(a,0,0,w,h);}else c.drawImage(a,x,y,w,h);c.restore();return true;
}
if(A){
 const old={frame:A.frame,hero:A.hero,portrait:A.portrait,portraitHtml:A.portraitHtml};
 A.frame=(c,id,n,x,y,w,h,flip=false,skin='real')=>byId(id)?frame(c,id,n,x,y,w,h,flip,skin):old.frame(c,id,n,x,y,w,h,flip,skin);
 A.hero=(c,id,skin,p,t,x,y,w,h,flip)=>{
  if(!byId(id))return old.hero(c,id,skin,p,t,x,y,w,h,flip);
  let n=p.stun>0?15:p.ground&&p.land>0?(p.land>.14?12:13):p.ground&&Math.abs(p.vx)>18?4+Math.floor(t*12)%4:p.ground?(p.idle>4&&(p.idle-4)%8<.6?14:Math.floor(p.idle*4)%4):p.launch>.16?8:p.vy<-300?9:p.vy<100?10:11;
  return frame(c,id,n,x,y,w,h,flip,skin);
 };
 A.portrait=(id,skin='real')=>byId(id)?sprite(id,0,skin)?.toDataURL('image/png')||null:old.portrait(id,skin);
 A.portraitHtml=(id,skin='real',klass='')=>byId(id)?'<img class="'+klass+'" src="'+(A.portrait(id,skin)||'')+'" alt="">':old.portraitHtml(id,skin,klass);
}
window.PrinceSecrets={forms,byId,unlocked,eligible,rewardList,normalize,pending,acknowledge,fallPhysics,stunDuration,paint};
})();
