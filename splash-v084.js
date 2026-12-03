/* V0.8.4 - five-second, unskippable opening. One play per loaded document. */
(()=>{
'use strict';
const DURATION=5000;
let shown=false,active=false;
function addScene(splash){
 const picture=document.createElement('picture'), source=document.createElement('source'), img=document.createElement('img');
 picture.className='splash-scene-picture';picture.setAttribute('aria-hidden','true');
 source.media='(orientation: portrait)';source.srcset='assets/v1.1/splash/portrait.webp';
 img.alt='';img.decoding='async';img.fetchPriority='high';
 picture.append(source,img);
 splash.insertBefore(picture,splash.querySelector('.splash-vignette'));
 let choice=false, timer=0;
 function reveal(painted){
  if(choice)return;
  choice=true;clearTimeout(timer);
  splash.classList.remove('scene-selecting');
  if(painted)splash.classList.add('scene-painted');
  else picture.remove();
 }
 splash.classList.add('scene-selecting');
 timer=setTimeout(()=>reveal(false),420);
 img.src='assets/v1.1/splash/desktop.webp';
 img.decode().then(()=>reveal(!!img.naturalWidth),()=>reveal(false));
}
function play(){
 if(shown)return false;
 shown=true;
 const shell=document.querySelector('.shell');
 if(!shell)return false;
 const splash=document.createElement('section');
 splash.id='princeSplash';splash.className='prince-splash';
 splash.setAttribute('role','status');splash.setAttribute('aria-label','Abertura de O Príncipe Encantado, cinco segundos');
 splash.innerHTML='<svg class="splash-landscape" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="psSky" x2="0" y2="1"><stop stop-color="#14162e"/><stop offset=".57" stop-color="#5e4366"/><stop offset="1" stop-color="#ba826f"/></linearGradient><radialGradient id="psMoon"><stop stop-color="#f8d8a0" stop-opacity=".53"/><stop offset="1" stop-color="#e7b9a0" stop-opacity="0"/></radialGradient><linearGradient id="psCastle" x2="0" y2="1"><stop stop-color="#302b4c"/><stop offset="1" stop-color="#11172b"/></linearGradient></defs><rect width="1440" height="900" fill="url(#psSky)"/><circle cx="720" cy="295" r="260" fill="url(#psMoon)"/><circle cx="720" cy="295" r="77" fill="#f0cda3" opacity=".9"/><g fill="#ffe8b8" opacity=".75"><circle cx="580" cy="130" r="2"/><circle cx="868" cy="119" r="2"/><circle cx="755" cy="69" r="1.4"/><circle cx="453" cy="221" r="1.5"/><circle cx="1041" cy="217" r="2"/><circle cx="354" cy="116" r="2"/><circle cx="1122" cy="100" r="1.5"/><circle cx="662" cy="174" r="1.4"/></g><path d="M0 507 107 443 212 487 357 358 488 455 620 408 760 490 903 386 1005 431 1171 348 1325 469 1440 413V900H0Z" fill="#544562"/><path d="M0 597 197 484 342 556 483 494 650 565 827 501 989 549 1150 469 1325 548 1440 507V900H0Z" fill="#38394f"/><g class="splash-castle" fill="url(#psCastle)" stroke="#302d49" stroke-width="2"><path d="M462 693V470H491V435H512V470H536V435H557V470H585V693Z"/><path d="M855 693V470H883V435H905V470H929V435H951V470H978V693Z"/><path d="M562 693V542H608V498H632V542H666V693ZM774 693V542H808V498H832V542H878V693Z"/><path d="M656 693V358H675V325H695V358H712V325H732V358H750V325H770V358H789V693Z"/><path d="M700 693V596Q720 557 740 596V693Z" fill="#0e1427"/><path d="M481 435 524 363 568 435ZM871 435 918 363 962 435ZM666 325 723 226 779 325Z" fill="#3f3150" stroke="#e0a47a" stroke-opacity=".3"/><path d="M724 226V174L779 191 724 205" fill="#b8687c" stroke="#e5b18b"/><g fill="#e9bd80" stroke="none" opacity=".82"><path d="M516 497q8-14 16 0v25h-16ZM908 497q8-14 16 0v25h-16ZM712 392q10-16 20 0v30h-20ZM712 473q10-16 20 0v30h-20Z"/></g></g><path d="M0 650Q240 580 435 668T800 711Q1140 613 1440 658V900H0Z" fill="#1c2539"/><path d="M0 740Q250 630 500 744T940 746Q1250 665 1440 725V900H0Z" fill="#10192b"/><g fill="#101728"><path d="M0 900V596L45 560 100 610 57 618 113 677 62 665 132 745 75 731 141 820 74 802 90 900ZM1440 900V590L1396 554 1346 603 1384 618 1327 677 1381 665 1310 747 1362 735 1290 819 1363 801 1349 900Z"/></g></svg><div class="splash-vignette"></div><div class="splash-studio"><span class="splash-astra-symbol">✦</span><strong>ASTRA GAMES</strong><small>APRESENTA</small></div><div class="splash-title"><div class="splash-emblem"><svg viewBox="0 0 120 100" aria-hidden="true"><defs><linearGradient id="psGold" x2=".85" y2="1"><stop stop-color="#fff3bc"/><stop offset=".48" stop-color="#e9ba69"/><stop offset="1" stop-color="#a96d3e"/></linearGradient></defs><circle cx="60" cy="51" r="44" fill="none" stroke="#e8bf7d" stroke-opacity=".35"/><circle cx="60" cy="51" r="37" fill="none" stroke="#ebcc91" stroke-opacity=".23"/><path d="M26 67 19 36 43 49 60 23 77 49 101 36 94 67Z" fill="url(#psGold)" stroke="#fff0b3" stroke-width="2" stroke-linejoin="round"/><path d="M26 67H94V76H26Z" fill="#c78d48" stroke="#f1cf86" stroke-width="1.5"/><path d="M60 49 68 60 60 70 52 60Z" fill="#b86a98" stroke="#ffe4a3"/><circle cx="19" cy="33" r="4" fill="#f8df9b"/><circle cx="60" cy="20" r="4" fill="#f8df9b"/><circle cx="101" cy="33" r="4" fill="#f8df9b"/></svg></div><h1>O Príncipe<br>Encantado</h1><div class="splash-divider"><span></span>✦<span></span></div><p>A JORNADA DAS TORRES</p></div><div class="splash-particles" aria-hidden="true">'+Array.from({length:22},(_,i)=>'<i style="--x:'+((i*37+11)%100)+'%;--y:'+((i*53+19)%100)+'%;--delay:'+((i%7)*.18)+'s;--size:'+(2+i%4)+'px"></i>').join('')+'</div><div class="splash-tail">ASTRA GAMES</div>';
 const oldInert=shell.inert,oldAria=shell.getAttribute('aria-hidden');
 shell.inert=true;shell.setAttribute('aria-hidden','true');
 function block(e){e.preventDefault();e.stopImmediatePropagation();}
 window.addEventListener('keydown',block,true);window.addEventListener('keyup',block,true);
 addScene(splash);
 document.body.appendChild(splash);active=true;
 setTimeout(()=>{
  if(!active)return;active=false;
  splash.remove();shell.inert=oldInert;if(oldAria===null)shell.removeAttribute('aria-hidden');else shell.setAttribute('aria-hidden',oldAria);
  window.removeEventListener('keydown',block,true);window.removeEventListener('keyup',block,true);
 },DURATION);
 return true;
}
window.PrinceSplash={play,DURATION,get active(){return active;}};
})();
