const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(__dirname+'/../'+name,'utf8')
const html=read('time-bandit.html'),src=read('remembered-worker.js')
const scope='https://example.test/game/',prefix='echoes-'+scope+'-'
const files=JSON.parse(src.match(/const files=(.+)/)[1])
const old=prefix+'sentinel-6j1b-1',partial=prefix+'branch-4c6-1'
const db=new Map()
assert.equal(read('sw.js'),src)
assert.ok(src.includes("prefix+'remembered-6j1e3a-1'"))
assert.ok(read('update-duet.html').includes('./remembered-worker.js'))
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
  return new Response(fs.readFileSync(__dirname+"/../"+url.href.slice(scope.length)))
  if(/duet[.](mp3|png)$/.test(url.pathname))return new Response(url.pathname.split('/').pop())
  if(url.pathname.endsWith('inn.html'))return new Response('"Ermagerd"')
  if(url.pathname.endsWith('.html'))return new Response(stale?html.replace('Build 6J.1C','Build 4E.4F'):html)
  if(url.pathname.endsWith('.webmanifest'))return new Response(JSON.stringify({name:'Sections of the Crystal',short_name:'Sections'}))
  return new Response(url.pathname)
 }
 vm.runInNewContext(src,{URL,Response,CompressionStream,DecompressionStream,self,caches,fetch})
 return events
}
const {createCanvas,loadImage}=require('@napi-rs/canvas')
;(async()=>{
 const wait={waitUntil:p=>p},install=start()
 await install.install(wait);await install.activate(wait)
 const worker=start(),initial=fetches
 async function cached(p){
 let result
 worker.fetch({request:new Request(scope+p),respondWith:r=>result=r})
 return Buffer.from(await (await result).arrayBuffer())
 }
 for(let p of [...files,'sentinel.html?old=1',''])assert.deepEqual(await cached(p),fs.readFileSync(__dirname+'/../'+(!p||p.includes('?')?'index.html':p)))
 assert.equal(fetches,initial)
 console.log('PASS all actual cached files and Sentinel bookmark after worker restart')
 const image=await loadImage(await cached('partners.png'))
 const newImage=await loadImage(await cached('farewell-poses.png'))
 let now=0,next,calm=false,visibility,starts=[],stops=0
 const doc={createElement:()=>createCanvas(1,1),addEventListener:(k,f)=>visibility=f}
 const context={ridge:await loadImage(await cached('overlook.png')),room:await loadImage(await cached('lodge.png')),walk:await loadImage(await cached('walk-v6.png')),passage:await loadImage(await cached("passage.png")),image,newImage,assert,document:doc,performance:{now:()=>now},requestAnimationFrame:f=>next=f,cancelAnimationFrame(){},motionReduced:()=>calm,fetch:async p=>new Response(await cached(p)),ac:{decodeAudioData:()=>({duration:34}),createBufferSource:()=>({connect(){},start(...a){starts.push(a)},stop(){stops++},disconnect(){}})},dutyCursor:{},panel:'quest',wolfQuest:'quest',canvas:Object.assign(createCanvas(480,200),{isConnected:true})}
 const run=s=>vm.runInNewContext(s,context)
 run(html.slice(html.indexOf('let duetSheet,'),html.indexOf('let guardSheet',html.indexOf('let duetSheet,')))+';duetSheet=image;farewellSheet=newImage;passageSheet=passage;lodgeSheet=room;lodgeWalk=walk;ridgeSheet=ridge')
 context.enemyAtlas=await loadImage(__dirname+'/../5c063bdc5534a7e1.png')
 const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)))
 run('const beast=[];'+part('function crop(img','const guardians=')+part('function sprites(img','function loadWorld(')+part(' beast.push(...sprites(m,','const locs=').split('\n}')[0].replace('sprites(m,','sprites(enemyAtlas,')+';'+part('const dutyCells=','// The approved 384'))
 const battle=createCanvas(720,450)
 context.g=battle.getContext('2d')
 run('const pos='+html.match(/const deepParty=(.*)/)[1]+';let wide=false;function aoe(){return wide}')
 assert.equal(run('pounceFrames.length'),36)
 assert.equal(run('Math.round(fangScale(172)*dutyFang(0).height)'),275)
 assert.equal(run('Math.round(fangScale(112)*dutyFang(0).height)'),179)
 for(const wide of [false,true])for(let i=0;i<5;i++)for(let j=0;j<36;j++){
  const [k,x,y,lift,reach]=run('wide='+wide+';paintFang(g,164,370,'+j+','+i+',0);fangMotion(164,370,'+j+','+i+',wide)')
  const pose=run('dutyFang('+k+')'),z=run('fangScale(112)')
  assert(x>=pose.width*z/2&&x+pose.width*z/2<=720&&y-lift-pose.height*z>=0&&y<=450)
  if(j===18)assert.equal(x,reach)
  if(j===35)assert.deepEqual([x,y,lift],[164,370,0])
 }
 calm=true;run('paintFang(g,164,370,18,0,0)');calm=false
 console.log('PASS 360 Ravager frames, five targets, party attacks and reduced motion')
 const hash=require('node:crypto').createHash('sha256')
 const movie=run('farewellFilm'),decode=run('duetImage')
 for(let i=0;i<528;i++)hash.update(decode(i,movie).data())
 const sha=hash.digest('hex')
 console.log('528 frames',sha)
 assert.equal(sha,'000de7bfbb151e1a41ffd2bbb65f507861c4356dce423873bdcde6c6b1cfca30')
 const gate=run('gateFilm'),all=require('node:crypto').createHash('sha256')
 for(let i=0;i<588;i++)all.update(decode(i,gate).data())
 const match=all.digest('hex')
 console.log('Gate',match)
 assert.equal(match,'1f5e4ab6feb7973ea2344202a9584b4cc09f310c12f070df8b223266f95d5651')
 const lodge=run('lodgeFilm'),review=require('node:crypto').createHash('sha256')
 for(let i=0;i<816;i++)review.update(decode(i,lodge).data())
 assert.equal(review.digest('hex'),'7df7597982ba199def8f0aeb63714a59422a62867815650b9dbd1fe5f43624f5')
 for(const movie of [run('passageFilm'),run('overlookFilm')]){
 const digest=require('node:crypto').createHash('sha256')
 for(let i=0;i<movie.count;i++)digest.update(decode(i,movie).data())
 assert.equal(digest.digest('hex'),movie.file==='passage.mp3'?'0ee68fcc92a7b4fae634b29390b80858712605db9433cf175faead69c58d8ed1':'686dbf574e40c821b2edc5e4943867ff68bef13cbfbea1067be65985d85d9ed6')
 }
 for(const clip of Object.values(run('dutyFilms'))){
 context.clip=clip
 const play=()=>run('leaveDuet();playDuet(canvas,dutyCursor,clip)')
 play();await clip.movie.audio;assert.equal(clip.movie.cache.last,clip.start)
 now+=250;next(now);doc.hidden=true;visibility();now+=3500;doc.hidden=false;visibility();await clip.movie.audio
 assert.equal(clip.movie.cache.last,clip.start+6)
 assert(Math.abs(starts.at(-1)[1]-clip.start/24-.25)<.00001)
 assert(Math.abs(starts.at(-1)[2]+starts.at(-1)[1]-clip.end/24)<.0001)
 now+=10000;next(now);assert(!run('duetRun'));assert.equal(clip.movie.cache.last,clip.end-1)
 play();await clip.movie.audio;assert.equal(clip.movie.cache.last,clip.start)
 calm=true;play();assert(!run('duetRun'));assert.equal(clip.movie.cache.last,clip.still);calm=false
 }
 assert.equal(fetches,initial);assert.equal(starts.length,102);assert.equal(stops,102)
 starts.length=0;stops=0
 console.log('PASS playback, audio scheduling, page hide, replay, reduced motion')
 const screen=createCanvas(960,540),scene=screen.getContext('2d')
 scene.imageSmoothingEnabled=false
 const paint=run('paintShieldMemory')
 const digest=require('node:crypto').createHash('sha256')
 for(let i=0;i<480;i++){
  paint(scene,i)
  const data=screen.data().subarray(0,960*400*4)
  digest.update(data)
  if(process.env.SHIELD_FRAMES){
   const raw=fs.readFileSync(process.env.SHIELD_FRAMES+'/'+i+'.raw')
   assert(data.equals(raw.subarray(0,data.length)),'Remembered shield frame '+i)
  }
 }
 const memoryHash=digest.digest('hex')
 assert.equal(memoryHash,'a656ee7f9ae58a7dd9503aaa681ac845a7187230d3b2610f4c03c5774ef7d241')
 console.log('480 memory frames',memoryHash)
 // Mimic the overlay and visible time without a real clock or a network.
 const pause={},skip={},prior={inert:false},other={inert:true}
 const layer={setAttribute(){},querySelector:()=>screen,querySelectorAll:()=>[pause,skip],remove(){this.isConnected=false}}
 screen.setAttribute=(_,line)=>screen.caption=line
 const main={children:[prior,other],appendChild(node){node.isConnected=true}}
 const oldDoc=context.document
 const listeners=new Set()
 context.document={createElement:()=>layer,querySelector:()=>main,addEventListener:(_,f)=>listeners.add(f),removeEventListener:(_,f)=>listeners.delete(f)}
 context.b={};context.mode='fight'
 const playMemory=()=>run('playShieldMemory(b)')
 const visibilityChange=hidden=>{context.document.hidden=hidden;listeners.forEach(f=>f())}
 const waitBuffer=async()=>{await new Promise(resolve=>setImmediate(resolve))}
 const oldFetch=context.fetch
 context.fetch=async url=>new Response(await cached(url))
 now=0
 let showing=playMemory()
 await waitBuffer()
 assert.equal(starts.length,1)
 assert.equal(starts[0][2],20)
 assert(prior.inert&&other.inert&&layer.isConnected)
 next(now=4000);assert.match(screen.caption,/reaches someone/)
 pause.onclick();visibilityChange(true);now+=5000;visibilityChange(false)
 assert.equal(starts.length,1)
 pause.onclick();assert.equal(starts.at(-1)[1],4)
 next(now+=3000);assert.match(screen.caption,/faster/)
 visibilityChange(true);now+=2800;visibilityChange(false)
 assert.equal(starts.at(-1)[1],7)
 next(now+=7000);assert.match(screen.caption,/here for/)
 next(now+=3000);assert.match(screen.caption,/here now/)
 next(now+=3000);await showing
 assert(!prior.inert&&other.inert&&!layer.isConnected&&!listeners.size)
 assert.equal(starts.length,stops)
 const audioCount=starts.length
 calm=true;showing=playMemory();next(now+=12000)
 assert.match(screen.caption,/here for/);skip.onclick();skip.onclick();await showing
 assert.equal(starts.length,audioCount);calm=false
 showing=playMemory();skip.onclick();await showing;await waitBuffer()
 assert.equal(starts.length,audioCount)
 context.fetch=async()=>{throw Error('unavailable')}
 showing=playMemory();await waitBuffer();next(now+=20010);await showing
 assert(!layer.isConnected&&!listeners.size&&!prior.inert)
 context.document=oldDoc;context.fetch=oldFetch
 console.log('PASS pause, background resume, skip, reduced motion and missing score')
})()
