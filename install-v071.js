/* V0.7.1: browser-aware web app and local progress transfer. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),nav=window.navigator,loc=window.location,KEY='principe-encantado-v1',url=new window.URL('./',loc.href).href;
const ua=nav.userAgent||'',ios=/iPhone|iPad|iPod/i.test(ua)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1),android=/Android/i.test(ua),mobile=ios||android||nav.userAgentData?.mobile===true;
let promptEvent=null,opened=false,previousFocus=null,options=null,installing=false;
const standalone=()=>!!nav.standalone||!!window.matchMedia?.('(display-mode: standalone)')?.matches||!!window.matchMedia?.('(display-mode: fullscreen)')?.matches;
const fullElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
const nativeFull=()=>!ios&&(typeof document.documentElement.requestFullscreen==='function'&&document.fullscreenEnabled!==false||typeof document.documentElement.webkitRequestFullscreen==='function'&&document.webkitFullscreenEnabled!==false);
function label(){return mobile?(standalone()?'Atalho e progresso':'Criar atalho'):(nativeFull()?(fullElement()?'Sair da tela cheia':'Tela cheia'):'Criar atalho');}
function shortcutLabel(){return standalone()?'Atalho e progresso':'Criar atalho';}
function labels(){document.querySelectorAll('button[data-action="full"]').forEach(b=>b.textContent=label());document.querySelectorAll('button.shortcut-link[data-action="install"]').forEach(b=>b.textContent=shortcutLabel());}
function fit(){
 const v=window.visualViewport,w=Math.floor(window.innerWidth),layoutH=Math.floor(window.innerHeight);
 // On rotation WebKit can report the previous visual viewport for one resize callback.
 // A valid same-width viewport may still be shorter when the browser UI or keyboard is visible.
 const matches=v?.height>100&&Math.abs(v.width-w)<3&&Math.abs((v.scale||1)-1)<.03;
 const h=Math.floor(matches?Math.min(layoutH,v.height):layoutH);
 if(h>100&&w>100){document.documentElement.style.setProperty('--view-h',h+'px');document.documentElement.style.setProperty('--view-w',w+'px');}
}
let viewportFrame=0;
function refit(){fit();if(!viewportFrame)viewportFrame=window.requestAnimationFrame(()=>{viewportFrame=0;fit();});}
function status(t){$('installStatus').textContent=t;}
function describe(){let installed=standalone(),msg=$('installInstructions');$('installNative').hidden=!promptEvent||installed;$('installNative').disabled=installing;$('installShare').hidden=!nav.share||installed;
 $('installTitle').textContent=installed?'Seu jogo instalado':'Crie um atalho para jogar';
 if(installed){msg.innerHTML='<p>O jogo já está aberto como aplicativo. Você pode voltar a ele pelo ícone na tela inicial ou no menu de aplicativos.</p>';}
 else if(ios){msg.innerHTML='<ol><li>Abra o jogo no <b>Safari</b>. Se estiver no ChatGPT, toque na bússola no canto inferior direito ou copie o endereço abaixo.</li><li>Toque em <b>Compartilhar</b> (quadrado com seta para cima).</li><li>Selecione <b>Adicionar à Tela de Início</b>. Ative <b>Abrir como App da Web</b>, se aparecer, e confirme em <b>Adicionar</b>.</li></ol><p>A confirmação precisa ser feita no iPhone.</p>';}
 else if(promptEvent){msg.innerHTML='<p>Toque em <b>Instalar jogo</b> e confirme a instalação no navegador. Depois abra pelo novo ícone.</p>';}
 else if(android){msg.innerHTML='<ol><li>Abra o jogo no <b>Chrome</b>, fora de visualizadores internos de outros aplicativos.</li><li>Toque nos três pontos do navegador.</li><li>Escolha <b>Instalar e criar atalho</b>, <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>, conforme aparecer.</li></ol>';}
 else{msg.innerHTML='<p><b>Chrome:</b> Menu → Transmitir, salvar e compartilhar → Instalar esta página como um app.</p><p><b>Edge:</b> Menu → Mais ferramentas → Aplicativos → Instalar este site como um aplicativo.</p><p><b>Safari no Mac:</b> Arquivo → Adicionar ao Dock, quando disponível.</p><p>Em outros navegadores, salve nos favoritos ou crie um atalho normal. Você também pode jogar em tela cheia.</p>';}
 $('installFull').hidden=!nativeFull()||installed;
}
function open(){if(opened)return;options?.beforeOpen?.();previousFocus=document.activeElement;opened=true;describe();status('');$('installDialog').hidden=false;$('screen').inert=true;$('installClose').focus({preventScroll:true});}
function close(){if(!opened)return;opened=false;$('installDialog').hidden=true;$('screen').inert=false;previousFocus?.focus?.({preventScroll:true});}
async function native(){try{if(fullElement()){let exit=document.exitFullscreen||document.webkitExitFullscreen;if(!exit)return false;await exit.call(document);return true;}if(nativeFull()){let el=document.documentElement,fn=el.requestFullscreen||el.webkitRequestFullscreen;await fn.call(el);return true;}}catch(_){}return false;}
async function full(){if(mobile||!nativeFull()){open();return;}if(!await native())open();}
async function requestInstall(){let p=promptEvent;if(!p||installing)return;installing=true;$('installNative').disabled=true;try{await p.prompt();let result=await p.userChoice;status(result?.outcome==='accepted'?'Solicitação aceita. Abra pelo ícone depois da instalação.':'Instalação cancelada. Você pode tentar pelo menu do navegador.');}catch(_){status('Use a opção de instalação do navegador.');}finally{if(promptEvent===p)promptEvent=null;installing=false;describe();labels();}}
async function copyText(text,field){field.value=text;field.hidden=false;field.focus();field.select();try{if(nav.clipboard?.writeText){await nav.clipboard.writeText(text);status('Copiado!');return true;}}catch(_){}try{if(document.execCommand('copy')){status('Copiado!');return true;}}catch(_){}status('O texto está selecionado. Use a opção Copiar do aparelho.');return false;}
function validBackup(raw){if(typeof raw!=='string'||raw.length>250000)throw Error('Código inválido.');let box=JSON.parse(raw);if(box?.game!=='principe-encantado'||!box.save||typeof box.save!=='object'||Array.isArray(box.save))throw Error('Este código não pertence ao jogo.');let x=box.save;if(!Number.isInteger(x.version)||x.version<1||x.version>100||!Number.isFinite(x.coins)||x.coins<0||x.coins>1e9||!Array.isArray(x.bestGems)||!Array.isArray(x.bestTime)||x.bestGems.length>150||x.bestTime.length>150)throw Error('Progresso inválido.');let save={version:x.version,coins:Math.floor(x.coins),bestGems:x.bestGems.map(v=>Math.max(0,Math.min(3,Math.floor(Number(v)||0)))),bestTime:x.bestTime.map(v=>v===null?null:Number.isFinite(v)&&v>=0?v:null)};
 save.heartUpgrades=Math.max(0,Math.min(2,Math.floor(Number(x.heartUpgrades)||0)));
 for(let k of ['gemSpent','gemBonus','dailyDay','dailyStreak','miniMemoryDay','miniTreasureDay','miniMemoryBest','miniTreasureBest'])save[k]=Math.max(0,Math.min(k.endsWith('Day')?100000:k==='dailyStreak'?36500:k==='miniMemoryBest'?200:k==='miniTreasureBest'?1000:1000000,Math.floor(Number(x[k])||0)));
 if(x.streaks&&typeof x.streaks==='object'&&!Array.isArray(x.streaks)){let q=x.streaks,lim=(v,min,max)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.floor(Number(v)))):min;save.streaks={losses:Array.isArray(q.losses)?q.losses.slice(0,150).map(v=>lim(v,0,6)):[],chain:lim(q.chain,0,150),last:lim(q.last,-1,149),target:lim(q.target,-1,149),hearts:lim(q.hearts,0,2)};}
 if(Array.isArray(x.rewardSeen))save.rewardSeen=[...new Set(x.rewardSeen.filter(k=>typeof k==='string'&&/^(form|skin):[a-z]{1,24}$/.test(k)))].slice(0,100);
 if(Array.isArray(x.missionPins))save.missionPins=x.missionPins.slice(0,150).map(k=>typeof k==='string'&&/^[A-Za-z]{1,24}$/.test(k)?k:'');
 if(Array.isArray(x.towerMissions))save.towerMissions=x.towerMissions.slice(0,150).map(r=>{let row={};for(let k of ['attempts','coins','bestCoins','guards','mages','archers','bosses','gems','bestGems','wins'])row[k]=Math.max(0,Math.min(1000000,Math.floor(Number(r?.[k])||0)));return row;});
 for(let k of ['record','unlockedTower','lastTower'])save[k]=Math.max(0,Math.min(k==='record'?100:149,Math.floor(Number(x[k])||0)));
 for(let k of ['intro','sound','music','pad','narration','world1Complete','world2Complete','complete'])if(typeof x[k]==='boolean')save[k]=x[k];
 for(let k of ['animal','skin','voiceId'])if(typeof x[k]==='string')save[k]=x[k].slice(0,120);
 for(let k of ['ownedSkins','completedWorlds','seenChapters'])if(Array.isArray(x[k]))save[k]=x[k].filter(v=>typeof v==='string').slice(0,150).map(v=>v.slice(0,100));
 const forms=['sapo','coelho','raposa','coruja','bruxa'], ids=v=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&/^[a-z]{1,24}$/.test(k)))].slice(0,40):[],wins=v=>Array.isArray(v)?[...new Set(v.filter(i=>Number.isInteger(i)&&i>=0&&i<150))]:[],num=v=>Math.max(0,Math.min(1e9,Math.floor(Number(v)||0)));
 if(x.formWardrobe&&typeof x.formWardrobe==='object'){save.formWardrobe={};for(const id of forms){let r=x.formWardrobe[id];if(r&&typeof r==='object')save.formWardrobe[id]={owned:ids(r.owned),equipped:typeof r.equipped==='string'?r.equipped.slice(0,24):'real',wins:wins(r.wins)};}}
 if(x.freePlay&&typeof x.freePlay==='object'){save.freePlay={};for(const [k,r] of Object.entries(x.freePlay).slice(0,200)){const [id,skin,...rest]=k.split(':');if(forms.includes(id)&&/^[a-z]{1,24}$/.test(skin)&&!rest.length&&r&&typeof r==='object')save.freePlay[k]={wins:wins(r.wins),last:Number.isInteger(r.last)&&r.last>=0&&r.last<150?r.last:0};}}
 if(x.formStats&&typeof x.formStats==='object'){save.formStats={};for(const id of forms){const rows=x.formStats[id]?.towers;if(Array.isArray(rows))save.formStats[id]={towers:rows.slice(0,150).map(r=>{let o={};for(const k of ['attempts','wins','losses','coins','gems','guards','mages','archers','bosses','heartsLost'])o[k]=num(r?.[k]);o.bestTime=r?.bestTime!=null&&Number.isFinite(r.bestTime)?num(r.bestTime):null;o.bestGems=Math.min(3,num(r?.bestGems));o.noHeartLoss=r?.noHeartLoss===true&&o.wins>0;return o;})};}}
 if(x.cinemaV110&&typeof x.cinemaV110==='object'){const r=x.cinemaV110;save.cinemaV110={seen:Array.isArray(r.seen)?[...new Set(r.seen.filter(k=>typeof k==='string'&&k.length<=120))].slice(0,1000):[],revealSeen:r.revealSeen===true};}
 if(x.infiniteMilestones&&typeof x.infiniteMilestones==='object'){save.infiniteMilestones={};for(const id of forms){const v=x.infiniteMilestones[id];if(Array.isArray(v))save.infiniteMilestones[id]=[...new Set(v.filter(n=>[100,250,500,1000,2000,4000,8000].includes(n)))];}}
 if(x.challengeEconomy&&typeof x.challengeEconomy==='object'){const r=x.challengeEconomy,keys=v=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&/^(sapo|coelho|raposa|coruja|bruxa):([0-9]|1[0-4])$/.test(k)))].slice(0,75):[];save.challengeEconomy={day:num(r.day),week:num(r.week),dailyClaim:r.dailyClaim===true,weeklyClaim:r.weeklyClaim===true,dailyWin:r.dailyWin===true,weeklyTowers:keys(r.weeklyTowers),mastery:keys(r.mastery)};}
 if(x.royalProfile&&typeof x.royalProfile==='object')save.royalProfile={name:typeof x.royalProfile.name==='string'?x.royalProfile.name.slice(0,32):'Herói do Reino',title:typeof x.royalProfile.title==='string'?x.royalProfile.title.slice(0,80):''};
 if(box.infinite&&typeof box.infinite==='object'){const clean=r=>({height:num(r?.height),coins:num(r?.coins),runs:num(r?.runs)}),v=box.infinite;save.transferInfinite={height:num(v.height),coins:num(v.coins),legacy:clean(v.legacy||(!v.byForm?v:{})),byForm:Object.fromEntries(forms.map(id=>[id,clean(v.byForm?.[id])]))};}
 return save;}
function init(opts){options=opts;
 $('installClose').addEventListener('click',close);$('installNative').addEventListener('click',requestInstall);
 $('installShare').addEventListener('click',async()=>{try{await nav.share({title:'O Príncipe Encantado',url});}catch(_){}});
 $('installCopyLink').addEventListener('click',()=>copyText(url,$('installLinkField')));
 $('installFull').addEventListener('click',async()=>{close();if(!await native())open();});
 $('installExport').addEventListener('click',()=>copyText(JSON.stringify({game:'principe-encantado',save:options.getSave(),infinite:window.PrinceInfinite?.exportRecords?.()}),$('installSaveField')));
 $('installImport').addEventListener('click',()=>{try{let x=validBackup($('installSaveField').value.trim());if(!window.confirm('Restaurar este progresso e substituir o salvamento deste dispositivo?'))return;const old=window.localStorage.getItem(KEY);if(old)window.localStorage.setItem(KEY+'-before-import',old);const oldInfinite=window.localStorage.getItem('principe-infinite-v1');if(oldInfinite)window.localStorage.setItem('principe-infinite-v1-before-import',oldInfinite);window.localStorage.setItem(KEY,JSON.stringify(x));loc.reload();}catch(e){status('Não foi possível restaurar. '+(e.message||'Confira o código.'));}});
 window.addEventListener('keydown',e=>{if(!opened)return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){let items=[...$('installDialog').querySelectorAll('button:not([disabled]),textarea,input,summary')].filter(x=>x.getClientRects().length);if(items.length){let first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}e.stopImmediatePropagation();},true);
 fit();labels();if(nav.serviceWorker&&window.isSecureContext){try{nav.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});}catch(_){}}
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;labels();if(opened)describe();});
window.addEventListener('appinstalled',()=>{promptEvent=null;labels();if(opened){describe();status('Atalho criado. Abra o jogo pelo novo ícone.');}});
window.addEventListener('resize',refit);window.visualViewport?.addEventListener('resize',refit);document.addEventListener('fullscreenchange',()=>{refit();labels();});document.addEventListener('webkitfullscreenchange',()=>{refit();labels();});
window.PrinceInstall={init,open,close,full,label,shortcutLabel,standalone,validBackup,labels,get isOpen(){return opened;}};
})();
