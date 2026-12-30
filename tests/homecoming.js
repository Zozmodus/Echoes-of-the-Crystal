async()=>{
 let checks=0,profile,results=[],fights=0
 const check=(v,m)=>{if(!v)throw Error([profile,m,mode,panel,s.zone,s.x,s.y,s.chapter,level(),s.personal].join(' · '));checks++}
 render=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 const at=(kind,id)=>optionsHere().find(o=>o.kind===kind&&(id===undefined||o.id===id))
 async function fight(){
  check(mode==='fight','expected battle')
  const kind=b.kind
  for(let t=0;t<170&&mode==='fight';t++){
   if(mustRelease()){await releaseArc(0);continue}
   const i=b.i,low=b.hp.some((v,j)=>v&&v<cap(j)*.6)
   const k=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],low?[0,4,3,1]:[3,0,1]][i].find(k=>available('move',i,k)&&!cooldownLeft(i,k))
   if(k===undefined)await common(0);else await act(k)
  }
  check(mode==='win','lost '+kind)
  fights++;backFromBattle()
 }
 async function visit(o){
  check(o&&present(o)&&pathTo(o.x,o.y),'unreachable '+o?.kind)
  for(let j=0;j<30;j++){
   roam();seek(o)
   while(route.length&&!pendingFight)walk(route.shift(),performance.now())
   if(!pendingFight){if(goal)arrive();return}
   pendingFight=false;startWild(randomPack());await fight()
   if(!present(o))return
  }
  check(false,'route loop')
 }
 async function travel(z){
  if(s.zone===7)await visit(at('door'))
  if(s.zone===z)return
  if(s.zone!==4)await visit(at('exit'))
  if(z!==4)await visit(at('travel',z>4?z-1:z))
  check(s.zone===z,'travel '+z)
 }
 function reload(){
  const old=s
  loadSlot(0)
  check(old!==s&&old.xp===s.xp&&old.zone===s.zone&&old.chapter===s.chapter,'resume')
 }
 async function story(){
  const n=s.chapter
  await travel([0,2,3,0][n])
  await visit(at(n===3?'boat':'story'))
  check(mode==='talk','story start')
  for(let j=0;mode==='talk'&&j<100;j++)next()
  if(n<3){await fight();check(s.chapter===n+1,'advance')}
  else check(s.won,'ferry')
  reload()
 }
 async function personal(i){
  await travel([2,3,1,3,2][i])
  const giver=i===0?at('inn'):optionsHere().find(o=>fieldHero(o)===i)
  check(giver&&!!marker(giver)===(i===1),'discovery '+i)
  await visit(giver);check(personalStage(i)===1,'opening '+i)
  recordPersonal(i,true)
  check(s.personalPin===i+1,'pin')
  for(let n=2;n<[5,4,5,5,6][i];n++){
   reload()
   check(personalStage(i)===n,'checkpoint')
   if(!i){
    for(let j=0;j<6&&panel!==wolfQuest;j++){
     if(dutySteps[n-2].ready())continueDuty(n)
     else await visit(dutyDestination())
    }
    check(panel===wolfQuest,'wolf')
    dutyScenes[n].forEach((_,j)=>dutyNext(n,j))
   }else{
    const o=stepObject(trackedStep())
    check(o&&marker(o)?.tracked,'tracking '+i)
    await visit(o)
    const page=[null,danceScene,kitchenScene,inkScene,pineScene][i]
    const actRows=[null,lilyActs,kitchenActs,inkActs,pineActs][i][n]
    check(panel===actRows[0]||ui().innerHTML.includes(page.name+'('+n+')'),'missing prompt '+i)
    actRows[1].forEach((_,j)=>page(n,j))
    ;[null,danceAdvance,kitchenNext,inkNext,pineNext][i](n)
   }
  }
  await fight()
  check(personalLearned(i)&&s.pendingLesson?.[0]===i,'ownership')
  const rows=lessonRows(i)
  for(let j=0;j<rows.length;j++){
   if(rows[j]===null)reload()
   check(lessonCursor?.j===j,'ending')
   nextLesson(lessonCursor.id)
  }
  check(!s.pendingLesson&&available('move',i,personalQuests[i].story.slot)===(level()>=7),'reward')
 }
 for(const pace of [false,true])for(profile of ['story','casual','complete']){
  let seed=729
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  s=fresh();s.storyPace=pace;panel='intro';enterWorld();leaveInn();resetNotices();fights=0
  const all=profile==='complete',some=profile!=='story'
  if(some)for(const i of all?[0,1]:[1]){
   await visit(at('quest',i));takeQuest(i,true);check(s.quests[i]===1,'accept '+i)
  }
  await story()
  if(some){
   await travel(4)
   if(all)for(const id of [7,10,12])await visit(at('herb',id))
   if(!complete(1)){await visit(at('hunt'));if(mode==='fight')await fight()}
   await travel(0)
   for(const i of all?[0,1]:[1]){await visit(at('quest',i));claim(i);check(s.quests[i]===2,'claim '+i)}
  }
  await story()
  if(some){
   for(const z of all?[5,6]:[5]){
    await travel(z);await visit(at('boss'));challenge(z===5?5:9);await fight()
   }
   check(s.badges.length===(all?2:1),'seals')
   for(const i of all?[0,4,2,1,3]:[4,2])await personal(i)
  }
  await story();await story()
  check(s.won&&s.chapter===3,'persisted ending')
  check(names.filter((_,i)=>personalLearned(i)).length===(all?5:some?2:0),'rewards')
  const old=JSON.stringify({...packedJourney(s),stamp:0})
  check(writeSlot(1),'manual');loadSlot(1)
  check(JSON.stringify({...packedJourney(s),stamp:0})===old,'round trip')
  results.push([profile,pace,level(),s.steps,fights])
 }
 return {checks,results}
}
