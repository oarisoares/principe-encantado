const fs=require('fs'),vm=require('vm'),path=require('path');
const out='v11-source-export';fs.mkdirSync(out,{recursive:true});
const ctx={window:{}};vm.createContext(ctx);
for(const file of ['art-v06.js','cinema-art-v06.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
for(const [group,map] of [['game',ctx.window.PRINCE_ART],['cinema',ctx.window.PRINCE_CINEMA_ART]]){
 for(const [key,value] of Object.entries(map||{})){if(typeof value!=='string')continue;const m=value.match(/^data:image\/(png|webp|jpeg);base64,(.+)$/s);if(!m)continue;
 if(key.split('/').some(x=>x==='..'))throw Error('unsafe');const p=path.join(out,group,key+'.'+(m[1]==='jpeg'?'jpg':m[1]));fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,Buffer.from(m[2],'base64'));console.log(group,key,p);}
}
for(const f of ['index.html','campaign-v06.js','owl-realm-draft-v085.js','shadow-realm-v090.js','background-v07.js','visual-v06.js','cinema-v07.js','cinema-rig-v07.js','cinema-scenery-v072.js','narration-source-v07.json','shadow-art-v090.js','celestial-art-v085.js','celestial-enemies-v085.js','extras-v080.js','missions-v081.js'])fs.copyFileSync(f,path.join(out,f));
fs.writeFileSync(path.join(out,'origin.json'),JSON.stringify({source_commit:process.env.GITHUB_SHA,groups:['game','cinema']},null,2));