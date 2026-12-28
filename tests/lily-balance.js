// Invoked inside the combat VM by --lily only.
({fight,check,sum,meter,quick})=>{
 let t,plan,forced,encounter,streak,probe
 const rows=[],levels=[5,10,15,20]
 const foes={short:[2],boss:[9],group:[7,7,7],long:[9],stress:[9,9]}
 const keys=('wins losses actions rounds heroTurns heroDamage heroLoss heroKO attempts misses crits critDamage generated full fullTurns items '+
  'hits basics basicHits dances danceHits waltzes doubles longest koRage endRage healGain barrierGain primaUses primaCrits forcedMisses highHits capHits').split(' ')
 for(const r of levels)keys.push('reach'+r,'turn'+r,'opportunities'+r,'follow'+r)
 function start(stats){
  t=stats;streak=0
  for(const key of keys)t[key]=0
  if(encounter==='long')b.units[0].hp*=4
 }
 const result=lilyResult,reset=resetRage,finishMeter=meter.end
 resetRage=()=>{
  if(meter.record&&b.hp[1]===0){t.koRage+=b.rage;streak=0}
  reset()
 }
 meter.end=function(win){
  t.endRage=b.rage
  finishMeter.call(this,win)
 }
 lilyResult=(k,hit,crit)=>{
  const rage=b.rage,health=b.hp[1],barrier=b.sh[1],first=!b.lilyMissed
  check(!crit||hit,'Miss rolled a critical')
  if(t.basics+t.dances<forced){
   check(!hit,'Forced opening miss failed')
   t.forcedMisses++
  }
  t[k<0?'basics':'dances']++
  if(k===1)t.waltzes++
  if(primaReady()){t.primaUses++;t.primaCrits+=Number(crit)}
  for(const r of levels)if(rage>=r){
   t['opportunities'+r]++
   t['follow'+r]=1
  }
  if(hit){
   t.hits++;t[k<0?'basicHits':'danceHits']++
   if(rage>=15)t.highHits++
   if(rage===20)t.capHits++
   streak=0
  }else{
   streak++;if(streak===2)t.doubles++
   t.longest=Math.max(t.longest,streak)
  }
  result(k,hit,crit)
  const gain=[4,5,8,6][k+1]+(first&&talent(1,7)?3:0)+(k===-1&&talent(1,3)?2:0)+(k===1&&talent(1,9)?3:0)
  check(b.rage===(hit?rage:Math.min(20,rage+gain)),'Rage progression')
  t.healGain+=b.hp[1]-health;t.barrierGain+=b.sh[1]-barrier
  for(const r of levels)if(!t['reach'+r]&&b.rage>=r){
   t['reach'+r]=1;t['turn'+r]=t.heroTurns
  }
 }
 async function dance(move,ready){
  const first=!t.dances&&!t.basics
  const best=ready(2)?2:0
  let k=best
  if(plan==='waltz'&&first)k=1
  if(plan==='precision'&&first)k=0
  if(plan==='frustration'&&b.rage<15)k=1
  if(plan==='adaptive'&&b.rage<15&&!ready(2)&&sum(b.units.map(u=>u.hp))>1000&&b.life>abilityValues(1,0).d)k=1
  if(first&&probe!==undefined){
   if([2,3].includes(probe))k=-1
   if(probe===6)k=0
   if([9,11].includes(probe))k=1
  }
  const play=()=>k<0?common(0):move(k)
  if(t.dances+t.basics>=forced)return play()
  // Override just the next Lily hit check. Consume its normal RNG slot.
  const draw=Math.random
  Math.random=()=>{Math.random=draw;draw();return .999999}
  try{return await play()}finally{Math.random=draw}
 }
 const path=(lv,side)=>Array.from({length:lv},(_,i)=>2*i+(side===2?(1+i)%2:side))
 async function measure(test,level,profile,row,strategy,enemy,trials,support=1,misses=0){
  plan=strategy;encounter=enemy;forced=misses
  if(quick)trials=2
  check(validBuild(row,level),'Invalid tree')
  const r={test,level,profile,nodes:row.length?'n'+row.join('-'):'none',sp:spentSP(row),strategy,support,enemy,forced,trials}
  for(const key of keys)r[key]=0
  const damage=[]
  let hp=0
  for(let n=0;n<trials;n++){
   const v=await fight(level,1,row,0,support,foes[enemy],400+n)
   check(v.hits+v.misses===v.attempts&&v.attempts===v.basics+v.dances,'Hit ledger')
   check(v.generated===v.koRage+v.endRage,'Lost Rage')
   check(v.capHits<=v.opportunities20&&v.follow20<=v.reach20&&v.reach20<=v.reach15,'Cap ledger')
   check(!v.timeouts,'Round limit')
   for(const key of keys)r[key]+=v[key]
   damage.push(v.heroDamage);hp+=v.endHpPct
  }
  damage.sort((a,b)=>a-b)
  const mid=trials/2
  Object.assign(r,{min:damage[0],median:(damage[mid-1]+damage[mid])/2,max:damage.at(-1),endHpPct:(hp/trials).toFixed(3)})
  rows.push(r)
 }
 const builds=['precision','frustration','mixed','empty']
 const plans=['direct','waltz','precision','frustration','adaptive']
 async function run(){
  for(const lv of (quick?[1,10]:[1,3,5,7,10]))for(const [i,p] of builds.entries())
   for(const a of plans)for(const e of ['short','boss','group','long'])
    await measure('rotation',lv,p,i===3?[]:path(lv,i),a,e,24)
  for(const i of [0,1]){
   for(let id=0;id<6;id++)for(const a of ['direct','adaptive'])for(const e of ['boss','long'])
    await measure('support',10,builds[i],path(10,i),a,e,48,id)
   for(const a of plans)for(const e of ['boss','long'])for(const m of [2,3])
    await measure('unlucky',10,builds[i],path(10,i),a,e,32,1,m)
   for(const mastery of [18,19])for(const e of ['boss','long'])for(const m of [0,2,3])
    await measure('mastery',10,builds[i],[...path(9,i),mastery],'direct',e,48,1,m)
   for(const lv of [1,3,5,7,10])await measure('ko',lv,builds[i],path(lv,i),'direct','stress',24)
  }
  for(probe=0;probe<20;probe++){
   const lv=1+Math.floor(probe/2),row=path(lv,probe%2)
   for(const e of ['boss','long'])for(const m of [0,2]){
    await measure('passive',lv,'off'+probe,row.slice(0,-1),'direct',e,32,1,m)
    await measure('passive',lv,'on'+probe,row,'direct',e,32,1,m)
   }
  }
  // The 32 paired opening rolls may miss Catstep’s five-point window.
  probe=2
  await measure('basic',2,'off2',[0],'direct','boss',256)
  await measure('basic',2,'on2',[0,2],'direct','boss',256)
  check(quick||rows.at(-1).basicHits>rows.at(-2).basicHits,'Catstep sampling window')
  return rows
 }
 return {start,dance,run}
}
