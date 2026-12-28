// Runs only in the measurement VM. Wrap decisions and observe actual combat events.
({fight,check,sum,meter,quick})=>{
 let plan,hp,probe,t,lastCounter,reacting
 const earn=earnResolve,receive=receiveStrike,oath=oathAction
 const {end,hit,incoming}=meter
 const fields='ten tenTurns twenty twentyTurns attackGain defenseGain reactionGain overflow phaseLimit endResolve counters counterDamage finishers judgmentDamage consumed unused physicalBlock magicBlock redirects magicTaunts wallWaste afterWall afterWallWaste'.split(' ')
 function start(stats){
  t=stats
  for(const name of fields)t[name]=0
  b.hp=b.hp.map(v=>Math.ceil(v*hp/100))
  lastCounter=0
  reacting=false
 }
 earnResolve=points=>{
  const before=b.resolve
  earn(points)
  if(!b.hp[0])return
  const gain=b.resolve-before
  const defense=fx?.basic?fx.type===1:fx?.k===1
  t[reacting?'reactionGain':defense?'defenseGain':'attackGain']+=gain
  t.overflow+=points-gain
  for(const [threshold,key] of [[10,'ten'],[20,'twenty']]){
   if(!t[key]&&b.resolve>=threshold){t[key]=1;t[key+'Turns']=t.heroTurns}
  }
 }
 receiveStrike=async(source,hits,magic,redirected)=>{
  reacting=true
  if(redirected)t.redirects++
  if(magic&&defendingParty())t.magicTaunts++
  try{return await receive(source,hits,magic,redirected)}
  finally{reacting=false}
 }
 meter.incoming=function(j,d,z,magic,source){
  t[magic?'magicBlock':'physicalBlock']+=z
  incoming.call(this,j,d,z,magic,source)
 }
 meter.hit=function(i,foe,raw,crit){
  if(i===0&&b.oathFx){
   t[b.oathFx.kind<2?'counterDamage':'judgmentDamage']+=Math.min(foe.hp,raw)
  }
  hit.call(this,i,foe,raw,crit)
 }
 oathAction=async(kind,source)=>{
  if(kind<2){
   check(lastCounter!==b.r&&b.resolve>=10,'Invalid counter')
   lastCounter=b.r;t.counters++
  }else{
   check(b.resolve===20,'Early finisher')
   t.finishers++
   if(kind===3)t.consumed+=b.sh[0]
  }
  const prior=t.excessShield
  await oath(kind,source)
  if(kind===2){
   const waste=t.excessShield-prior
   t.wallWaste+=waste
   if(t.lastWall===t.heroTurns-1){t.afterWall++;t.afterWallWaste+=waste}
  }
 }
 meter.end=function(win){
  t.endResolve=b.resolve;t.unused=sum(b.sh)
  delete t.lastWall
  end.call(this,win)
 }
 function command(move,ready,live){
  if(b.resolve===20){
   if(plan==='hold')return move(0)
   b.cmd='ability'
   return unleash(plan==='wall'?3:4)
  }
  if(probe!==undefined&&t.heroTurns===1){
   if(probe===2||probe===3||probe===6){b.cmd='main';return common(probe===6?1:0)}
   if(probe===7)return move(0)
  }
  // In passive pairs avoid switching rotations just because a node added barrier.
  if(ready(1)&&(probe!==undefined||sum(b.sh)<65)&&(live.length>1||b.r%2===0)){
   t.lastWall=t.heroTurns
   return move(1)
  }
  return move(ready(2)?2:0)
 }
 const rows=[]
 const keys=['wins','losses','timeouts','rounds','actions','winActions','heroTurns','heroDamage','crits','critDamage','heroKO','kos','items','endHpPct','physicalLoss','magicLoss','shield','absorbed','excessShield','healed','generated',...fields]
 async function measure(level,profile,row,ids,trials){
  check(validBuild(row,level),'Illegal tree')
  const r={level,profile,nodes:row.length?'n'+row.join('-'):'none',sp:spentSP(row),strategy:plan,hp,encounter:'e'+ids.join('-'),trials}
  for(const key of keys)r[key]=0
  for(let n=0;n<trials;n++){
   const v=await fight(level,0,row,0,0,ids,200+n)
   check(v.shield===v.absorbed+v.consumed+v.unused,'Barrier ledger')
   check(v.absorbed===v.magicBlock+v.physicalBlock,'Blocked damage')
   check(v.generated===v.attackGain+v.defenseGain+v.reactionGain,'Resolve ledger')
   check(v.twenty<=v.ten&&v.finishers<=v.full&&v.endResolve<=20,'Threshold ledger')
   check(!v.timeouts,'Round limit')
   for(const key of keys)r[key]+=v[key]
  }
  r.endHpPct=(r.endHpPct/trials).toFixed(3)
  rows.push(r)
 }
 async function run(){
  const paths=(lv,side)=>Array.from({length:lv},(_,i)=>2*i+(side===2?i%2:side))
  const strategies=['hold','wall','judgment']
  const levels=quick?[1,10]:[1,3,5,7,10]
  for(const lv of levels){
   const builds={empty:[],bastion:paths(lv,0),retaliation:paths(lv,1),mixed:paths(lv,2)}
   for(const [profile,row] of Object.entries(builds))for(plan of strategies)
    for(hp of [100,50])for(const ids of [[2],[9],[9,9],[7,7,7]])
     await measure(lv,profile,row,ids,quick?1:24)
  }
  for(probe=0;probe<20;probe++){
   const lv=1+Math.floor(probe/2),row=paths(lv,probe%2)
   for(plan of strategies)for(hp of [100,50])for(const ids of [[9],[7,7,7]]){
    await measure(lv,'off'+probe,row.slice(0,-1),ids,quick?1:16)
    await measure(lv,'on'+probe,row,ids,quick?1:16)
   }
  }
  return rows
 }
 return {run,start,command}
}
