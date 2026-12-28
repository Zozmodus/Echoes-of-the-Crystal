// All alternatives run only in this VM, using the journey study's legal commands.
makeJourney=>args=>{
 const q=makeJourney(args),{meter,check,sum}=args
 const keys=['resolve','rage','hunger','instability','harmony']
 const fields=keys.flatMap(k=>'Full Round Actions Enemies HP Next Used Held Victory KO Lost'.split(' ').map(x=>k+x))
 fields.push(...'rageHits rageDamage ragePeak restTurns restLeft blast shot meditate recoilKO afterBlastKO finisherDamage finisherHeal finisherShield releaseDamage primalDamage primalHeal releaseHeal primalShield rescues wardCasts wardPrevented bonus'.split(' '))
 let row,variant,pending,once,ward,lastBlast,impact,peak
 const rage=rageGain,percent=ragePercent,form=applyApe,receive=receiveStrike,step=harmonyStep
 const end=meter.end,hit=meter.hit,healHP=meter.heal,barrier=meter.shield
 const add=(k,v=1)=>row[k]+=v
 const enabled=k=>variant===k||variant==='combined'&&['frustration','rescue','ward'].includes(k)
 function close(i,reason){
  if(!pending[i])return
  add(keys[i]+reason);pending[i]=null
 }
 function start(t){
  q.start(t)
  pending=keys.map(()=>null);once=new WeakSet();ward=false;lastBlast=false;impact='';peak=0
  keys.forEach((k,i)=>{
   const old=Object.getOwnPropertyDescriptor(b,k)
   let value=b[k]
   Object.defineProperty(b,k,{configurable:true,get:()=>value,set(n){
    if(meter.record){
     check(n>=0&&n<=20,'Gauge bounds '+k)
     if(i===1)peak=Math.max(peak,n)
     if(n===20&&value<20){
      check(!pending[i],'Duplicate cap '+k)
      pending[i]={seen:false}
      add(k+'Full');add(k+'Round',b.r);add(k+'Actions',t.actions)
      add(k+'Enemies',b.units.filter(u=>u.hp).length);add(k+'HP',sum(b.units.map(u=>u.hp)))
     }
     if(n<20&&pending[i])close(i,!b.hp[i]?'KO':'Used')
    }
    old.set?.call(b,n);value=n
   }})
  })
 }
 function recover(...params){
  const i=b.i,p=pending[i]
  if(p&&!p.seen){
   p.seen=true;add(keys[i]+'Next')
   if(i===1)close(i,'Used') // passive, first full-Rage action
  }
  if(i===2&&b.rest)add('restTurns')
  if(i===3)lastBlast=false
  return q.recover(...params)
 }
 meter.end=function(win){
  pending.forEach((p,i)=>{if(p)close(i,p.seen?'Held':win?'Victory':'Lost')})
  add('ragePeak',peak)
  if(win)add('restLeft',Math.max(0,b.rest-Number(b.restUsed)))
  end.call(this,win)
 }
 function observe(fn,key){
  return async(...a)=>{
   const saved=impact;impact=key
   try{return await fn(...a)}finally{impact=saved}
  }
 }
 const oath=oathAction,finishOath=observe(oath,'finisher')
 oathAction=(k,...a)=>k>=2?finishOath(k,...a):oath(k,...a)
 releaseArc=observe(releaseArc,'release')
 const advance=advanceTurn
 advanceTurn=(...a)=>{impact='';return advance(...a)}
 meter.hit=function(i,u,d,c){
  const net=Math.min(u.hp,d)
  if(i===1&&b.rage&&net){add('rageHits');add('rageDamage',net)}
  if(impact&&i===({release:3,finisher:0,primal:4})[impact])add(impact+'Damage',net)
  hit.call(this,i,u,d,c)
 }
 meter.heal=function(j,n){
  if(impact)add(impact+'Heal',Math.min(n,cap(j)-b.hp[j]))
  healHP.call(this,j,n)
 }
 meter.shield=function(j,n){
  if(impact==='primal'||impact==='finisher')add(impact+'Shield',Math.min(n,barrierCap(j)-b.sh[j]))
  barrier.call(this,j,n)
 }
 meter.protection=count=>Number(enabled('wolf')&&count>=2)
 meter.overlap=seen=>{
  if(enabled('arc')&&!once.has(seen)&&b.dot.every(Boolean)){once.add(seen);changeArc(1)}
 }
 meter.release=k=>{
  add(['blast','shot','meditate'][k])
  lastBlast=k===0
  if(lastBlast&&!b.hp[3])add('recoilKO')
 }
 rageGain=(k,r,first=!r&&!b?.lilyMissed)=>{
  const base=rage(k,r,first)
  if(enabled('frustration'))return base
  if(!base)return 0
  const extra=enabled('dance')&&first&&k>=0||enabled('basic')&&k===-1?1:0
  return Math.min(20-r,base+extra-(first&&talent(1,7)?2:0))
 }
 ragePercent=r=>percent(r)+(enabled('mid')&&r>=5&&r<15?2:0)
 harmonyStep=k=>{
  const h=step(k)
  if(enabled('repeat')&&h.repeat&&k===0&&b.hp.some((v,j)=>v&&v<=cap(j)*.35)){
   h.gain+=2;h.value=Math.min(20,h.value+2)
  }
  return h
 }
 function credit(){
  if(b.harmony<20){b.harmony++;add('bonus')}
 }
 applyApe=(k,j,v,p,...a)=>{
  if(p)impact="primal"
  const before=b.hp.slice()
  form(k,j,v,p,...a)
  if(k===3&&!p)ward=true
  if(k===0&&!p){
   const rescued=before.filter((hp,i)=>hp&&hp<=cap(i)*.35&&b.hp[i]>hp)
   if(rescued.length)add('rescues')
   if(enabled('rescue')&&rescued.length||enabled('critical')&&before.some((hp,i)=>hp&&hp<=cap(i)*.2&&b.hp[i]>hp))credit()
  }
 }
 receiveStrike=async(u,hits,magic,...a)=>{
  const alive=b.hp[3]
  let count=0
  if(magic&&b.ward&&ward){
   const time=b.ward;b.ward=0
   try{
    for(const [j,d] of hits){
     const saved=Math.min(incoming(j),b.hp[j]+b.sh[j])-Math.min(d,b.hp[j]+b.sh[j])
     if(saved>0){count++;add('wardPrevented',saved)}
    }
   }finally{b.ward=time}
  }
  await receive(u,hits,magic,...a)
  if(lastBlast&&alive&&!b.hp[3])add('afterBlastKO')
  if(count>=2&&b.hp[4]){ward=false;add('wardCasts');if(enabled('ward'))credit()}
 }
 async function run(){
  const out=[]
  async function test(plan,foe,play,build='00010',ally='01234',state='clean',lv=foe==='8'?9:10){
   variant=plan;row=Object.fromEntries(fields.map(k=>[k,0]))
   await q.batch('resources',plan,[foe],{lv,play,build,ally,state,n:48,stock:'000'})
   for(const k of keys)check(row[k+'Full']===sum(['Used','Held','Victory','KO','Lost'].map(x=>row[k+x])),'Unresolved '+k)
   out.push({...q.rows.pop(),...row})
  }
  for(const plan of ['prior','wolf','dance','basic','frustration','mid','arc','rescue','ward','critical','repeat','combined']){
   for(const foe of ['8','9'])for(const play of ['team','random','chain','basic','power'])
    for(const build of ['00010','01010'])await test(plan,foe,play,build)
   for(const play of ['team','chain','random'])for(const lv of [4,7])await test(plan,'9',play,'01010','01234','clean',lv)
  }
  for(const plan of ['prior','arc'])for(const play of ['blast','shot','meditate','noBurn'])
   for(const foe of ['8','9','99'])await test(plan,foe,play)
  for(const build of ['00010','00110'])for(const ally of ['01234','01534'])
   for(const play of ['team','power','fast'])for(const state of ['clean','long'])await test('prior','9',play,build,ally,state)
  for(const foe of ['2','4'])for(const play of ['team','random'])await test('prior',foe,play,'00010','01234','clean',foe==='2'?3:5)
  return out
 }
 return {...q,start,recover,run}
}
