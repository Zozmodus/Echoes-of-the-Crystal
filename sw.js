const prefix='echoes-'+self.registration.scope+'-'
const cacheName=prefix+'party2-20261223'
const files=["479aaa88c5fa40b9.png","0b109f1bf01ef582.png","f9cb162d7171c4eb.png","cdf5e2c8a8e53cba.png","6ec1d83b2b21c8ae.png","889e07ef5ba59f2c.png","5c063bdc5534a7e1.png","2b0537d0a7109164.png","47bf43e8c563c2b5.png","0ce67ceb72f28a41.png","party-v2.png","walk-v2.png","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","mask.png"]
const scope=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 try {
  for(let i=0;i<files.length;i+=5){
   await Promise.all(files.slice(i,i+5).map(async path=>{
    const key=new URL(path,scope),url=new URL(key)
    if(path==='index.html')url.searchParams.set('release',cacheName.slice(prefix.length))
    const res=await fetch(url,{cache:'reload'})
    if(!res.ok)throw Error(path)
    if(path==='index.html'&&!(await res.clone().text()).includes('party-v2.png'))throw Error('Stale game version')
    await store.put(key,res)
   }))
  }
  await self.skipWaiting()
 }catch(err){throw err}
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return
 const path=u.pathname.slice(new URL(scope).pathname.length)||'index.html'
 if(!files.includes(path))return
 e.respondWith((async()=>{
  let store=await caches.open(cacheName)
  return await store.match(new URL(path,scope))||fetch(e.request)
 })())
})
