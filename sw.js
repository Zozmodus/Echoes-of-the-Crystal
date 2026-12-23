const prefix='echoes-'+self.registration.scope+'-'
const cacheName=prefix+'6209dfcd56818711'
const files=["0b109f1bf01ef582.png", "0ce67ceb72f28a41.png", "2b0537d0a7109164.png", "38bcb62de799ab3f.png", "3d5f5c13da079b55.png", "419f59dad1014f64.png", "479aaa88c5fa40b9.png", "47bf43e8c563c2b5.png", "561d77f8d1f86e56.png", "5a2ca5e3d558e6d8.png", "5c063bdc5534a7e1.png", "6a76d09167f9d47d.png", "6eb29368b82792e5.png", "6ec1d83b2b21c8ae.png", "83da2f5e9ad9c4d5.png", "889e07ef5ba59f2c.png", "88d20863986ccda1.png", "a80fb221e414943a.png", "aab597b426b690c6.png", "ac9cd1c3fd510d44.png", "b620f7bf6d69cb15.png", "cdf5e2c8a8e53cba.png", "d71e2c4d9ffb33e0.png", "f5ff96da29f6c551.png", "f9cb162d7171c4eb.png", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "mask.png"]
const scope=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 try {
  for(let i=0;i<files.length;i+=5){
   await store.addAll(files.slice(i,i+5).map(path=>new Request(new URL(path,scope),{cache:'reload'})))
  }
 }catch(err){await caches.delete(cacheName);throw err}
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
