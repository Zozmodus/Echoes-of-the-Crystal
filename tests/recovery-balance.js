// Isolated recovery study. No browser storage or changes to player combat.
({fight,check,sum,meter,quick})=>{
 const rows=[],builds=['HC','HA','GC','GA','MM']
 const policies=['emergency','prevent','regen','protect','share','attack']
 const foes={boss:[9],long:[9],group:[7,7,7],mixed:[7,3],heavy:[9,9]}
 const sources='protectors fortress heelTurn exit lunch snack breakfast meditation toss grip spring banquet judgment renewal oro una potion high feather'.split(' ')
 const fields=('wins losses rounds actions kos items healed excessHeal physicalLoss magicLoss absorbed recoil sleeps '+
  'keanuDamage suspenseDamage flareAlternative gripAlternative meals tosses howls grips flares heals attacksTaken '+
  'replaced expired fallen scheduled ticks tickNominal beforeRegen missedLunch missedToss sleepRisk '+
  'crossHeals crossWaste capLoss startHP endHP firstKOs noKO potions highs feathers earlyHeal firstLoss').split(' ')
 for(const k of sources)fields.push(k,k+'Waste')
 for(let j=0;j<5;j++)fields.push('received'+j)
 let t,test,build,plan,enemy,hp,limit,state,stock,depth,seen,regenTag,initial,first,trial
 const path=(n,i)=>Array.from({length:n},(_,j)=>j*2+(i===2?j%2:i))
 const {heal,item,end,hit,incoming:packet}=meter
 const turnEnd=endHungerRound,receive=receiveStrike,skip=completeCooldownTurn
 function configure(){
  const lv=journeyLevel(s),n=Math.min(lv,depth)
  s.talent=[path(lv,0),path(lv,test==='basic'&&build[0]==='G'?1:0),path(n,build[1]==='M'?2:Number(build[1]==='A')),path(lv,1),path(n,build[0]==='M'?2:Number(build[0]==='G'))]
  s.bag=stock.slice()
  if(state==='noOro')s.ally[2]=5
  if(state==='noUna')s.ally[4]=5
 }
 function start(stats){
  t=stats
  for(const k of fields)if(!(k in t))t[k]=0
  seen=names.map(()=>({}));regenTag=names.map(()=>'spring')
  initial=b.stock.slice()
  b.hp=b.hp.map(v=>Math.ceil(v*hp/100))
  if(enemy==='long')b.units[0].hp*=4
  if(state==='wolfKO'||state==='suspenseKO'||state==='keanuKO'){
   const j=state==='wolfKO'?0:state==='keanuKO'?2:4
   b.hp[j]=0;t.shield-=b.sh[j];b.sh[j]=0;b.i=beginRound()
  }
  if(state==='sleep'){
   check(b.i!==2,'Sleep needs a preceding turn')
   b.hunger=20;b.nap=1
  }
  if(['both','tossCD'].includes(state))b.cooldowns[4][0]=1
  if(['both','lunchCD'].includes(state))b.cooldowns[2][1]=1
  if(state==='overload')b.instability=19
  if(test==='basic')b.rage=15
  if(state==='critical')b.hp=b.hp.map((v,j)=>Math.ceil(cap(j)*(.12+j*.03)))
  if(test==='timing'){
   b.r=2;b.i=4;b.order=[4];b.hp[3]=trial+1
   if(plan.toLowerCase().includes('renew'))b.harmony=20
  }
  first=b.r;t.startHP=sum(b.hp)
 }
 function note(key,j,amount,gain){
  if(!amount)return
  check(sources.includes(key)&&gain>=0&&gain<=amount,'Unknown heal '+key)
  t[key]+=gain;t[key+'Waste']+=amount-gain;t['received'+j]+=gain
  const owner=['toss','grip','banquet','judgment','spring','renewal'].includes(key)?4:
   ['lunch','snack','breakfast'].includes(key)?2:['fortress','protectors'].includes(key)?0:
   ['heelTurn','exit'].includes(key)?1:key==='meditation'?3:['una','oro'].includes(key)?key:b.i
  const prev=seen[j]
  if(prev.r===b.r&&prev.owner!==owner){
   t.crossHeals++;t.crossWaste+=amount-gain
  }
  if(['spring','renewal'].includes(key)&&prev.r===b.r&&prev.direct)t.beforeRegen+=amount-gain
  seen[j]={r:b.r,owner,direct:['toss','banquet','lunch','potion','high'].includes(key)||prev.r===b.r&&prev.direct}
  if(b.r===first)t.earlyHeal+=gain
 }
 meter.note=note
 meter.portion=(k,primal,j,amount,gain)=>{
  if(k===2){
   t.replaced+=b.regen[j]*b.regenPower[j]
   regenTag[j]=primal?'renewal':'spring'
   const a=abilityValues(4,2,true,primal)
   t.scheduled+=a.regen*(primal?2:a.rounds)
  }
  if(amount)note(primal?['banquet','judgment','renewal'][k]:['toss','grip'][k],j,amount,gain)
 }
 meter.tick=j=>{
  const v=b.regenPower[j]
  t.ticks++;t.tickNominal+=v
  note(regenTag[j],j,v,Math.min(cap(j)-b.hp[j],v))
 }
 meter.support=j=>{
  if(!b.hp[j])return
  const id=s.ally[j],v=id===4?10:id===2&&b.r%3===0?mealHP(j):0
  if(v)note(id===4?'una':'oro',j,v,Math.min(v,cap(j)-b.hp[j]))
 }
 meter.heal=function(j,v){
  const gain=Math.min(cap(j)-b.hp[j],v)
  if(v){
   if(b.oathFx?.kind===2)note('fortress',j,v,gain)
   else if(fx?.i===1&&j===1){
    const heel=!fx.basic&&meter.critical&&talent(1,10)?10:0
    if(heel)note('heelTurn',j,heel,Math.min(heel,gain))
    if(v>heel)note('exit',j,v-heel,Math.max(0,gain-heel))
   }else if(fx?.i===2&&fx.basic&&fx.type===0)note('snack',j,v,gain)
   else if(j===2&&b.wakeStart!==null&&b.wakeStart!==undefined&&b.rest===2)note('breakfast',j,v,gain)
  }
  heal.call(this,j,v)
 }
 meter.item=function(n,j,value){
  check(itemOK(n,j)&&value>b.hp[j],'Illegal item')
  note(['potion','high','feather'][n],j,bag[n][2],value-b.hp[j])
  t[['potions','highs','feathers'][n]]++
  item.call(this,n,j,value)
 }
 meter.hit=function(i,u,raw,crit){
  if(i===2||i===4)t[i===2?'keanuDamage':'suspenseDamage']+=Math.min(raw,u.hp)
  hit.call(this,i,u,raw,crit)
 }
 meter.incoming=function(j,d,z,magic,u){
  const loss=Math.min(b.hp[j],d-z)
  if(b.r===first)t.firstLoss+=loss
  if(loss===b.hp[j]){
   t.fallen+=b.regen[j]*b.regenPower[j]
   if(b.r===first)t.firstKOs++
  }
  packet.call(this,j,d,z,magic,u)
 }
 receiveStrike=async(...args)=>{t.attacksTaken++;return receive(...args)}
 endHungerRound=async()=>{
  const before=b.hp[2]
  await turnEnd()
  t.capLoss+=Math.max(0,before-b.hp[2])
 }
 completeCooldownTurn=(i,k,missed)=>{
  if(i===2&&b.napSkipped&&b.nap===b.r&&b.hp.some((v,j)=>v&&v<=.35*cap(j)))t.sleepRisk++
  return skip(i,k,missed)
 }
 meter.end=function(win){
  t.endHP=sum(b.hp);t.noKO=Number(!t.kos)
  t.expired=sum(b.regen.map((v,j)=>v*b.regenPower[j]))
  end.call(this,win)
 }
 function forecast(){
  const losses=b.hp.map(()=>0),index=b.index
  for(const u of b.units)if(u.hp){
   aim(u.index);let a=target()
   while(!b.hp[a])a=(a+1)%5
   for(let j=0;j<5;j++)if(b.hp[j]&&(aoe()||j===a))losses[j]+=incoming(j)
  }
  aim(index)
  return losses.map((v,j)=>b.hp[j]>0&&v>=b.hp[j]+b.sh[j])
 }
 function recover(move,ready,ratios,weak,live){
  const i=b.i,lethal=forecast()
  const urgent=lethal.some(Boolean)
  const cut=limit==='lethal'?0:limit/100
  const targets=ratios.map((v,j)=>j).filter(j=>ratios[j]>0)
   .sort((a,b)=>Number(lethal[b])-Number(lethal[a])||ratios[a]-ratios[b])
  const goal=targets[0],ally=targets.find(j=>j!==2)
  const danger=ratios[weak]<=.35||urgent
  const needs=j=>j!==undefined&&(limit==='lethal'?lethal[j]:ratios[j]<=cut)
  const want=targets.some(needs)
  const itemUse=(n,j)=>{b.cmd='target';b.item=n;return common(2,j)}
  const form=(k,primal=false,j=goal)=>{
   if(k===0||k===2){
    t.heals++;t[k?'howls':'tosses']++
    t.gripAlternative+=Math.min(b.life,abilityValues(4,1).d)
   }else if(k===1)t.grips++
   if(primal){b.cmd='primal';return act(k,undefined,true)}
   return k===2?move(k,j):move(k)
  }
  if(test==='timing'&&i===4){
   if(b.r===2)return plan==='toss'?form(0):plan==='spring'?form(2,false,3):plan==='renew'?form(2,true):form(1)
   if(b.r===3&&plan==='lateSpring'&&ready(2))return form(2,false,b.hp[3]?3:weak)
   if(b.r===3&&plan==='lateRenew')return form(2,true)
   return form(1)
  }
  if(mustRelease()){
   if(plan!=='attack'&&(ratios[3]<.45||lethal[3])){t.heals++;return releaseArc(2)}
   return releaseArc(live.length>1?0:1)
  }
  const down=ratios.indexOf(0)
  if(down>=0&&b.stock[2])return itemUse(2,down)
  if(i===2&&danger&&!ready(1))t.missedLunch++
  if(i===4&&danger&&!ready(0))t.missedToss++
  const usePots=test==='inventory'||test==='series'?want:plan!=='attack'&&(urgent||ratios[weak]<=.22)
  if(usePots&&!(i===2&&ready(1)||i===4&&ready(0))&&itemOK(0,goal)){
   const n=cap(goal)-b.hp[goal]>60&&b.stock[1]?1:b.stock[0]?0:1
   if(b.stock[n]){t.heals++;return itemUse(n,goal)}
  }
  if(i===0){
   if(b.resolve===20){
    b.cmd='ability'
    return unleash(plan==='protect'||plan==='share'&&danger?3:4)
   }
   if(ready(1)&&(plan==='protect'||plan!=='attack'&&sum(b.sh)<65&&(live.length>1||aoe())))return move(1)
   return move(ready(2)?2:0)
  }
  if(i===1)return move(ready(2)?2:0)
  if(i===2){
   if(test==='basic')return common(0)
   const wait=state!=='gripOnly'&&plan==='share'&&b.hp[4]&&!cooldownLeft(4,0)&&b.order.indexOf(4)>b.order.indexOf(2)&&!urgent&&targets.filter(needs).length>=2
   if(state!=='noLunch'&&plan!=='attack'&&ready(1)&&!wait&&(needs(2)||needs(ally))){
    t.meals++;t.heals++;t.flareAlternative+=Math.min(b.life,abilityValues(2,2).d)
    return move(1,ally??-1)
   }
   t.flares++;return move(2)
  }
  if(i===3)return move(!b.dot[0]?0:!b.dot[1]&&ready(2)?2:ready(1)?1:0)
  if(plan==='attack'||state==='gripOnly')return form(1,b.harmony===20)
  if(b.harmony===20)return form(plan==='protect'?3:plan==='regen'?2:want?0:1,true)
  if(plan==='protect'&&ready(3)&&!b.ward&&!b.sanctuary&&aoe())return form(3)
  if(plan==='regen'&&ready(2)&&!b.regen[goal]&&ratios[goal]<.95)return form(2)
  if(want&&ready(0))return form(0)
  if(ready(2)&&!b.regen[goal]&&want&&plan!=='emergency')return form(2)
  if(ready(3)&&!b.ward&&!b.sanctuary&&aoe())return form(3)
  return form(1)
 }
 const limits={emergency:30,prevent:90,regen:45,protect:45,share:60,attack:0}
 const supplies={normal:[4,1,1],empty:[0,0,0],basic:[4,0,1],high:[0,2,1],revive:[0,0,1]}
 async function measure(kind,lv,p,a,e,h,n,condition='normal',threshold=limits[a]??45,inv='normal',points=lv){
  test=kind;build=p;plan=a;enemy=e;hp=h;state=condition;limit=threshold;depth=points
  const count=quick?1:n,stages=test==='series'?4:1
  const blocks=Array.from({length:stages},(_,stage)=>{
   const r={test,lv,build,plan,enemy,hp:state==='critical'?'multi':hp,state,limit,inv,depth,stage:stage+1,trials:0,pairSP:0}
   for(const k of fields)r[k]=0
   r.endHpPct=0;return r
  })
  for(trial=0;trial<count;trial++){
   stock=supplies[inv].slice()
   for(const r of blocks){
    const v=await fight(lv,4,[],0,4,foes[e],1400+trial+100*r.stage)
    check(!v.timeouts,'Timeout '+[test,lv,p,a,e,h,condition,trial])
    check(v.startHP+v.healed-v.magicLoss-v.physicalLoss-v.recoil-v.capLoss===v.endHP,'HP ledger '+[test,lv,p,a,e,trial])
    check(sum(sources.map(k=>v[k]))===v.healed,'Source mismatch '+[test,p,a,e,trial,v.healed,sum(sources.map(k=>v[k]))])
    check(sum(sources.map(k=>v[k+'Waste']))===v.excessHeal,'Overheal ledger '+[test,p,a,e,trial,v.excessHeal,sum(sources.map(k=>v[k+'Waste']))])
    check(sum(names.map((_,j)=>v['received'+j]))===v.healed,'Recipient ledger')
    check(v.scheduled===v.replaced+v.expired+v.fallen+v.tickNominal,'Regeneration ledger')
    check([v.potions,v.highs,v.feathers].every((used,i)=>used===initial[i]-b.stock[i]),'Inventory ledger')
    r.trials++;r.pairSP=spentSP(s.talent[2])+spentSP(s.talent[4])
    for(const k of fields)r[k]+=v[k]
    r.endHpPct+=v.endHpPct
    stock=b.stock.slice()
    if(!v.wins)break
   }
  }
  for(const r of blocks)if(r.trials){r.endHpPct=(r.endHpPct/r.trials).toFixed(3);rows.push(r)}
 }
 async function run(){
  for(const p of builds){
   for(const a of policies)for(const e of ['boss','group','long'])for(const h of [100,35])
    await measure('rotation',10,p,a,e,h,20)
   for(const cut of [90,75,60,45,30,15,'lethal'])for(const e of ['group','long'])
    await measure('threshold',10,p,'share',e,35,24,'normal',cut,'empty')
   for(const state of ['normal','suspenseKO','keanuKO','sleep','lunchCD','tossCD','both','overload','wolfKO','critical'])
    for(const e of ['group','long'])await measure('absence',10,p,'share',e,35,20,state,60,'empty')
   for(const e of ['group','long','heavy'])for(const mode of ['normal','noLunch','gripOnly'])
    await measure('handoff',10,p,'share',e,35,32,mode,60,'empty')
   for(const a of policies)await measure('pressure',10,p,a,'heavy',35,24,'normal',limits[a],'empty')
   for(const n of [0,3,5,7,9,10])for(const e of ['group','long'])
    await measure('saturation',10,p,'share',e,35,16,'normal',60,'empty',n)
  }
  for(const p of ['HC','HA','GC','GA']){
   for(const state of ['normal','noOro','noUna'])for(const a of ['regen','share'])
    await measure('support',10,p,a,'long',50,16,state)
   for(const inv of Object.keys(supplies))for(const lv of [3,6,10])for(const a of ['protect','share'])
    await measure('inventory',lv,p,a,'group',40,12,'normal',45,inv)
   for(const a of ['protect','share','attack'])await measure('series',10,p,a,'group',35,20,'normal',45)
   for(const a of ['spring','lateSpring','renew','lateRenew','toss','none'])
    await measure('timing',10,p,a,'long',50,64,'normal',0,'revive')
  }
  for(const p of ['GA','HA'])await measure('basic',10,p,'share','long',50,24)
  return rows
 }
 return {configure,start,recover,run,roundLimit:90}
}
