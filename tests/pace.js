()=>{
 let checks=0
 const ok=(v,msg)=>{if(!v)throw Error(msg);checks++}
 render=toast=()=>{};statusUI.active=()=>false;Math.random=()=>.99
 playCutscene=(_,done)=>done()
 showTitleScreen();pacePage(true)
 ok(panel==='Adventure Pace'&&!s.started&&!s.storyPace,'new adventure')
 choosePace(true,true)
 ok(s.started&&readSlot(0).storyPace,'selected Story')
 s.rate=.5;writeSlot(1)
 const legacy={...s};delete legacy.storyPace
 ok(prepareJourney(legacy).q.storyPace===false,'old save')
 for(const bad of [null,1,'true',{}]){
  let rejected=false
  try{prepareJourney({...s,storyPace:bad})}catch{rejected=true}
  ok(rejected,'malformed pace')
 }
 backupPage();const code=$('journey').value
 const switchTo=v=>{prefs();pacePage();choosePace(v,false)}
 switchTo(false)
 ok(!readSlot(0).storyPace&&readSlot(1).storyPace&&s.rate===.5,'independent slots and frequency')
 backupPage(true);$('journey').value=code;importJourney();confirmJourney()
 ok(s.storyPace&&s.rate===.5,'export import')
 for(const story of [false,true]){
  for(const ids of [[0],[6],[6,6],[6,1],[9]]){
   s={...fresh(),started:true,storyPace:story};reconcileSkills(s);roam()
   startWild(ids);pacePage();choosePace(!story,false)
   ok(s.storyPace===story&&mode==='fight','combat lock')
   const base=ids.reduce((t,id)=>t+bestiary[id][5],0),gold=s.gold+Math.round(ids.reduce((t,id)=>t+bestiary[id][7],0)*(story?1.5:1))
   finish(true);finish(true)
   ok(s.xp===(story?Math.round(base*1.5):base)&&s.gold===gold&&readSlot(0).xp===s.xp,'once per battle')
   ok(outcome(true).includes('Story bonus')===story,'bonus label')
   backFromBattle();const xp=s.xp;switchTo(!story)
   ok(s.gold===gold&&s.xp===xp&&s.storyPace!==story,'future only')
  }
 }
 s={...fresh(),started:true,storyPace:true,xp:439};reconcileSkills(s);roam()
 startWild([9]);finish(true)
 ok(s.xp===927&&level()===7&&b.advanced&&b.personal&&b.revealed===30,'all crossed milestones')
 ok(b.earned===7&&s.sp.every(v=>v===13),'cumulative SP')
 backFromBattle();startWild([9]);finish(false)
 ok(s.xp===927,'defeat')
 retryBattle();b.cmd='escape';escapeBattle()
 ok(s.xp===927,'escape')
 startWild([9]);finish(true);backFromBattle();startWild([9]);finish(true)
 ok(level()===10&&outcome(true).includes('Maximum level')&&s.sp.every(v=>v===24),'cap')
 return {checks}
}
