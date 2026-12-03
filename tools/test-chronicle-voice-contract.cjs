const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const forms=['sapo','coelho','raposa','coruja','bruxa'],keys=['prologue','desert','forest','celestial','shadow'];
const worlds=forms.map((animal,index)=>({animal,index,id:'w'+index,film:keys[index],start:index*3,count:3}));
const towers=Array.from({length:15},(_,i)=>({worldIndex:(i/3)|0,stage:i%3}));
const audio=[];
class AudioFixture {
 constructor(){audio.push(this);this.currentTime=0;this.paused=true;this.readyState=4;this.src='';}
 play(){this.paused=false;return Promise.resolve();}
 pause(){this.paused=true;}
 addEventListener(){}
 load(){}
 removeAttribute(){}
}
const film={title:'Test fixture only',scenes:[['unused','Fixture','Not shipped',3]]};
const w={PRINCE:{worlds,towers,skins:['real','aventureiro','dourado','lunar'].map(id=>({id}))},PrinceCinema:{films:{prologue:film,bridge1:film}},Audio:AudioFixture};
const sandbox=vm.createContext({window:w,requestAnimationFrame:()=>0});
for(const f of ['progress-v110.js','wardrobe-v110.js','freeplay-v110.js','narrative-v110.js','cinema-v07.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),sandbox,{filename:f});
const [N,P,Q,F,K]=[w.PrinceNarrative,w.PrinceWardrobe,w.PrinceProgress,w.PrinceFreePlay,w.PrinceCinema];
const input={mode:'free',animal:'sapo',skin:'aventureiro',tower:0,event:'enter'},key='chronicle:sapo:aventureiro:0:enter';
const canonical=()=>N.resolve({...input,mode:'campaign',skin:'real'});
assert.equal(canonical(),'prologue');
assert.equal(N.resolve(input),null);
for(const bad of ['chronicle:sapo:real:0:enter','chronicle:coelho:aventureiro:0:enter','chronicle:sapo:aventureiro:1:enter','chronicle:sapo:aventureiro:0:win','chronicle/sapo/aventureiro/1-1/enter']){
 assert.equal(N.register('sapo','aventureiro',0,'enter',bad),false,bad);
}
assert(N.register('sapo','aventureiro',0,'enter',key));
assert.equal(N.resolve(input),null,'registry alone is not a playable film');
const audioSrc='assets/v1.1/chronicles/sapo/aventureiro/0-enter.wav';
let last=null,done=0;
function play(k,withVoice=true){K.play(k,{getContext:()=>({})},s=>{last=s;},()=>done++,withVoice);}
K.films[key]=film;assert.equal(N.resolve(input),key);
for(const difference of [{tower:1},{skin:'real'},{animal:'coelho'},{event:'win'}])assert.equal(N.resolve({...input,...difference}),null);
for(const voice of [null,{source:audioSrc,clips:[[0,1]]},{approved:true,source:'https://example.com/not-approved.wav',clips:[[0,1]]},{approved:true,source:audioSrc,clips:[[5,9]]},{approved:true,source:audioSrc,clips:[]} ]){
 K.films[key]={...film,voice};const requested=audio.length;play(key);
 assert.equal(audio.length,requested);assert.equal(last.voiceState,'captions');
}
K.films[key]={...film,voice:{approved:true,source:audioSrc,clips:[[.1,1.7]]}};
play(key);assert.equal(audio.at(-1).src,audioSrc);assert.equal(last.voiceState,'loading');
assert(K.pause());assert(audio.at(-1).paused);K.finish();assert.equal(done,1);
const loadCount=audio.length;play(key,false);assert.equal(audio.length,loadCount);assert.equal(last.voiceState,'off');
play('prologue');assert.equal(audio.at(-1).src,K.narrationSource);assert.equal(K.narrationSource,'assets/v1.1/cinema/narration-pt-br.mp3');assert(fs.statSync(path.join(root,K.narrationSource)).size>500000);
const locked={animal:'sapo',skin:'real',bestTime:Array(15).fill(null),completedWorlds:[]};P.normalize(locked);N.normalize(locked);
assert(!Q.done(locked));assert(!F.valid(locked,'sapo','aventureiro'));assert(!N.library(locked,'sapo','aventureiro').open);assert.equal(N.library(locked,'sapo','aventureiro').films.length,0);
const finish={animal:'sapo',skin:'real',bestTime:Array(15).fill(60),completedWorlds:worlds.map(x=>x.id)};P.normalize(finish);N.normalize(finish);
assert(Q.done(finish));assert(!N.library(finish,'sapo','aventureiro').open);
assert.equal(P.refresh(finish)[0].skin,'aventureiro');assert(F.valid(finish,'sapo','aventureiro'));
assert(N.library(finish,'sapo','aventureiro').open);assert.equal(N.library(finish,'sapo','aventureiro').films.length,1);
console.log('PASS exact story ownership, closed archive schema, audio clip selection, captions-only missing/unapproved/mismatched tracks, separated canonical voice. No alternate audio in the game.');
