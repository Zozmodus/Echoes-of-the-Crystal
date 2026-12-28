async quick=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 let checks=0,trainingCount=0
 function check(ok,msg){checks++;if(!ok)throw Error(msg)}
 const sum=values=>values.reduce((a,x)=>a+x,0)
 const keys=['resolve','rage','hunger','instability','harmony']
 // A deterministic draw per encounter, seed, round, hero and roll slot.
 // A missed dance cannot shift a later hero's critical roll.
 let seed,slot
 Math.random=()=>{
  let x=seed ^ Math.imul(b.r*64+b.i*8+slot++,0x9e3779b1)
  x=Math.imul(x^(x>>>16),0x7feb352d)
  x=Math.imul(x^(x>>>15),0x846ca68b)
  return ((x^(x>>>16))>>>0)/4294967296
 }
 const blank=()=>({
  wins:0,losses:0,timeouts:0,rounds:0,actions:0,winActions:0,winSquares:0,
  damage:0,rewind:0,physicalLoss:0,magicLoss:0,mitigated:0,absorbed:0,
  shield:0,excessShield:0,healed:0,excessHeal:0,recoil:0,kos:0,items:0,sleeps:0,
  endHpPct:0,heroTurns:0,heroDamage:0,peakHit:0,attempts:0,misses:0,crits:0,
  critDamage:0,heroLoss:0,heroKO:0,generated:0,full:0,fullTurns:0,spent:0,
  cooldownUses:0,turnsLocked:0
 })
 meter={
  hit(i,foe,raw,crit){
   const health=Math.min(foe.hp,raw)
   this.t.damage+=health
   if(i!==this.focus)return
   this.t.heroDamage+=health
   this.t.peakHit=Math.max(this.t.peakHit,health)
   if(crit){this.t.crits++;this.t.critDamage+=health}
  },
  incoming(j,d,z,magic,source){
   const t=this.t,loss=Math.min(b.hp[j],d-z)
   t[magic?'magicLoss':'physicalLoss']+=loss
   t.absorbed+=z
   t.mitigated+=Math.max(0,bestiary[source.id][magic?4:3]-d)
   if(j===this.focus)t.heroLoss+=loss
   if(loss===b.hp[j]){t.kos++;if(j===this.focus)t.heroKO++}
  },
  heal(j,amount){
   const gain=Math.min(amount,cap(j)-b.hp[j])
   this.t.healed+=gain;this.t.excessHeal+=amount-gain
  },
  shield(j,amount){
   const gain=Math.min(amount,barrierCap(j)-b.sh[j])
   this.t.shield+=gain;this.t.excessShield+=amount-gain
  },
  item(n,j,hp){
   const gain=hp-b.hp[j]
   this.t.items++;this.t.healed+=gain
   this.t.excessHeal+=(n===2?50:bag[n][2])-gain
  },
  end(win){
   const t=this.t
   t.rounds=b.r;t.wins=Number(win);t.losses=Number(!win)
   if(win){t.winActions=t.actions;t.winSquares=t.actions**2}
   t.endHpPct=100*sum(b.hp)/sum(names.map((_,j)=>cap(j)))
   this.record=false
  }
 }
 const baseTurn=completeCooldownTurn
 completeCooldownTurn=(i,used,missed)=>{
  if(i===2&&b.napSkipped&&b.nap===b.r)meter.t.sleeps++
  return baseTurn(i,used,missed)
 }
 const baseResolve=resolveAction
 resolveAction=(ms,beat,d,apply)=>{
  const i=fx.i
  if(i===meter.focus&&(fx.basic?fx.type===0:d>0||i===1)){
   meter.t.attempts++
   if(!d)meter.t.misses++
  }
  return baseResolve(ms,beat,d,apply)
 }
 function watchResource(focus){
  const key=keys[focus]
  let last=b[key]
  Object.defineProperty(b,key,{get:()=>last,set:n=>{
   if(meter.record){
    if(n>last)meter.t.generated+=n-last
    if(n===20&&last<20)meter.t.full++
    if(n<last&&b.hp[focus])meter.t.spent+=last-n
   }
   last=n
  }})
 }
 // One shared policy. Only live state and legal commands inform choices.
 async function turn(){
  const i=b.i,t=meter.t
  slot=0;meter.critical=false
  const live=b.units.filter(u=>u.hp)
  aim(live.reduce((a,u)=>u.hp<a.hp?u:a).index)
  const hp=b.hp.map((v,j)=>v/cap(j)),weak=hp.reduce((a,v,j)=>v&&v<hp[a]?j:a,i)
  const hurt=hp.filter(v=>v>0&&v<.72).length
  const ready=k=>!cooldownLeft(i,k)
  const anyCooldown=b.cooldowns[i].some(Boolean)
  t.actions++
  if(i===meter.focus){
   t.heroTurns++;t.turnsLocked+=Number(anyCooldown)
   if(b[keys[i]]===20)t.fullTurns++
  }
  function move(k,target){
   check(ready(k),'Illegal cooldown')
   if(i===meter.focus&&skillCooldowns[i][k])t.cooldownUses++
   b.cmd='ability'
   return target===undefined?act(k):act(k).then(()=>b.picking?act(k,target):undefined)
  }
  if(study?.recover)return study.recover(move,ready,hp,weak,live)
  if(study?.prior&&t.actions===1&&i!==4&&study.pair())return study.prior(move)
  if(i===3&&study?.arc){
   study.arc()
   if(mustRelease())return study.release(live)
  }
  if(mustRelease())return releaseArc(hp[3]<.24?2:live.length>1?0:1)
  if(i===2)study?.active?.()
  const fallen=hp.indexOf(0)
  if(fallen>=0&&b.stock[2]){
   b.cmd='target';b.item=2;return common(2,fallen)
  }
  if(i===0){
   if(study?.command)return study.command(move,ready,live)
   b.cmd='ability'
   if(b.resolve===20)return unleash(hurt>=2?3:4)
   if(ready(1)&&sum(b.sh)<65&&(live.length>1||b.r%2===0))return move(1)
   return move(ready(2)?2:0)
  }
  if(i===1&&study?.dance)return study.dance(move,ready)
  if(i===1)return move(ready(2)?2:0)
  if(i===2){
   const ally=hp.reduce((a,v,j)=>j!==2&&v&&(a<0||v<hp[a])?j:a,-1)
   if(study?.meal)return study.meal(move,ready,ally,hp)
   if(ready(1)&&(hp[2]<.55||ally>=0&&hp[ally]<.55))return move(1,ally)
   return move(b.hunger>=15&&b.hunger<19?0:2)
  }
  if(i===3&&study?.spell)return study.spell(move,ready)
  if(i===3)return move(!b.dot[0]?0:!b.dot[1]&&ready(2)?2:ready(1)?1:0)
  if(study?.form)return study.form(move,ready,hp,weak)
  if(b.harmony===20){
   b.cmd='primal'
   return act(hurt>=2?0:live.length>1?3:1,undefined,true)
  }
  if(ready(0)&&(hurt>=2||hp[weak]<.45))return move(0)
  if(ready(3)&&!b.ward&&!b.sanctuary&&b.r%2===0)return move(3)
  if(ready(2)&&!b.regen[weak]&&hp[weak]<.8)return move(2,weak)
  return move(1)
 }
 async function fight(lv,focus,row,rank,support,ids,trial){
  mode='world'
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[focus]=row.slice()
  s.equipment[focus]=[rank,rank]
  const old=s.ally.indexOf(support)
  if(old>=0)s.ally[old]=s.ally[focus]
  s.ally[focus]=support
  study?.configure?.()
  check(!reconcileSkills(s).length&&new Set(s.ally).size===5,'Invalid loadout')
  startWild(ids,study?.kind?.()??'wild')
  // Only the in-memory journey study opts into actual XP, loot and stock updates.
  training=!study?.settle
  const t=blank()
  seed=Math.imul(trial+1,0x85ebca6b)^ids.reduce((a,x)=>a*13+x+1,0)
  Object.assign(meter,{focus,t,record:true})
  watchResource(focus)
  t.shield=sum(b.sh)
  if(study)study.start(t)
  const startHP=sum(b.units.map(u=>u.hp))
  while(!b.finished&&b.r<=(study?.roundLimit??30)){
   const previous=b.r*10+b.i
   await turn()
   check(!busy&&!b.picking&&(b.finished||b.r*10+b.i!==previous),'Stalled action '+previous)
  }
  if(!b.finished){meter.end(false);t.losses=0;t.timeouts=1}
  check(startHP+t.rewind-t.damage===sum(b.units.map(u=>u.hp)),'Enemy HP ledger')
  check(t.absorbed<=t.shield&&t.crits<=t.attempts-t.misses,'Bad ledger')
  if(study?.settle)study.settle(t)
  else check(sum(s.bag)-sum(b.stock)===t.items,'Item ledger')
  check(Object.values(t).every(x=>Number.isFinite(x)&&x>=0),'Invalid metric')
  return t
 }
 const study=heroStudy?.({fight,check,sum,meter,quick,blank})
 if(study)return {rows:await study.run(),trainingCount,checks}
 const rows=[],trials=quick?2:24
 const encounters=quick?[[0],[8],[7,7,7]]:[[0],...teams,[7,7,7]]
 const replay=()=>fight(3,1,[1,3,5],0,1,[9],42)
 check(JSON.stringify(await replay())===JSON.stringify(await replay()),'Replay drift')
 async function select(lv,i,choices){
  let best,high=-Infinity
  for(const choice of choices){
   let score=0
   for(const ids of [[4],[8],[7,7,7]])for(let n=0;n<(quick?1:4);n++){
    const t=await fight(lv,i,...choice,ids,1000+n)
    trainingCount++
    score+=t.wins?10000+t.endHpPct-t.actions-5*t.items-10*t.kos:
     100*(t.damage-t.rewind)/sum(ids.map(id=>bestiary[id][2]))
   }
   if(score>high){high=score;best=choice}
  }
  return best
 }
 for(const lv of (quick?[1,10]:[1,3,5,7,10]))for(let i=0;i<5;i++){
  const path=f=>Array.from({length:lv},(_,j)=>2*j+f(j))
  const left=path(()=>0),right=path(()=>1),mixed=path(j=>(i+j)%2)
  const paths=[left,right,mixed,path(j=>(i+j+1)%2)]
  const pool=new Map()
  for(const row of paths){
   for(const extra of [[],row,row.slice().reverse()]){
    const pick=row.slice()
    for(const k of extra)if(validBuild([...pick,k^1],lv))pick.push(k^1)
    pick.sort((a,b)=>a-b)
    pool.set(pick.join('-'),[pick,0,i])
   }
  }
  const searched=await select(lv,i,pool.values())
  const kits=[]
  for(const rank of [0,3])for(let support=0;support<6;support++)kits.push([searched[0],rank,support])
  const kit=await select(lv,i,kits)
  const profiles={empty:[[],0,i],left:[left,0,i],right:[right,0,i],mixed:[mixed,0,i],searched,kit}
  for(const ids of encounters){
   const refs=[]
   for(const [profile,args] of Object.entries(profiles)){
    const [row,gear,support]=args
    const r={level:lv,hero:names[i],profile,nodes:row.length?'n'+row.join('-'):'none',
     sp:spentSP(row),gear,support,encounter:'e'+ids.join('-'),trials,better:0,tied:0,worse:0,reached:0,...blank()}
    for(let n=0;n<trials;n++){
     const t=await fight(lv,i,...args,ids,n)
     if(profile==='empty')refs.push(t)
     const delta=t.wins-refs[n].wins||(t.wins?refs[n].actions-t.actions:0)
     r[delta>0?'better':delta<0?'worse':'tied']++
     r.reached+=Number(t.full>0)
     for(const key of Object.keys(t))r[key]=key==='peakHit'?Math.max(r[key],t[key]):r[key]+t[key]
    }
    r.sdWin=r.wins<2?'':Math.sqrt(Math.max(0,r.winSquares-r.winActions**2/r.wins)/(r.wins-1)).toFixed(2)
    delete r.winSquares
    r.endHpPct=(r.endHpPct/trials).toFixed(2)
    rows.push(r)
   }
  }
 }
 return {rows,checks,trainingCount}
}
