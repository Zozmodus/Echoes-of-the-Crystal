()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const data=()=>JSON.stringify([s,localStorage,questNotices,mode,b])
 const copy=x=>JSON.parse(JSON.stringify(x))
 for(const storyPace of [true,false]){
  for(const xp of [440,620,820,1570]){
   for(const stage of [0,1,2,3,4,5]){
    const prior={...fresh(),storyPace,xp,started:true,personal:[stage,2,1,0,0],quests:[1,1],track:1,found:[7,10],kills:3,rumors:8,badges:[5],questHistory:['moonmint','recipe'],passSeen:stage>=4}
    reconcileSkills(prior)
    const raw=JSON.stringify(prior)
    localStorage.setItem(records[0],raw);localStorage.setItem(records[1],raw)
    loadSlot(0)
    ok(localStorage[recoveryKey]===raw&&localStorage[records[1]]===raw,'preserve original')
    const stored=JSON.parse(localStorage[records[0]])
    ok(stored.saveVersion===2&&stored.personal[0]===companionKeys[0][stage],'stable key')
    ok(stored.questAbilities.includes('wolf_intercession')===(stage===5),'award')
    ok(available('move',0,7)===(stage===5&&xp>=820),'activation')
    ok(s.kills===3&&s.found.length===2&&s.quests.join()==='1,1'&&s.badges[0]===5&&s.rumors===8,'partial and ready')
    ok(s.track===1&&s.questHistory.join()==='moonmint,recipe'&&s.storyPace===storyPace,'tracker')
    ok(!questNotices.length&&personalStage(0)===stage,'quiet migration')
    loadSlot(0)
    ok(localStorage[recoveryKey]===raw&&!prepareJourney(stored).migrate,'one migration')
    const before=data()
    for(let n=2;n<=5;n++){
     const seen=n<=3?stage>n:n===4?stage>=4:stage===5
     personalPage(1);dutyPage(n,0,true)
     ok((panel===wolfQuest)===seen,'witnessed only '+n)
     if(seen){dutyScenes[n].forEach((_,j)=>dutyNext(n,j));ok(panel==='Personal quest','replay exit')}
     ok(data()===before,'no writes or battles')
    }
    for(let j=0;j<=2;j++)openingMemory(1,j)
    ok(panel==='Memories'&&data()===before&&personalStage(1)===2,'conversation only')
    if(stage===5){
     dutySteps.push({objective:'Future scene'})
     ok(personalLearned(0)&&personalLearned(0,readSlot(0)),'no step count dependency')
     dutySteps.pop()
    }
    backupPage();const code=$('journey').value
    backupPage(true);$('journey').value=code;importJourney();confirmJourney()
    ok(s.personal[0]===stage&&s.personal[1]===2&&s.personal[2]===1&&s.rumors===8,'export import')
   }
  }
 }
 const good=packedJourney(s)
 for(const fields of [{questAbilities:[]},{questAbilities:['bad']},{questAbilities:['wolf_intercession','wolf_intercession']},{personal:['wolf_hidden',...good.personal.slice(1)]},{chapter:'invalid'},{quests:['nets_paid','moonmint_offer']},{saveVersion:99}]){
  let bad=false
  try{prepareJourney({...copy(good),...fields})}catch{bad=true}
  ok(bad,'reject corrupt checkpoint')
 }
 const retry={...fresh(),started:true,xp:620,personal:[4,0,0,0,0],zone:4,x:22,y:7}
 reconcileSkills(retry)
 s=retry;spawn();roam()
 ok(!witnessedDuty(4),'pass not witnessed')
 dutyPage(4,0);dutyScenes[4].forEach((_,j)=>dutyNext(4,j))
 ok(witnessedDuty(4)&&mode==='fight','first battle')
 finish(false);backFromBattle();continueDuty(4)
 ok(panel==='Mountain pass'&&!personalLearned(0),'direct retry')
 const prior=JSON.stringify(retry)
 localStorage.setItem(records[0],prior)
 const old=localStorage.setItem
 localStorage.setItem=()=>{throw Error('quota')}
 loadSlot(0);ok(!saveOK&&localStorage[records[0]]===prior,'quota rollback')
 localStorage.setItem=old
 save();ok(saveOK&&localStorage[recoveryKey]===prior,'retry migration')
 // Simulate publishing a later companion without adding any live story assets.
 const row=personalQuests[1],k=skills[1].length
 const waiting={...fresh(),started:true,xp:620,personal:[0,2,0,0,0],quests:[1,0],track:0}
 reconcileSkills(waiting)
 const record=packedJourney(waiting)
 row.story={slot:k,line:'Fixture',steps:[{event:'perform',objective:'Visit the stage',zone:3,location:'Meridian',ready:()=>true}]}
 skills[1][k]=[row.reward];moveCards[1][k]=[row.reward];skillCooldowns[1][k]=3
 s=prepareJourney(record).q;spawn();roam();resetNotices()
 const next=journalEntry(abilityQuest(1))
 ok(next.text==='Visit the stage'&&next.where==='Meridian'&&next.state==='active','new follow-up')
 personalPage(1)
 ok(!ui().innerHTML.includes('dutyRoute')&&s.track===0&&!s.personalPin&&!questNotices.length,'no forced scene or pin')
 journalPin(5)
 ok(trackedStep().z===3&&readSlot(0).personalPin===2,'new objective tracked')
 ok(personalEvent(1,'perform')&&personalLearned(1)&&!personalEvent(1,'perform'),'award once')
 ok(s.track===0&&!s.personalPin,'original tracker resumed')
 row.story.steps.unshift({event:'added',objective:'Earlier scene',zone:3,location:'Meridian'})
 ok(personalLearned(1,readSlot(0)),'final ID survives added step')
 return {checks}
}
