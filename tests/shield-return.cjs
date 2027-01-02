const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const root=__dirname+'/../',source=fs.readFileSync(root+'index.html','utf8').split('<script>')[1].split('</script>')[0]
const env=require('./engine.cjs').environment(),run=s=>vm.runInNewContext(s,env)
;(async()=>{
 run(source)
 const ui={querySelectorAll:()=>[]},stage=Object.assign(createCanvas(480,200),{isConnected:true})
 const plate=Object.assign(createCanvas(1120,462),{isConnected:true})
 const doc=env.document,orig=doc.getElementById
 doc.hidden=false
 doc.createElement=()=>createCanvas(1,1)
 doc.getElementById=id=>({worldUI:ui,dutyArt:stage,wolfPlate:plate}[id]||orig(id))
 env.home=await loadImage(root+'wolf-home.webp')
 env.fare=await loadImage(root+'farewell-poses.png')
 assert.deepEqual([env.home.width,env.home.height],[1122,1402])
 run('render=toast=()=>{};statusUI.active=()=>false;s={...fresh(),started:true,xp:820,personal:[5,0,0,0,0]};grantTechnique(s,0);reconcileSkills(s);spawn();roam();farewellSheet=fare;wolfHomeArt=home')
 const before=run('JSON.stringify(s)'),review=createCanvas(640,1060),g=review.getContext('2d')
 for(let i=0;i<4;i++){
  plate.getContext('2d').clearRect(0,0,1120,462)
  run('dutyPage(3,'+(11+i)+',true)')
  assert(ui.innerHTML.includes('wolfHome'))
  assert.equal(ui.innerHTML.includes('wolfPlate'),i!==1)
  if(i===1){
   assert.equal(run('duetRun.last'),190)
   run('duetRun.paint(duetRun.start+1750)')
   assert.equal(run('duetRun.last'),232)
  }else{
   assert.equal(plate.getContext('2d').getImageData(0,0,1,1).data[3],255)
  }
  g.drawImage(i===1?stage:plate,0,i*265,640,264)
 }
 if(process.env.WOLF_REVIEW)fs.writeFileSync(process.env.WOLF_REVIEW,review.toBuffer('image/jpeg'))
 run('wolfHomeArt={complete:false,addEventListener:(type,f)=>late=f};dutyPage(3,11,true)')
 assert.equal(run('farewellFilm.cache.last'),68)
 run('dutyNext(3,11);wolfHomeArt.naturalWidth=1122;wolfHomeArt.naturalHeight=1402;late()')
 assert.equal(run('dutyCursor.j'),12)
 assert.equal(run('JSON.stringify(s)'),before)
 console.log('PASS Wolf panels, original shield contact, late image fallback and unchanged journal state')
})().catch(e=>{console.error(e);process.exitCode=1})
