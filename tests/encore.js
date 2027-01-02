async()=>{
 function checkLine(n,j,replay=false){
  danceScene(n,j,replay)
  if(n===2&&j===7){
   const before=JSON.stringify(s)
   for(const [beat,pose] of ['neutral','conversation','plie','arabesque','arabesque'].entries()){
    const frame=ui().innerHTML
    ok(frame.includes('waltzCast')&&frame.includes('practiceRoom')&&frame.includes('data-pose="'+pose+'"'),'practice pose')
    ok(frame.includes('danceScene(2,7,'+replay+','+(beat+1)+')'),'manual rehearsal')
    danceScene(2,7,replay,beat+1)
   }
   ok(ui().innerHTML.includes('eighthStage')&&before===JSON.stringify(s),'resume stumble without changing quest')
  }
  if(n===2&&j>=7&&j<=10){
   ok(ui().innerHTML.includes('eighthStage'),'academy staging')
   if(j===8||j===9){
    ok(ui().innerHTML.includes('danceScene(2,'+j+','+replay+',1)'),'manual correction')
    if(j===9)ok(ui().innerHTML.includes(lilyLines[s.lilyCues['2-9']][0]),'saved retort')
    danceScene(2,j,replay,1)
    if(j===8)ok(ui().innerHTML.includes('Slow down and—'),'interruption')
   }
   ok(ui().innerHTML.includes('danceScene(2,'+(j+1)+','+replay+',0)'),'next beat')
   return
  }
  if(n===2&&j>=11&&j<=14){
   const before=JSON.stringify(s)
   ok(ui().innerHTML.includes('giltStage')&&ui().innerHTML.includes('danceScene(2,'+j+','+replay+',1)'),'gilt entry')
   danceScene(2,j,replay,1)
   ok(ui().innerHTML.includes('danceScene(2,'+(j+1)+','+replay+',0)')&&before===JSON.stringify(s),'gilt manual hold')
   return
  }
  const actor=ui().innerHTML.includes('class="academyActor"')
  ok(actor===(n===2&&lilyActs[n][1][j][0]==='Young Lily'),'academy scope')
  if(actor)ok(!ui().innerHTML.includes('lilyTemper')&&ui().innerHTML.includes('data-pose='),'whole story pose')
 }
 let checks=0,wins=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m+' '+[mode,panel,personalStage(1),s.zone,b?.i])}
 render=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 for(const storyPace of [false,true])for(const xp of [440,620,820,1570]){
  s={...fresh(),started:true,xp,storyPace};reconcileSkills(s);spawn(3,12,16);roam()
  const vela=optionsHere().find(o=>o.kind==='performer')
  interact(vela);recordPersonal(1,true)
  ok(personalStage(1)===2&&s.personalPin===2&&stepObject(trackedStep())===vela,'pin')
  loadSlot(0)
  for(const n of [2,3]){
   interact(vela)
   danceAdvance(n);ok(personalStage(1)===n&&!personalEvent(1,lilyQuest.story.steps[n-2].event),'no early advance')
   for(let j=0;j<lilyActs[n][1].length;j++)checkLine(n,j)
   ok(panel===lilyActs[n][0],'dialogue')
   danceAdvance(n)
   ok(readSlot(0)?.personal[1]===n+1,'checkpoint')
  }
  ok(theatreFight()&&mode==='fight'&&currentEnemy()===theatreBoss,'boss')
  ok(new Set(Object.values(s.lilyCues)).size===3,'unique lines')
  finish(false);retryBattle();ok(theatreFight()&&mode==='fight','retry')
  b.cmd='escape';escapeBattle();loadSlot(0)
  ok(!personalLearned(1)&&personalStage(1)===4,'escape')
  startWild([6],'theatre')
  const old=[s.xp,s.gold,s.counts[6]].join()
  Math.random=()=>.29
  for(let t=0;mode==='fight'&&t<140;t++){
   if(mustRelease())await releaseArc(0)
   else{
    const i=b.i,k=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],[3,0,1]][i].find(k=>!cooldownLeft(i,k))
    await act(k)
   }
  }
  ok(mode==='win'&&personalLearned(1)&&!s.personalPin,'win');wins++
  ok(old===[s.xp,s.gold,s.counts[6]].join(),'no normal drop')
  backFromBattle();ok(panel===lilyActs[5][0],'apology')
  loadSlot(0)
  const state=JSON.stringify([s,localStorage])
  for(const n of [2,3,5])for(let j=0;j<lilyActs[n][1].length;j++)checkLine(n,j,true)
  const wire=packedJourney(s);ok(personalLearned(1,prepareJourney(wire).q),'backup')
  let invalid=false;try{prepareJourney({...wire,lilyCues:{'2-5':'bogus'}})}catch{invalid=true}ok(invalid,'invalid cue')
  ok(state===JSON.stringify([s,localStorage]),'memory side effects')
  ok(available('move',1,4)===(xp>=820)&&personalLearned(1),'gate')
  roam()
  if(xp<820){
   s.xp=819;reconcileSkills(s);startWild([0]);finish(true)
   ok(b.activated.includes(1)&&available('move',1,4),'activation');backFromBattle()
  }
  for(let k=0;k<4;k++)for(const miss of [false,true]){
   startWild([8,0]);b.units[0].hp=10000;b.order=[1,0,2,3,4];b.i=1;b.cmd='ability'
   ok(combat().includes('Use a dance first'),'empty')
   await act(4);ok(!busy&&b.i===1,'no source')
   Math.random=()=>.3
   await act(k);b.i=1;b.cmd='ability'
   ok(b.lastDance===k&&combat().includes('Encore'),'remember')
   const a=abilityValues(1,k),hp=b.life,cd=cooldownLeft(1,k)
   Math.random=()=>miss?.999:.3
   await act(4)
   const expected=k===3?Math.round(a.d*.7)*3+Math.round(a.finale*.7):Math.round(a.d*.7)
   ok(hp-b.life===(miss?0:expected),'damage '+[hp-b.life,expected])
   ok(b.rage===(miss?[3,4,3,3][k]:0),'rage '+b.rage)
   ok(cooldownLeft(1,4)===3&&cooldownLeft(1,k)===Math.max(0,cd-1)&&b.lastDance===k,'timers')
   b.i=1;await act(4);ok(b.i===1,'cooling')
   finish(false);backFromBattle()
  }
 }
 return {checks,wins}
}
