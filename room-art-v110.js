/* Art-only room banners: keep all UI behavior and hit targets untouched. */
(()=>{
'use strict';
const rooms=Object.freeze({wardrobe:'wardrobe',collection:'trophies',training:'training',infinite:'infinite',minigames:'games',daily:'daily',settings:'settings'});
const base=new URL('assets/v1.1/rooms/',document.currentScript?.src||document.baseURI);
function mount(view,screen){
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
