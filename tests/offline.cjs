const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(__dirname+'/../'+name,'utf8')
const html=read('time-bandit.html'),src=read('intercession-worker.js')
const scope='https://example.test/game/',prefix='echoes-'+scope+'-'
const files=JSON.parse(src.match(/const files=(.+)/)[1])
const old=prefix+'interception-6j1e3b-1',partial=prefix+'branch-4c6-1'
const db=new Map()
assert.equal(read('sw.js'),src)
assert.ok(src.includes("prefix+'intercession-6j1e3c-1'"))
assert.ok(read('update-intercession.html').includes('./intercession-worker.js'))
let writes=0,fetches=0,limit=Infinity,stale=false
const caches={
 keys:async()=>[...db.keys()],delete:async k=>db.delete(k),
 open:async name=>{
  if(!db.has(name))db.set(name,new Map())
  const map=db.get(name)
  return {
   keys:async()=>[...map.keys()].map(url=>({url})),
   match:async url=>map.get(url.href)?.clone(),
   delete:async url=>map.delete(url.href),
   put:async(url,r)=>{if(++writes>limit)throw Error('quota');map.set(url.href,r)}
  }
 }
}
function start(){
 const events={}
 const self={registration:{scope},addEventListener:(k,f)=>events[k]=f,skipWaiting(){},clients:{claim(){},matchAll:async()=>[]}}
 async function fetch(url){
  fetches++
  if(/intercession[.]mp3$/.test(url.pathname))return new Response(url.pathname.split('/').pop())
  if(url.pathname.endsWith('inn.html'))return new Response('"Ermagerd"')
  if(url.pathname.endsWith('.html'))return new Response(stale?html.replace('Build 6J.1E.3c','Build 4E.4F'):html)
  if(url.pathname.endsWith('.webmanifest'))return new Response(JSON.stringify({name:'Sections of the Crystal',short_name:'Sections'}))
  return new Response(url.pathname)
 }
 vm.runInNewContext(src,{URL,Response,self,caches,fetch})
 return events
}
async function run(){
 const wait={waitUntil:p=>p}
 const clean=start()
 await clean.install(wait)
 await clean.activate(wait)
 assert.equal(db.size,1)
 db.clear()
 db.set(old,new Map(files.filter(k=>k!=='intercession.mp3').map(k=>[scope+k,new Response(k)])))
 db.set(partial,new Map(files.slice(1,13).map(k=>[scope+k,new Response(k)])))
 stale=true
 await assert.rejects(start().install(wait),/Stale game/)
 assert.equal(db.get(old).size,files.length-1)
 stale=false
 limit=0
 await assert.rejects(start().install(wait))
 assert.equal(await db.get(old).get(scope+'index.html').clone().text(),'index.html')
 writes=fetches=0;limit=3
 let worker=start()
 await worker.install(wait)
 assert.equal(db.get(partial).size,0)
 assert.equal(writes,3)
 assert.equal(await db.get(old).get(scope+'index.html').clone().text(),'index.html','active HTML changed before activation')
 assert.equal(fetches,2)
 await worker.activate(wait)
 worker=start()
 async function cached(path,headers={}){
  let reply
  worker.fetch({request:new Request(scope+path,{headers}),respondWith:p=>reply=p})
  return reply
 }
 const aliases=fs.readdirSync(__dirname+'/..').filter(n=>n.endsWith('.html')&&read(n)===html)
 for(const f of [...files,'',...aliases]){
  const response=await cached(f)
  assert.equal(await response.text(),!f||!files.includes(f)||f==='index.html'?html:f)
 }
 const audio=await cached('cinema/score.mp3',{Range:'bytes=1-4'})
 assert.equal(audio.status,206)
 assert.equal(await audio.text(),'inem')
 assert.equal(fetches,2,'unexpected network access after restart')
 console.log('PASS offline',files.length,'files, upgrade, aliases, restart, range and stale release rejection')
}
run().catch(error=>{console.error(error);process.exitCode=1})
