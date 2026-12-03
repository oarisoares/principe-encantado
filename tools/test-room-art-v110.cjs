// Room-art contract tests; no browser, image pixel or save testing.
const fs=require('node:fs'),path=require('node:path');
async function exercise(source,manifest,index){
 const checks=[];const test=(name,ok)=>{if(!ok)throw Error(name);checks.push(name)};
 const expected={profile:'profile',story:'cinema',wardrobe:'wardrobe',collection:'trophies',training:'training',infinite:'infinite',minigames:'games',daily:'daily',settings:'settings'};
 test('nine rooms',manifest.rooms.length===9&&Object.values(expected).every(id=>manifest.rooms.some(r=>r.id===id)));
 test('27 registered 1280x720 layers',manifest.rooms.every(r=>r.layers.length===3&&['foreground','middle','background'].every(n=>r.layers.some(l=>l.file===r.id+'/'+n+'.webp'&&l.width===1280&&l.height===720))));
 test('nine actual view call sites',Object.keys(expected).every(v=>index.includes("show('"+v+"'")));
 test('map preserved',index.includes("show('map'")&&index.includes('id="worldViewport"'));
 test('mount before action bindings',index.includes('window.PrinceRoomArt?.mount(name,screen); screen.scrollTop=0; screen.querySelectorAll'));
 function setup(){
  const requests=[],timers=new Map();let seq=0;
  class El{
   constructor(cls=''){this.className=cls;this.children=[];this.style={};this.dataset={};this.attrs={};this.isConnected=true;this.listeners={};this.hidden=false;}
   append(...items){for(const item of items){this.children.push(item);item.parent=this;item.isConnected=this.isConnected;}}
   after(item){this.parent.children.splice(this.parent.children.indexOf(this)+1,0,item);item.parent=this.parent;item.isConnected=this.isConnected;}
   remove(){this.isConnected=false;if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);for(const c of [...this.children])c.remove();}
   contains(item){return item===this||this.children.some(x=>x.contains(item));}
   setAttribute(k,v){this.attrs[k]=v;}
   addEventListener(k,f){(this.listeners[k]??=[]).push(f);}
   querySelector(s){const match=e=>s==='[data-room-scene]'?!!e.dataset.roomScene:s==='svg'?e.className==='svg':s.startsWith(':scope')?e.className==='anchor':s.includes('settings')&&s.includes('data-action')?e.className==='settings-button':s.startsWith('.')?e.className.split(' ').includes(s.slice(1)):false;const rec=e=>e.children.find(match)||e.children.map(rec).find(Boolean);return rec(this)||null;}
  }
  class Im extends El{
   constructor(){super();this.naturalWidth=0;this.naturalHeight=0;}
   set src(v){this.url=v;requests.push(this);}
   settle(ok=true,w=1280,h=720){this.naturalWidth=w;this.naturalHeight=h;if(ok)this.onload?.();else this.onerror?.();for(const f of this.listeners[ok?'load':'error']||[])f();}
  }
  const mockURL=class {constructor(rel,base){const b=String(base);this.href=b.slice(0,b.lastIndexOf('/')+1)+rel;}toString(){return this.href;}};
  const window={},document={currentScript:{src:'https://example.test/principe-encantado/room-art-v110.js?v=110r3'},baseURI:'https://example.test/principe-encantado/',createElement:()=>new El()};
  new Function('window','document','Image','URL','setTimeout','clearTimeout',source)(window,document,Im,typeof URL==='undefined'?mockURL:URL,f=>{timers.set(++seq,f);return seq},id=>timers.delete(id));
  const screen=(view,withIcon=false)=>{const root=new El(),main=new El('game-page'),anchor=new El('anchor');root.append(main);main.append(anchor);if(view==='profile'||view==='story')main.append(new El(view==='profile'?'royal-profile-scene':'royal-cinema-scene'));const btn=new El('action');btn.dataset.action='home';main.append(btn);if(withIcon){const back=new El('page-back');back.append(new El('svg'));anchor.append(back);}return {root,main,btn};};
  return {screen,mount:(v,r)=>window.PrinceRoomArt.mount(v,r),flush:async()=>{for(let i=0;i<15;i++)await Promise.resolve()},requests,layers:()=>requests.filter(i=>i.url.endsWith('.webp')),timers};
 }
 const e=setup();
 for(const [view,id] of Object.entries(expected)){
  const {root,main,btn}=e.screen(view),count=e.layers().length;e.mount(view,root);
  const banner=root.querySelector('[data-room-scene]'),images=e.layers().slice(count);
  test(view+' exact slot',banner?.dataset.roomScene===id&&banner.attrs['aria-hidden']==='true'&&images.length===3);
  test(view+' initially no partial image',banner.style.backgroundImage==='none'&&banner.dataset.sceneState==='loading');
  test(view+' project-relative URLs',images.map(x=>x.url).join('|')===['foreground','middle','background'].map(n=>'https://example.test/principe-encantado/assets/v1.1/rooms/'+id+'/'+n+'.webp').join('|'));
  images[2].settle();images[0].settle();await e.flush();test(view+' partial load not displayed',banner.style.backgroundImage==='none');
  images[1].settle();await e.flush();test(view+' correct composite order',banner.dataset.sceneState==='ready'&&banner.style.backgroundImage===images.map(i=>'url("'+i.url+'")').join(','));
  const size=main.children.length;e.mount(view,root);await e.flush();test(view+' idempotent and navigation intact',main.children.length===size&&main.contains(btn)&&btn.dataset.action==='home'&&e.layers().length===count+3);
  root.remove();
 }
 for(const view of ['map','home','film','pause','phaseDetail','skinPreview','mini','unknown']){
  const {root}=e.screen(view),n=e.layers().length;e.mount(view,root);await e.flush();test(view+' unaffected',!root.querySelector('[data-room-scene]')&&e.layers().length===n);
 }
 const fresh=e.screen('profile');const n=e.layers().length;e.mount('profile',fresh.root);await e.flush();test('revisit uses loaded resources',e.layers().length===n&&fresh.root.querySelector('[data-room-scene]').dataset.sceneState==='ready');
 const f=setup(),one=f.screen('story');f.mount('story',one.root);const a=f.layers();a[0].settle();a[2].settle();a[1].settle(false);await f.flush();const banner=one.root.querySelector('[data-room-scene]');test('missing layer leaves menu usable',banner.hidden&&banner.style.display==='none'&&one.main.contains(one.btn));one.root.remove();const two=f.screen('story');f.mount('story',two.root);test('failed layer retried',f.layers().length===4);f.layers()[3].settle();await f.flush();test('retry restores stack',two.root.querySelector('[data-room-scene]').dataset.sceneState==='ready');
 const stale=setup(),old=stale.screen('training');stale.mount('training',old.root);const oldBanner=old.root.querySelector('[data-room-scene]');old.root.remove();const next=stale.screen('daily');stale.mount('daily',next.root);stale.layers().slice(0,3).forEach(i=>i.settle());await stale.flush();test('no stale art on detached view',oldBanner.style.backgroundImage==='none'&&next.root.querySelector('[data-room-scene]').dataset.sceneState==='loading');stale.layers().slice(3).forEach(i=>i.settle());await stale.flush();test('current view loads normally',next.root.querySelector('[data-room-scene]').dataset.sceneState==='ready');
 const slow=setup(),sl=slow.screen('settings');slow.mount('settings',sl.root);for(const timer of [...slow.timers.values()])timer();await slow.flush();test('timeout removes stalled decoration',sl.root.querySelector('[data-room-scene]').hidden);
 const wrong=setup(),wr=wrong.screen('daily');wrong.mount('daily',wr.root);wrong.layers().forEach((im,i)=>im.settle(true,i===1?640:1280,720));await wrong.flush();test('wrong dimensions rejected',wr.root.querySelector('[data-room-scene]').hidden);
 const icon=setup(),ic=icon.screen('wardrobe',true);icon.mount('wardrobe',ic.root);icon.mount('wardrobe',ic.root);const icons=icon.requests.filter(x=>x.url.endsWith('.svg'));test('no duplicate back icon',icons.length===1&&ic.root.querySelector('.page-back').querySelector('svg')!=null);icons[0].settle(false);test('icon failure keeps legacy svg',ic.root.querySelector('.page-back').querySelector('svg')!=null&&!ic.root.querySelector('.page-back').querySelector('.royal-chrome-icon'));
 const good=setup(),g=good.screen('wardrobe',true);good.mount('wardrobe',g.root);good.requests.find(x=>x.url.endsWith('.svg')).settle();test('icon success preserves button',g.root.querySelector('.page-back')!=null&&!g.root.querySelector('.page-back').querySelector('svg')&&g.root.querySelector('.page-back').querySelector('.royal-chrome-icon')?.style.display==='');
 return {checks:checks.length,status:'pass',scope:'simulated DOM and image events; no pixel or device validation'};
}
(async()=>{const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));const read=f=>fs.readFileSync(path.join(root,f),'utf8');console.log(JSON.stringify(await exercise(read('room-art-v110.js'),JSON.parse(read('assets/v1.1/rooms/manifest.json')),read('index.html')),null,2))})().catch(e=>{console.error(e);process.exitCode=1});
