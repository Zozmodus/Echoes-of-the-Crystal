()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const begin=(xp,stage,storyPace)=>{
  s={...fresh(),started:true,xp,storyPace,personal:[stage,0,0,0,0]}
  reconcileSkills(s);spawn(4,22,7);roam();resetNotices()
 }
 for(const pace of [false,true]){
  for(const xp of [440,620,819,820,1570]){
   begin(xp,4,pace)
   const early=xp<820
   ok(!personalGuide(0).includes(intercession)&&!lockedReward(0)&&!learnedCard(0),'hidden until earned')
   startWild([6],'duty')
   ok(!available('move',0,7)&&!lockedReward(0),'no leaked command')
   b.awake=true
   ok(available('move',0,7)===(xp>=820)&&!personalLearned(0),'scripted use only')
   finish(true)
   ok(!outcome(true).includes(intercession),'no victory spoiler');const reward=learnedCard(0)
   ok(reward.includes(intercession)&&reward.includes('0 SP')&&reward.includes('40%')&&reward.includes('3 turns'),'reward')
   ok(reward.includes('Activates automatically')===early&&!reward.includes('Quest abilities activated'),'no duplicate')
   ok(reward.includes('Available in battle')===!early,'current availability')
   ok(personalGuide(0).includes('Preview ability')&&!personalGuide(1).includes('Preview ability'),'guide ownership')
   ok(personalLearned(0,readSlot(0))&&readSlot(0).xp===xp,'permanent')
   backFromBattle();roam();startWild([0]);b.i=0;b.cmd='ability'
   const snapshot=JSON.stringify([s,b])
   const menu=combat()
   ok(menu.includes('earnedLock')===early&&menu.includes('act(7)')===!early,'one command')
   ok(menu.includes('Locked · Lv 7')===early&&available('move',0,7)===!early,'gate')
   ok(JSON.stringify([s,b])===snapshot,'read only')
   backFromBattle();loadSlot(0)
   ok(!questNotices.length&&personalLearned(0)&&!lockedReward(1),'reload')
  }
  for(const enabled of [true,false]){
   begin(819,5,pace);questAudio=enabled
   let plays=0
   soundNotice=n=>{if(n.event==='finish')plays++}
   startWild([0]);finish(true);finish(true)
   const h=outcome(true)
   ok(b.activated.length===1&&h.includes(intercession)&&plays===Number(enabled),'one activation')
   ok(outcome(true)===h&&plays===Number(enabled),'redraw silent')
   backFromBattle();loadSlot(0);startWild([0]);finish(true)
   ok(!b.activated.length&&!outcome(true).includes('Quest abilities activated')&&plays===Number(enabled),'no replay')
  }
 }
 const summary=activationSummary([0,1,2])
 ok(summary.split('role=status').length===2&&[0,1,2].every(i=>summary.includes(names[i])&&summary.includes(personalQuests[i].reward)),'grouped')
 ok(!activationSummary([]),'no empty alert')
 return {checks}
}
