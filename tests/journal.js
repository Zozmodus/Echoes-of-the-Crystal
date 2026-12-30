()=>{
 let checks=0
 const ok=(v,msg)=>{if(!v)throw Error(msg);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const entry=i=>journalEntry(questBook[i])
 s={...fresh(),started:true};reconcileSkills(s);spawn();roam()
 ok(journalRows('all').length===4&&!journalRows('ability').length,'hidden before level 5')
 ok(!entry(4).reward&&!entry(4).past.length,'no technique')
 for(let i=0;i<4;i++){
  s.chapter=i
  ok(entry(2).past.length===i&&!!entry(2).where,'current chapter')
  if(i<2)ok(!JSON.stringify(entry(2)).includes('Hour Gate'),'later steps hidden')
 }
 s.won=true;ok(entry(2).past.length===4&&!entry(2).text,'ferry complete')
 s.won=false;s.chapter=0;s.xp=440;reconcileSkills(s)
 const initial=JSON.stringify(s)
 for(const [f,n] of [['all',4],['main',1],['side',2],['ability',0],['special',1],['done',0]]){
  quests(f);ok(journalRows(f).length===n,f)
 }
 ok(JSON.stringify(s)===initial,'filters read only')
 quests();journalOpen(2);journalPin(2)
 ok(s.track===4&&targetZone()===-1&&readSlot(0).track===4,'untrack persisted')
 journalPin(2);ok(s.track===2,'track again')
 takeQuest(0);interact(optionsHere().find(o=>o.kind==="inn"));personalPage(0);journalPin(4)
 ok(s.personalPin===1&&personalStage(0)===1&&!entry(0).tracked,'single pin')
 spawn(4,7,16);roam()
 for(const id of [7,10,12]){
  interact({kind:'herb',id});ok(s.personalPin===1&&entry(4).tracked,'pickup respects pin')
  if(id!==12)ok(entry(0).text.includes(s.found.length+'/3'),'count')
 }
 ok(entry(0).state==='ready'&&entry(0).past.length===2,'ready')
 claim(0);ok(entry(0).done&&entry(0).past.length===3&&s.personalPin===1,'claimed')
 personalPage(0);journalPin(4);ok(!s.personalPin&&!entry(4).tracked&&personalStage(0)===1,'stop without abandoning')
 for(let stage=1;stage<=5;stage++){
  s.personal[0]=stage;const a=entry(4)
  ok(a.past.length===stage-1,'history')
  ok(a.reward.includes(intercession)===(stage===5),'reward reveal')
  if(stage<5)ok(!JSON.stringify(a).includes('travelers'),'no travelers yet')
  if(stage===4){s.passSeen=true;ok(entry(4).text.includes('travelers')&&writeSlot(1)&&readSlot(1).passSeen,'retry')}
 }
 ok(journalRows('done').length===2&&entry(4).done&&!entry(4).usable,'early win')
 s.personal[1]=2;ok(entry(5).state==='active'&&entry(5).text.includes('Vela'),'Lily follow-up')
 s.badges=[9];ok(entry(3).past[0].includes('sky')&&entry(3).text.includes('brass'),'seal order')
 s.badges.push(5);ok(entry(3).done&&!entry(3).text&&entry(3).past.length===2,'both seals')
 ok(entry(3).reward.includes('25 bonus gold')&&!entry(3).reward.includes('SP'),'fixed seal bonus')
 ok(personalPublished(4)&&!journalRows('ability').some(d=>d.hero===4),'undiscovered grove')
 let invalid=false
 try{prepareJourney({...s,personal:[2,0,0,0,0],passSeen:true})}catch{invalid=true}
 ok(invalid,'no future pass event')
 return {checks}
}
