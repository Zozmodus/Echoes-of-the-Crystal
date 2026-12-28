// Three-phase action windows isolate timing. Full fights retain initiative and natural resource gates.
({fight,check,sum,meter,quick,blank})=>{
 const rows=[],pairs=[['night','roar'],['bastion','sanctuary'],['night','sanctuary'],['bastion','roar'],['lunch','toss'],['meditate','roar'],['meditate','sanctuary']]
 const actors={iron:0,night:0,gate:0,bastion:0,judgment:0,lunch:2,meditate:3,grip:4,toss:4,roar:4,sanctuary:4,weaken:4,defend:3}
 const patterns={physical:'PPP',magic:'MMM',alternating:'PMP',wave:'MPM',swarm:'PMP',barrage:'MMM'}
 const fields=('actions rounds damage physicalLoss magicLoss kos items healed excessHeal shield excessShield absorbed '+
  'opening consumed unused koBarrier activeGrants activeAbsorbed passiveAbsorbed openingAbsorbed grantActions hits zeroHits redirects doubleWard avoided defenseActions healActions resolve harmony wolfDamage apeDamage '+
  'phase1 phase2 phase3 blocked1 blocked2 blocked3 firstKO waste1 noLoss actionsAt20 sleeps').split(' ')
 let layers,granting
 let t,pattern,setup,plan,hp,scenario,kit,scripted
 const path=(side,n=10)=>Array.from({length:n},(_,j)=>2*j+side)
 const {incoming:record,end,hit}=meter
 const oath=oathAction,receive=receiveStrike,earn=earnResolve,formGain=earnHarmony
 meter.magic=r=>scripted?patterns[pattern][r-1]==='M':r%2===0
 function configure(){
  if(setup!=='plain'){
   s.talent[0]=path(setup[0]==='B'?0:1,journeyLevel(s))
   s.talent[4]=path(setup[1]==='G'?1:0,journeyLevel(s))
   s.talent[2]=path(1,6)
  }
  if(kit==='gear')s.equipment=names.map(()=>[3,3])
  if(kit==='swap')[s.ally[0],s.ally[4]]=[s.ally[4],s.ally[0]]
 }
 function init(stats){
  t=stats
  for(const k of fields)if(!(k in t))t[k]=0
  t.opening=sum(b.sh)
  layers=b.sh.map(n=>n?[{key:'openingAbsorbed',n}]:[])
  granting=new WeakSet()
  b.hp=b.hp.map(v=>Math.ceil(v*hp/100))
 }
 function start(stats){
  init(stats)
  if(pattern==='extended')b.units[0].hp*=4
  if(scenario==='wolfKO'||scenario==='suspenseKO'){
   const i=scenario==='wolfKO'?0:4
   b.hp[i]=0;layers[i]=[];t.opening-=b.sh[i];t.shield-=b.sh[i];b.sh[i]=0
   b.i=beginRound()
  }
  if(scenario.startsWith('noRevive')||scenario.endsWith('KO'))s.bag[2]=b.stock[2]=0
  if(scenario==='cooldowns'){
   b.cooldowns[0][1]=1;b.cooldowns[4][3]=2;b.cooldowns[4][0]=1
  }
  if(scenario==='sleep'){
   check(b.i!==2,'Opening sleeper must follow an active ally')
   b.hunger=20;b.nap=1
  }
 }
 // Barriers are pooled in the engine. Attribute them in arrival order.
 const grant=meter.shield
 meter.shield=function(j,x){
  const n=Math.min(barrierCap(j)-b.sh[j],x)
  const action=b.oathFx?.kind===2?b.oathFx:
   fx&&(fx.i===0||fx.i===4||fx.i===2&&fx.k===1)?fx:null
  if(n>0){
   layers[j].push({key:action?'activeAbsorbed':'passiveAbsorbed',n})
   if(action){
    t.activeGrants+=n
    if(!granting.has(action)){t.grantActions++;granting.add(action)}
   }
  }
  grant.call(this,j,x)
 }
 function snapshot(){
  t.unused=sum(b.sh)
  check(t.activeAbsorbed+t.passiveAbsorbed+t.openingAbsorbed===t.absorbed,'Barrier sources')
  check(layers.every((q,i)=>sum(q.map(x=>x.n))===b.sh[i]),'Barrier remainder')
  t.noLoss=Number(t.physicalLoss+t.magicLoss===0)
  check(t.shield===t.absorbed+t.consumed+t.unused+t.koBarrier,'Unaccounted barrier')
  check(t.absorbed>=t.blocked1+t.blocked2+t.blocked3,'Phase absorption')
 }
 meter.end=function(win){snapshot();end.call(this,win)}
 meter.hit=function(i,u,raw,crit){
  if(i===0||i===4)t[i?'apeDamage':'wolfDamage']+=Math.min(raw,u.hp)
  hit.call(this,i,u,raw,crit)
 }
 earnResolve=n=>{const old=b.resolve;earn(n);t.resolve+=b.resolve-old}
 earnHarmony=k=>{const old=b.harmony;formGain(k);t.harmony+=b.harmony-old}
 oathAction=async(k,source)=>{
  if(k===3){t.consumed+=b.sh[0];layers[0]=[]}
  return oath(k,source)
 }
 receiveStrike=async(u,hits,magic,redirect)=>{
  if(redirect)t.redirects++
  return receive(u,hits,magic,redirect)
 }
 // Check each delivered hit independently against the strongest applicable rate.
 meter.incoming=function(j,d,z,magic,u){
  const raw=bestiary[u.id][magic?4:3]
  const m=Math.max(b.sanctuary?50:0,b.ward?(talent(4,15)?45:40):0)
  const p=Math.max(b.bastion?25:0,b.sanctuary?(talent(4,19)?25:20):0)
  const base=Math.floor(attribute(j,magic?4:1)/3)+2*s.equipment[j][1]
  const scaled=Math.round(raw*(100-(magic?m:u.weaken?20:0))/100)
  const expected=Math.max(1,Math.ceil((scaled-base)*((magic?100:100-p)/100)/(b.block[j]?2:1)))
  check(expected===d&&z===Math.min(d,b.sh[j]),'Protection mismatch '+[j,d,expected])
  check(b.sh[j]<=barrierCap(j),'Barrier cap')
  const loss=Math.min(d-z,b.hp[j])
  let left=z
  while(left>0){
   const head=layers[j][0]
   check(head?.n>0,'Missing barrier source')
   const paid=Math.min(left,head.n)
   head.n-=paid;t[head.key]+=paid;left-=paid
   if(!head.n)layers[j].shift()
  }
  t.hits++;t.zeroHits+=Number(!loss)
  t.avoided+=Math.min(b.hp[j],Math.max(1,raw-base))-loss
  if(magic?b.sanctuary&&b.ward:b.sanctuary&&b.bastion)t.doubleWard++
  if(b.r<=3){t['phase'+b.r]+=loss;t['blocked'+b.r]+=z}
  if(loss===b.hp[j]){
   t.koBarrier+=b.sh[j]-z
   if(b.r===1)t.firstKO++
  }
  record.call(this,j,d,z,magic,u)
 }
 const baseAction=resolveAction
 resolveAction=(ms,beat,d,apply)=>{
  const {i,k,primal,basic,type}=fx
  if(basic?type===1:i===0&&k===1||i===4&&k===3)t.defenseActions++
  if(!basic&&(i===2&&k===1||i===4&&(k===0||k===2)))t.healActions++
  return baseAction(ms,beat,d,apply)
 }
 const release=releaseArc
 releaseArc=k=>{if(k===2)t.defenseActions++;return release(k)}
 // Full fights. Preserve the common revive, ally targeting and caster policies.
 function command(move,ready){
  const stack=plan==='stack',offset=plan==='offset'
  if(b.resolve===20){
   t.actionsAt20++
   const wall=stack||offset&&!b.sanctuary&&!b.bastion&&sum(b.sh)<90
   if(wall)t.defenseActions++
   b.cmd='ability';return unleash(wall?3:4)
  }
  if(ready(1)&&(stack||offset&&!b.sanctuary&&!b.bastion&&sum(b.sh)<65))return move(1)
  return move(ready(2)?2:0)
 }
 function form(move,ready,ratios,weak){
  const stack=plan==='stack',offset=plan==='offset'
  if(b.harmony===20){
   t.actionsAt20++
   const guard=stack||offset&&!b.ward&&!b.bastion&&sum(b.sh)<90
   b.cmd='primal';return act(guard?3:1,undefined,true)
  }
  if(ready(0)&&ratios[weak]<.45)return move(0)
  if(ready(3)&&(stack||offset&&aoe()&&!b.bastion&&!b.sanctuary&&!b.ward&&sum(b.sh)<120))return move(3)
  if(ready(2)&&ratios[weak]<.7&&!b.regen[weak])return move(2,weak)
  return move(1)
 }
 // Window commands are legal game actions, with no unrelated party turns.
 async function cast(a){
  check(b.i===actors[a]&&b.hp[b.i]>0,'Unavailable actor '+a)
  t.actions++
  if(a==='defend')return common(1)
  if(a==='meditate')return releaseArc(2)
  if(a==='sanctuary'||a==='weaken'){b.cmd='primal';return act(a==='sanctuary'?3:1,undefined,true)}
  b.cmd='ability'
  if(a==='bastion'||a==='judgment'){
   if(a==='bastion')t.defenseActions++
   return unleash(a==='bastion'?3:4)
  }
  const k=({iron:0,night:1,gate:2,roar:3,toss:0,lunch:1,grip:1})[a]
  check(!cooldownLeft(b.i,k),'Cooldown '+a)
  await act(k)
  if(b.picking)await act(k,3)
 }
 function row(kind,actions,timing,lv,n){
  const r={kind,lv,build:setup,kit,pattern,scenario,hp,actionsPlanned:actions,timing,trials:n,
   sp:sum(s.talent.map(spentSP)),wolfSP:spentSP(s.talent[0]),apeSP:spentSP(s.talent[4]),wins:0,losses:0,endHpPct:0}
  for(const k of fields)r[k]=0
  return r
 }
 async function window(patternName,sequence,timing='single',build='plain',gear='base',health=100){
  scripted=true;pattern=patternName;setup=build;kit=gear;hp=health;scenario='ready'
  mode='world';s={...fresh(),started:true,xp:thresholds[9]}
  configure()
  if(sequence.includes('lunch'))s.talent[2]=path(1,6)
  check(!reconcileSkills(s).length,'Invalid setup')
  const count=pattern==='swarm'||pattern==='barrage'?3:1
  startWild(Array(count).fill(count===3?7:9));training=true
  b.units.forEach(u=>u.hp*=5)
  Object.assign(meter,{t:blank(),focus:0,record:true,critical:false})
  init(meter.t);t.shield=t.opening
  const initial=sum(b.hp)
  const r=row('window',sequence.join('+')||'none',timing,10,1)
  if(sequence.some(a=>a==='bastion'||a==='judgment'))b.resolve=20
  if(sequence.some(a=>a==='sanctuary'||a==='weaken'))b.harmony=20
  if(sequence.includes('meditate'))b.instability=20
  const schedule=timing==='together'||timing==='single'?[sequence,[],[]]:
   timing==='reverse'?[[sequence[1]],[sequence[0]],[]]:[[sequence[0]],[sequence[1]],[]]
  const roll=Math.random;Math.random=()=>.5
  try{
   for(let phase=1;phase<=3&&!b.finished;phase++){
    const selected=schedule[phase-1].filter(a=>b.hp[actors[a]])
    b.order=selected.map(a=>actors[a])
    check(new Set(b.order).size===selected.length,'Two commands for one actor')
    if(!selected.length)await advanceTurn(-1)
    else{
     b.i=b.order[0]
     for(const action of selected)await cast(action)
    }
    if(phase===1)t.waste1=t.excessShield
    check(!busy&&!b.picking&&(b.finished||b.r===phase+1),'Phase stalled')
   }
  }finally{Math.random=roll}
  if(!b.finished){snapshot();t.rounds=3}
  check(t.physicalLoss+t.magicLoss===initial+t.healed-sum(b.hp),'HP ledger')
  check(t.phase1+t.phase2+t.phase3===t.physicalLoss+t.magicLoss,'Phase ledger')
  meter.record=false
  r.endHpPct=(100*sum(b.hp)/sum(names.map((_,i)=>cap(i)))).toFixed(3)
  for(const k of fields)r[k]=t[k]
  rows.push(r)
 }
 async function series(kind,lv,build,policy,encounter,health,state='ready',gear='base',n=24){
  scripted=false;setup=build;plan=policy;pattern=encounter;hp=health;scenario=state;kit=gear
  const trials=quick?1:n
  let r
  const ids=encounter==='group'?[7,7,7]:encounter==='mixed'?[7,3]:[9]
  for(let trial=0;trial<trials;trial++){
   const v=await fight(lv,0,[],0,0,ids,1200+trial)
   check(!v.timeouts,'Round limit '+[lv,build,policy,encounter,state,trial])
   if(!r)r=row(kind,'party',policy,lv,trials)
   r.wins+=v.wins;r.losses+=v.losses;r.endHpPct+=v.endHpPct
   for(const k of fields)r[k]+=v[k]
  }
  r.endHpPct=(r.endHpPct/trials).toFixed(3)
  rows.push(r)
 }
 async function run(){
  for(const p of Object.keys(patterns)){
   for(const a of ['none',...Object.keys(actors)])await window(p,a==='none'?[]:[a])
   for(const a of ['none','night','roar','bastion','sanctuary','lunch','toss','meditate'])
    await window(p,a==='none'?[]:[a],'single','BG','base',75)
   for(const pair of pairs)for(const when of ['together','forward','reverse'])await window(p,pair,when,'BG','base',75)
   for(const actions of [['night','defend'],['weaken','defend'],['bastion','weaken','defend'],['sanctuary','defend'],['night','judgment']]){
    await window(p,actions,actions.includes('judgment')?'forward':'together','BG')
   }
  }
  for(const lv of (quick?[10]:[6,8,10]))for(const build of ['BG','BH','RG','RH','plain'])
   for(const policy of ['attack','stack','offset'])for(const e of ['boss','group','mixed','extended'])for(const health of [100,50]){
    await series('party',lv,build,policy,e,health)
   }
  for(const build of ['BG','BH','RG','RH','plain'])for(const a of ['attack','stack','offset'])
   for(const e of ['group','extended'])await series('critical',10,build,a,e,25)
  for(const state of ['noRevive','wolfKO','suspenseKO','sleep','cooldowns'])
   for(const build of ['BG','RH'])for(const a of ['attack','stack','offset'])for(const e of ['group','extended'])
    await series('absence',10,build,a,e,50,state)
  for(const gear of ['gear','swap'])for(const build of ['BG','RH'])for(const a of ['attack','stack','offset'])
   for(const e of ['group','extended'])await series('equipment',10,build,a,e,50,'ready',gear)
  return rows
 }
 return {configure,start,command,form,run,roundLimit:90}
}
