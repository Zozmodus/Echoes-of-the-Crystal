()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 function begin(pace=false){
  s={...fresh(),xp:440,started:true,storyPace:pace}
  reconcileSkills(s);spawn();roam();resetNotices()
 }
 const active=()=>selectedQuest()?.id
 const list=()=>s.questHistory?.join(',')
 for(const pace of [true,false]){
  begin(pace);takeQuest(0);ok(active()==='hour'&&!goal,'plain accept')
  takeQuest(1,true);ok(active()==='nets'&&list()==='hour'&&!route.length,'track without walk')
  s.found=[7,10,12];claim(0);ok(active()==='nets','background')
  s.kills=3;ok(active()==='nets','ready is not completed')
  claim(1);ok(active()==='hour'&&!list(),'resume')
  begin(pace);interact(optionsHere().find(o=>o.kind==='inn'))
  recordPersonal(0,false);ok(active()==='hour'&&personalStage(0)===2,'Wolf accepted silently')
  personalPage(0);journalPin(4);ok(active()==='duty'&&list()==='hour','pin Wolf')
  takeQuest(0,true);takeQuest(1,true)
  ok(list()==='moonmint,duty,hour','nested')
  ok(writeSlot(1),'save A')
  trackingOptions();chooseTracking(1);ok(s.manualTracking&&writeSlot(2),'save B')
  s.kills=3;claim(1);ok(!selectedQuest(),'manual no resumption')
  loadSlot(1);ok(!s.manualTracking&&list()==='moonmint,duty,hour'&&active()==='nets','restore A')
  s.kills=3;claim(1);ok(active()==='moonmint'&&list()==='duty,hour','first resume')
  s.found=[7,10,12];claim(0);ok(active()==='duty'&&list()==='hour','second resume')
  s.personal[0]=5;retireQuest(abilityQuest(0));ok(active()==='hour'&&!list(),'third resume')
  loadSlot(2);ok(s.manualTracking&&active()==='nets','restore B')
  journalDetail(1);journalPin(1);ok(!selectedQuest()&&!list(),'explicit stop')
  s.kills=3;claim(1);ok(!selectedQuest(),'background after stop')
  begin(pace);s.personal=[1,1,1,1,1]
  for(const d of questBook)selectQuest(d)
  ok(list()==='ink,recipe,dance,duty,seals','cap')
  selectQuest(questBook[6]);ok(list()==='call,ink,dance,duty,seals','unique')
  s.questHistory=['missing','nets','nets',false,'recipe','call','ink','hour'];s.personal[3]=2;s.personal[4]=2
  ok(writeSlot(1)&&readSlot(1).questHistory.join(',')==='nets,call,ink,hour','clean invalid and unavailable')
  const old={...s,personalPin:1,track:2};delete old.questHistory
  const q=prepareJourney(old).q
  ok(q.questHistory.join(',')==='hour'&&q.personalPin===1,'legacy fallback')
  begin(pace);s.track=3;startWild([5],'seal');finish(true);backFromBattle()
  ok(active()==='seals','first seal')
  startWild([9],'seal');finish(true);backFromBattle();ok(active()==='hour','fallback')
  begin(pace);s.won=true;s.chapter=3;takeQuest(0,true);s.found=[7,10,12];claim(0)
  ok(!selectedQuest(),'no finished fallback')
  begin(pace);stopTracking();takeQuest(0);ok(!selectedQuest(),'accept after stop')
  begin(pace);interact(optionsHere().find(o=>o.kind==='inn'));recordPersonal(0,true)
  ok(active()==='duty'&&list()==='hour'&&!goal,'accompany and track')
  s.zone=7;s.homeTown=2;s.personal[0]=2;takeQuest(0,true)
  dutyPage(2,0);dutyScenes[2].forEach((_,j)=>dutyNext(2,j))
  ok(active()==='moonmint'&&personalStage(0)===3,'story scene respects pin')
 }
 return {checks}
}
