const prefix='echoes-'+self.registration.scope+'-'
const cacheName=prefix+'summit-6j1g5-1'
const gameTitle='Sections of the Crystal'
const files=["gibbons.png","479aaa88c5fa40b9.png","0b109f1bf01ef582.png","f9cb162d7171c4eb.png","cdf5e2c8a8e53cba.png","6ec1d83b2b21c8ae.png","889e07ef5ba59f2c.png","5c063bdc5534a7e1.png","2b0537d0a7109164.png","47bf43e8c563c2b5.png","0ce67ceb72f28a41.png","party-v2.png","walk-v6.png","bellwater.webp","motion.webmanifest","choreography.png","wolf-action.png","lily-action.png","ermagah-action.png","keanu-action.png","wolf-portrait.png","lily-portrait.png","ermagah-portrait.png","keanu-portrait.png","suspense-portrait.png","index.html","manifest.webmanifest","party.webmanifest","icon-180.png","icon-192.png","icon-512.png","mask.png","cinema/bar.png","cinema/concern.png","cinema/emotion.png","cinema/glance.png","cinema/inn.html","cinema/items.png","cinema/outside.png","cinema/reactions.png","cinema/room.png","cinema/score.mp3","cinema/walk.png","serving-cels.png","siphon-cels.png","raise-cels.png","expressions.png","crimson-wolf.png","shield-bearer.png","partners.png","partners.mp3","farewell-poses.png","farewell.mp3","passage.png","passage.mp3","lodge.png","lodge.mp3","lily-story-v6.png","gate-talk.mp3","overlook.png","overlook.mp3","remembered.mp3","interception.mp3","intercession.mp3","waltz-cast.webp","waltz.m4a","steps-hall.webp","steps-pair.webp","eighth-cast.webp","eighth-fall.m4a","gilt-art.webp","gilt-score.m4a","wolf-home.webp","dent-0.webp","dent-1.webp","dent-2.webp","dent-3.webp","banter-0.webp","banter-1.webp","banter-2.webp","banter-3.webp","banter-4.webp","accusation-0.webp", "accusation-1.webp", "accusation-2.webp", "accusation-3.webp","summit-0.webp", "summit-1.webp", "summit-2.webp", "summit-3.webp", "summit-4.webp", "summit-5.webp", "summit-6.webp", "summit-7.webp", "summit-8.webp"]
const scope=self.registration.scope
const assetKey=new URL('offline-assets-version',scope)
const compatible=['precision-4c5d-1','journey-4c5e-1','branch-4c6-1','branch-4c6-2','trees-4c7-1','resolve-4d1-1','rage-4d2-1','hunger-4d3-1','overload-4d4-1','awakening-4d5-1','pacing-4e4a-1','resources-4e4b-1','paths-4e4c-1','roads-4e4d-1','economy-4e4e-1','economy-4e4e-2','verified-4e4f-1','journey-saves-4f1-1','skill-review-4f2-1','gear-review-4f3-1','turns-4f4-1','lab-review-4f5-1','phase4-4f6-1','advanced-5a-1','breaker-5b-1','roulette-5c-1','caado-5d-1','concoction-5e-1','canopy-5f-1','mastery-5g-1','synergy-5h-1','phase5-5i-1','personal-6a-1','duty-6b-1','pace-6b1a-1','quests-6b1b-1','gold-6b1a1-1','journal-6b1c-1','markers-6b1d1-1','tracker-6b1d2-1','notices-6b1d3a-1','history-6b1d3b-1','chimes-6b1d3c-1','shared-6b1d4-1','rumors-6b1e-1','earned-6b1f-1','memories-6b1g-1','readiness-6b1h-1','encore-6c-1','serving-6d-1','siphon-6e-1','raise-6f-1','learn-6g-1','teamwork-6h-1','homecoming-6i-1','crimson-6j1a-1','sentinel-6j1b-1','duet-6j1c-1','farewell-6j1d-1','passage-6j1e1-1','return-6j1e1a-1','return-6j1e1a-2','partners-6j1e1c-1','lodge-6j1e1d-1','overlook-6j1e1e-1','ravager-6j1e2-1','remembered-6j1e3a-1','interception-6j1e3b-1','intercession-6j1e3c-1','dialogue-6j1e3d-1','duty-6j1f-1','academy-6j2a-1','rehearsal-6j2b-1','waltz-6j2c1-1','steps-6j2c2-1','eighth-6j2c3-1','gilt-6j2d-1','shield-return-6j1g1-1','dent-6j1g2-1','banter-6j1g3-1','accusation-6j1g4-1'].map(n=>prefix+n)
let assets
async function assetCache(){
 if(!assets)assets=(async()=>{
  const store=await caches.open(cacheName)
  const saved=await store.match(assetKey)
  const name=saved&&await saved.text()
  return compatible.includes(name)?name:cacheName
 })()
 return assets
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 // These releases share the same immutable media. Reuse the largest complete
 // collection and never replace its HTML while the old worker is active.
 const existing=await caches.keys()
 let best=0,assetName=cacheName
 const inventories=[]
 for(const name of compatible){
  if(!existing.includes(name))continue
  const cache=await caches.open(name),keys=await cache.keys()
  const paths=new Set(keys.map(r=>r.url))
  inventories.push({name,cache,paths})
  const size=files.filter(f=>f!=='index.html'&&paths.has(new URL(f,scope).href)).length
  if(size>best){best=size;assetName=name}
 }
 const media=await caches.open(assetName)
 const chosen=inventories.find(c=>c.name===assetName)
 // An interrupted installation can fill the quota before activation.
 // Only discard redundant entries from incomplete, inactive installs.
 for(const prior of inventories){
  if(prior===chosen||files.every(f=>prior.paths.has(new URL(f,scope).href)))continue
  for(const f of files){
   const key=new URL(f,scope)
   if(f!=='index.html'&&prior.paths.has(key.href)&&chosen?.paths.has(key.href)&&
     (await media.match(key))?.ok)await prior.cache.delete(key)
  }
 }
  for(let i=0;i<files.length;i+=5){
   await Promise.all(files.slice(i,i+5).map(async path=>{
    const key=new URL(path,scope),url=new URL(path==='index.html'?'summit.html':path,scope)
    // Fetch the matching release even if an edge cache still holds the previous HTML.
    // The release-specific page also works on caches that reject query strings.
    let res
    if(path!=='index.html'&&(await media.match(key))?.ok)return
    if(!res?.ok)res=await fetch(url,{cache:'reload'}).catch(()=>null)
    if(!res?.ok&&path!=='index.html')res=await fetch(url).catch(()=>null)
    if(path==='index.html'&&(!res?.ok||!(await res.clone().text()).includes('Build 6J.1G.5'))){
     res=await fetch(new URL('index.html',scope),{cache:'reload'})
    }
    if(!res)throw Error('Unavailable '+path)
    if(!res.ok)throw Error(path)
    if(path==='cinema/inn.html'&&!(await res.clone().text()).includes('"Ermagerd"'))throw Error('Stale opening scene')
    if(path==='index.html'){
     const html=await res.clone().text()
     if(!html.includes('summit-8.webp')||!html.includes('accusation-3.webp')||!html.includes('banter-4.webp')||!html.includes('dent-3.webp')||!html.includes('wolf-home.webp')||!html.includes('gilt-art.webp')||!html.includes('gilt-score.m4a')||!html.includes('eighth-cast.webp')||!html.includes('waltz-cast.webp')||!html.includes('steps-pair.webp')||!html.includes('steps-hall.webp')||!html.includes('lily-story-v6.png')||!html.includes('function journalEntry(')||!html.includes('Build 6J.1G.5')||!html.includes('function tickForecast(')||!html.includes('function prepareJourney(')||!html.includes('function reconcileSkills(')||!html.includes('function harmonyMeter(')||!html.includes('gibbons.png')||!html.includes('function signatureMeter(')||!html.includes('function releaseArc(')||!html.includes('function partyGauge(')||!html.includes("'Ermagerd'")||!html.includes('function combatResourceMeter(')||!html.includes('cinema/inn.html')||!html.includes('Resolve builds during combat')||!html.includes('const resolveLimit=20')||!html.includes('const wolfShields=')||!html.includes('function mechanicGuide(')||!html.includes('const hungerLimit=20')||!html.includes('const rageLimit=20')||!html.includes('const lilyBaseHit=50')||!html.includes('function showDisclaimer(')||!html.includes('function abilityValues(')||!html.includes('function inspectSupport(')||!html.includes('function openStatus(')||!html.includes('<title>'+gameTitle)||files.some(f=>(f.endsWith('-portrait.png')||f==='walk-v6.png'||f==='bellwater.webp')&&!html.includes(f)))throw Error('Stale game version')
    }
    if(path.endsWith('.webmanifest')){
     const app=await res.clone().json()
     if(app.name!==gameTitle||app.short_name!=='Sections')throw Error('Stale app manifest')
    }
    // A second HTML copy is required while the old release is active.
    // Compress just the new shell on browsers with native gzip support.
    if(path==='index.html'&&typeof CompressionStream==='function'&&typeof DecompressionStream==='function'&&res.body){
     res=new Response(res.body.pipeThrough(new CompressionStream('gzip')),{headers:{'X-Game-Shell':'gzip'}})
    }
    try{await (path==='index.html'?store:media).put(key,res)}catch(err){throw Error(path+' · '+err.message)}
   }))
  }
  await store.put(assetKey,new Response(assetName))
  assets=Promise.resolve(assetName)
  await self.skipWaiting()

})().catch(async error=>{
 for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))client.postMessage({offlineError:String(error.message).slice(0,96)})
 throw error
})))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const retained=await assetCache()
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName&&k!==retained)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return
 const relative=u.pathname.slice(new URL(scope).pathname.length)
 const path=(!relative||relative==='academy.html'||relative==='rehearsal.html'||relative==='waltz.html'||relative==='steps.html'||relative==='eighth.html'||relative==='gilt.html'||relative==='shield-return.html'||relative==='dent.html'||relative==='banter.html'||relative==='summit.html'||relative==='accusation.html'||relative==='benchmark.html'||relative==='dialogue.html'||relative==='intercession.html'||relative==='interception.html'||relative==='remembered.html'||relative==='ravager.html'||relative==='overlook.html'||relative==='lodge.html'||relative==='partners.html'||relative==='return.html'||relative==='passage.html'||relative==='farewell.html'||relative==='duet.html'||relative==='sentinel.html'||relative==='crimson.html'||relative==='homecoming.html'||relative==='teamwork.html'||relative==='learn.html'||relative==='raise.html'||relative==='siphon.html'||relative==='serving.html'||relative==='encore.html'||relative==='readiness.html'||relative==='memories.html'||relative==='earned.html'||relative==='rumors.html'||relative==='shared.html'||relative==='chimes.html'||relative==='history.html'||relative==='notices.html'||relative==='tracker.html'||relative==='markers.html'||relative==='journal.html'||relative==='gold.html'||relative==='quests.html'||relative==='pace.html'||relative==='duty.html'||relative==='personal.html'||relative==='phase5.html'||relative==='synergy.html'||relative==='mastery.html'||relative==='canopy.html'||relative==='concoction.html'||relative==='caado.html'||relative==='roulette.html'||relative==='breaker.html'||relative==='advanced.html'||relative==='phase4.html'||relative==='lab-review.html'||relative==='turns.html'||relative==='gear-review.html'||relative==='skill-review.html'||relative==='journey-saves.html'||relative==='verified.html'||relative==='economy.html'||relative==='roads.html'||relative==='paths.html'||relative==='resources.html'||relative==='pacing.html'||relative==='awakening.html'||relative==='overload.html'||relative==='hunger.html'||relative==='rage.html'||relative==='resolve.html'||relative==='regression.html'||relative==='specializations.html'||relative==='branch.html'||relative==='journey.html'||relative==='precision.html'||relative==='guard.html'||relative==='reveal.html'||relative==='discovery.html'||relative==='editor.html'||relative==='forecast.html'||relative==='progression.html'||relative==='trees.html'||relative==='suspense.html'||relative==='ermagerd.html'||relative==='keanu.html'||relative==='lily.html'||relative==='wolf.html'||relative==='stats.html'||relative==='skills.html'||relative==='harmony.html'||relative==='time-bandit.html'||relative==='battle.html'||relative==='play.html'||relative==='update.html')?'index.html':relative
 if(!files.includes(path))return
 e.respondWith((async()=>{
  let store=await caches.open(path==='index.html'?cacheName:await assetCache())
  const cached=await store.match(new URL(path,scope))
  if(!cached)return fetch(e.request)
  if(path==='index.html'&&cached.headers.get('X-Game-Shell')==='gzip')
   return new Response(cached.body.pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':'text/html;charset=utf-8'}})
  // A partial response lets mobile browsers seek the cached chapter soundtrack.
  const range=e.request.headers.get('Range')
  if(path==='cinema/score.mp3'&&range){
   const m=/^bytes=(\d*)-(\d*)$/.exec(range)
   if(m){
    const data=await cached.blob(),size=data.size
    const first=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]))
    const last=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1
    if(first>last)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
    return new Response(data.slice(first,last+1),{status:206,headers:{'Accept-Ranges':'bytes','Content-Range':'bytes '+first+'-'+last+'/'+size,'Content-Length':String(last-first+1),'Content-Type':'audio/mpeg'}})
   }
  }
  return cached
 })())
})
