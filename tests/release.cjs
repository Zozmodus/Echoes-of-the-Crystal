// Verify entry points, offline resources and the frozen Phase 4 reference without network access.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f))
const shell=read('index.html'),worker=read('sw.js'),src=worker.toString(),entries=fs.readdirSync(root)
const aliases=entries.filter(f=>f.endsWith('.html')&&!f.startsWith('update-')&&f!=='refresh.html')
for(const f of aliases){
 assert(read(f).equals(shell),f+' diverged')
 assert(f==='index.html'||src.includes("relative==='"+f+"'"),'missing offline alias '+f)
}
const workers=entries.filter(f=>f.endsWith('-worker.js')||f==='skills-cache.js'||f==='sw.js')
for(const f of workers)assert(read(f).equals(worker),'worker mismatch '+f)
const assets=JSON.parse(src.match(/const files=(.+)/)[1])
assert(assets.includes("shield-bearer.png"))
const sentinel=read("shield-bearer.png")
assert.deepEqual([sentinel.readUInt32BE(16),sentinel.readUInt32BE(20)],[1920,720])
assert(assets.includes("partners.png")&&assets.includes("partners.mp3"))
const duel=read("partners.png")
assert.deepEqual([duel.readUInt32BE(16),duel.readUInt32BE(20)],[768,792])
const atlas=read('crimson-wolf.png')
assert(assets.includes('crimson-wolf.png'))
assert.deepEqual([atlas.readUInt32BE(16),atlas.readUInt32BE(20)],[1600,720])
let bytes=0
for(const f of assets){
 const data=read(f)
 assert(data.length>0,f);bytes+=data.length
 if(f.endsWith('.webmanifest')){
  const app=JSON.parse(data)
  assert.equal(app.name,'Sections of the Crystal')
  assert.equal(app.display,'standalone')
  assert.equal(app.scope,'./')
  assert(aliases.includes(app.start_url.slice(2)))
  for(const icon of app.icons){
   assert(assets.includes(icon.src))
   const png=read(icon.src)
   assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),icon.sizes)
  }
 }
}
for(const file of fs.readdirSync(path.join(root,'cinema')))assert(assets.includes('cinema/'+file),file)
const baselines=require('./phase4-reference.json')
for(const [file,hash] of Object.entries(baselines))assert.equal(crypto.createHash('sha256').update(read('tests/'+file)).digest('hex'),hash,'Phase 4 reference changed '+file)
console.log('PASS release',{aliases:aliases.length,workers:workers.length,assets:assets.length,bytes,baselines:Object.keys(baselines).length})

assert(assets.includes('farewell-poses.png')&&assets.includes('farewell.mp3'))
const goodbye=read('farewell-poses.png')
assert.deepEqual([goodbye.readUInt32BE(16),goodbye.readUInt32BE(20)],[960,830])

assert(assets.includes('passage.mp3')&&assets.includes('passage.png'))
const passArt=read('passage.png')
assert.deepEqual([passArt.readUInt32BE(16),passArt.readUInt32BE(20)],[1024,736])
