// Observer and scripted choices for --ermagerd. Runs inside the game VM.
({fight,check,sum,meter,quick})=>{
 const rows=[],paths=['destruction','knowledge','mixed','empty']
 const foes={short:[1],boss:[9],pack:[0,0,0],mixed:[7,3],long:[9],vesper:[8],pressure:[7,7,7],rewind:[8],emergency:[9]}
 const strategies=['blast','shot','meditate','adaptive']
 const keys=('openingDamage openingWaste openingCost openingHeal wins losses actions heroTurns heroDamage heroKO kos items generated full rewind recoil crits '+
  'inkGain starGain eclipseGain tickGain overflow koArc endArc releases blockedRevive missedKill blockedBurn '+
  'ink star eclipse burn blight burnTicks blightTicks burnLeft blightLeft burnRefresh blightRefresh tickWaste '+
  'blasts targets blastDamage blastWaste shots shotDamage bonus0 bonus1 bonus2 meditations medHeal beforeMagic '+
  'magicHits magicLossSelf penaltyHP penaltyKO highKO medSaved medKO wardHits shieldAbsorbed selfHealing '+
  'rewinds prevented firstPrevented firstKO').split(' ')
 for(let i=0;i<5;i++)keys.push('stage'+i)
 for(const n of [5,10,15,20])keys.push('reach'+n,'turn'+n)
 for(const name of ['burn','blight'])for(const key of ['Immediate','One','Later','Renewal'])keys.push(name+key)
 const change=changeArc,reset=resetArc
 const {hit,incoming:recordHit,heal,end}=meter
 let loaded,t,enemy,hp,policy,rotation,probe,trial,priorDots
 const path=(lv,i)=>i===3?[]:Array.from({length:lv},(_,j)=>2*j+(i===2?(j+1)%2:i))
 function start(stats){
  t=stats
  for(const k of keys)t[k]=0
  b.hp=b.hp.map(v=>Math.ceil(v*hp/100))
  if(enemy==='long')b.units[0].hp*=4
  if(loaded){
   // Set up the last player command before the enemy phase. Exclude setup from gains.
   meter.record=false;b.instability=20;meter.record=true
   b.i=3;b.order=[3]
   if(enemy==='rewind'){
    b.r=3;b.life=1100
    b.dot[0]=Number(rotation.includes('burn'));b.dot[1]=Number(rotation.includes('blight'))
   }else if(enemy==='emergency'){b.r=2;b.hp[3]=trial+1}
  }
 }
 function arc(){
  t['stage'+arcStage(b.instability)]++
 }
 changeArc=delta=>{
  const old=b.instability
  change(delta)
  if(!b.hp[3]||delta<=0)return
  const gain=b.instability-old
  t[({1:'tickGain',4:'inkGain',6:'starGain',7:'eclipseGain'})[delta]]+=gain
  t.overflow+=delta-gain
  for(const n of [5,10,15,20])if(!t['reach'+n]&&b.instability>=n){
   t['reach'+n]=1;t['turn'+n]=t.heroTurns
  }
 }
 resetArc=()=>{
  if(meter.record)t.koArc+=b.instability
  reset()
 }
 meter.end=function(win){
  t.endArc=b.instability
  end.call(this,win)
 }
 meter.rewindCheck=()=>{
  t.rewinds++
  if(b.dot[0]){t.prevented++;if(t.rewinds===1)t.firstPrevented++}
 }
 meter.heal=function(j,v){
  if(j===3)t.selfHealing+=Math.min(cap(j)-b.hp[j],v)
  heal.call(this,j,v)
 }
 meter.incoming=function(j,d,z,magic,source){
  if(j===3){
   const loss=x=>Math.min(b.hp[3],Math.max(0,x-b.sh[3]))
   t.shieldAbsorbed+=z
   if(loss(d)===b.hp[3]){
    if(b.instability>=15)t.highKO++
    if(enemy==='emergency'&&b.r===2)t.firstKO++
   }
   if(magic){
    t.magicHits++;t.magicLossSelf+=loss(d)
    if(b.ward||b.sanctuary)t.wardHits++
    const old=b.instability,med=b.meditation
    check(incoming(3)===d,'Incoming packet changed')
    meter.record=false;b.instability=0
    const noPenalty=incoming(3)
    b.instability=old;meter.record=true
    t.penaltyHP+=loss(d)-loss(noPenalty)
    if(loss(d)===b.hp[3]&&loss(noPenalty)<b.hp[3])t.penaltyKO++
    if(med){
     b.meditation=0
     const noWard=incoming(3)
     b.meditation=med
     t.medSaved+=loss(noWard)-loss(d)
     if(loss(noWard)===b.hp[3]&&loss(d)<b.hp[3])t.medKO++
    }
   }
  }
  recordHit.call(this,j,d,z,magic,source)
 }
 meter.hit=function(i,u,raw,crit){
  const effective=Math.min(u.hp,raw)
  if(i===3){
   if(b.ticking){
    // Vey rounds the combined packet. Allocate the rounded Burn portion first.
    const burn=b.ticking[0]?lingeringDamage([1,0]):0
    t.burn+=Math.min(effective,burn);t.blight+=Math.max(0,effective-burn)
    t.burnTicks+=Number(!!b.ticking[0]);t.blightTicks+=Number(!!b.ticking[1])
    t.tickWaste+=raw-effective
   }else if(b.arcFx){
    if(b.arcFx.k===0){t.targets++;t.blastDamage+=effective;t.blastWaste+=raw-effective}
    else t.shotDamage+=effective
   }else{
    t[['ink','star','eclipse'][fx.k]]+=effective
   }
  }
  if(raw>=u.hp){t.burnLeft+=u.dot[0];t.blightLeft+=u.dot[1]}
  hit.call(this,i,u,raw,crit)
 }
 meter.releaseCheck=k=>{
  if(loaded&&t.releases===1){
   t.openingDamage=t.blastDamage+t.shotDamage
   t.openingWaste=t.blastWaste;t.openingCost=t.recoil;t.openingHeal=t.medHeal
  }
  if(k===1)check(b.dot.join()===priorDots.join(),'Discharge shortened effects')
  if(k===0)check(b.hp[3]>=1,'Lethal recoil')
  if(k===2)check(b.meditation===2,'Meditation duration')
  if(enemy==='rewind'&&t.releases===1)check(b.life>0,'Rewind target died before test')
 }
 function release(live){
  const v=releaseValues()
  const k=policy==='adaptive'?(b.hp[3]<cap(3)*.33?2:live.length>1?0:1):strategies.indexOf(policy)
  priorDots=b.dot.slice()
  t.releases++
  if(b.hp.includes(0)&&b.stock[2])t.blockedRevive++
  if(b.ids[b.index]===8&&b.r%3===0&&!b.dot[0]&&k!==0&&!(k===1&&v.shot>=b.life))t.blockedBurn++
  const alternative=Math.max(...[0,1,2].map(j=>cooldownLeft(3,j)?0:abilityValues(3,j).d))
  if(alternative>=b.life&&[v.blast,v.shot,0][k]<b.life)t.missedKill++
  if(k===0)t.blasts++
  if(k===1){t.shots++;t['bonus'+priorDots.filter(Boolean).length]+=v.extra}
  if(k===2){t.meditations++;t.medHeal+=v.heal;t.beforeMagic+=Number(aoe())}
  return releaseArc(k)
 }
 function spell(move,ready){
  let k=!b.dot[0]?0:!b.dot[1]&&ready(2)?2:ready(1)?1:0
  if(rotation==='delay'&&b.r<=3)k=ready(1)?1:2
  if(rotation==='blightFirst'&&ready(2)&&!b.dot[1])k=2
  if(rotation==='refresh')k=0
  if(probe!==undefined&&t.heroTurns===1){
   if(probe===6)k=1
   if([5,10,11].includes(probe))k=2
  }
  if(k!==1){
   const name=k?'blight':'burn'
   t[name+'Refresh']+=b.dot[k/2]
   if(b.dot[k/2])t[name+'Renewal']++
   else if(ready(1)){
    // First marginal tick, including Vey rounding on a combined packet.
    const n=arcClamp(b.instability+arcDelta(k)),dots=b.dot.slice()
    dots[k/2]=1
    const increment=lingeringDamage(dots,n)-lingeringDamage(b.dot,n)
    const gap=abilityValues(3,1).d-abilityValues(3,k).d
    // If the first tick falls short, even the lowest second tick must close the gap.
    check(gap<=increment+tickBase(k/2,0)-1,'Revisit two-tick bound')
    t[name+(gap<=0?'Immediate':gap<=increment?'One':'Later')]++
   }
  }
  return move(k)
 }
 async function measure(test,lv,p,row,a,e,h,n,id=3,rot='standard'){
  loaded=['wave','window','rescue'].includes(test)?20:0
  enemy=e;hp=h;policy=a;rotation=rot
  const trials=quick?1:n
  const r={test,lv,profile:p,nodes:row.length?'n'+row.join('-'):'none',sp:spentSP(row),policy,enemy,hp,support:id,rotation,trials}
  check(validBuild(row,lv),'Invalid tree')
  let endHp=0
  for(const k of keys)r[k]=0
  for(trial=0;trial<trials;trial++){
   const v=await fight(lv,3,row,0,id,foes[e],800+trial)
   check(!v.timeouts,'Turn limit '+[test,lv,p,a,e,h,trial])
   check(v.generated===v.inkGain+v.starGain+v.eclipseGain+v.tickGain,'Instability source')
   check(v.generated+loaded===v.koArc+v.endArc+20*v.releases,'Instability reset')
   check(v.heroDamage===v.ink+v.eclipse+v.star+v.burn+v.blight+v.blastDamage+v.shotDamage,'Damage ledger')
   check(v.releases===v.stage4&&v.heroTurns===sum([0,1,2,3,4].map(j=>v['stage'+j])),'Stage ledger')
   if(e==='rewind')check(v.rewinds&&v.firstPrevented===Number(rot.includes('burn')),'Burn at rewind')
   for(const k of keys)r[k]+=v[k]
   endHp+=v.endHpPct
  }
  r.endHpPct=(endHp/trials).toFixed(3)
  rows.push(r)
 }
 async function run(){
  for(const lv of (quick?[1,10]:[1,3,5,7,10]))for(const [i,p] of paths.entries())
   for(const a of strategies)for(const e of ['short','pack','mixed','boss','pressure','long'])for(const h of [100,50])
    await measure('rotation',lv,p,path(lv,i),a,e,h,12)
  for(const i of [0,1]){
   const p=paths[i],row=path(10,i)
   for(const e of ['short','mixed','pack','boss','pressure'])for(const a of strategies.slice(0,3))
    await measure('wave',10,p,row,a,e,50,8)
   for(const rot of ['standard','delay','blightFirst','refresh'])for(const lv of [1,5,10])
    await measure('vesper',lv,p,path(lv,i),'shot','vesper',100,24,3,rot)
   for(const rot of ['none','burn','blight','burn+blight'])await measure('window',10,p,row,'shot','rewind',100,8,3,rot)
   for(const a of ['shot','meditate'])await measure('rescue',10,p,row,a,'emergency',100,64)
   for(let id=0;id<6;id++)for(const e of ['long','pressure'])for(const a of ['adaptive','shot'])
    await measure('support',10,p,row,a,e,50,24,id)
   for(const k of [18,19])for(const a of ['blast','shot'])for(const e of ['long','pressure'])
    await measure('mastery',10,p,[...row.slice(0,9),k],a,e,100,32)
  }
  for(probe=0;probe<20;probe++){
   const lv=1+Math.floor(probe/2),row=path(lv,probe%2)
   for(const a of strategies){
    await measure('passive',lv,'off'+probe,row.slice(0,-1),a,'long',50,16)
    await measure('passive',lv,'on'+probe,row,a,'long',50,16)
   }
  }
  return rows
 }
 return {start,arc,spell,release,run}
}
