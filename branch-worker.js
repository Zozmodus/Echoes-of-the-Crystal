const prefix='echoes-'+self.registration.scope+'-'
const cacheName=prefix+'branch-4c6-1'
const gameTitle='Sections of the Crystal'
const files=["gibbons.png","479aaa88c5fa40b9.png","0b109f1bf01ef582.png","f9cb162d7171c4eb.png","cdf5e2c8a8e53cba.png","6ec1d83b2b21c8ae.png","889e07ef5ba59f2c.png","5c063bdc5534a7e1.png","2b0537d0a7109164.png","47bf43e8c563c2b5.png","0ce67ceb72f28a41.png","party-v2.png","walk-v6.png","bellwater.webp","motion.webmanifest","choreography.png","wolf-action.png","lily-action.png","ermagah-action.png","keanu-action.png","wolf-portrait.png","lily-portrait.png","ermagah-portrait.png","keanu-portrait.png","suspense-portrait.png","index.html","manifest.webmanifest","party.webmanifest","icon-180.png","icon-192.png","icon-512.png","mask.png","cinema/bar.png","cinema/concern.png","cinema/emotion.png","cinema/glance.png","cinema/inn.html","cinema/items.png","cinema/outside.png","cinema/reactions.png","cinema/room.png","cinema/score.mp3","cinema/walk.png"]
const scope=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 // Only reuse assets from the specific, verified predecessor with identical art and audio.
 const existing=await caches.keys()
 const oldName=['journey-4c5e-1','precision-4c5d-1'].map(n=>prefix+n).find(n=>existing.includes(n))
 const previous=oldName?await caches.open(oldName):null

  for(let i=0;i<files.length;i+=5){
   await Promise.all(files.slice(i,i+5).map(async path=>{
    const key=new URL(path,scope),url=new URL(path==='index.html'?'branch.html':path,scope)
    // Fetch the matching release even if an edge cache still holds the previous HTML.
    // The release-specific page also works on caches that reject query strings.
    let res
    if(previous&&path!=='index.html')res=await previous.match(key)
    if(!res?.ok)res=await fetch(url,{cache:'reload'}).catch(()=>null)
    if(!res?.ok&&path!=='index.html')res=await fetch(url).catch(()=>null)
    if(path==='index.html'&&(!res?.ok||!(await res.clone().text()).includes('Build 4C.6'))){
     res=await fetch(new URL('index.html',scope),{cache:'reload'})
    }
    if(!res)throw Error('Unavailable '+path)
    if(!res.ok)throw Error(path)
    if(path==='cinema/inn.html'&&!(await res.clone().text()).includes('"Ermagerd"'))throw Error('Stale opening scene')
    if(path==='index.html'){
     const html=await res.clone().text()
     if(!html.includes('Build 4C.6')||!html.includes('function tickForecast(')||!html.includes('function prepareJourney(')||!html.includes('function reconcileSkills(')||!html.includes('function harmonyMeter(')||!html.includes('gibbons.png')||!html.includes('function signatureMeter(')||!html.includes('function releaseArc(')||!html.includes('function partyGauge(')||!html.includes("'Ermagerd'")||!html.includes('function combatResourceMeter(')||!html.includes('cinema/inn.html')||!html.includes('Resolve builds during combat')||!html.includes('const resolveLimit=20')||!html.includes('const wolfShields=')||!html.includes('function mechanicGuide(')||!html.includes('const hungerLimit=20')||!html.includes('const rageLimit=20')||!html.includes('const lilyBaseHit=50')||!html.includes('function showDisclaimer(')||!html.includes('function abilityValues(')||!html.includes('function inspectSupport(')||!html.includes('function openStatus(')||!html.includes('<title>'+gameTitle)||files.some(f=>(f.endsWith('-portrait.png')||f==='walk-v6.png'||f==='bellwater.webp')&&!html.includes(f)))throw Error('Stale game version')
    }
    if(path.endsWith('.webmanifest')){
     const app=await res.clone().json()
     if(app.name!==gameTitle||app.short_name!=='Sections')throw Error('Stale app manifest')
    }
    await store.put(key,res)
   }))
  }
  await self.skipWaiting()

})().catch(async error=>{
 for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))client.postMessage({offlineError:String(error.message).slice(0,96)})
 throw error
})))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return
 const relative=u.pathname.slice(new URL(scope).pathname.length)
 const path=(!relative||relative==='branch.html'||relative==='journey.html'||relative==='precision.html'||relative==='guard.html'||relative==='reveal.html'||relative==='discovery.html'||relative==='editor.html'||relative==='forecast.html'||relative==='progression.html'||relative==='trees.html'||relative==='suspense.html'||relative==='ermagerd.html'||relative==='keanu.html'||relative==='lily.html'||relative==='wolf.html'||relative==='stats.html'||relative==='skills.html'||relative==='harmony.html'||relative==='time-bandit.html'||relative==='battle.html'||relative==='play.html'||relative==='update.html')?'index.html':relative
 if(!files.includes(path))return
 e.respondWith((async()=>{
  let store=await caches.open(cacheName)
  const cached=await store.match(new URL(path,scope))
  if(!cached)return fetch(e.request)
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
