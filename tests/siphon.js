async()=>{
 let checks=0,wins=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m+' '+[mode,panel,personalStage(3),s.zone,b?.i])}
 render=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 for(const storyPace of [false,true])for(const xp of [440,620,820,1570]){
  s={...fresh(),started:true,xp,storyPace};reconcileSkills(s);spawn(3,12,16);roam()
  const site=name=>optionsHere().find(o=>o.kind===name)
  interact(site('reading'));recordPersonal(3,true)
  ok(personalStage(3)===2&&s.personalPin===4&&panel===inkActs[2][0],'accept')
  for(const n of [2,3,4]){
   loadSlot(0)
   const o=site(n===3?'exchange':'reading')
   ok(stepObject(trackedStep())===o&&marker(o).tracked&&pathTo(o.x,o.y),'navigation')
   interact(o)
   if(n===3)ok(ui().innerHTML.includes('weather reports')&&ui().innerHTML.includes('Professor Aldren'),'both actions')
   inkScene(n,0);inkNext(n)
   ok(personalStage(3)===n&&!personalEvent(3,inkQuest.story.steps[n-2].event),'no bypass')
   for(let j=0;j<inkActs[n][1].length;j++)inkScene(n,j)
   ok(panel===inkActs[n][0],'scene')
   inkNext(n)
   ok(readSlot(0)?.personal[3]===n+1,'checkpoint')
  }
  ok(inkFight()&&currentEnemy()[0]==='Living Grimoire','boss')
  b.i=3;b.order=[3,0,1,2,4];b.r=2;await act(0)
  ok(b.charge===1&&currentEnemy()[8].includes(skills[3][0][0]),'copy')
  b.r=3;ok(aoe()&&currentEnemy()[4]===50,'overflow')
  b.i=4;await act(0);ok(b.exposed&&!b.charge&&!b.copied,'vulnerability')
  const hp=b.life
  b.i=3;b.order=[3,0,1,2,4];await act(1);ok(!b.exposed&&b.life<hp-100,'bonus')
  finish(false);retryBattle();ok(inkFight()&&mode==='fight'&&!b.charge,'retry')
  b.cmd='escape';escapeBattle();loadSlot(0)
  ok(!personalLearned(3)&&personalStage(3)===5,'escape')
  startWild([6],'ink')
  const old=[s.xp,s.gold,s.counts[6]].join()
  Math.random=()=>.29
  for(let t=0;mode==='fight'&&t<140;t++){
   if(mustRelease())await releaseArc(0)
   else{
    const i=b.i,k=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],[3,0,1]][i].find(k=>!cooldownLeft(i,k))
    await act(k)
   }
  }
  ok(mode==='win'&&personalLearned(3)&&!s.personalPin,'win');wins++
  ok(old===[s.xp,s.gold,s.counts[6]].join(),'no real wager or normal loot')
  backFromBattle();ok(panel===inkActs[6][0],'invoice')
  loadSlot(0)
  const state=JSON.stringify([s,localStorage])
  for(const n of [2,3,4,6])for(let j=0;j<inkActs[n][1].length;j++)inkScene(n,j,true)
  ok(personalLearned(3,prepareJourney(packedJourney(s)).q),'backup')
  ok(state===JSON.stringify([s,localStorage]),'replay')
  ok(available('move',3,4)===(xp>=820),'level gate')
  roam()
  if(xp<820){
   s.xp=819;reconcileSkills(s);startWild([0]);finish(true)
   ok(b.activated.includes(3)&&available('move',3,4),'activation');backFromBattle()
  }
  for(const [h,x,y,n] of [[0,0,0,-1],[2,2,0,0],[9,0,1,1],[15,1,3,0],[19,3,1,1],[19,2,2,0],[20,1,1,-1]]){
   startWild([6,8]);aim(1);b.order=[3,0,1,2,4];b.i=3;b.cmd='ability';b.instability=h
   b.units[1].dot=[x,y]
   const hp=b.life
   if(h===20){await act(4);ok(b.life===hp&&mustRelease(),'forced release');finish(false);backFromBattle();continue}
   ok(combat().includes('Arcane Siphon')&&!moveDetails(3,4).includes('NaN'),'menu')
   const dmg=abilityValues(3,4).d
   await act(4)
   ok(b.life===hp-dmg&&arcNow()===Math.max(0,h-4),'damage + reduction')
   ok(b.dot.join()===[x+(n===0),y+(n===1)].join()&&b.units[0].dot.join()==='0,0','single effect')
   ok(cooldownLeft(3,4)===3,'cooldown')
   b.i=3;await act(4);ok(b.i===3&&b.life===hp-dmg,'no double cast')
   finish(false);backFromBattle()
  }
 }
 return {checks,wins}
}
