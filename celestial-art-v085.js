/* Celestial procedural environment, platform sprites and chapter placeholders. */
(()=>{
'use strict';
const A=window.PrinceArt,C=window.PRINCE,cin=window.PRINCE_CINEMA_ART;
const oldBackground=A.background,oldTile=A.tile,oldIcon=A.icon;
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#151936"/><stop offset="1" stop-color="#6d83b2"/></linearGradient></defs><rect width="640" height="360" fill="url(#s)"/><circle cx="470" cy="75" r="47" fill="#e8eaff"/><path d="M0 245Q80 180 160 245T320 245T480 245T640 245V360H0Z" fill="#8294bb"/><path d="M210 240L180 180H235V104L260 71 285 104V164H315V69L340 30 365 69V164H395V104L420 71 445 104V180H470L440 240Z" fill="#42456d" stroke="#b9c8e6" stroke-width="3"/><path d="M0 290Q120 225 240 290T480 290T640 290V360H0Z" fill="#a9b8d0"/></svg>';
cin['cover/celestial']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
A.background=function(c,b,stage,cam,t,W,H,theme){
 if(b!=='celestial')return oldBackground.apply(this,arguments);
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,['#161b3a','#111731','#242044'][stage]||'#161b3a');g.addColorStop(1,'#788cb3');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();for(let i=0;i<44;i++){const x=(i*127+31)%W,y=((i*173-cam*.12)%H+H)%H;c.globalAlpha=.25+.3*Math.abs(Math.sin(t*.7+i));c.fillStyle='#f2edff';c.fillRect(x,y,i%9===0?2:1,2);}
 c.globalAlpha=1;c.fillStyle='#e6eaff';c.beginPath();c.arc(W*.76,H*.16,27,0,Math.PI*2);c.fill();
 for(let layer=0;layer<3;layer++){c.globalAlpha=.12+layer*.05;c.fillStyle=['#b4bddd','#ccd6ed','#e3eaff'][layer];for(let j=0;j<6;j++){const x=((j*103+t*(2+layer))%(W+140))-70,y=((j*141-cam*(.2+layer*.08))%(H+100)+H+100)%(H+100)-50;c.beginPath();c.ellipse(x,y,65+layer*13,14+layer*4,0,0,Math.PI*2);c.fill();}}
 c.restore();
};
A.tile=function(c,b,q,y){
 if(b!=='celestial')return oldTile.apply(this,arguments);
 if(q.broken>0)return true;const x=q.x,w=q.w;
 c.save();c.fillStyle=q.id.startsWith('assist')?'#45677d':'#424b79';c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w-12,y+15);c.lineTo(x+w*.5,y+27);c.lineTo(x+12,y+15);c.closePath();c.fill();
 c.fillStyle=q.type==='moving'?'#d3b7f4':'#d2e4f8';c.fillRect(x,y,w,4);c.fillStyle='#899ac5';c.fillRect(x+4,y+4,w-8,4);c.strokeStyle='#6676a3';c.lineWidth=1;for(let j=14;j<w-10;j+=21){c.beginPath();c.moveTo(x+j,y+8);c.lineTo(x+j+5,y+15);c.stroke();}
 c.fillStyle='#b1e9fb';c.beginPath();c.moveTo(x+w/2,y+9);c.lineTo(x+w/2+5,y+15);c.lineTo(x+w/2,y+21);c.lineTo(x+w/2-5,y+15);c.closePath();c.fill();c.restore();return true;
};
A.icon=function(k){return oldIcon.call(this,k.startsWith('celestial/')?k.replace('celestial/','forest/'):k);};
const F=window.PrinceCinema.films;
F.celestial={title:'Capítulo IV · As asas da princesa',scenes:[['owlcurse','A transformação','Uma luz misteriosa envolve a princesa. Suas patas dão lugar a asas, e o caminho para o céu se revela.',8],['owlflight','A descoberta das asas','Agora, a princesa pode bater as asas no ar e alcançar as torres suspensas.',7]]};
F.bridge9={title:'Os ventos do céu',scenes:[['owlflight','As torres suspensas','Entre nuvens e estrelas, a princesa aprende a dominar os ventos.',7]]};
F.bridge10={title:'O guardião celestial',scenes:[['owlguardian','O último portal','O guardião celestial protege a passagem. A princesa precisa vencer sua magia.',8]]};
})();