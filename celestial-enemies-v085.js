/* Celestial creature sprites: winged sentinels, archer, mage and guardian.
   Animation is drawn in local 64x64 coordinates; collision rules remain unchanged. */
(()=>{
'use strict';
const A=window.PrinceArt,old=A.enemy;
function draw(c,e,t,x,y,w,h){
 const boss=e.boss,magic=e.kind==='mago',archer=e.kind==='arqueiro',f=Math.sin(t*(boss?5:9)+e.id),wing=8*f;
 c.save();c.translate(x+w/2,y+h*.5);c.scale(w/64,h/64);if(e.dir<0)c.scale(-1,1);
 const P=(d,fill,stroke='#252a48',lw=1.1)=>{const p=new Path2D(d);c.fillStyle=fill;c.fill(p);c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke(p);};
 const E=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();};
 for(const side of [-1,1]){
 c.save();c.scale(side,1);
 P('M8 -6 Q17 '+(-25-wing)+' 29 '+(-22-wing)+' L26 '+(5-wing)+' L19 '+(12-wing)+' L14 10Z',boss?'#a1a9d5':'#687ba8');
 P('M10 -3 L24 '+(-14-wing)+' L20 '+(4-wing)+' L15 8Z','#c0cbe6');
 c.restore();
 }
 P('M-11 2 Q-15 16 -8 23 L-4 21 0 25 5 21 10 23 Q16 14 11 1Z',boss?'#716397':magic?'#63528c':'#3a496e');
 P('M-11 2 L0 -2 11 2 7 12 0 17 -7 12Z','#a9bad5');
 P('M-10 -10 L-14 -24 -4 -18 0 -20 4 -18 14 -24 11 -8 Q0 5 -10 -10Z',boss?'#d7d9ee':'#8e9fc2');
 P('M-10 -10 Q-6 -18 0 -11 Q6 -18 10 -10 L4 -4 0 -7 -4 -4Z','#e6e5f0');
 E(-5,-11,3,3,boss?'#f3cf7e':'#b9efff');E(5,-11,3,3,boss?'#f3cf7e':'#b9efff');E(-4,-11,1.3,2,'#25243c');E(6,-11,1.3,2,'#25243c');
 P('M-3 -7 L4 -7 0 -1Z','#e1b371');
 if(boss)P('M-12 -22 L-15 -30 -6 -25 0 -32 6 -25 15 -30 12 -22Z','#d9b76e');
 if(magic){P('M17 22 L19 -19 21 -19 20 22Z','#b8a5d5');E(20,-20,4,5,e.magicCharge>0?'#fff1ff':'#b998ff');}
 if(archer){c.beginPath();c.moveTo(16,-16);c.quadraticCurveTo(32,0,16,15);c.lineTo(16,-16);c.strokeStyle='#e1c88e';c.lineWidth=1.7;c.stroke();}
 P('M-10 22 L-12 27 -4 27 -3 22 M4 22 L3 27 12 27 10 22Z','#d5b179');
 c.restore();return true;
}
window.PrinceCelestialEnemies={draw};
A.enemy=function(c,e,t,x,y,w,h){return window.PrinceGame?.tower?.biome==='celestial'?draw(c,e,t,x,y,w,h):old.apply(this,arguments);};
})();