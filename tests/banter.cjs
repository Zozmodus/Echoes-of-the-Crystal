const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const env=require('./engine.cjs').environment(),run=s=>vm.runInNewContext(s,env)
const frames=[0,1,2,3,3,4],spoken=['Wolf','???','Wolf','???','Wolf','???']
const get=()=>run('ui().innerHTML'),flush=()=>new Promise(r=>setImmediate(r))
function click(match,connected=true){
 const fn=match[0].match(/onclick="([^"]+)"/)[1]
 run('(function(){'+fn+'}).call({isConnected:'+connected+'})')
}
const button=label=>get().match(new RegExp('<button [^>]*>'+label+'</button>'))
;(async()=>{
 const axe=fs.readFileSync(root+'banter-2.webp')
 assert.equal(require('node:crypto').createHash('sha256').update(axe).digest('hex'),'34afc03e233ebe1f149551b276b29d1db5c562f4203fd46b39f0d265936411df')
 run(html.split('<script>')[1].split('</script>')[0])
 run('render=toast=()=>{};statusUI.active=()=>false')
 const start=run("dutyScenes[3].findIndex(x=>x[2]==='shieldJoke')")
 const pos=i=>assert.equal(run('dutyCursor.j'),start+i)
 for(const replay of [false,true]){
  run('s={...fresh(),started:true,xp:820,personal:['+(replay?5:3)+',0,0,0,0]};reconcileSkills(s);spawn(2,12,13);roam()')
  const before=run('JSON.stringify(s)'),saves=JSON.stringify(env.localStorage)
  run('dutyPage(3,'+start+','+replay+')')
  for(let i=0;i<6;i++){
   pos(i)
   const m=get()
   assert(m.includes('src="banter-'+frames[i]+'.webp"'))
   assert(m.includes('>'+spoken[i]+'<span>'+run('dutyScenes[3][dutyCursor.j][1]')))
   assert(m.includes((i+1)+' / 6'))
   if(i===5)break
   const art=m.match(/<button class="dentArt"[^>]+>/)
   click(art);click(art,false);pos(i+1);click(button('‹ Back'));pos(i);click(button('Next'))
  }
  click(button('Replay'));pos(0)
  click(button('‹ Back'));pos(-1);assert(get().includes('best defense'))
  run('dutyNext(3,'+(start-1)+')')
  for(let i=0;i<6;i++){pos(i);click(get().match(/<div class=dutyDialogue[^>]+>/))}
  pos(6);assert(get().includes('opposite directions'))
  assert.equal(run('JSON.stringify(s)'),before);assert.equal(JSON.stringify(env.localStorage),saves)
 }
 const starts=[]
 env.sound={createBufferSource:()=>({connect(){},start:(...p)=>starts.push(p),stop(){},disconnect(){}})}
 env.document.hidden=false
 env.performance={now:()=>100}
 run('ac=sound;calmUI=false;gateFilm.audio=Promise.resolve({duration:25});dutyPage(3,3,true);dutyNext(3,3)')
 await flush()
 assert.equal(starts.length,1)
 assert.equal(starts[0][1],308/24)
 assert.equal(starts[0][1]+starts[0][2],350/24)
 run('calmUI=true;dutyNext(3,4)');await flush();pos(2);assert.equal(starts.length,1)
 assert(!/setTimeout|setInterval|requestAnimationFrame/.test(html.split('function illustratedDutyPage(')[1].split('function dutyPage(')[0]))
 console.log('PASS latest axe, all six cues, quest, journal, stale taps, Back, Replay, audio cut, reduced motion and saves')
})().catch(e=>{console.error(e);process.exitCode=1})
