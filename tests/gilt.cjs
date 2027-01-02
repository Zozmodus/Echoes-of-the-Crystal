const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)))
;(async()=>{
 const art=await loadImage(root+'gilt-art.webp')
 assert.deepEqual([art.width,art.height],[2880,1884])
 const ui={},queue=[],audio=[],doc={addEventListener(){}},events=[]
 let now=0,calm=false
 const canvas=Object.assign(createCanvas(1280,720),{isConnected:true})
 const lines=JSON.parse('['+part(" ['Outside the academy',"," ['That evening',").trim().slice(0,-1).replaceAll("'",'"')+']')
 const env={window:doc,document:doc,art,ui:()=>ui,btn:(t,f)=>f,toast(){},leaveDuet(){},lilyActs:{2:['Academy',[...Array(11),...lines]]},$:()=>canvas,
  performance:{now:()=>now},requestAnimationFrame:f=>queue.push(f),motionReduced:()=>calm,
  fetch:async()=>new Response('audio'),ac:{decodeAudioData:async()=>({duration:34}),createBufferSource:()=>({connect(){},disconnect(){},start:(t,s,d)=>audio.push([s,d]),stop(){events.push('stop')}})}}
 const run=s=>vm.runInNewContext(s,env),frame=()=>queue.splice(0).forEach(f=>f()),flush=()=>new Promise(r=>setImmediate(r))
 run(part('let waltzRun','function tickWaltz')+part('const giltPanels','let lilyCursor')+';giltArt=art')
 const times=run('giltTimes')
 const review=createCanvas(960,960),g=review.getContext('2d')
 for(let i=0;i<8;i++){
  run('giltShot('+(11+(i>>1))+',false,'+(i%2)+')');await flush()
  assert.deepEqual(audio.at(-1),[times[i],times[i+1]-times[i]])
  assert(ui.innerHTML.includes('giltStage'))
  if(i===1){
   for(let f=0;f<16;f++){
    now=f*250;frame();assert.equal(run('waltzRun.last'),f)
    g.drawImage(canvas,0,0,720,720,f%4*240,Math.floor(f/4)*240,240,240)
    if(f===4){
     run('pauseWaltz()');now+=6000;frame();assert.equal(run('waltzRun.last'),4)
     run('resumeWaltz()');assert.deepEqual(audio.at(-1),[4,3]);now-=6000;run('waltzRun.start-=6000')
    }
   }
  }
 }
 if(process.env.GILT_REVIEW)fs.writeFileSync(process.env.GILT_REVIEW,review.toBuffer('image/jpeg'))
 calm=true;run('giltShot(11,true,1)');assert.equal(run('waltzRun.last'),10)
 calm=false;run('giltShot(11,true,1);endWaltz()');frame();await flush();assert.equal(run('waltzRun'),null)
 run('giltMusic=null;fetch=async()=>{throw Error()};giltShot(14,true,1)');await flush()
 assert(ui.innerHTML.includes('danceScene(2,15,true,0)'))
 console.log('PASS Gilt Card, 8 audio cues, full poses, pause, resume, exit, reduced motion and missing score')
})().catch(e=>{console.error(e);process.exitCode=1})
