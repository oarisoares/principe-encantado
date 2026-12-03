/* 04.3 — shared presentation helpers; no save mutations. */
(()=>{
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pct=(n,d)=>Math.max(0,Math.min(100,d>0?Number(n||0)/d*100:0));
function meter(n,d,label){return '<div class="v11-meter"><div><span>'+esc(label)+'</span><b>'+esc(n)+'/'+esc(d)+'</b></div><div class="v11-track" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="'+Math.max(1,Number(d)||1)+'" aria-valuenow="'+Math.min(Math.max(0,Number(n)||0),Math.max(1,Number(d)||1))+'"><i style="width:'+pct(n,d)+'%"></i></div></div>';}
// States describe what the existing game rules returned; this module does not change them.
function section(title,body,note=''){return '<section class="v11-section"><h3 class="v11-section-title">'+esc(title)+'</h3>'+(note?'<p class="v11-note">'+esc(note)+'</p>':'')+body+'</section>';}
const states={active:'check',open:'star',locked:'lock',empty:'chest',neutral:''};
function stateIcon(kind,size=16){const name=states[kind];return name?icon(name,size,'','v11-state-icon'):'';}
function chip(text,kind='neutral'){kind=Object.hasOwn(states,kind)?kind:'neutral';return '<span class="v11-chip '+kind+'">'+stateIcon(kind)+'<span>'+esc(text)+'</span></span>';}
function notice(title,detail,kind='neutral',role=''){kind=Object.hasOwn(states,kind)?kind:'neutral';return '<div class="v11-notice '+kind+'"'+(role==='status'?' role="status" tabindex="-1"':'')+'>'+stateIcon(kind,23)+'<div><b>'+esc(title)+'</b>'+(detail?'<p>'+esc(detail)+'</p>':'')+'</div></div>';}
function action(label,act,disabled=false,icon=''){return '<button type="button" class="btn secondary v11-action" data-action="'+esc(act)+'" '+(disabled?'disabled':'')+'>'+icon+'<span>'+esc(label)+'</span></button>';}
function card({title,sub='',art='',action:act='',status='',kind='neutral',selected=false,disabled=false,extra=''}){
 const state=selected?'active':kind==='open'?'open':kind==='locked'||disabled?'locked':'neutral';
 return '<button type="button" class="ward-card v11-card '+(selected?'selected':'')+'" data-state="'+state+'" data-action="'+esc(act)+'" '+(disabled?'disabled':'')+'>'+
 (art?'<span class="v11-portrait-frame" aria-hidden="true">'+art+'</span>':'')+
 '<b>'+esc(title)+'</b>'+ (sub?'<small>'+esc(sub)+'</small>':'')+(status?chip(status,state):'')+extra+'</button>';
}
function inventorySummary(acquired,total){
 const heading=acquired>1?'Trajes no guarda-roupa':'Sem trajes extras';
 const detail=acquired>0?acquired+' de '+total+' trajes desta forma disponíveis no guarda-roupa.':'Nenhum traje adquirido para esta forma.';
 return notice(heading,detail,acquired>1?'open':'empty');
}
function chronicleName(k){return ({real:'Crônicas do Reino',aventureiro:'Além das Torres',dourado:'A Ordem da Coroa',lunar:'O Segredo da Lua'})[k]||'Crônica do traje legado';}
const officialIcons=new Set('back book bow calendar check chest clock coin crown dice flag fullscreen gem heart heart-empty help lock magic map mute pause paw play seal settings shield shop sound star sword tower trophy'.split(' '));
const menuActionIcons={play:'play',map:'map',freeMap:'map','ward:characters':'paw',infinite:'tower',story:'book',profile:'crown',collection:'trophy',challenges:'flag',training:'shield',daily:'calendar',minigames:'dice',truth:'book'};
function icon(kind,size,fallback='',extra=''){
 if(!officialIcons.has(kind)||!Number.isInteger(size)||size<12||size>64)return fallback;
 const legacy=fallback?fallback.replace('class="game-icon"','class="v11-icon-fallback"'):'';
 return '<span aria-hidden="true" class="game-icon v11-kit-icon '+extra+'" style="width:'+size+'px;height:'+size+'px">'+legacy+'<img src="assets/v1.1/ui/icons/'+kind+'.svg" alt="" width="'+size+'" height="'+size+'" decoding="async"></span>';
}
function mountIcons(root){
 for(const img of root.querySelectorAll('.v11-kit-icon > img')){
  const show=()=>{if(img.naturalWidth>0)img.parentElement?.classList.add('ready')};
  if(img.complete)show();else img.addEventListener('load',show,{once:true});
 }
}
function quickIcon(action){return icon(menuActionIcons[action],20,'','v11-quick-icon');}
window.PrinceUI={esc,pct,meter,section,chip,notice,inventorySummary,action,card,chronicleName,icon,mountIcons,quickIcon};
})();
