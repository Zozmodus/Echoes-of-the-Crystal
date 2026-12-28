async()=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 Math.random=()=>.5
 let checks=0,actions=0
 function eq(a,v,label){
  checks++
  if(a!==v)throw Error(label+' got '+a+' expected '+v)
 }
 const mastery=Array.from({length:10},(_,j)=>2*j)
 const appetite=mastery.map(n=>n+1)
 const mixed=[0,3,5,6,9,11,12,15,17,18],hybrid=[0,3,5,6,9,11,13,15,17,18]
 function setup(row=appetite,h=0,id=2,lv=10){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[2]=row.slice();s.equipment[2][0]=id%4
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[2]
  s.ally[2]=id
  reconcileSkills(s)
  eq(s.talent[2].length,row.length,'legal build')
  mode='world';startWild([8])
  b.units[0].hp=10000;b.order=[2,0,1,3,4];b.i=2;b.hunger=h
 }
 async function use(k){
  actions++
  if(k===-3){b.cmd='target';b.item=0;b.stock[0]=1;await common(2,2)}
  else if(k<0)await common(-1-k)
  else{
   b.cmd='ability';await act(k)
   if(b.picking)await act(k,0)
  }
 }
 for(const lv of [1,5,7,10])for(const path of [[],mastery,appetite,mixed,hybrid]){
  const row=path.slice(0,lv),t=k=>Number(row.includes(k))
  for(let id=0;id<6;id++)for(const h of [0,1,5,9,10,12,15,16,18,19]){
   setup(row,h,id,lv)
   const f=forecastValues(2,s.talent,lv,h).groups
   const passive=[4*(t(2)+t(12)),4*(t(1)+t(13)),3*t(6),4*(t(0)+t(12)+t(13)),4*t(7),4*t(8)]
   const stats=initialStats[2].map((v,j)=>v+passive[j]+spiritsData[id].stats[j]+((j===0||j===3)?3*(lv-1)+5*(id%4):lv-1))
   stats.forEach((v,j)=>eq(attribute(2,j),v,'passive stat '+j))
   const wake=restPreview()
   eq(wake.boosted.join(),stats.map(v=>Math.round(v*(t(19)?130:120)/100)).join(),'rested stats')
   eq(wake.limit,forecastValues(2,s.talent,lv,20).groups['On waking · 2 turns']['Max HP'],'wake cap')
   for(const k of [-3,-2,-1,0,1,2]){
    setup(row,h,id,lv)
    const move=f[['Item','Defend','Basic attack','Ruby Flash','Field Lunch','Caado Flare'][k+3]]
    const cost=[0,-2,2,5-t(14),-6,8][k+3],after=Math.max(0,Math.min(20,h+cost))
    eq(hungerPreview(k,h).change,after-h,'effective change')
    if(move)eq(move['Hunger after'],after,'Hunger forecast')
    b.hp[2]=b.hp[0]=1
    await use(k)
    eq(b.hunger,after,'actual hunger')
    eq(b.nap,after===20?2:0,'sleep trigger')
    eq(b.sh[2],k===1?12*t(11):after===20?20*t(15):0,'Keanu barrier')
    eq(cooldownLeft(2,1),Number(k===1),'Lunch cooldown')
    if(k===1){
     eq(b.hp[0]-1,13+stats[3]+12*t(3),'ally meal')
     eq(b.hp[2]-1,5+stats[3]+10*t(5),'self meal')
     eq(move.Healing,b.hp[0]-1,'meal forecast')
     eq(move['Self heal'],b.hp[2]-1,'self forecast')
     eq(b.sh[0],12*t(11),'ally shield')
    }else if(k===-1)eq(b.hp[2]-1,6*t(9),'basic healing')
    else if(k===0||k===2){
     const raw=k?stats[3]+52+25*t(10):Math.round((stats[0]+stats[3])/2)+23+15*t(4)
     let damage=id===3?Math.round(raw*1.1):raw
     if(h>=10&&t(13))damage=Math.round(damage*1.15)
     if(h<10&&t(18))damage=Math.round(damage*1.2)
     eq(10000-b.life,damage,'damage before Hunger cost')
     eq(move.Damage,damage,'spell forecast')
     eq(move['Crit %'],Math.min(50,Math.round(stats[5]*.7)+(k===2?10*t(16):0)),'Royal Flush')
     eq(b.mealReport.includes('Grand Caado'),!!(h<10&&t(18)),'activation indicator')
    }
   }
  }
 }
 setup(appetite,3)
 b.hp[1]=0;b.hp[2]-=4;b.sh[2]=63;b.sh[0]=barrierCap(0)-3
 b.cmd='ability';await act(1)
 eq(lunchOptions().includes('Keanu +4 HP · +2 barrier'),true,'Keanu preview')
 eq(lunchOptions().includes('+0 HP · +3 barrier'),true,'full ally preview')
 await act(1,1);await act(1,2)
 eq(b.picking,true,'invalid target')
 openCmd('ability')
 eq(b.hunger,3,'cancel cost')
 eq(cooldownLeft(2,1),0,'cancel cooldown')
 await use(1)
 eq(b.sh[0],barrierCap(0),'Wolf cap')
 eq(b.sh[2],65,'Keanu cap')
 eq(b.mealReport.includes('+4 HP · +2 barrier'),true,'actual lunch')
 eq(b.hunger,0,'floor')
 b.i=2;await act(1);eq(b.picking,false,'cooldown lock')
 setup(appetite,10)
 b.hp.fill(0);b.hp[2]=1
 b.cmd='ability'
 // Isolate impact before the solo enemy phase.
 const meal=abilityValues(2,1)
 fx={};serveLunch(2,meal)
 eq(fx.portions.length,1,'solo diner')
 eq(b.hp[2],1+meal.selfHeal,'solo healing once')
 eq(b.sh[2],12,'solo barrier once')
 setup(appetite,1)
 b.r=2;await endHungerRound();eq(b.hunger,0,'Oro relief floor')
 setup([1],9,2,1)
 Math.random=()=>.9999
 await use(-1)
 eq(b.life,10000,'miss')
 eq(b.hunger,11,'miss cost')
 Math.random=()=>.5
 for(const row of [mastery,appetite,mixed,hybrid]){
  setup(row,19,0)
  const prediction=restPreview()
  b.sh[2]=62
  await use(2)
  eq(b.nap,2,'sleep after action')
  eq(b.sh[2],row.includes(15)?65:62,'effective sleep shield')
  b.order=[4];await advanceTurn(4)
  eq(b.r,2,'sleep round')
  b.order=[0,2,1];b.cooldowns[2][1]=1
  await advanceTurn(0)
  eq(b.i,1,'skip exactly once')
  eq(appetiteInfo().includes('Wake at round end'),true,'sleep countdown')
  eq(cooldownLeft(2,1),0,'sleep recovery')
  b.hp[2]=100
  const loss=hpAtRisk(2)
  await advanceTurn(1)
  eq(b.hp[2],100-loss+prediction.heal,'rested max wake heal')
  eq(b.nap,0,'awake');eq(b.hunger,0,'wake hunger')
  eq(b.rest,2,'two turns')
  eq(b.order.join(),initiative().join(),'wake initiative')
  eq(cap(2),prediction.limit,'rested cap')
  prediction.boosted.forEach((v,j)=>eq(attribute(2,j),v,'wake stat '+j))
  for(let n=2;n>0;n--){
   b.i=2;b.order=[2,0];await use(-2)
   eq(b.rest,n,'rest lasts through enemy phase')
   b.hp[2]=cap(2);b.sh[2]=65
   await advanceTurn(0)
   eq(b.rest,n-1,'active turns only')
   eq(b.hp[2]<=cap(2),true,'expiry cap')
  }
  prediction.base.forEach((v,j)=>eq(attribute(2,j),v,'expiry stat '+j))
 }
 setup(appetite,19);await use(2)
 await receiveStrike(b.units[0],[[2,999]],false)
 eq(b.nap+b.rest+b.hunger,0,'KO while asleep')
 b.i=0;b.cmd='target';b.item=2;b.stock[2]=1
 await common(2,2);eq(b.hp[2],50,'revival')
 eq(b.rest,0,'no wake reward')
 setup(appetite,19);b.life=1;await use(2)
 eq(b.finished,true,'finishing blow')
 eq(b.nap+b.rest+b.hunger,0,'no stale sleep')
 setup(appetite,10)
 b.hp.fill(0);b.hp[2]=cap(2);b.order=[2];b.sh[2]=65
 await use(1)
 eq(b.picking,false,'automatic solo targeting')
 eq(b.hunger,4,'solo meal cost')
 eq(b.i,2,'only living actor')
 setup(appetite,19,0);b.hp.fill(0);b.hp[2]=cap(2);b.order=[2]
 await use(2)
 eq(b.r,3,'solo skips one turn')
 eq(b.rest,2,'solo wake')
 setup(mastery,9)
 const crit=moveCrit(2,2),d=abilityValues(2,2).d
 Math.random=()=>(crit-.5)/100
 await use(2)
 eq(10000-b.life,Math.round(d*1.5),'Flare critical')
 setup(mastery,9)
 Math.random=()=>(crit+.5)/100
 await use(2)
 eq(10000-b.life,d,'Flare normal')
 setup(appetite,19)
 eq(moveDetails(2,2,true).includes('Wake heal'),true,'wake inspection')
 eq(appetiteInfo().includes('Rested maximum'),true,'preview inspection')
 eq(b.hunger,19,'inspection costs nothing')
 return {actions,checks}
}
