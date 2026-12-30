()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const freshAt=(xp,storyPace,z,won=false)=>{
  s={...fresh(),started:true,xp,storyPace,won,chapter:won?3:0}
  reconcileSkills(s);spawn(z,12,z===3?16:11);roam();resetNotices()
 }
 const site=i=>optionsHere().find(o=>i?fieldHero(o)===i:o.kind==='inn')
 for(const pace of [false,true]){
  for(const xp of [439,440,620,820,1570]){
   for(let i=0;i<5;i++){
    const z=whispers[i][0]
    freshAt(xp,pace,z,xp===1570)
    const o=site(i)
    ok(o&&pathTo(o.x,o.y),'reachable '+i)
    ok(!journalRows('ability').length&&!personalGuide(i).includes(abilityQuest(i).title),'hidden')
    personalList();journalOpen(4+i);journalPin(4+i);visitPersonal(i)
    ok(panel==='Quest journal'&&!personalStage(i)&&!s.personalPin,'no bypass')
    ok(!!marker(o)===(xp>=440&&i===1),'only deliberate mark')
    roam();interact(o)
    if(xp<440){ok(!personalStage(i)&&!questNotices.length&&nextWhisper()===-1,'below threshold');continue}
    ok(panel===names[i]&&personalStage(i)===1&&journalRows('ability').length===1,'discover '+i)
    ok(questNotices.length===1&&questNotices[0].event==='discover'&&readSlot(0).personal[i]===1,'saved notice')
    ok(!s.personalPin&&s.track===2&&!canHear(i),'no pin or repeat clue')
    roam();resetNotices()
    if(i!==0){interact(o);ok(!questNotices.length,'no repeated announcement');roam()}
    s.homeTown=z;spawn(7,12,10);personalTalk(i);recordPersonal(i)
    ok(personalStage(i)===2&&!personalLearned(i)&&!s.personalPin,'resume at inn')
    if(i===1)ok(questState(abilityQuest(i)).state==='active'&&journalEntry(abilityQuest(i)).text.includes('Vela'),'Lily resumes');else if(i===2)ok(questState(abilityQuest(i)).state==='active'&&journalEntry(abilityQuest(i)).text.includes('Elio'),'Keanu resumes');else if(i===3)ok(questState(abilityQuest(i)).state==='active'&&journalEntry(abilityQuest(i)).text.includes('reading stand'),'Ermagerd resumes');else if(i===4)ok(questState(abilityQuest(i)).state==='active'&&journalEntry(abilityQuest(i)).text.includes('children'),'Suspense resumes')
   }
  }
  freshAt(440,pace,3)
  const npc=optionsHere().find(o=>o.kind==='chat')
  interact(npc);hearRumor()
  ok(s.rumors===2&&journalRumors().includes(whispers[1][1])&&!journalRows('ability').length,'local clue')
  ok(!questNotices.length&&!s.personalPin&&s.track===2,'quiet')
  ok(writeSlot(1)&&readSlot(1).rumors===2,'save clue')
  roam();interact(site(1));ok(!journalRumors()&&!s.rumors,'retire clue')
  loadSlot(1);ok(s.rumors===2&&!personalStage(1),'independent slot')
  for(let j=0;j<4;j++){roam();interact(npc);hearRumor()}
  ok(nextWhisper()===-1&&s.rumors===31&&!rumorButton(),'no duplicate rumors')
  freshAt(440,pace,2);spawn(2,14,12);walk(2,performance.now())
  ok(panel===names[4]&&personalStage(4)===1,'natural grove')
  freshAt(440,pace,3);training=true;interact(site(1));training=false
  ok(!s.personal&&!questNotices.length,'training')
  for(const value of [-1,32,1.5,'3']){
   let bad=false;try{prepareJourney({...s,rumors:value})}catch{bad=true}
   ok(bad,'reject malformed clues')
  }
 }
 return {checks}
}
