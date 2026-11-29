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
function labels(){document.querySelectorAll('button[data-action="full"]').forEach(b=>b.textContent=label());document.querySelectorAll('button[data-action="install"]').forEach(b=>b.textContent=shortcutLabel());}
function fit(){let v=window.visualViewport,h=Math.floor(v?.height||window.innerHeight),w=Math.floor(v?.width||window.innerWidth);if(h>100&&w>100){document.documentElement.style.setProperty('--app-h',h+'px');document.documentElement.style.setProperty('--app-w',w+'px');}}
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
function validBackup(raw){if(typeof raw!=='string'||raw.length>120000)throw Error('Código inválido.');let box=JSON.parse(raw);if(box?.game!=='principe-encantado'||!box.save||typeof box.save!=='object'||Array.isArray(box.save))throw Error('Este código não pertence ao jogo.');let x=box.save;if(!Number.isInteger(x.version)||x.version<1||x.version>100||!Number.isFinite(x.coins)||x.coins<0||x.coins>1e9||!Array.isArray(x.bestGems)||!Array.isArray(x.bestTime)||x.bestGems.length>150||x.bestTime.length>150)throw Error('Progresso inválido.');let save={version:x.version,coins:Math.floor(x.coins),bestGems:x.bestGems.map(v=>Math.max(0,Math.min(3,Math.floor(Number(v)||0)))),bestTime:x.bestTime.map(v=>v===null?null:Number.isFinite(v)&&v>=0?v:null)};
 save.heartUpgrades=Math.max(0,Math.min(2,Math.floor(Number(x.heartUpgrades)||0)));
 for(let k of ['gemSpent','gemBonus','dailyDay','dailyStreak','miniMemoryDay','miniTreasureDay','miniMemoryBest','miniTreasureBest'])save[k]=Math.max(0,Math.min(k.endsWith('Day')?100000:k==='dailyStreak'?36500:k==='miniMemoryBest'?200:k==='miniTreasureBest'?1000:1000000,Math.floor(Number(x[k])||0)));
 if(x.streaks&&typeof x.streaks==='object'&&!Array.isArray(x.streaks)){let q=x.streaks,lim=(v,min,max)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.floor(Number(v)))):min;save.streaks={losses:Array.isArray(q.losses)?q.losses.slice(0,150).map(v=>lim(v,0,6)):[],chain:lim(q.chain,0,150),last:lim(q.last,-1,149),target:lim(q.target,-1,149),hearts:lim(q.hearts,0,2)};}
 if(Array.isArray(x.rewardSeen))save.rewardSeen=[...new Set(x.rewardSeen.filter(k=>typeof k==='string'&&/^(?:form:[a-z]{1,24}|skin:(?:[a-z]{1,24}:)?[a-z]{1,24})$/.test(k)))].slice(0,100);
 if(Array.isArray(x.missionPins))save.missionPins=x.missionPins.slice(0,150).map(k=>typeof k==='string'&&/^[A-Za-z]{1,24}$/.test(k)?k:'');
 if(Array.isArray(x.towerMissions))save.towerMissions=x.towerMissions.slice(0,150).map(r=>{let row={};for(let k of ['attempts','coins','bestCoins','guards','mages','archers','bosses','gems','bestGems','wins'])row[k]=Math.max(0,Math.min(1000000,Math.floor(Number(r?.[k])||0)));return row;});
 if(x.animalWardrobe&&typeof x.animalWardrobe==='object'&&!Array.isArray(x.animalWardrobe)){
  save.animalWardrobe={};for(const [id,v] of Object.entries(x.animalWardrobe).slice(0,12)){
   if(!/^[a-z]{1,24}$/.test(id)||!v||typeof v!=='object'||Array.isArray(v))continue;
   let owned=Array.isArray(v.owned)?[...new Set(v.owned.filter(k=>typeof k==='string'&&/^[a-z]{1,24}$/.test(k)))].slice(0,64):[];
   let skin=typeof v.skin==='string'&&owned.includes(v.skin)?v.skin:'real';
   let towerMissions=Array.isArray(v.towerMissions)?v.towerMissions.slice(0,150).map(row=>Object.fromEntries(['attempts','coins','bestCoins','guards','mages','archers','bosses','gems','bestGems','wins'].map(k=>[k,Math.max(0,Math.min(1000000,Math.floor(Number(row?.[k])||0)))]))):[];
   save.animalWardrobe[id]={owned,skin,towerMissions};
  }
 }
 for(let k of ['record','unlockedTower','lastTower'])save[k]=Math.max(0,Math.min(k==='record'?100:149,Math.floor(Number(x[k])||0)));
 for(let k of ['intro','sound','music','pad','narration','world1Complete','world2Complete','complete'])if(typeof x[k]==='boolean')save[k]=x[k];
 for(let k of ['animal','skin','voiceId'])if(typeof x[k]==='string')save[k]=x[k].slice(0,120);
 for(let k of ['ownedSkins','completedWorlds','seenChapters'])if(Array.isArray(x[k]))save[k]=x[k].filter(v=>typeof v==='string').slice(0,150).map(v=>v.slice(0,100));
 return save;}
function init(opts){options=opts;
 $('installClose').addEventListener('click',close);$('installNative').addEventListener('click',requestInstall);
 $('installShare').addEventListener('click',async()=>{try{await nav.share({title:'O Príncipe Encantado',url});}catch(_){}});
 $('installCopyLink').addEventListener('click',()=>copyText(url,$('installLinkField')));
 $('installFull').addEventListener('click',async()=>{close();if(!await native())open();});
 $('installExport').addEventListener('click',()=>copyText(JSON.stringify({game:'principe-encantado',save:options.getSave()}),$('installSaveField')));
 $('installImport').addEventListener('click',()=>{try{let x=validBackup($('installSaveField').value.trim());if(!window.confirm('Restaurar este progresso e substituir o salvamento deste dispositivo?'))return;window.localStorage.setItem(KEY,JSON.stringify(x));loc.reload();}catch(e){status('Não foi possível restaurar. '+(e.message||'Confira o código.'));}});
 window.addEventListener('keydown',e=>{if(!opened)return;if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){let items=[...$('installDialog').querySelectorAll('button:not([disabled]),textarea,input,summary')].filter(x=>x.getClientRects().length);if(items.length){let first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}e.stopImmediatePropagation();},true);
 fit();labels();if(nav.serviceWorker&&window.isSecureContext){try{nav.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});}catch(_){}}
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;labels();if(opened)describe();});
window.addEventListener('appinstalled',()=>{promptEvent=null;labels();if(opened){describe();status('Atalho criado. Abra o jogo pelo novo ícone.');}});
window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);document.addEventListener('fullscreenchange',()=>{fit();labels();});document.addEventListener('webkitfullscreenchange',()=>{fit();labels();});
window.PrinceInstall={init,open,close,full,label,shortcutLabel,standalone,validBackup,labels,get isOpen(){return opened;}};
})();
