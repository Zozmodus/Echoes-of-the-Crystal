()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 for(let i=0;i<5;i++){
  const cue=lessonRows(i).indexOf(null)
  s={...fresh(),started:true,xp:620,personal:[0,0,0,0,0],pendingLesson:[i,cue]}
  s.personal[i]=[5,5,6,6,7][i];grantTechnique(s,i)
  reconcileSkills(s);spawn();roam()
  if(i===0){
   const play=playDuet,clips=[]
   playDuet=(canvas,cursor,clip)=>clips.push(clip)
   for(let j=0;j<cue;j++){
    showLesson(0,j,'memory')
    ok(j ? ui().innerHTML.includes('summit-'+(j-1)+'.webp')&&clips.length===1 : ui().innerHTML.includes('id=storyArt')&&clips[j]===dutyFilms['summit'+j]&&clips[j].movie===overlookFilm,'overlook memory '+j)
   }
   playDuet=play
   roam()
  }
  const raw=packedJourney(s)
  for(const issue of ['tile','tree','both']){
   const record=JSON.parse(JSON.stringify(raw))
   if(issue!=='tree')record.x=999
   if(issue!=='tile')record.talent[i]=[0,0]
   localStorage[records[1]]=JSON.stringify(record)
   loadSlot(1)
   ok(panel===(issue==='tile'?'Location recovered':'Skill points refunded'),'explain repair')
   ok(ui().innerHTML.includes('continueLesson()'),'resume after repair')
   continueLesson()
   ok(panel==='Ability learned'&&lessonCursor.i===i&&lessonCursor.j===cue,'right scene')
   ok(readSlot(0).pendingLesson[1]===cue&&can(s.x,s.y),'persist repair')
  }
  const saved=localStorage[records[0]],write=localStorage.setItem
  localStorage.setItem=()=>{throw Error('quota')}
  loadSlot(0)
  ok(panel==='Progress not saved'&&ui().innerHTML.includes('continueLesson()'),'quota notice')
  backupPage()
  const q=prepareJourney(JSON.parse(atob($('journey').value.slice(5)))).q
  ok(q.pendingLesson[1]===cue&&ui().innerHTML.includes('continueLesson()'),'export preserves cue')
  continueLesson()
  nextLesson(lessonCursor.id,-1)
  ok(lessonCursor.j===cue-1&&panel!=='Progress not saved'&&localStorage[records[0]]===saved,'temporary continuation')
  localStorage.setItem=write
  nextLesson(lessonCursor.id)
  ok(saveOK&&panel==='Ability learned','retry')
  for(let j=cue;j<lessonRows(i).length;j++)nextLesson(lessonCursor.id)
  ok(!readSlot(0).pendingLesson&&personalLearned(i)&&s.questAbilities.length===1,'no duplicates')
  const done=s
  previewJourney(prepareJourney(raw),false)
  ok(ui().innerHTML.includes('Finale in progress')&&!ui().innerHTML.includes(personalQuests[i].reward),'spoiler free')
  confirmJourney()
  ok(panel==='Ability learned'&&lessonCursor.owner!==done,'import checkpoint')
  reviewRecovery();confirmJourney()
  ok(!s.pendingLesson&&personalLearned(i),'restore completed save')
 }
 return {checks}
}
