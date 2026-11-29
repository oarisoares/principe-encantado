/* V0.8.0: local daily rewards, gem economy and two independent minigames. */
(()=>{
'use strict';
const C=window.PRINCE,MAX=1000000;
const int=(v,max=MAX)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));
const EXTRA_SKINS=[{id:'rubi',name:'Rubi imperial',gemCost:4,color:'#d95769'},{id:'esmeralda',name:'Esmeralda',gemCost:6,color:'#43c99a'},{id:'lunar',name:'Luar de prata',gemCost:8,color:'#b6d2f5'},{id:'solar',name:'Chama solar',gemCost:10,color:'#fba74e'},{id:'nebulosa',name:'Nebulosa real',gemCost:12,color:'#d48df0'}];
const REWARDS=[{coins:15,gems:0},{coins:20,gems:0},{coins:25,gems:1},{coins:30,gems:0},{coins:35,gems:0},{coins:40,gems:1},{coins:60,gems:2}];
const GAMES={memory:{name:'Memória das runas',coins:30,desc:'Encontre os seis pares de símbolos encantados.'},treasure:{name:'Caça ao tesouro',coins:25,desc:'Capture 12 moedas em 20 segundos e evite as maldições.'}};
function normalize(s){
 s.gemSpent=int(s.gemSpent);s.gemBonus=int(s.gemBonus);s.dailyDay=int(s.dailyDay,100000);s.dailyStreak=int(s.dailyStreak,36500);
 s.miniMemoryDay=int(s.miniMemoryDay,100000);s.miniTreasureDay=int(s.miniTreasureDay,100000);s.miniMemoryBest=int(s.miniMemoryBest,200);s.miniTreasureBest=int(s.miniTreasureBest,1000);
}
function day(date=new Date()){return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);}
function fragments(s){return (Array.isArray(s.bestGems)?s.bestGems:[]).reduce((n,v)=>n+int(v,3),0);}
function gemBalance(s){return Math.max(0,fragments(s)+int(s.gemBonus)-int(s.gemSpent));}
function daily(s,d=day()){
 let last=int(s.dailyDay,100000),streak=int(s.dailyStreak,36500),claimed=last>=d;
 let next=claimed?Math.max(1,streak):last===d-1?streak+1:1;
 let slot=(next-1)%7;
 return {claimed,streak:claimed?streak:last===d-1?streak:0,slot,next,reward:REWARDS[slot],day:d};
}
function claim(s,d=day()){const q=daily(s,d);if(q.claimed)return null;s.dailyDay=d;s.dailyStreak=q.next;s.coins=int(s.coins)+q.reward.coins;s.gemBonus=int(s.gemBonus)+q.reward.gems;return q.reward;}
function canBuy(s,k){return !!k&&(s.ownedSkins.includes(k.id)||(!k.mission&&(k.gemCost!=null?gemBalance(s)>=k.gemCost:Number.isFinite(k.cost)&&s.coins>=k.cost)));}
function equip(s,k){if(!canBuy(s,k))return false;if(!s.ownedSkins.includes(k.id)){if(k.gemCost!=null)s.gemSpent=int(s.gemSpent)+k.gemCost;else s.coins-=k.cost;s.ownedSkins.push(k.id);}s.skin=k.id;return true;}
function gameReward(s,key,score,won,d=day()){
 if(!GAMES[key]||!Number.isFinite(score)||score<0)return 0;
 const memory=key==='memory',best=memory?'miniMemoryBest':'miniTreasureBest',last=memory?'miniMemoryDay':'miniTreasureDay';
 score=int(score,1000);
 if(memory){if(won&&score>=6&&(!s[best]||score<s[best]))s[best]=score;}else s[best]=Math.max(int(s[best]),score);
 if(!won||int(s[last],100000)>=d)return 0;
 s[last]=d;s.coins=int(s.coins)+GAMES[key].coins;return GAMES[key].coins;
}
function shuffled(values,random=Math.random){let a=values.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function memoryBoard(random=Math.random){return shuffled([0,0,1,1,2,2,3,3,4,4,5,5],random);}
function newMemory(random=Math.random){return {board:memoryBoard(random),revealed:[],matched:[],moves:0,locked:false,done:false};}
function flip(m,i){
 if(m.done||m.locked||!Number.isInteger(i)||i<0||i>=12||m.revealed.includes(i)||m.matched.includes(i))return 'ignored';
 m.revealed.push(i);if(m.revealed.length===1)return 'first';m.moves++;
 let [a,b]=m.revealed;
 if(m.board[a]===m.board[b]){m.matched.push(a,b);m.revealed=[];if(m.matched.length===12){m.done=true;return 'win';}return 'match';}
 m.locked=true;return 'miss';
}
function clearMiss(m){m.revealed=[];m.locked=false;}
function newTreasure(random=Math.random){return {score:0,target:Math.floor(random()*9),trap:-1,elapsed:0,movedAt:0,done:false};}
function moveTarget(t,random=Math.random){let prev=t.target,n=1+Math.floor(random()*8);t.target=(prev+n)%9;t.trap=(t.target+1+Math.floor(random()*8))%9;t.movedAt=t.elapsed;}
function hitTreasure(t,i,random=Math.random){
 if(t.done||!Number.isInteger(i)||i<0||i>8)return 'ignored';
 if(i===t.target){t.score++;moveTarget(t,random);return 'coin';}
 if(i===t.trap){t.score=Math.max(0,t.score-1);moveTarget(t,random);return 'trap';}
 return 'empty';
}
let active=null;
function stop(){if(!active)return;active.cancelled=true;if(active.timer)clearInterval(active.timer);if(active.wait)clearTimeout(active.wait);active=null;}
function mount(key,root,done){
 stop();if(!GAMES[key]||!root)return;
 const session={key,cancelled:false,timer:null,wait:null};active=session;
 const finish=(score,won)=>{if(active!==session||session.cancelled)return;stop();done(score,won);};
 const $=selector=>root.querySelector(selector);
 if(key==='memory'){
  const m=newMemory(),symbols=['♛','✦','☾','❋','◆','☀'],names=['Coroa','Estrela','Lua','Flor','Gema','Sol'];
  root.innerHTML='<div class="mini-status"><span id="miniMoves">0 jogadas</span><span id="miniPairs">0/6 pares</span></div><div class="mini-grid memory-grid">'+m.board.map((_,i)=>'<button class="mini-tile" type="button" data-cell="'+i+'" aria-label="Carta '+(i+1)+'">?</button>').join('')+'</div><p class="mini-feedback" id="miniFeedback" aria-live="polite">Vire duas cartas.</p>';
  const cells=[...root.querySelectorAll('[data-cell]')];
  function paint(){
   for(let i=0;i<12;i++){let shown=m.matched.includes(i)||m.revealed.includes(i),b=cells[i];b.textContent=shown?symbols[m.board[i]]:'?';b.classList.toggle('flipped',shown);b.classList.toggle('matched',m.matched.includes(i));b.setAttribute('aria-label',shown?names[m.board[i]]:'Carta '+(i+1));b.disabled=m.matched.includes(i)||m.locked;}
   $('#miniMoves').textContent=m.moves+' jogadas';$('#miniPairs').textContent=(m.matched.length/2)+'/6 pares';
  }
  cells.forEach((b,i)=>b.addEventListener('click',()=>{if(active!==session)return;let result=flip(m,i);if(result==='ignored')return;paint();if(result==='win'){finish(m.moves,true);return;}if(result==='miss'){$('#miniFeedback').textContent='Não foi dessa vez!';session.wait=setTimeout(()=>{if(active!==session)return;clearMiss(m);paint();$('#miniFeedback').textContent='Tente outro par.';},650);}else $('#miniFeedback').textContent=result==='match'?'Par encontrado!':'Escolha outra carta.';}));
  paint();
 }else{
  const t=newTreasure();moveTarget(t);let last=performance.now();
  root.innerHTML='<div class="mini-status"><span id="miniScore">0 moedas</span><span id="miniClock">20 s</span></div><div class="mini-meter"><span id="miniFill"></span></div><div class="mini-grid treasure-grid">'+Array.from({length:9},(_,i)=>'<button class="mini-tile" type="button" data-cell="'+i+'" aria-label="Espaço '+(i+1)+'">·</button>').join('')+'</div><p class="mini-feedback" id="miniFeedback" aria-live="polite">Toque nas moedas; evite a magia roxa.</p>';
  const cells=[...root.querySelectorAll('[data-cell]')];
  function paint(){for(let i=0;i<9;i++){let b=cells[i];b.textContent=i===t.target?'●':i===t.trap?'✷':'·';b.classList.toggle('coin-target',i===t.target);b.classList.toggle('magic-target',i===t.trap);b.setAttribute('aria-label',i===t.target?'Moeda':i===t.trap?'Maldição':'Espaço vazio '+(i+1));}$('#miniScore').textContent=t.score+' / 12 moedas';$('#miniClock').textContent=Math.max(0,Math.ceil(20-t.elapsed))+' s';$('#miniFill').style.width=Math.max(0,100*(1-t.elapsed/20))+'%';}
  cells.forEach((b,i)=>b.addEventListener('click',()=>{if(active!==session||document.hidden)return;let result=hitTreasure(t,i);if(result==='coin')$('#miniFeedback').textContent='Boa! Continue.';else if(result==='trap')$('#miniFeedback').textContent='Maldição! −1 moeda.';paint();}));
  session.timer=setInterval(()=>{if(active!==session)return;let now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;if(document.hidden)return;t.elapsed+=dt;if(t.elapsed>=20){t.done=true;finish(t.score,t.score>=12);return;}if(t.elapsed-t.movedAt>Math.max(.65,1.1-t.elapsed*.02))moveTarget(t);paint();},80);
  paint();
 }
}
for(const skin of EXTRA_SKINS)if(!C.skins.some(k=>k.id===skin.id))C.skins.push(skin);
window.PrinceExtras={normalize,day,fragments,gemBalance,daily,claim,canBuy,equip,gameReward,REWARDS,GAMES,EXTRA_SKINS,memoryBoard,newMemory,flip,clearMiss,newTreasure,moveTarget,hitTreasure,mount,stop};
})();
