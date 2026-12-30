async()=>{
 let checks=0,wins=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m+' '+[mode,panel,personalStage(2),s.zone,b?.i])}
 render=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 for(const storyPace of [false,true])for(const xp of [440,620,820,1570]){
  s={...fresh(),started:true,xp,storyPace};reconcileSkills(s);spawn(1,12,11);roam()
  const site=name=>optionsHere().find(o=>o.kind==='house'&&o.label===name)
  interact(site('Mill'));recordPersonal(2,true)
  ok(personalStage(2)===2&&s.personalPin===3&&panel===kitchenActs[2][0],'accept')
  for(const n of [2,3,4]){
   loadSlot(0)
   const o=site(n===3?'Bakehouse':'Mill')
   ok(stepObject(trackedStep())===o&&marker(o).tracked&&pathTo(o.x,o.y),'navigation')
   interact(o)
   if(n===3)ok(ui().innerHTML.includes('birthday loaf')&&ui().innerHTML.includes('smoked salt'),'both actions')
   kitchenScene(n,0);kitchenNext(n)
   ok(personalStage(2)===n&&!personalEvent(2,recipe.story.steps[n-2].event),'no bypass')
   for(let j=0;j<kitchenActs[n][1].length;j++)kitchenScene(n,j)
   ok(panel===kitchenActs[n][0],'scene')
   kitchenNext(n)
   ok(readSlot(0)?.personal[2]===n+1,'checkpoint')
  }
  ok(gluttonFight()&&currentEnemy()[0]==='The Glutton','boss')
  const first=currentEnemy()[3];b.r=6
  ok(currentEnemy()[3]>first&&gluttonTier()===5,'growth')
  finish(false);retryBattle();ok(gluttonFight()&&mode==='fight'&&!gluttonTier(),'retry')
  b.cmd='escape';escapeBattle();loadSlot(0)
  ok(!personalLearned(2)&&personalStage(2)===5,'escape')
  startWild([6],'glutton')
  const old=[s.xp,s.gold,s.counts[6]].join()
  Math.random=()=>.29
  for(let t=0;mode==='fight'&&t<140;t++){
   if(mustRelease())await releaseArc(0)
   else{
    const i=b.i,k=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],[3,0,1]][i].find(k=>!cooldownLeft(i,k))
    await act(k)
   }
  }
  ok(mode==='win'&&personalLearned(2)&&!s.personalPin,'win');wins++
  ok(old===[s.xp,s.gold,s.counts[6]].join(),'no real wager or normal loot')
  backFromBattle();ok(panel===kitchenActs[6][0],'supper')
  loadSlot(0)
  const state=JSON.stringify([s,localStorage])
  for(const n of [2,3,4,6])for(let j=0;j<kitchenActs[n][1].length;j++)kitchenScene(n,j,true)
  ok(personalLearned(2,prepareJourney(packedJourney(s)).q),'backup')
  ok(state===JSON.stringify([s,localStorage]),'replay')
  ok(available('move',2,4)===(xp>=820),'level gate')
  roam()
  if(xp<820){
   s.xp=819;reconcileSkills(s);startWild([0]);finish(true)
   ok(b.activated.includes(2)&&available('move',2,4),'activation');backFromBattle()
  }
  for(const h of [0,3,6,19]){
   startWild([8]);b.order=[2,0,1,3,4];b.i=2;b.cmd='ability';b.hunger=h
   b.hp[2]=1;b.hp[1]=1
   const atk=attribute(2,0),matk=attribute(2,3),vit=attribute(2,1)
   ok(combat().includes('Second Serving')&&moveDetails(2,4).includes('Self'),'menu')
   await act(4)
   ok(b.hp[2]===1+Math.round(cap(2)*.1)&&b.hp[1]===1&&b.hunger===Math.max(0,h-6),'portion')
   ok(b.serving===2&&cooldownLeft(2,4)===3,'cast turn')
   ok(attribute(2,0)===Math.round(atk*1.15)&&attribute(2,3)===Math.round(matk*1.15)&&attribute(2,1)===vit,'stats')
   b.i=2;await act(4);ok(b.i===2&&b.serving===2,'cooldown')
   b.rest=2;ok(attribute(2,0)===Math.round(atk*(115+restedPercent())/100),'rest')
   b.rest=0;await common(1);ok(b.serving===1,'defend')
   b.i=2;await common(0);ok(!b.serving&&attribute(2,0)===atk&&cooldownLeft(2,4)===1,'expires')
   finish(false);backFromBattle()
  }
 }
 return {checks,wins}
}
