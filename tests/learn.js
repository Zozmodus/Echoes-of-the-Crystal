async()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 for(const storyPace of [false,true])for(const xp of [440,620,820])for(let i=0;i<5;i++){
  s={...fresh(),started:true,xp,storyPace,personal:[0,0,0,0,0]}
  reconcileSkills(s);spawn(...[[4,22,7],[3,12,16],[1,12,11],[3,12,16],[2,12,11]][i]);roam();resetNotices()
  s.personal[i]=[4,4,5,5,6][i]
  startWild([6],['duty','theatre','glutton','ink','warden'][i]);finish(true);finish(true)
  ok(personalLearned(i,readSlot(0))&&!outcome(true).includes(personalQuests[i].reward)&&!questNotices.length,'hidden '+i)
  backFromBattle()
  const rows=lessonRows(i),cue=rows.indexOf(null)
  ok(cue>0&&rows.lastIndexOf(null)===cue,'one cue')
  for(let j=0;j<rows.length;j++){
   if(j===cue||j===0||j===cue+1)loadSlot(0)
   ok(lessonCursor.owner===s&&lessonCursor.j===j&&s.pendingLesson[1]===j,'resume '+i+' '+j)
   ok((panel==='Ability learned')===(j===cue),'reveal')
   const id=lessonCursor.id;nextLesson(id);nextLesson(id)
  }
  ok(!readSlot(0).pendingLesson&&personalLearned(i)&&s.xp===xp&&questState(abilityQuest(i)).usable===(xp>=820),'final')
  const prev=JSON.stringify([s,localStorage,questNotices])
  for(const k of ['memory','film','pose']){
   showLesson(i,0,k)
   for(let j=0;j<(k==='memory'?rows.length:1);j++)nextLesson(lessonCursor.id)
   ok(prev===JSON.stringify([s,localStorage,questNotices]),'isolated replay')
  }
  for(const value of [[i,rows.length],[i,-1],[(i+1)%5,0],[5,0],null]){
   let error=false
   try{prepareJourney({...packedJourney(s),pendingLesson:value})}catch{error=true}
   ok(error,'invalid checkpoint')
  }
 }
 return {checks}
}
