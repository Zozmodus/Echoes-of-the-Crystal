const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const env=require('./engine.cjs').environment(),run=s=>vm.runInNewContext(s,env)
const frames=[0,1,2,3],spoken=['Dismissed mercenary','Dismissed mercenary','Dismissed mercenary','Wolf']
const get=()=>run('ui().innerHTML'),flush=()=>new Promise(r=>setImmediate(r))
function click(match,connected=true){
 const fn=match[0].match(/onclick="([^"]+)"/)[1]
 run('(function(){'+fn+'}).call({isConnected:'+connected+'})')
}
const button=label=>get().match(new RegExp('<button [^>]*>'+label+'</button>'))
;(async()=>{
 run(html.split('<script>')[1].split('</script>')[0])
 run('render=toast=()=>{};statusUI.active=()=>false')
 const start=run("dutyScenes[2].findIndex(x=>x[2]==='lodge5')")
 const pos=i=>assert.equal(run('dutyCursor.j'),start+i)
 for(const replay of [false,true]){
  run('s={...fresh(),started:true,xp:820,personal:['+(replay?5:2)+',0,0,0,0]};reconcileSkills(s);s.homeTown=2;spawn(7,12,10);roam()')
  const before=run('JSON.stringify(s)'),saves=JSON.stringify(env.localStorage)
  run('dutyPage(2,'+start+','+replay+')')
  for(let i=0;i<4;i++){
   pos(i)
   const m=get()
   assert(m.includes('src="accusation-'+frames[i]+'.webp"'))
   assert(m.includes('>'+spoken[i]+'<span>'+run('dutyScenes[2][dutyCursor.j][1]')))
   assert(m.includes((i+1)+' / 4'))
   if(i===3)break
   const art=m.match(/<button class="dentArt"[^>]+>/)
   click(art);click(art,false);pos(i+1);click(button('‹ Back'));pos(i);click(button('Next'))
  }
  click(button('Replay'));pos(0)
  click(button('‹ Back'));pos(-1);assert(get().includes('Guild firing'))
  run('dutyNext(2,'+(start-1)+')')
  for(let i=0;i<4;i++){pos(i);click(get().match(/<div class=dutyDialogue[^>]+>/))}
  pos(4);assert(get().includes('Ermagerd follows'))
  assert.equal(run('JSON.stringify(s)'),before);assert.equal(JSON.stringify(env.localStorage),saves)
 }
 for(let i=0;i<9;i++)assert.equal(run('dutyFilms.lodge'+i+'.end'),run('dutyFilms.lodge'+(i+1)+'.start'))
 assert.equal(run('dutyFilms.lodge9.start'),693)
 const starts=[]
 env.sound={createBufferSource:()=>({connect(){},start:(...p)=>starts.push(p),stop(){},disconnect(){}})}
 env.document.hidden=false
 env.performance={now:()=>100}
 run('ac=sound;calmUI=false;lodgeFilm.audio=Promise.resolve({duration:34});dutyPage(2,5,true);dutyNext(2,5)')
 await flush()
 assert.equal(starts.length,1)
 assert.equal(starts[0][1],542/24)
 assert.equal(starts[0][1]+starts[0][2],601/24)
 run('calmUI=true;dutyNext(2,6)');await flush();pos(2);assert.equal(starts.length,1)
 assert(!/setTimeout|setInterval|requestAnimationFrame/.test(html.split('function illustratedDutyPage(')[1].split('function dutyPage(')[0]))
 console.log('PASS Frostpine four panels and exit, quest, journal, stale taps, Back, Replay, audio cut, reduced motion and saves')
})().catch(e=>{console.error(e);process.exitCode=1})
