/* 04.3 — shared presentation helpers; no save mutations. */
(()=>{
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pct=(n,d)=>Math.max(0,Math.min(100,d>0?Number(n||0)/d*100:0));
function meter(n,d,label){return '<div class="v11-meter"><div><span>'+esc(label)+'</span><b>'+esc(n)+'/'+esc(d)+'</b></div><div class="v11-track" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="'+Math.max(1,Number(d)||1)+'" aria-valuenow="'+Math.min(Math.max(0,Number(n)||0),Math.max(1,Number(d)||1))+'"><i style="width:'+pct(n,d)+'%"></i></div></div>';}
function section(title,body,note=''){return '<section class="v11-section"><h3>'+esc(title)+'</h3>'+(note?'<p class="v11-note">'+esc(note)+'</p>':'')+body+'</section>';}
function chip(text,kind='neutral'){return '<span class="v11-chip '+(['open','locked','neutral'].includes(kind)?kind:'neutral')+'">'+esc(text)+'</span>';}
function action(label,act,disabled=false){return '<button type="button" class="btn secondary v11-action" data-action="'+esc(act)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';}
function card({title,sub='',art='',action:act='',status='',kind='neutral',selected=false,disabled=false,extra=''}){return '<button type="button" class="ward-card v11-card '+(selected?'selected':'')+'" data-action="'+esc(act)+'" '+(disabled?'disabled':'')+'>'+art+'<b>'+esc(title)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+(status?chip(status,kind):'')+extra+'</button>';}
function chronicleName(k){return ({real:'Crônicas do Reino',aventureiro:'Além das Torres',dourado:'A Ordem da Coroa',lunar:'O Segredo da Lua'})[k]||'Crônica do traje legado';}
window.PrinceUI={esc,pct,meter,section,chip,action,card,chronicleName};
})();
