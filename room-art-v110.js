/* Art-only room banners. Load the three aligned layers together. */
(()=>{
'use strict';
const rooms=Object.freeze({profile:'profile',story:'cinema',wardrobe:'wardrobe',collection:'trophies',training:'training',infinite:'infinite',minigames:'games',daily:'daily',settings:'settings'});
const base=new URL('assets/v1.1/rooms/',document.currentScript?.src||document.baseURI);
const ui=new URL('assets/v1.1/ui/icons/',document.currentScript?.src||document.baseURI);
const pending=new Map(),layerOrder=['foreground','middle','background'];
function ready(url){
 if(pending.has(url))return pending.get(url);
 const promise=new Promise((resolve,reject)=>{
  const im=new Image();let settled=false;
  const finish=ok=>{if(settled)return;settled=true;clearTimeout(timer);im.onload=im.onerror=null;ok?resolve(url):reject(Error('Room layer unavailable: '+url));};
  const timer=setTimeout(()=>finish(false),12000);
  im.onload=()=>finish(im.naturalWidth===1280&&im.naturalHeight===720);
  im.onerror=()=>finish(false);
  im.src=url;
 });
 pending.set(url,promise);
 promise.catch(()=>{if(pending.get(url)===promise)pending.delete(url);});
 return promise;
}
function chromeIcon(button,key,size){
 const legacy=button?.querySelector('svg');if(!legacy||button.querySelector('.royal-chrome-icon'))return;
 const icon=new Image(size,size);icon.alt='';icon.setAttribute('aria-hidden','true');
 icon.className='royal-chrome-icon';icon.dataset.icon=key;
 icon.style.display='none';
 icon.addEventListener('load',()=>{if(button.isConnected&&icon.isConnected){legacy.remove();icon.style.display='';}},{once:true});
 icon.addEventListener('error',()=>icon.remove(),{once:true});
 button.append(icon);icon.src=new URL(key+'.svg',ui).href;
}
function mount(view,screen){
 chromeIcon(screen.querySelector('.page-back'),'back',22);
 if(view==='home')chromeIcon(screen.querySelector('.royal-wallet [data-action="settings"]'),'settings',23);
 const key=Object.hasOwn(rooms,view)?rooms[view]:null;
 if(!key||screen.querySelector('[data-room-scene]'))return;
 let banner=view==='profile'?screen.querySelector('.royal-profile-scene'):view==='story'?screen.querySelector('.royal-cinema-scene'):null;
 if(!banner){
  const anchor=screen.querySelector(':scope > .game-page > .page-header,:scope > .card > h2');if(!anchor)return;
  banner=document.createElement('div');banner.className='royal-room-scene';anchor.after(banner);
 }
 banner.dataset.roomScene=key;banner.dataset.sceneState='loading';
 banner.setAttribute('aria-hidden','true');
 banner.style.backgroundImage='none';
 const urls=layerOrder.map(layer=>new URL(key+'/'+layer+'.webp',base).href);
 const current=()=>banner.isConnected&&screen.contains(banner)&&banner.dataset.roomScene===key;
 Promise.all(urls.map(ready)).then(()=>{
  if(!current())return;
  banner.style.backgroundImage=urls.map(url=>'url("'+url+'")').join(',');
  banner.dataset.sceneState='ready';
 }).catch(()=>{
  if(!current())return;
  banner.dataset.sceneState='unavailable';banner.hidden=true;banner.style.display='none';
 });
}
window.PrinceRoomArt=Object.freeze({mount});
})();
