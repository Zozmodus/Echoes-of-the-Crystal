const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const src=html.slice(html.indexOf('function waltzPoses('),html.indexOf('function practiceShot('))
;(async()=>{
 const [hall,pair,cast,fall]=await Promise.all(['steps-hall.webp','steps-pair.webp','waltz-cast.webp','eighth-cast.webp'].map(p=>loadImage(root+p)))
 assert.deepEqual([fall.width,fall.height],[2560,2000])
 const events={},queue=[],voices=[],ui={},canvas=Object.assign(createCanvas(1440,810),{isConnected:true})
 let time=0,calm=false,stop=0
 const doc={addEventListener:(n,f)=>events[n]=f}
 const env={window:doc,document:doc,hall,pair,cast,fall,canvas,ui:()=>ui,btn:()=>'',academyActor:()=>'',leaveDuet(){},toast(){},lilyActs:{2:['Seven steps']},$:()=>canvas,
  performance:{now:()=>time},requestAnimationFrame:f=>queue.push(f),motionReduced:()=>calm,
  fetch:async url=>new Response(fs.readFileSync(root+url)),ac:{decodeAudioData:async()=>({duration:7.75}),createBufferSource:()=>({connect(){},disconnect(){},start:(t,s)=>voices.push(s),stop:()=>stop++})}}
 const run=s=>vm.runInNewContext(s,env),advance=()=>queue.splice(0).forEach(fn=>fn()),flush=()=>new Promise(r=>setImmediate(r))
 run(src+';stepsHall=hall;stepsPair=pair;waltzArt=cast;eighthArt=fall')
 const cuts=run('eighthCuts')
 let count=0
 for(const [i,[first,last]] of cuts.entries()){
  run('eighthShot('+i+',false,"","","")');await flush()
  let start=time
  for(let f=first;f<=last;f++){
   time=start+(f-first)*1000/24+.01
   if(f===137){
    events.pagehide();time+=2400;advance();events.pageshow();start+=2400
   }
   advance()
   assert.equal(run('waltzRun.last'),f)
   if(process.env.FALL_REVIEW)fs.writeFileSync(process.env.FALL_REVIEW+'/'+f+'.jpg',canvas.toBuffer('image/jpeg',92))
   count++
  }
  time+=5000;advance();assert.equal(run('waltzRun.last'),last);assert.equal(queue.length,0)
 }
 assert.equal(count,462);assert.equal(voices.length,2);assert.equal(stop,2)
 assert(Math.abs(voices[1]-23/24)<.01)
 run('eighthShot(0,true,"","","");endWaltz()');await flush();advance()
 assert.equal(voices.length,2,'late playback')
 calm=true
 for(const [i,cut] of cuts.entries()){
  run('eighthShot('+i+',true,"","","")');assert.equal(run('waltzRun.last'),cut[2])
 }
 assert.equal(queue.length,0)
 calm=false;env.fetch=async()=>{throw Error('missing')}
 run('eighthShot(0,false,"","","")');await flush();time+=1000;advance();assert.equal(run('waltzRun.last'),138)
 canvas.isConnected=false;advance();assert.equal(run('waltzRun'),null)
 console.log('PASS 462 frames, 6 manual holds, page resume, early exit, replay, reduced motion and missing audio')
})()
