/* Art-only room banners: keep all UI behavior and hit targets untouched. */
(()=>{
'use strict';
const rooms=Object.freeze({wardrobe:'wardrobe',collection:'trophies',training:'training',infinite:'infinite',minigames:'games',daily:'daily',settings:'settings'});
const base=new URL('assets/v1.1/rooms/',document.currentScript?.src||document.baseURI);
const ui=new URL('assets/v1.1/ui/icons/',document.currentScript?.src||document.baseURI);
function chromeIcon(button,key,size){
 const legacy=button?.querySelector('svg');if(!legacy)return;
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
 if(!key)return;
 const anchor=screen.querySelector(':scope > .game-page > .page-header,:scope > .card > h2');
 if(!anchor)return;
 const banner=document.createElement('div');
 banner.className='royal-room-scene';
 banner.dataset.roomScene=key;
 banner.setAttribute('aria-hidden','true');
 banner.style.backgroundImage=['foreground','middle','background'].map(layer=>'url("'+new URL(key+'/'+layer+'.webp',base).href+'")').join(',');
 anchor.after(banner);
}
window.PrinceRoomArt=Object.freeze({mount});
})();
