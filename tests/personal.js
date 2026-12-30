()=>{
 let checks=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m)}
 const copy=x=>JSON.parse(JSON.stringify(x))
 render=()=>{};statusUI.active=()=>false
 function begin(xp){
  s={...fresh(),started:true,xp};reconcileSkills(s);spawn();roam()
 }
 for(const xp of [0,439,440,819,820,1570]){
  begin(xp)
  const old=JSON.stringify(s)
  quests();personalList()
  for(let i=0;i<5;i++){
   personalPage(i);ok(panel==='Quest journal','undiscovered details hidden')
   if(xp<440)visitPersonal(i)
   ok(!personalLearned(i)&&!personalEvent(i,'finish'),'unpublished quest')
  }
  ok(old===JSON.stringify(s),'read only')
  ok(personalReady()===(xp>=440),'level gate')
 }
 for(const town of [0,1,2,3]){
  begin(820);spawn(town,...(town?[12,town===3?16:11]:[12,14]))
  const inn=optionsHere().find(o=>o.kind==='inn')
  ok(inn&&pathTo(inn.x,inn.y),'reachable inn '+town)
  s.personal=names.map((_,i)=>Number(i===town))
  personalPage(town);visitPersonal(town)
  ok(s.personalPin===town+1&&personalStage(town)===1,'pin')
  ok(readSlot(0).personalPin===town+1,'autosave')
  interact(inn)
  ok(s.zone===7&&panel===names[town],'inn talk')
  roam();recordPersonal(town);ok(personalStage(town)===1,'dismiss')
  personalPage(town);visitPersonal(town);recordPersonal(town)
  ok((town<=3?s.personalPin===town+1:!s.personalPin)&&personalStage(town)===2,'preserve live Wolf pin, retire waiting openings')
  ok(readSlot(0).personal[town]===2,'opening saved')
 }
 begin(820);s.personal=names.map(()=>1);spawn(7,12,10)
 const before=JSON.stringify([s.sp,s.talent,s.quests,s.gold,s.bag,s.track])
 for(const i of [4,0,3,1,2]){
  personalPage(i);visitPersonal(i);recordPersonal(i);recordPersonal(i)
  ok(personalStage(i)===2&&!personalLearned(i),'opening only')
  ok(writeSlot(1)&&readSlot(1).personal[i]===2,'manual save')
 }
 s.chapter=3;s.won=true;reconcileSkills(s)
 ok(s.personal.every(n=>n===2),'story progress')
 ok(before===JSON.stringify([s.sp,s.talent,s.quests,s.gold,s.bag,s.track]),'no costs')
 backupPage();const code=$('journey').value
 begin(440);backupPage(true);$('journey').value=code;importJourney();confirmJourney()
 ok(s.personal?.every(n=>n===2)&&s.won,'backup restore')
 const invalid=[{personal:[6,0,0,0,0]},{personal:[1]},{personalPin:5},{personal:null},{personalPin:0},{xp:439},{personal:[0,-1,0,0,0]}]
 for(const fields of invalid){
  let rejected=false
  try{prepareJourney({...copy(s),...fields})}catch{rejected=true}
  ok(rejected,'bad record '+JSON.stringify(fields))
 }
 // Only the test VM supplies a final objective and a registered skill.
 const p=personalQuests[0],slot=7
 p.story={slot,line:'Thank you.',steps:[{event:'return',ready:q=>q.zone===7}]}
 skills[0][slot]=[p.reward];moveCards[0][slot]=[p.reward];skillCooldowns[0][slot]=3
 ok(!available('move',0,slot)&&!personalEvent(0,'wrong'),'locked')
 training=true;ok(!personalEvent(0,'return'),'practice');training=false
 testOrigin={};ok(!personalEvent(0,'return'),'lab');testOrigin=null
 ok(personalEvent(0,'return')&&personalLearned(0),'reward')
 ok(!personalEvent(0,'return')&&available('move',0,slot),'once')
 s=readSlot(0);s.talent[0]=[];reconcileSkills(s)
 ok(personalLearned(0)&&available('move',0,slot),'permanent')
 calmUI=false;ok(journalSeal('done').split('<svg').length===9,'eight cels')
 calmUI=true;ok(journalSeal('done').split('<svg').length===2,'still frame')
 return {checks}
}
