/* Stage a lean, playable V1.1 build from the approved source tree. */
'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
assert(process.argv[2], 'Use: node tools/export-v11-runtime.cjs <empty-output-directory>');
const dest=path.resolve(process.argv[2]);
assert.notEqual(dest,root,'Output must not be the project root');
if(fs.existsSync(dest))assert.equal(fs.readdirSync(dest).length,0,'Output directory must be empty');
const copy=(rel)=>{
  assert(!path.isAbsolute(rel)&&!rel.split(/[\\/]/).includes('..'),rel);
  const source=path.join(root,rel), target=path.join(dest,rel);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.cpSync(source,target,{recursive:true});
};
const read=(p)=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
for(const f of fs.readdirSync(root))if(/\.(?:js|html|css|json|webmanifest)$/.test(f))copy(f);
copy('icons');
for(const f of fs.readdirSync(path.join(root,'assets')))if(f!=='v1.1')copy('assets/'+f);
const base='assets/v1.1/';
for(const opening of ['desktop','portrait'])copy(base+'splash/'+opening+'.webp');
const hall=read(base+'hall/manifest.json');
copy(base+'hall/layout.json'); copy(base+'hall/manifest.json');
assert.equal(hall.assets.length,72);
for(const {file} of hall.assets)copy(base+'hall/'+file);
const rooms=read(base+'rooms/manifest.json');
copy(base+'rooms/manifest.json');
for(const room of rooms.rooms)for(const {file} of room.layers)copy(base+'rooms/'+file);
const npcs=read(base+'npcs/manifest.json');
for(const animal of npcs.characters){
  copy(base+'npcs/'+animal.atlas.webp);
}
for(const [i,biome] of ['castle','desert','forest','celestial','shadow'].entries()){
  const biomeRoot=base+'realms/'+biome+'/';
  for(const stage of [1,2,3])for(const file of ['far.webp','middle.webp','foreground.webp','layout.json','cover.webp'])copy(biomeRoot+'towers/'+(i+1)+'-'+stage+'/'+file);
  copy(biomeRoot+'tiles/atlas.webp');
}
for(const biome of ['castle','desert','forest'])for(const role of ['guarda','arqueiro','mago'])copy(base+'enemies/'+biome+'/'+role+'/atlas.webp');
for(const boss of ['guardiao-real','mago-da-lua','guardiao-esmeralda'])copy(base+'bosses/'+boss+'/atlas.webp');
const rollout=require('../enemy-atlas-rollout-v110.js');
for(const [biome,boss] of [['celestial','guardiao-celestial'],['shadow','guardiao-abismo']]){
  if(!rollout[biome])continue;
  for(const role of ['guarda','arqueiro','mago'])if(rollout[biome][role])copy(base+'enemies/'+biome+'/'+role+'/atlas.webp');
  if(rollout[biome].guardian)copy(base+'bosses/'+boss+'/atlas.webp');
}
copy(base+'rewards/effects/collect/atlas.webp');
copy(base+'cinema/narration-pt-br.mp3');
for(const realm of ['celestial','shadow']){
 const folder=base+'cinema/'+realm+'/';
 const scenes=read(folder+'scenes.json');
 assert.equal(scenes.plates.length,4);
 copy(folder+'scenes.json');
 for(const {file,sha256} of scenes.plates){
  const rel=folder+file;
  assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,rel))).digest('hex'),sha256);
  copy(rel);
 }
}
for(const icon of ['back','settings'])copy(base+'ui/icons/'+icon+'.svg');
const release=read(base+'release-sprites.json');
assert.equal(release.sets.length,20);
copy(base+'release-sprites.json');
for(const sprite of release.sets) {
  assert(sprite.runtime.startsWith(base+'sprites/'));
  copy(sprite.runtime+'/atlas.webp');
  copy(sprite.runtime+'/frames/00-idle0.webp');
}
console.log('Exported playable runtime: 72 Hall assets, '+rooms.rooms.length+' interior(s), '+npcs.characters.length+' NPC atlases and 20 release costumes.');
