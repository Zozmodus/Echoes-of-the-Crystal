// Measurement-only extension. Simulated states are confined to the balance VM.
({fight,check,sum,meter,quick})=>{
 const rows=[],labels=['healer','guardian','mixed','empty']
 const foes={short:[2],boss:[9],group:[7,7,7],long:[9],mixed:[7,3]}
 const powers=['banquet','judgment','renewal','sanctuary','hold']
 const keys=('wins losses actions rounds heroTurns heroDamage heroKO kos items physicalLoss magicLoss absorbed excessShield '+
  'generated full fullTurns tossGain gripGain howlGain roarGain overflow repeats emergencyRepeats emergencyTurns '+
  'koHarmony endHarmony awakenings access recharge rechargeTurns completeOrder '+
  'toss grip howl roar banquet judgment renewal sanctuary judgmentDamage drain '+
  'healing wasted healCommands regenHP replaced expired fallenRegen barriers barrierWaste '+
  'wardSaved overlapHits firstLoss firstKO firstAbsorb firstTeamHeal firstTeamWaste fightsWithKO firstWaste firstHeal firstDamage phase1 phase2 phase3 phase4').split(' ')
 for(const n of [5,10,15,20])keys.push('reach'+n,'turn'+n)
 const path=(lv,i)=>i===3?[]:Array.from({length:lv},(_,j)=>2*j+(i===2?j%2:i))
 const apply=applyApe,reset=resetHarmony,{end,incoming:packet}=meter
 let t,test,plan,power,hp,enemy,partner,order,trial,load,last,used,probe,firstRound
 const overlap=()=>test==='overlap'||test==='physical'
 const pair=()=>overlap()&&!['none','priorRoar'].includes(partner)
 function start(stats){
  t=stats;last=null;used=0
  for(const k of keys)t[k]=0
  b.hp=b.hp.map(v=>Math.ceil(v*hp/100))
  if(enemy==='long')b.units[0].hp*=4
  load=0
  if(['rescue','overlap','physical','pulse','mastery'].includes(test)){
   b.r=test==='physical'?3:2;b.order=[4];b.i=4
   if(test==='rescue'){
    b.hp[3]=trial+1;b.chain=[0,1];load=7
   }else if(powers.includes(power))load=20
   if(overlap()){
    if(partner==='priorRoar')b.ward=2
    if(plan==='toss')s.talent[2]=path(6,1)
    if(pair()){
     b.i=({night:0,bastion:0,lunch:2,meditation:3})[partner]
     b.order=[b.i,4]
     if(partner==='bastion')b.resolve=20
     if(partner==='meditation')b.instability=20
    }
   }
   meter.record=false;b.harmony=load;meter.record=true
  }
  firstRound=b.r
 }
 function prior(move){
  if(partner==='night')return move(1)
  if(partner==='lunch')return move(1,3)
  if(partner==='meditation')return releaseArc(2)
  b.cmd='ability';return unleash(3)
 }
 resetHarmony=()=>{
  if(meter.record&&!b.hp[4]){t.koHarmony+=b.harmony;last=null}
  reset()
 }
 applyApe=(k,ally,a,primal,damage,crit)=>{
  const old=b.harmony,step=harmonyStep(k),turn=t.heroTurns
  const heal=t.healed,excess=t.excessHeal,shield=t.shield,waste=t.excessShield
  const emergency=b.hp.some((v,j)=>v&&v<=.35*cap(j))
  if(k===2)b.regen.forEach((n,j)=>{
   if(b.hp[j]&&(primal||ally===j))t.replaced+=n*b.regenPower[j]
  })
  if(primal){
   check(old===20,'Early awakening')
   t.awakenings++;last=turn
   if(k===1)t.judgmentDamage+=Math.min(b.life,damage)
  }else{
   if(step.repeat){t.repeats++;if(k===0&&emergency)t.emergencyRepeats++}
   t.overflow+=old+step.gain-step.value
  }
  apply(k,ally,a,primal,damage,crit)
  const gain=t.healed-heal
  t[primal?powers[k]:['toss','grip','howl','roar'][k]]++
  t.healing+=gain;t.wasted+=t.excessHeal-excess
  t.barriers+=t.shield-shield;t.barrierWaste+=t.excessShield-waste
  if(k===0||k===2)t.healCommands++
  if(primal&&k===1)t.drain+=gain
  if(turn===1){t.firstTeamHeal=t.healed;t.firstTeamWaste=t.excessHeal;t.firstWaste=t.excessShield;t.firstHeal=gain;t.firstDamage=Math.min(b.life,damage)}
  if(primal)check(!b.harmony&&!b.chain.length,'Awakening reset')
  else{
   check(b.harmony>=old&&b.harmony===step.value,'Unexpected Harmony loss')
   t[['tossGain','gripGain','howlGain','roarGain'][k]]+=b.harmony-old
   for(const n of [5,10,15,20])if(b.harmony>=n&&!t['reach'+n]){
    t['reach'+n]=1;t['turn'+n]=turn
   }
   if(b.harmony===20&&last!==null){t.recharge++;t.rechargeTurns+=turn-last;last=null}
   if(test==='orders'&&used===4&&!t.completeOrder){
    check(b.chain.join('')===order.join('')&&b.harmony===20,'Incomplete sequence')
    t.completeOrder=1
   }
  }
 }
 meter.regrowth=(j,gain)=>{
  t.healing+=gain;t.regenHP+=gain;t.wasted+=b.regenPower[j]-gain
  const phase=b.r-firstRound+1
  if(phase<=4)t['phase'+phase]+=gain
 }
 meter.incoming=function(j,d,z,magic,source){
  const loss=x=>Math.min(b.hp[j],Math.max(0,x-b.sh[j]))
  if(b.r===firstRound){
   t.firstLoss+=loss(d);t.firstAbsorb+=z
   if(loss(d)===b.hp[j])t.firstKO++
  }
  if(loss(d)===b.hp[j])t.fallenRegen+=b.regen[j]*b.regenPower[j]
  const ward=b.ward,san=b.sanctuary,weak=source.weaken
  if((magic&&san&&ward)||(!magic&&san&&b.bastion))t.overlapHits++
  if(ward||san||weak){
   check(incoming(j)===d,'Packet mismatch')
   b.ward=0;b.sanctuary=0;source.weaken=0
   t.wardSaved+=loss(incoming(j))-loss(d)
   b.ward=ward;b.sanctuary=san;source.weaken=weak
  }
  packet.call(this,j,d,z,magic,source)
 }
 meter.end=function(win){
  t.endHarmony=b.harmony;t.fightsWithKO=Number(t.kos>0)
  t.expired=sum(b.regen.map((n,j)=>n*b.regenPower[j]))
  end.call(this,win)
 }
 function form(move,ready,ratios,weak){
  const need=ratios[weak],first=t.heroTurns===1
  const cast=k=>k===2?move(k,weak):move(k)
  if(need<=.35)t.emergencyTurns++
  if(b.harmony===20)t.access=1
  if(test==='rescue'){
   if(first)return cast(plan==='now'?0:plan==='later'?2:1)
   if(t.heroTurns===2&&plan==='later')return cast(0)
   return cast(1)
  }
  if(!first&&['overlap','physical','pulse','mastery'].includes(test))return cast(1)
  if(overlap()&&power==='normal')return cast(({toss:0,roar:3,grip:1})[plan])
  if(b.harmony===20&&power!=='hold'){
   const k=powers.indexOf(power)
   check(k>=0&&k<4,'Invalid form')
   b.cmd='primal';return act(k,undefined,true)
  }
  if(plan==='attack')return cast(1)
  if(plan==='heal'){
   if(ready(0)&&need<.8)return cast(0)
   if(ready(2)&&need<.9&&!b.regen[weak])return cast(2)
   if(ready(3)&&aoe()&&!b.ward&&!b.sanctuary)return cast(3)
   return cast(1)
  }
  if(plan==='adaptive'&&need<=.35&&ready(0))return cast(0)
  if(plan==='adaptive'&&need<=.35&&ready(2)&&!b.regen[weak])return cast(2)
  if(first&&probe!==undefined){
   if([2,10,16].includes(probe))return cast(0)
   if([6,14].includes(probe))return cast(2)
   if([7,15].includes(probe))return cast(3)
  }
  const next=order.find(k=>!b.chain.includes(k)&&ready(k))
  const k=next??order.find(ready)
  if(test==='orders'&&used<4){check(k===order[used],'Wrong order');used++}
  return cast(k)
 }
 async function measure(kind,lv,p,row,policy,awake,foe,h,n,id=4,sequence=[2,3,0,1],other='none'){
  test=kind;plan=policy;power=awake;enemy=foe;hp=h;order=sequence;partner=other
  const trials=quick?1:n
  check(validBuild(row,lv),'Invalid path')
  const r={test,lv,profile:p,nodes:row.length?'n'+row.join('-'):'none',sp:spentSP(row),plan,power,enemy,hp,support:id,order:'o'+order.join(''),partner,trials}
  let endHp=0
  for(const k of keys)r[k]=0
  for(trial=0;trial<trials;trial++){
   const v=await fight(lv,4,row,0,id,foes[foe],1000+trial)
   check(!v.timeouts,'Timeout '+[test,lv,p,plan,awake,foe,h,trial])
   check(v.generated+load===v.koHarmony+v.awakenings*20+v.endHarmony,'Harmony ledger')
   check(v.generated===v.tossGain+v.gripGain+v.howlGain+v.roarGain,'Gain ledger')
   check(v.healing<=v.healed&&v.wasted<=v.excessHeal&&v.barriers<=v.shield,'Recovery ledger')
   if(test==='orders')check(v.completeOrder,'Short chain')
   if(overlap())check(v.heroTurns>0,'No pairing')
   for(const k of keys)r[k]+=v[k]
   endHp+=v.endHpPct
  }
  r.endHpPct=(endHp/trials).toFixed(3)
  rows.push(r)
 }
 function* permutations(left,prefix=[]){
  if(!left.length)yield prefix
  for(const k of left)yield*permutations(left.filter(j=>j!==k),[...prefix,k])
 }
 async function run(){
  for(const lv of (quick?[1,10]:[1,3,5,7,10]))for(const [i,p] of labels.entries())
   for(const a of ['heal','chain','adaptive','attack'])for(const e of ['short','boss','mixed','group','long'])for(const h of [100,50])
    await measure('rotation',lv,p,path(lv,i),a,a==='attack'?'hold':'banquet',e,h,12)
  for(const i of [0,1]){
   const p=labels[i],row=path(10,i)
   for(const seq of permutations([0,1,2,3]))for(const h of [100,50])
    await measure('orders',10,p,row,'chain','banquet','long',h,16,4,seq)
   for(const k of powers){
    for(const e of ['short','mixed','group','boss','long'])for(const h of [100,50])
     await measure('awakening',10,p,row,'chain',k,e,h,16)
    for(const h of [25,75])await measure('pulse',10,p,row,'attack',k,'long',h,12)
   }
   for(const a of ['now','later','skip'])await measure('rescue',10,p,row,a,'normal','long',50,64)
   for(let id=0;id<6;id++)for(const e of ['group','long'])await measure('support',10,p,row,'adaptive','banquet',e,50,24,id)
   for(const k of [18,19])for(const a of ['banquet','sanctuary'])await measure('mastery',10,p,[...row.slice(0,9),k],'attack',a,'long',25,16)
   for(const [a,k,other] of [['grip','normal','none'],['roar','normal','none'],['roar','normal','night'],['grip','normal','night'],['grip','sanctuary','none'],['grip','sanctuary','bastion'],['grip','normal','bastion'],['toss','normal','none'],['toss','normal','lunch'],['roar','normal','meditation'],['grip','sanctuary','meditation'],['grip','normal','meditation'],['grip','sanctuary','priorRoar']])
    await measure('overlap',10,p,row,a,k,'long',50,12,4,[2,3,0,1],other)
   for(const k of ['normal','sanctuary'])for(const other of ['none','bastion'])
    await measure('physical',10,p,row,'grip',k,'long',50,12,4,[2,3,0,1],other)
  }
  for(probe=0;probe<20;probe++){
   const lv=1+Math.floor(probe/2),row=path(lv,probe%2)
   for(const k of ['banquet','sanctuary'])for(const h of [25,100]){
    await measure('passive',lv,'off'+probe,row.slice(0,-1),'chain',k,'long',h,16)
    await measure('passive',lv,'on'+probe,row,'chain',k,'long',h,16)
   }
  }
  return rows
 }
 return {start,form,pair,prior,run,roundLimit:90}
}
