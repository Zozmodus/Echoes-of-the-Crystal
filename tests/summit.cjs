const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const env=require('./engine.cjs').environment(),run=s=>vm.runInNewContext(s,env)
const get=()=>run('ui().innerHTML'),flush=()=>new Promise(r=>setImmediate(r))
function click(match,connected=true){
 const fn=match[0].match(/onclick="([^"]+)"/)[1]
 run('(function(){'+fn+'}).call({isConnected:'+connected+'})')
}
const button=label=>get().match(new RegExp('<button [^>]*>'+label+'</button>'))
;(async()=>{
 run(html.split('<script>')[1].split('</script>')[0])
 run('render=toast=()=>{};statusUI.active=()=>false')
 run('s={...fresh(),started:true,xp:820,personal:[5,0,0,0,0]};grantTechnique(s,0);reconcileSkills(s);spawn();roam()')
 const before=run('JSON.stringify(s)'),saves=JSON.stringify(env.localStorage)
 for(const kind of ['memory','story']){
  if(kind==='story')run('s.pendingLesson=[0,0];continueLesson()')
  else run("showLesson(0,0,'memory')")
  assert(get().includes('id=storyArt'))
  for(let j=1;j<=9;j++){
   const next=button('Next')
   click(next);click(next,false)
   assert.equal(run('lessonCursor.j'),j)
   assert(get().includes('summit-'+(j-1)+'.webp'))
   assert(get().includes(run('dutyScenes[5]['+j+'][1]')))
   assert(fs.readFileSync(root+'summit-'+(j-1)+'.webp').toString('ascii',8,12)==='WEBP')
   if(kind==='story')assert.equal(run('readSlot(0).pendingLesson[1]'),j)
   if(j===4){click(button('‹ Back'));assert.equal(run('lessonCursor.j'),3);click(button('Next'))}
  }
  click(button('Replay'));assert.equal(run('lessonCursor.j'),0)
  for(let j=1;j<=9;j++)click(button('Next'))
  if(kind==='story')run('continueLesson()')
  click(button('Next'))
  assert.equal(run('panel'),kind==='story'?'Ability learned':'Ability memory')
  assert.equal(run('waltzRun'),null)
  click(button('Return to journal'))
  assert.equal(run('s.questAbilities.length'),1)
  if(kind==='memory'){
   assert.equal(run('JSON.stringify(s)'),before)
   assert.equal(JSON.stringify(env.localStorage),saves)
  }else assert(!run('s.pendingLesson'))
 }
 console.log('PASS nine Overlook panels, Back, Replay, stale taps, resume, Journal and one ability')
})().catch(e=>{console.error(e);process.exitCode=1})
