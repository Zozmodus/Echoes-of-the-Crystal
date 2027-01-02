const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const scene=html.slice(html.indexOf('function waltzPoses('),html.indexOf('function practiceShot('))
;(async()=>{
 const art=await loadImage(root+'waltz-cast.webp')
 assert.deepEqual([art.width,art.height],[864,2640])
 let time=0,calm=false,starts=[],stops=0,canvas
 const events={},frames=[]
 const target={addEventListener:(name,cb)=>events[name]=cb}
 const audio={decodeAudioData:async()=>({duration:21}),createBufferSource:()=>({connect(){},disconnect(){},start:(t,s)=>starts.push(s),stop:()=>stops++})}
 const pair=await loadImage(root+'steps-pair.webp'),hall=await loadImage(root+'steps-hall.webp')
 assert.deepEqual([pair.width,pair.height,hall.width,hall.height],[3072,1280,1440,810])
 const env={pair,hall,image:art,document:target,window:target,performance:{now:()=>time},motionReduced:()=>calm,
  requestAnimationFrame:cb=>frames.push(cb),$:()=>canvas,ac:audio,fetch:async()=>new Response(fs.readFileSync(root+'waltz.m4a'))}
 const run=src=>vm.runInNewContext(src,env)
 run(scene+';waltzArt=image;stepsPair=pair;stepsHall=hall')
 function enter(i){
  if(canvas)canvas.isConnected=false
  canvas=Object.assign(createCanvas(1440,810),{isConnected:true})
  run('playWaltz('+i+')')
 }
 const next=()=>frames.splice(0).forEach(f=>f())
 const flush=()=>new Promise(r=>setImmediate(r))
 enter(0);await flush()
 assert.deepEqual(starts,[0])
 for(let i=0;i<168;i++){
  time=i*125
  if(i===24){events.pagehide();time+=1000;next();assert.equal(run('waltzRun.last'),23);events.pageshow()}
  if(i>24)time+=1000
  if(i===1||i===2||i===3||i===4)enter(i)
  next()
  assert.equal(run('waltzRun.last'),i)
  const [v,l]=run('[academyStep('+i+',0),academyStep('+i+',1)]')
  assert.equal(v.cell===15,i>=150)
  assert.equal(l.cell===15,i>=144)
  if(i<100)assert.equal(l.x-v.x,193)
  if(process.env.STEPS_REVIEW)fs.writeFileSync(process.env.STEPS_REVIEW+'/'+i+'.jpg',canvas.toBuffer('image/jpeg',88))
  for(const [j,k] of run('waltzPoses('+i+')').entries())assert(k>=0&&k<[5,8,5,6][j])
 }
 assert.deepEqual(starts,[0,3]);assert.equal(stops,1)
 assert.equal(frames.length,0)
 run('endWaltz()');assert.equal(stops,2)
 enter(0);run('endWaltz()');await flush();next()
 assert.equal(starts.length,2,'late audio after exit')
 calm=true;enter(0);await flush();assert.equal(run('waltzRun.last'),0);assert.equal(starts.length,2)
 enter(4);assert.equal(run('waltzRun.last'),167);run('endWaltz()')
 run('stepsPair={complete:false,naturalWidth:0}')
 enter(0);enter(3);assert.equal(run('waltzRun.last'),-1)
 run('stepsPair=pair');next();assert.equal(run('waltzRun.last'),150)
 run('endWaltz()')
 calm=false;env.fetch=async()=>{throw Error('missing audio')}
 enter(0);await flush();time+=500;next();assert.equal(run('waltzRun.last'),4)
 canvas.isConnected=false;next();assert.equal(run('waltzRun'),null)
 console.log('PASS 168 waltz frames, manual holds, quick taps, audio resume, exit, reduced motion and missing score')
})()
