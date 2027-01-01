// Exercise the playable encounter in the same engine used by the quest tests.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const source=fs.readFileSync(__dirname+'/../index.html','utf8').split('<script>')[1].split('</script>')[0]
const env=require('./engine.cjs').environment(),screen=createCanvas(720,450)
env.screenTest=screen
const run=code=>vm.runInNewContext(code,env)
;(async()=>{
 run(source.replace("ctx=$('c').getContext","ctx=screenTest.getContext"))
 env.document.createElement=()=>createCanvas(1,1)
 const files=source.match(/Promise.all\(\[("479aaa.+?),\.\.\.portraitPaths/)[1]
 env.art=await Promise.all(JSON.parse('['+files+']').map(f=>loadImage(__dirname+'/../'+f)))
 const artNames=source.match(/then\(\(\[([a-zA-Z,]+),\.\.\.portraits/)[1]
 const part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)))
 run('(()=>{const ['+artNames+']=art;const portraits=[];'+part(' inkSheet=inkAtlas','document.getElementById(\'bootGame\').remove()')+'})()')
 run(`render=toast=()=>{};statusUI.active=()=>false
 s={...fresh(),started:true,xp:820,personal:[4,0,0,0,0]};reconcileSkills(s);spawn(4,22,7);roam();startWild([6],'duty')
 const contacts=[],shadeActor=grounding
 grounding=(...args)=>{contacts.push([args[2],args[3],args[9]]);shadeActor(...args)}
 busy=false;fx=null;draw(1000)`)
 const save=name=>{if(process.env.QUEST_REVIEW)fs.writeFileSync(process.env.QUEST_REVIEW+'/'+name+'.png',screen.toBuffer('image/png'))}
 save('battle')
 const boots=run('contacts.slice(-5)')
 assert.equal(boots.length,5)
 for(const [,y,lift] of boots)assert(y>=230&&y<=425&&lift===0)
 for(const move of [0,1,2]){
  let lifted=0
  for(let j=0;j<36;j++){
   const [x,y,lift]=run('contacts.length=0;fx={t:0,i:1,k:'+move+',msg:5,d:5};draw(duration(1,'+move+')*'+j+'/36);contacts.at(-1)')
   assert(y>=207&&y<450)
   if(lift>0)lifted++
   if(j===17)save('dance'+move)
  }
  assert(move===0?lifted>0:lifted===0)
 }
 run('fx=null;b.dutyFx={ally:3,t:0,variant:1,standing:[true,true,true,true,true]};draw(400)')
 save('cover')
 for(let i=0;i<5;i++){
  const clip=run('dutyFilms.talk'+i)
  for(let j=clip.start;j<clip.end;j++){
   const frame=clip.movie.render(j)
   assert.equal(frame.width,960);assert.equal(frame.height,400)
   if(j===clip.still&&process.env.QUEST_REVIEW)fs.writeFileSync(process.env.QUEST_REVIEW+'/gate'+i+'.png',frame.toBuffer('image/png'))
  }
 }
 console.log('PASS playable formation, 108 dance frames, cover and 648 gate conversation frames')
})().catch(e=>{console.error(e);process.exitCode=1})
