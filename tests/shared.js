()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const find=kind=>optionsHere().find(o=>o.kind===kind)
 function begin(pace,xp=440){
  s={...fresh(),started:true,storyPace:pace,xp}
  reconcileSkills(s);spawn();roam();resetNotices()
 }
 for(const pace of [false,true]){
  begin(pace,439)
  ok(!marker(find('inn')),'locked')
  interact(find('inn'));interact(find('rest'))
  ok(!localQuests(find('rest')).length&&panel==='Maren','services without quests')
  begin(pace)
  ok(!marker(find('inn')),'hidden natural encounter')
  interact(find('inn'));ok(panel==='Wolf','first encounter')
  roam();stepOutside();interact(find('inn'))
  ok(!panel&&personalStage(0)===1,'no repeat')
  s.personal=[1,1,1,1,1];selectQuest(abilityQuest(3));resetNotices()
  const desk=find('rest'),list=localQuests(desk)
  ok(list.length===5&&list[0].d.hero===3&&marker(desk).tracked,'pin first')
  ok(marker(desk).multiple&&markerLabel(desk).includes('Multiple'),'more badge')
  const before=JSON.stringify(s)
  interact(desk);ok(panel==='Maren'&&before===JSON.stringify(s)&&!questNotices.length,'browse silently')
  chooseLocal(7);ok(panel===names[3],'open selected')
  returnLocal();ok(panel==='Maren'&&before===JSON.stringify(s),'return unchanged')
  chooseLocal(4);recordPersonal(0,false);ok(personalStage(0)===2&&s.personalPin===4,'keep pin')
  roam();stepOutside();spawn(2,12,11)
  ok(localQuests(find('inn')).length===5,'Frostpine step available alongside others')
  interact(find('inn'));ok(panel==='Maren','choice before cutscene')
  chooseLocal(4);ok(panel===wolfQuest,'start selected scene')
  roam();ok(writeSlot(1),'save')
  loadSlot(1);ok(marker(find('rest')).multiple&&localQuests(find('rest'))[0].d.hero===3,'restore list')
  const old=sharedPlace;chooseLocal(4);ok(old!==find('rest')&&panel!==wolfQuest,'ignore stale choice')
  s.personal=[2,2,2,2,2];delete s.personalPin
  ok(!marker(find('rest')).multiple,'only Wolf left')
  s.personal[0]=3;ok(!marker(find('rest')),'no stale badge')
  begin(pace)
  const giver=find('quest');giver.questIds=['moonmint','nets','nets','missing']
  s.quests=[1,0];s.found=[7,10,12];s.track=1
  ok(localQuests(giver).length===2&&marker(giver).tracked,'unique and tracked first')
  s.track=2
  ok(marker(giver).state===3&&marker(giver).multiple,'turn in before available')
  interact(giver);ok(!s.seenOffers&&!questNotices.length,'list reveals no new offers')
  chooseLocal(0);const gold=s.gold;claim(0);claim(0)
  ok(s.gold===gold+60&&!marker(giver).multiple,'reward once and badge removed')
  interact(giver);ok(panel==='Garr','single offer directly')
  takeQuest(1,true);s.kills=3;claim(1);ok(!marker(giver),'all cleared')
 }
 return {checks}
}
