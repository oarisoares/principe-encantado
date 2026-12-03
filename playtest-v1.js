/* Optional local playtest journal. No network transmission or player-save writes. */
(() => {
'use strict';
const KEY='principe-playtest-v1', BUILD='playtest-r1', MAX=1500, DAYS=21*86400000;
const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const fresh=()=>({enabled:false,declined:false,id:uid(),events:[],discarded:0});
const read=()=>{try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&Array.isArray(d.events)&&typeof d.id==='string')return d;}catch(_){}return fresh();};
let data=read(), session=null, current=null, offered=false, issueCount=0;
const num=(v,max)=>Math.min(max,Math.max(0,Math.floor(Number(v)||0)));
function write(d){try{localStorage.setItem(KEY,JSON.stringify(d));data=d;return true;}catch(_){return false;}}
function event(type,detail={}){
 const d=read();if(!d.enabled||!session)return false;
 const now=Date.now(),all=d.events.filter(e=>e.at>=now-DAYS);
 all.push({type,at:now,session,build:BUILD,...detail});
 const discard=Math.max(0,all.length-MAX);
 return write({...d,discarded:(d.discarded||0)+d.events.length+1-all.length+discard,events:all.slice(-MAX)});
}
function startSession(){if(session)return;session=uid();event('session',{layout:matchMedia('(max-width:600px)').matches?'compact':'wide',pointer:matchMedia('(pointer:coarse)').matches?'touch':'mouse'});}
function stats(s){return {seconds:num(s?.seconds,86400),progress:num(s?.record,100),height:num(s?.height,10000000),deaths:num(s?.heartsLost,10000),coins:num(s?.coins,1000000),gems:num(s?.gems,1000)};}
function context(){const g=window.PrinceGame,t=g?.tower,s=g?.stats?.();if(!t||!s)return {};return {
 mode:t.infinite?'infinite':t.training?'training':s.custom?'custom':(document.getElementById('overlay')?.dataset.playtestMode==='free'?'free':'story'),
 world:num(t.worldIndex,100),stage:num(t.stage,100),form:['sapo','coelho','raposa','coruja','bruxa'].includes(s.animal)?s.animal:'other'
};}
function finish(result,s){if(!current)return;const a=current;current=null;event('end',{...a,result,...stats(s)});}
function begin(ctx,s){if(!read().enabled)return;startSession();finish('restart',s);current={...ctx,attempt:uid()};event('start',current);}
function checkpoint(){if(!current)return;const s=window.PrinceGame?.stats?.();if(s)event('checkpoint',{...current,...stats(s)});}
function noteError(kind){
 if(++issueCount>12||!read().enabled)return;
 startSession();event('error',{kind,...(current||{})});
}
window.addEventListener('error',e=>{if(e.error||e.message)noteError('script');else if(['IMG','SCRIPT','VIDEO','AUDIO'].includes(e.target?.tagName))noteError('asset:'+e.target.tagName.toLowerCase());},true);
window.addEventListener('unhandledrejection',()=>noteError('promise'));
window.addEventListener('pagehide',checkpoint);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')checkpoint();});
setInterval(()=>{if(document.visibilityState==='visible'&&window.PrinceGame?.mode==='playing')checkpoint();},30000);
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue===null){data=fresh();session=null;current=null;}});
const buttons=(label,click)=>{const b=document.createElement('button');b.type='button';b.className='btn secondary';b.textContent=label;b.addEventListener('click',click);return b;};
let dialog, opener;
function panel(prompt=false){
 if(dialog?.open)return;
 data=read();opener=document.activeElement;
 if(!dialog){
  dialog=document.createElement('dialog');
  dialog.setAttribute('aria-labelledby','playtest-title');
  dialog.style.cssText='width:min(92vw,370px);max-height:88dvh;overflow:auto;border:1px solid #9d7953;border-radius:14px;background:#211930;color:#fff1d0;padding:20px;font:15px/1.5 system-ui;z-index:20';
  dialog.addEventListener('close',()=>opener?.focus?.());
  document.body.append(dialog);
 }
 render(prompt);dialog.showModal();dialog.querySelector('button')?.focus();
}
function render(prompt=false){
 data=read();dialog.replaceChildren();
 const label=document.createElement('h2');label.id='playtest-title';label.textContent='Ajude a testar o jogo';
 const desc=document.createElement('p');desc.textContent='Se você ativar o registro, o jogo guarda fases, tentativas, tempo e erros técnicos neste navegador por até 21 dias. Não pede nome ou e-mail e não envia nada sozinho.';
 const status=document.createElement('p');status.setAttribute('role','status');status.textContent=data.enabled?'Registro ativado. Você escolhe quando compartilhar.':'Registro desativado.';
 dialog.append(label,desc,status);
 const actions=document.createElement('div');actions.className='actions';
 actions.append(buttons(prompt?'Agora não':'Fechar',()=>{if(prompt)write({...read(),declined:true});dialog.close();}));
 if(!data.enabled)actions.append(buttons('Ativar registro de teste',()=>{if(!write({...read(),enabled:true,declined:false})){status.textContent='O navegador não permitiu salvar o registro.';return;}issueCount=0;session=null;startSession();render();}));
 else{
  const field=document.createElement('textarea');field.rows=3;field.maxLength=500;field.placeholder='O que aconteceu e em qual fase?';field.setAttribute('aria-label','Relato de bug');field.style.cssText='width:100%;font:inherit;box-sizing:border-box';
  const tip=document.createElement('small');tip.textContent='Opcional. Não inclua nomes, contatos ou dados pessoais.';
  actions.append(tip,field,buttons('Guardar relato',()=>{const message=field.value.trim();if(!message){status.textContent='Escreva o que aconteceu.';return;}if(event('report',{...context(),message})){field.value='';status.textContent='Relato guardado. Envie junto com seu relatório.';}else status.textContent='Não foi possível guardar este relato.';}),buttons('Compartilhar relatório com Ari',async()=>{
   checkpoint();const d=read();d.events=d.events.filter(e=>e.at>=Date.now()-DAYS);if(!d.enabled||!d.events.length){status.textContent='Ainda não há dados para compartilhar.';return;}
   const file=new File([JSON.stringify({schema:'principe-playtest/1',tester:d.id,discarded:d.discarded,events:d.events})],'principe-teste-'+d.id.slice(0,8)+'.json',{type:'application/json'});
   if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'Teste do Príncipe Encantado'});status.textContent='Confira se o arquivo foi enviado ao Ari.';return;}catch(e){if(e?.name==='AbortError')return;}}
   const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
   status.textContent='Relatório baixado. Envie o arquivo ao Ari pela conversa do teste.';
  }),buttons('Desativar e apagar meus dados de teste',()=>{
   if(!window.confirm('Apagar o relatório de teste deste navegador? Seu save do jogo não será alterado.'))return;
   if(!write({...fresh(),declined:true})){status.textContent='Não foi possível apagar o relatório.';return;}session=null;current=null;render();
  }));
 }
 dialog.append(actions);
}
function offer(){
 const d=read();
 if(d.enabled)startSession();
 if(!offered&&!d.enabled&&!d.declined&&new URLSearchParams(location.search).get('teste')==='1'){
  offered=true;
  setTimeout(()=>{if(!document.hidden&&!read().enabled)panel(true);},6000);
 }
}
window.PrincePlaytest={panel,offer,begin,finish,checkpoint,context};
})();