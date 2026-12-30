()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const begin=storyPace=>{s={...fresh(),started:true,storyPace};reconcileSkills(s);spawn();roam();resetNotices()}
 for(const pace of [false,true]){
  begin(pace)
  takeQuest(0,true);ok(questNotices.length===1&&questNotices[0].event==='accept','accepted')
  resetNotices()
  spawn(4,5,16)
  for(const id of [7,10,12]){
   const herb=optionsHere().find(o=>o.kind==='herb'&&o.id===id)
   interact(herb);interact(herb)
   if(id!==12){
    ok(!questNotices.length,'silent pickup')
    ok(trackerHTML(trackedStep()).includes('partial')&&trackerHTML(trackedStep()).includes(s.found.length+'/3'),'counter')
   }
  }
  ok(questNotices.length===1&&questNotices[0].count==='3/3'&&trackedStep().a.text.includes('Mira'),'return')
  claim(0);const gold=s.gold;claim(0)
  ok(s.gold===gold&&questNotices.length===1&&questNotices[0].event==='finish','reward supersedes old notice once')
  loadSlot(0);ok(!questNotices.length,'no stale banners')
  begin(pace);takeQuest(1);resetNotices();s.track=2
  startWild([0]);finish(true);backFromBattle()
  ok(!questNotices.length&&s.kills===1&&journalEntry(questBook[1]).text.includes('1/3'),'silent untracked kill')
  startWild([0,0,0]);finish(true);finish(true)
  ok(s.kills===3&&s.track===2&&questNotices.length===1&&questNotices[0].event==='ready','one battle notice')
  backFromBattle();resetNotices();startWild([0]);finish(true);backFromBattle()
  ok(!questNotices.length,'no repeats')
  begin(pace);s.track=3
  ok(trackerHTML(trackedStep()).includes('0/2'),'empty seal count')
  startWild([5],'seal');finish(true);backFromBattle()
  ok(!questNotices.length&&trackerHTML(trackedStep()).includes('1/2'),'first seal silent')
  startWild([9],'seal');finish(true);backFromBattle()
  ok(questNotices.length===1&&questNotices[0].event==='finish','final seal only')
  begin(pace);s.xp=440;interact(optionsHere().find(o=>o.kind==='inn'))
  ok(panel==='Wolf'&&questNotices[0].event==='discover','discovery')
  recordPersonal(0);ok(questNotices.length===1,'opening deduplicated')
  resetNotices();questCountDone(0);questCountDone(1)
  ok(questNotices.length===1&&questNotices[0].ids.length===2,'grouped')
 }
 const a={requirements:[{label:'One',n:4,total:4},{label:'Two',n:1,total:5}]}
 ok(trackedCounts(a,false).includes('1/2')&&trackedCounts(a,true).includes('full'),'combined counts')
 a.requirements.push(...a.requirements)
 ok(trackedCounts(a,true).includes('2/4'),'summary')
 return {checks}
}
