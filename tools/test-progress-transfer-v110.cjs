'use strict';
// Runs the production backup UI handlers and record importer under an isolated DOM/storage seam.
// npx playwright is not required. Native clipboard, installation and touch still require device QA.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=(f)=>fs.readFileSync(path.join(root,f),'utf8');
const key='principe-encantado-v1', infinite='principe-infinite-v1';
const clone=x=>JSON.parse(JSON.stringify(x));
const own={owned:['real','lunar'],equipped:'lunar',wins:[0,1,2]};
const source={
 version:16,coins:4874,record:82,heartUpgrades:2,gemSpent:1000,gemBonus:1739,
 bestGems:[3,2,3,1,0],bestTime:[12,20,37,41,null],lastTower:4,unlockedTower:4,
 intro:true,sound:false,music:true,pad:true,narration:false,world1Complete:true,
 animal:'coelho',skin:'lunar',voiceId:'pt-original',ownedSkins:['real','lunar'],
 completedWorlds:['castle'],seenChapters:['intro','desert'],
 formWardrobe:{sapo:own,coelho:own},freePlay:{'sapo:lunar':{wins:[1,2],last:2}},
 cinemaV110:{seen:['intro','bridge0'],revealSeen:false},
 infiniteMilestones:{sapo:[100,250,500,1000]},
 challengeEconomy:{day:20801,week:2971,dailyClaim:true,weeklyClaim:false,dailyWin:true,weeklyTowers:['sapo:0'],mastery:['sapo:1']},
 royalProfile:{name:'Aventureira',title:'Guardião do Castelo'},
};
const old={version:15,coins:51,bestGems:[1],bestTime:[22],lastTower:1};
const records={height:1234,coins:34,legacy:{height:98,coins:7,runs:0},byForm:{
 sapo:{height:1234,coins:34,runs:9},coelho:{height:912,coins:23,runs:4},
}};
const oldRecords={height:31,coins:6,legacy:{height:31,coins:6,runs:0},byForm:{}};

function harness(save, rec, accept=true, userAgent=''){
 const map=new Map(),fields=new Map(),events=new Map(); const st={
  getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),
  removeItem:k=>map.delete(k)
 };
 if(save) st.setItem(key,JSON.stringify(save));
 if(rec) st.setItem(infinite,JSON.stringify(rec));
 const state={reloads:0,confirms:0,copy:null};
 const el=(id)=>{if(!fields.has(id))fields.set(id,{id,textContent:'',hidden:false,value:'',style:{},focus(){},select(){},addEventListener(e,f){this[e]=f;}});return fields.get(id);};
 const loc={href:'https://example.test/',origin:'https://example.test',pathname:'/',search:'',reload(){state.reloads++;}};
 const document={getElementById:el,querySelectorAll:()=>[],addEventListener(){},documentElement:{style:{setProperty(){}}},execCommand:()=>false};
 const window={URL,innerWidth:390,innerHeight:844,location:loc,document,navigator:{userAgent,clipboard:{writeText:async s=>{state.copy=s;}}},localStorage:st,addEventListener:(k,v)=>events.set(k,v),matchMedia:()=>({matches:false}),innerWidth:390,innerHeight:844,confirm(){state.confirms++;return accept;}};
 window.window=window;
 const ctx=vm.createContext({window,document,location:loc,navigator:window.navigator,localStorage:st,matchMedia:window.matchMedia,innerWidth:390,innerHeight:844,setTimeout,clearTimeout});
 vm.runInContext(read('infinite-v095.js'),ctx);
 vm.runInContext(read('install-v071.js'),ctx);
 window.PrinceInstall.init({getSave:()=>save});
 return {st,el,state,window,events};
}
(async()=>{
 const origin=harness(source,records);
 await origin.el('installExport').click();
 const payload=origin.el('installSaveField').value;
 const decoded=JSON.parse(payload);
 assert.equal(origin.state.copy,payload);
 assert.deepEqual(decoded.save,source);
 assert.deepEqual(decoded.infinite.byForm.sapo,records.byForm.sapo);

 const target=harness(old,oldRecords);
 target.el('installSaveField').value=payload;
 target.el('installImport').click();
 assert.equal(target.state.confirms,1);
 assert.equal(target.state.reloads,1);
 assert.equal(target.st.getItem(key+'-before-import'),JSON.stringify(old));
 assert.equal(target.st.getItem(infinite+'-before-import'),JSON.stringify(oldRecords));
 const restored=JSON.parse(target.st.getItem(key));
 for(const k of ['coins','bestGems','bestTime','heartUpgrades','gemSpent','gemBonus','lastTower','unlockedTower','animal','skin','formWardrobe','freePlay','cinemaV110','infiniteMilestones','challengeEconomy','royalProfile'])
  assert.deepEqual(restored[k],source[k],k);
 // Simulate the documented boot boundary by calling the same record-import API
 // with the exact payload just written by the production handler.
 assert(target.window.PrinceInfinite.importRecords(restored.transferInfinite));
 const first=target.st.getItem(infinite);
 assert(target.window.PrinceInfinite.importRecords(restored.transferInfinite));
 assert.equal(target.st.getItem(infinite),first,'reimport must not add records or runs');
 assert.equal(target.window.PrinceInfinite.reward(restored,'sapo',1000),0);
 assert.equal(restored.gemBonus,source.gemBonus);
 assert.equal(target.window.PrinceInfinite.record('sapo').runs,9);
 assert.equal(target.window.PrinceInfinite.record('coelho').height,912);
 assert.equal(target.window.PrinceInfinite.legacy().height,98);
 assert.equal(target.window.PrinceInfinite.ranking()[0].id,'sapo');

 const cancelled=harness(old,oldRecords,false);
 cancelled.el('installSaveField').value=payload;
 cancelled.el('installImport').click();
 assert.equal(cancelled.state.confirms,1);
 assert.equal(cancelled.state.reloads,0);
 assert.equal(cancelled.st.getItem(key),JSON.stringify(old));
 assert.equal(cancelled.st.getItem(infinite),JSON.stringify(oldRecords));
 assert.equal(cancelled.st.getItem(key+'-before-import'),null);

 for(const bad of ['{', JSON.stringify({game:'another-game',save:source}),JSON.stringify({game:'principe-encantado',save:{...source,coins:-1}}),' '.repeat(250001)+'x']){
  const n=harness(old,oldRecords);
  n.el('installSaveField').value=bad;
  n.el('installImport').click();
  assert.equal(n.state.confirms,0);
  assert.equal(n.state.reloads,0);
  assert.equal(n.st.getItem(key),JSON.stringify(old));
  assert.equal(n.st.getItem(infinite),JSON.stringify(oldRecords));
  assert.match(n.el('installStatus').textContent,/Não foi possível restaurar/);
 }

 const android=harness(old,oldRecords,true,'Mozilla/5.0 (Linux; Android 13) Chrome/130');
 android.window.PrinceInstall.open();
 assert.equal(android.el('installNative').hidden,true);
 assert.match(android.el('installInstructions').innerHTML,/três pontos/);
 let prevented=0, prompts=0;
 android.events.get('beforeinstallprompt')({
   preventDefault(){prevented++;},
   async prompt(){prompts++;},
   userChoice:Promise.resolve({outcome:'accepted'}),
 });
 assert.equal(prevented,1);
 assert.equal(android.el('installNative').hidden,false,'late install prompt must show without reopening');
 await android.el('installNative').click();
 assert.equal(prompts,1);
 assert.match(android.el('installStatus').textContent,/Solicitação aceita/);
 assert.equal(android.el('installNative').hidden,true,'used prompt must be cleared');
 const ios=harness(old,oldRecords,true,'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Safari/605');
 ios.window.PrinceInstall.open();
 assert.match(ios.el('installInstructions').innerHTML,/Adicionar à Tela de Início/);
 assert.equal(ios.el('installNative').hidden,true);
 console.log('Instalação: evento Android atrasado, um uso do prompt e instruções iOS OK.');
 console.log('Transferência V1.1: exportação, campos preservados, backup anterior, recordes idempotentes, cancelamento e 4 entradas inválidas OK.');
})().catch(e=>{console.error(e);process.exitCode=1;});
