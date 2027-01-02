const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(__dirname+'/../'+name,'utf8')
const html=read('time-bandit.html'),src=read('shield-return-worker.js')
const scope='https://example.test/game/',prefix='echoes-'+scope+'-'
const files=JSON.parse(src.match(/const files=(.+)/)[1])
const old=prefix+'sentinel-6j1b-1',partial=prefix+'branch-4c6-1'
const db=new Map()
assert.equal(read('sw.js'),src)
assert.ok(src.includes("prefix+'shield-return-6j1g1-1'"))
assert.ok(read('update-shield-return.html').includes('./shield-return-worker.js'))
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
 assert.equal(fetches,initial);assert.equal(starts.length,117);assert.equal(stops,117)
 starts.length=0;stops=0
 console.log('PASS playback, audio scheduling, page hide, replay, reduced motion')
 const screen=createCanvas(960,540),scene=screen.getContext('2d')
 scene.imageSmoothingEnabled=false
 context.party=await loadImage(await cached('party-v2.png'))
 context.wolfSheet=await loadImage(await cached('wolf-action.png'))
 context.rangerArt=await loadImage(await cached('0ce67ceb72f28a41.png'))
 context.healerArt=await loadImage(await cached('47bf43e8c563c2b5.png'))
 run(part('function trimmedCell','function riceBowl')+`
 const frames=[],names=['Wolf','Lily','Keanu','Ermagerd','Suspense'],intercession='Guardian’s Intercession'
 ;[0,1,3].forEach((i,r)=>frames[i]=Array.from({length:13},(_,j)=>trimmedCell(party,j*240,r*160,240,160,120)))
 for(let j=0;j<24;j++)frames[0].push(trimmedCell(wolfSheet,j%6*192,Math.floor(j/6)*160,192,160,96))
 `+part('const ranger=[[','const poses=')+part('const grove=[[','// Portrait order')+';frames[2]=[ranger[1]];frames[4]=[grove[29]]')
 const first=run('paintInterception'),check=require('node:crypto').createHash('sha256')
 for(let i=0;i<96;i++){
  first(scene,i,3)
  check.update(screen.data().subarray(0,960*400*4))
 }
 assert.equal(check.digest('hex'),'8e0bd671290511cec6077a7a2a3e6880f0ac479f0748c2191b5a8bc9def9dc92')
 for(const ally of [1,2,3,4]){
  const idle=run('frames['+ally+'][0]')
  assert(idle.height*(idle.zoom||1)*1.28<169)
  first(scene,47,ally)
 }
 console.log('PASS 96 first interception frames and all four allies')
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
 const pause={},skip={},advance={},prior={inert:false},other={inert:true}
 const layer={setAttribute(){},querySelector:()=>screen,querySelectorAll:()=>layer.innerHTML.includes('>Next<')?[pause,advance,skip]:[pause,skip],remove(){this.isConnected=false}}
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
 assert.equal(starts[0][2],88/24)
 assert(prior.inert&&other.inert&&layer.isConnected)
 next(now=40000);assert.match(screen.caption,/Mountain Pass/)
 visibilityChange(true);now+=5000;visibilityChange(false)
 assert.equal(starts.length,1)
 screen.onclick();assert.match(screen.caption,/reaches someone/)
 next(now+=500);pause.onclick();visibilityChange(true);now+=5000;visibilityChange(false)
 advance.onclick();assert.match(screen.caption,/reaches someone/)
 pause.onclick();assert(Math.abs(starts.at(-1)[1]-(88/24+.5))<.001)
 for(const words of [/faster/,/you can/,/here for/,/that day/,/here now/]){
  advance.onclick()
  assert.match(screen.caption,words)
  next(now+=30000)
  assert.match(screen.caption,words)
  assert(layer.isConnected)
 }
 assert.equal(advance.textContent,'Continue')
 advance.onclick();await showing
 console.log('PASS manual holds, tap, Next, resume and last-line confirmation')
 assert(!prior.inert&&other.inert&&!layer.isConnected&&!listeners.size)
 assert.equal(starts.length,stops)
 const audioCount=starts.length
 calm=true;showing=playMemory();next(now+=12000);for(let j=0;j<4;j++)advance.onclick()
 assert.match(screen.caption,/here for/);skip.onclick();skip.onclick();await showing
 assert.equal(starts.length,audioCount);calm=false
 showing=playMemory();skip.onclick();await showing;await waitBuffer()
 assert.equal(starts.length,audioCount)
 context.fetch=async()=>{throw Error('unavailable')}
 showing=playMemory();await waitBuffer();next(now+=20010);assert(layer.isConnected);for(let j=0;j<7;j++)advance.onclick();await showing
 assert(!layer.isConnected&&!listeners.size&&!prior.inert)
 context.fetch=oldFetch
 run(part('function splitLink','function defenseForecast')+part('async function receiveStrike','const oathNames')+
  'function talent(){return false} function render(){} function earnResolve(){}')
 for(const how of ['normal','early','late','reduced','dropped']){
  calm=how==='reduced'
  const owner=context.b={hp:[100,100,100,100,100],sh:[5,0,0,7,0],resolve:20,absorbedPoints:0,link:{ally:3,left:2}}
  const strike=run('receiveStrike(null,[[3,100]],false,false,true)')
  await waitBuffer()
  if(!calm)assert.equal(starts.at(-1)[2],4)
  if(how==='early'){skip.onclick();skip.onclick()}
  else if(how==='dropped')next(now+=4100)
  else{
   next(now+=1666);assert.equal(owner.hp[0],100)
   pause.onclick();now+=5000;pause.onclick()
   next(now+=2);assert.equal(owner.hp[0],65);assert.equal(owner.hp[3],47)
   if(how==='late')skip.onclick()
   else next(now+=2400)
  }
  await strike
  assert.deepEqual(owner.hp,[65,100,100,47,100])
  assert.equal(owner.coverGain,2)
  assert(!listeners.size&&!prior.inert)
 }
 console.log('PASS frame 40 damage, barriers, pause, reduced motion, skip before and after contact, dropped frames')
 context.document=oldDoc;context.fetch=oldFetch
 // Compare the combat layer to all 135 approved action frames, omitting the preview's timing captions.
 context.backdrop=await loadImage(__dirname+'/../479aaa88c5fa40b9.png')
 run(part('function drawDuty(','// Encore cels.')+';frames[4][2]=grove[1]')
 const paintCover=run('paintCover'),allUp=[true,true,true,true,true]
 const expected=['700709db7967e504c59981b51aedfeef3f6232ef679e2a3df403d2dfac8845d5', 'cfcdce5e76e0623fc3dcfd0e44574972606f0c94d5eb4905ba3257c7109b7e4b', 'd4b86bf6c1cfb2237cd35b231845ba057ee7860f4372df1fbde584a5cffa4bb8', '023bc1cef299c2f5830239f455dcf2bb87c8850fedce19d698413dc850460e19']
 for(const [variant,len] of [45,27,30,33].entries()){
  const hash=require('node:crypto').createHash('sha256')
  for(let frame=0;frame<len;frame++){
   scene.drawImage(context.backdrop,0,0,1536,642,0,60,960,401)
   scene.fillStyle='#0a102639';scene.fillRect(0,60,960,400)
   paintCover(scene,variant,frame,[4,4,2,6][variant],3,allUp,false,false)
   hash.update(screen.data().subarray(3840*61,3840*458))
  }
  assert.equal(hash.digest('hex'),expected[variant])
 }
 for(let p=0;p<7;p++)for(let ally=1;ally<5;ally++)for(let n=0;n<4;n++){
  const standing=allUp.map((_,i)=>i===0||i===ally)
  paintCover(scene,n,[20,12,15,17][n],p,ally,standing,true,false)
 }
 console.log('PASS 135 regular frames, four ally choices, seven enemies and reduced motion')
 const waits=[]
 context.sleep=async ms=>{waits.push(ms);now+=ms}
 context.currentEnemy=()=>['enemy',context.row]
 calm=false
 for(const [row,magic,targets,variant] of [[4,false,[[3,50],[3,50]],1],[2,false,[[3,100]],2],[4,true,[[3,100]],2],[6,true,[[0,10],[1,10],[2,10],[3,100],[4,10]],3]]){
  waits.length=0
  context.row=row
  const owner=context.b={ids:[0],hp:[200,200,200,200,200],sh:[5,0,0,7,0],resolve:20,absorbedPoints:0,link:{ally:3,left:2}}
  await run('receiveStrike(null,'+JSON.stringify(targets)+','+magic+')')
  assert.deepEqual(owner.hp,variant===3?[155,190,190,147,190]:[165,200,200,147,200])
  assert.equal(owner.coverGain,2)
  assert.equal(owner.dutyFx,null)
  assert(Math.abs(waits[0]-[0,400,500,17000/30][variant])<.001)
  assert(Math.abs(waits[0]+waits[1]-[0,900,1000,1100][variant])<.001)
 }
 console.log('PASS contact timing, multi-packet strikes, shared damage, barriers and recovery')
 // Timed cast and guide playback use the same scene renderer as the live block.
 context.terrace=g=>g.drawImage(context.backdrop,0,0,1536,642,0,0,720,450)
 context.wardenFight=context.inkFight=context.gluttonFight=context.theatreFight=context.ravager=()=>false
 context.b={hp:[120,130,140,150,160],picking:true}
 context.busy=false
 context.advanceTurn=async(i,k)=>assert.deepEqual([i,k],[0,7])
 waits.length=0
 run(part('async function castLink','// Apply reductions'))
 await run('castLink(3)')
 assert.equal(waits[0],1500)
 assert.equal(context.b.link.left,2)
 for(let ally=1;ally<=4;ally++)for(let k=0;k<4;k++){
  context.row=[4,4,2,6][k]
  context.b.dutyFx={ally,t:0,variant:k,standing:allUp}
  run('drawDuty(g,'+([480,400,500,570][k])+')')
 }
 run('drawDuty(g,2300,{ally:3,t:0})')
 console.log('PASS activation, two-phase cover, live rendering and guide replay')

 console.log('PASS pause, background resume, skip, reduced motion and missing score')
})()
