// Only installed in the measurement VM. Keep battle decisions separate from observation.
({fight,check,sum,meter,quick})=>{
 const rows=[],plans=['direct','rush','manage','lunch','adaptive']
 const enemies={short:[2],boss:[9],group:[7,7,7],long:[9],solo:[2]}
 const fields=('wins losses actions rounds heroTurns heroDamage heroLoss heroKO kos crits items generated full sleeps '+
 'basicGain flashGain flareGain overflow lunchRelief defendRelief oroRelief koHunger endHunger below10 '+
 'liveComas dangerousComas sleepDamage skippedFlare skippedHeal wake wakeHeal restedTurns restedDamage complete unusedRest lostRest nextCycles cycleSlots '+
 'emergency sleepBlocked cooldownBlocked lunches selfHeal allyHeal overheal mealBarrier mealBlocked excessBarrier soloMeals').split(' ')
 const thresholds=[5,10,15,20]
 for(const h of thresholds)fields.push('reach'+h,'slot'+h)
 const turn=keanuTurn,round=endHungerRound,clear=clearAppetite,serve=serveLunch,completeTurn=completeCooldownTurn
 const {incoming:recordHit,end}=meter
 let t,hpStart,enemy,plan,probe,queues,danger,previousWake,used
 const slots=()=>t.heroTurns+t.sleeps
 function start(stats){
  t=stats;danger=false;previousWake=null;used=0
  for(const k of fields)t[k]=0
  b.hp=b.hp.map(v=>Math.ceil(v*hpStart/100))
  if(enemy==='long')b.units[0].hp*=4
  if(enemy==='solo'){
   b.hp=b.hp.map((v,i)=>i===2?v:0)
   s.bag[2]=b.stock[2]=0
   b.i=beginRound()
  }
  queues=names.map(()=>[])
 }
 // For stacked barriers, spend the oldest points first. Other grants join at the back.
 serveLunch=(ally,meal)=>{
  const before=b.sh.slice()
  serve(ally,meal)
  t.lunches++
  if(ally===2)t.soloMeals++
  check(fx.portions.length===(ally===2?1:2),'Lunch targets')
  for(const {j,gain,barrier} of fx.portions){
   t[j===2?'selfHeal':'allyHeal']+=gain
   t.overheal+=(j===2?meal.selfHeal:meal.v)-gain
   t.mealBarrier+=barrier;t.excessBarrier+=meal.partyShield-barrier
   if(barrier)queues[j].push({ahead:before[j],amount:barrier})
  }
 }
 meter.incoming=function(j,d,z,magic,source){
  if(j===2&&b.nap){
   t.sleepDamage+=Math.min(b.hp[2],d-z)
   if(!danger&&d>=cap(2)*.2){t.dangerousComas++;danger=true}
  }
  // Judgment consumes Wolf's entire barrier between hits. Clear those grants separately.
  for(const q of queues[j]){
   const spent=Math.max(0,Math.min(q.amount,z-q.ahead))
   t.mealBlocked+=spent;q.amount-=spent;q.ahead=Math.max(0,q.ahead-z)
  }
  queues[j]=queues[j].filter(q=>q.amount)
  recordHit.call(this,j,d,z,magic,source)
 }
 const oath=oathAction
 oathAction=async(kind,source)=>{
  await oath(kind,source)
  if(kind===3)queues[0]=[]
 }
 function emergency(asleep){
  if(b.hp.some((v,j)=>j!==2&&v>0&&v<=cap(j)*.35)){
   t.emergency++
   if(asleep)t.sleepBlocked++
   else if(cooldownLeft(2,1))t.cooldownBlocked++
  }
 }
 function active(){
  check(!b.nap&&b.hunger<20,'Command during coma')
  emergency(false)
  if(b.hunger<10)t.below10++
  if(b.rest){
   t.restedTurns++;used++
   if(used===2)t.complete++
  }
 }
 completeCooldownTurn=(i,k,missed)=>{
  if(i===2&&b.napSkipped&&b.nap===b.r){
   check(b.hunger===20,'Skipped before cap')
   emergency(true)
   // Hypothetical alternatives only. No crit or state mutation.
   t.skippedFlare+=Math.min(abilityValues(2,2).d,...b.units.filter(u=>u.hp).map(u=>u.hp))
   if(!cooldownLeft(2,1)){
    const v=abilityValues(2,1)
    t.skippedHeal+=mealPortion(2,v).gain+Math.max(0,...b.hp.map((h,j)=>h&&j!==2?mealPortion(j,v).gain:0))
   }
  }
  return completeTurn(i,k,missed)
 }
 const hit=meter.hit
 meter.hit=function(i,u,d,crit){
  if(i===2&&b.rest)t.restedDamage+=Math.min(u.hp,d)
  hit.call(this,i,u,d,crit)
 }
 keanuTurn=async k=>{
  const prior=b.hunger,cost=[0,-2,2,talent(2,14)?4:5,-6,8][k+3]
  await turn(k)
  check(b.hunger===Math.min(20,Math.max(0,prior+cost)),'Hunger change')
  if(cost>0){
   t[k===2?'flareGain':k===0?'flashGain':'basicGain']+=b.hunger-prior
   t.overflow+=cost-(b.hunger-prior)
  }else t[k===1?'lunchRelief':'defendRelief']+=prior-b.hunger
  for(const h of thresholds)if(!t['reach'+h]&&b.hunger>=h){
   t['reach'+h]=1;t['slot'+h]=slots()
  }
  if(b.hunger===20){
   danger=false
   if(b.units.some(u=>u.hp))t.liveComas++
   if(previousWake!==null){t.nextCycles++;t.cycleSlots+=slots()-previousWake;previousWake=null}
  }
 }
endHungerRound=async()=>{
  const waking=b.hp[2]&&b.nap===b.r,prior=b.hunger,hp=b.hp[2]
  await round()
  if(waking){
   check(!b.nap&&b.rest===2&&!b.hunger,'Wake transition')
   t.wake++;t.wakeHeal+=b.hp[2]-hp
   previousWake=slots();used=0
  }else t.oroRelief+=prior-b.hunger
 }
 clearAppetite=()=>{
  if(meter.record){
   t.koHunger+=b.hunger
   if(b.rest)t.lostRest+=2-used
   previousWake=null
  }
  clear()
 }
 meter.end=function(win){
  t.endHunger=b.hunger
  if(b.rest)t.unusedRest=2-used
  end.call(this,win)
 }
 function meal(move,ready,ally,hp){
  const lunch=()=>move(1,ally)
  const need=Math.min(hp[2],ally<0?1:hp[ally])
  if(probe!==undefined&&t.heroTurns===1){
   if([3,5,11].includes(probe))return lunch()
   if([2,9].includes(probe))return common(0)
   if([4,14].includes(probe))return move(0)
  }
  if(plan==='rush')return move(2)
  if(plan==='direct')return move(b.life<=abilityValues(2,0).d?0:2)
  if(plan==='lunch'&&ready(1)&&need<.9)return lunch()
  if(plan==='manage'&&b.hunger>=12){
   if(ready(1))return lunch()
   if(b.hunger+ hungerCost(0)>=20)return common(1)
   return move(0)
  }
  if(plan==='adaptive'){
   const danger=need<.65||b.hp[2]+b.sh[2]<=incoming(2)*1.5
   if(ready(1)&&(need<.55||danger&&b.hunger>=12))return lunch()
   if(b.hunger>=12&&danger&&b.life>abilityValues(2,2).d)return b.hunger+hungerCost(0)<20?move(0):common(1)
  }
  return move(2)
 }
 const path=(lv,side)=>Array.from({length:lv},(_,i)=>i*2+(side===2?i%2:side))
 const labels=['caado','appetite','mixed','empty']
 async function measure(test,lv,profile,row,strategy,foe,hp,n,id=2){
  plan=strategy;enemy=foe;hpStart=hp
  const trials=quick?1:n
  const r={test,lv,profile,nodes:row.length?'n'+row.join('-'):'none',sp:spentSP(row),strategy,enemy,hp,support:id,trials}
  check(validBuild(row,lv),'Invalid nodes')
  for(const key of fields)r[key]=0
  let endHp=0
  for(let i=0;i<trials;i++){
   const v=await fight(lv,2,row,0,id,enemies[enemy],600+i)
   check(!v.timeouts,'Timeout '+JSON.stringify([test,lv,profile,strategy,foe,hp,i]))
   check(v.generated===v.flareGain+v.basicGain+v.flashGain,'Hunger sources')
   check(v.generated===v.oroRelief+v.lunchRelief+v.defendRelief+v.koHunger+v.wake*20+v.endHunger,'Hunger sinks')
   check(v.full>=v.sleeps&&v.sleeps>=v.wake&&v.wake*2===v.restedTurns+v.unusedRest+v.lostRest,'Cycle ledger')
   check(v.mealBlocked<=Math.min(v.absorbed,v.mealBarrier),'Barrier attribution')
   if(foe==='solo')check(v.lunches===v.soloMeals&&v.lunches>0,'Solo meal')
   for(const key of fields)r[key]+=v[key]
   endHp+=v.endHpPct
  }
  r.endHpPct=(endHp/trials).toFixed(3)
  rows.push(r)
 }
 async function run(){
  for(const lv of (quick?[1,10]:[1,3,5,7,10]))for(const [i,p] of labels.entries())
   for(const a of plans)for(const e of ['short','boss','group','long'])for(const h of [100,50])
    await measure('rotation',lv,p,i===3?[]:path(lv,i),a,e,h,16)
  for(const i of [0,1]){
   for(let id=0;id<6;id++)for(const a of ['adaptive','rush','lunch'])for(const h of [100,50])
    await measure('support',10,labels[i],path(10,i),a,'long',h,32,id)
   for(const k of [18,19])for(const a of ['adaptive','rush'])for(const e of ['boss','long'])
    await measure('mastery',10,labels[i],[...path(9,i),k],a,e,100,32)
   for(const lv of [1,5,10])await measure('solo',lv,labels[i],path(lv,i),'lunch','solo',50,12)
  }
  for(probe=0;probe<20;probe++){
   const lv=1+Math.floor(probe/2),row=path(lv,probe%2)
   for(const h of [100,50])for(const a of ['rush','adaptive']){
    await measure('passive',lv,'off'+probe,row.slice(0,-1),a,'long',h,24)
    await measure('passive',lv,'on'+probe,row,a,'long',h,24)
   }
  }
  return rows
 }
 return {start,active,meal,run}
}
