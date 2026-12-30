()=>{
 let checks=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m)}
 render=toast=()=>{};statusUI.active=()=>false
 for(const storyPace of [false,true]){
  s={...fresh(),started:true,storyPace,xp:440,quests:[1,1],personal:[4,0,0,0,0],track:3}
  reconcileSkills(s);spawn(4,22,7);roam();resetNotices()
  questCountDone(0);questCountDone(1)
  questNotices[0].elapsed=700
  questCountDone(1)
  ok(questNotices.length===1&&questNotices[0].ids.join()==='0,1','duplicate during grouped banner')
  announceQuest(0,'finish','Delivered')
  ok(questNotices[0].title==='Dewdrops defeated'&&questNotices[0].elapsed===700,'remaining count')
  startWild([5],'seal');finish(true)
  ok(outcome(true).includes('1/2')&&outcome(true).includes('sky seal'),'victory counter')
  backFromBattle();stopTracking()
  ok(!victoryObjective(),'manual empty')
  selectQuest(abilityQuest(0))
  for(const escape of [false,true]){
   startWild([6],'duty')
   if(escape){b.cmd='escape';escapeBattle()}
   else{finish(false);backFromBattle()}
   loadSlot(0)
   ok(personalStage(0)===4&&!personalLearned(0)&&s.personalPin===1,'retry after reload')
  }
  startWild([6],'duty');finish(true);backFromBattle();roam()
  ok(personalLearned(0)&&!available('move',0,7),'earned early')
 }
 // Register a test-only follow-up to exercise simultaneous unlocks.
 const p=personalQuests[1],k=skills[1].length
 p.story={slot:k,line:'Fixture',steps:[{event:'perform',objective:'Visit the stage',zone:3,location:'Meridian',ready:()=>true}]}
 skills[1][k]=[p.reward];moveCards[1][k]=[p.reward];skillCooldowns[1][k]=3
 for(const storyPace of [false,true]){
  s={...fresh(),started:true,storyPace,xp:819,personal:[5,2,0,0,0],personalPin:2}
  grantTechnique(s,0);reconcileSkills(s);spawn();roam()
  ok(victoryObjective().includes('Visit the stage'),'follow-up matches guide')
  ok(personalEvent(1,'perform'),'second reward')
  loadSlot(0)
  ok(personalLearned(1)&&!available('move',1,k),'saved early')
  startWild([0]);finish(true);finish(true)
  ok(b.activated.join()==='0,1'&&outcome(true).split('Quest abilities activated').length===2,'one summary')
  backFromBattle();loadSlot(0)
  ok(available('move',0,7)&&available('move',1,k),'both persist')
  startWild([0]);finish(true);ok(!b.activated.length,'no repeated unlock');backFromBattle()
 }
 return {checks}
}
