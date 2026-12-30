async()=>{
 let checks=0,wins=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m+' '+[mode,panel,personalStage(4),s.zone,b?.i])}
 render=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 for(const storyPace of [false,true])for(const xp of [440,620,820,1570]){
  s={...fresh(),started:true,xp,storyPace};reconcileSkills(s);spawn(2,12,11);roam()
  const site=n=>optionsHere().find(pineQuest.story.steps[n-2].matches)
  interact(site(2));recordPersonal(4,true)
  ok(personalStage(4)===2&&s.personalPin===5&&panel===pineActs[2][0],'accept')
  for(const n of [2,3,4,5]){
   loadSlot(0)
   const o=site(n)
   ok(stepObject(trackedStep())===o&&marker(o).tracked&&pathTo(o.x,o.y),'navigation')
   interact(o)
   if(n===3||n===4)ok(ui().innerHTML.includes('pineScene('+n+')'),'house')
   pineScene(n,0);pineNext(n)
   ok(personalStage(4)===n&&!personalEvent(4,pineQuest.story.steps[n-2].event),'no bypass')
   for(let j=0;j<pineActs[n][1].length;j++)pineScene(n,j)
   ok(panel===pineActs[n][0],'scene')
   pineNext(n)
   ok(readSlot(0)?.personal[4]===n+1,'checkpoint')
  }
  ok(wardenFight()&&currentEnemy()[0]==='Hollow Warden','boss')
  b.i=4;b.order=[4];b.r=1;await act(0)
  ok(b.rooted===2&&b.r===2&&aoe(),'roots')
  b.i=4;b.order=[4];b.r=4;b.life=1100;await advanceTurn(4)
  ok(b.life>1100&&b.r===5,'drain')
  b.i=4;b.order=[4];await advanceTurn(4)
  ok(b.bark===130,'bark')
  const hp=b.life;strikeFoe(b.units[0],145,2)
  ok(b.life===hp-15&&!b.bark,'bark cap')
  finish(false);retryBattle();ok(wardenFight()&&mode==='fight'&&!b.bark,'retry')
  b.cmd='escape';escapeBattle();loadSlot(0)
  ok(!personalLearned(4)&&personalStage(4)===6,'escape')
  startWild([6],'warden')
  const old=[s.xp,s.gold,s.counts[6]].join()
  Math.random=()=>.29
  for(let t=0;mode==='fight'&&t<140;t++){
   if(mustRelease())await releaseArc(0)
   else{
    const i=b.i,k=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],[3,0,1]][i].find(k=>!cooldownLeft(i,k))
    await act(k)
   }
  }
  ok(mode==='win'&&personalLearned(4)&&!s.personalPin,'win');wins++
  ok(old===[s.xp,s.gold,s.counts[6]].join(),'no normal loot')
  backFromBattle();ok(panel===pineActs[7][0],'reunion')
  loadSlot(0)
  const state=JSON.stringify([s,localStorage])
  for(const n of [2,3,4,5,7])for(let j=0;j<pineActs[n][1].length;j++)pineScene(n,j,true)
  ok(personalLearned(4,prepareJourney(packedJourney(s)).q),'backup')
  ok(state===JSON.stringify([s,localStorage]),'replay')
  ok(available('move',4,5)===(xp>=820),'level gate')
  roam()
  if(xp<820){
   s.xp=819;reconcileSkills(s);startWild([0]);finish(true)
   ok(b.activated.includes(4)&&available('move',4,5),'activation');backFromBattle()
  }
  for(let i=0;i<4;i++){
   startWild([8]);b.order=[4,0,1,2,3];b.i=4;b.cmd='ability'
   await act(5);ok(!b.picking&&!busy&&!cooldownLeft(4,5),'no target')
   b.hp[i]=0;b.hp[(i+1)%4]=0;b.cooldowns[i][1]=2
   b.harmony=i===3?20:0;b.chain=i===2?[0,1,2]:[]
   ok(combat().includes('Raise These Children')&&moveDetails(4,5).includes('One fallen ally'),'menu')
   await act(5,i);ok(!b.hp[i]&&!b.picking,'no bypass')
   await act(5);ok(b.picking==='raise'&&combat().includes(names[i]),'pick')
   await act(5,4);await act(2,(i+2)%4);ok(b.picking==='raise','invalid')
   openCmd('ability');ok(!b.picking&&!cooldownLeft(4,5),'cancel')
   await act(5);await act(5,i)
   ok(b.hp[i]===Math.round(.3*cap(i))&&b.hp[(i+1)%4]===0,'revival')
   ok(!b.order.includes(i)&&cooldownLeft(i,1)===2&&cooldownLeft(4,5)===5,'turn order')
   ok(b.harmony===[3,3,9,20][i]&&b.chain.at(-1)===5&&b.chain.length<=4&&harmonyStep(5).repeat,'chain')
   b.i=4;await act(5);ok(!b.picking,'cooldown')
   beginRound();ok(b.order.includes(i),'joins')
   for(let n=0;n<5;n++)completeCooldownTurn(4,-2)
   ok(cooldownLeft(4,5)===0,'five turns')
   finish(false);backFromBattle()
  }
 }
 return {checks,wins}
}
