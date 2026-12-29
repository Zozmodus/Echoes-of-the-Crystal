// Phase 4E.3F. Keep the actual start, turn, victory, reward, quest and purchase rules.
// Disable persistence and presentation only in this study's isolated VM.
({fight,check,sum,meter,quick})=>{
 save=shop=roam=say=toast=()=>{}
 const rows=[],base='00010',standard='01234'
 const route=['000','10','2','33','4','53','61','73','8','9']
 const bosses=['2','4','8','9']
 const styles=['basic','power','early','late','noWall','noItems','spend','random','team','fast']
 const metrics=('wins actions rounds kos intact items attacks damage physicalLoss magicLoss absorbed healed excessHeal recoil rewind sleeps '+
  'wolf lily keanu ermagerd suspense resolve rage coma releases primal readyWolf readyArc readyHarmony wall toss meals burns misses '+
  'goldIn coin extra spentGear spentItems goldOut xpIn xpOut drops potions highs feathers bagIn bagOut endHP').split(' ')
 let c,t,journey,kindName,prior,preLoot,opening,ledger,choice
 const code=x=>Array.from(x,Number)
 const path=(str,lv)=>Array.from(str,x=>Array.from({length:lv},(_,j)=>2*j+(x==='2'?j%2:+x)))
 const freshRun=lv=>({...fresh(),started:true,xp:thresholds[lv-1]})
 function configure(){
  s=journey
  s.talent=path(c.build,level())
  check(s.talent.every(a=>validBuild(a,level())),'Skill plan')
  prior={gold:s.gold,xp:s.xp,bag:s.bag.slice(),chapter:s.chapter,badges:s.badges.slice(),counts:s.counts.slice()}
 }
 function start(v){
  t=v;opening=true
  for(const k of metrics)if(!(k in t))t[k]=0
  check(!training&&b.hp.every((x,i)=>x===cap(i))&&b.stock.join()===s.bag.join(),'Entry HP or inventory')
  check(!b.cooldowns.flat().some(Boolean)&&![b.resolve,b.rage,b.hunger,b.instability,b.harmony,b.nap,b.rest,b.ward,b.sanctuary,...b.regen].some(Boolean),'Battle carryover')
  if(c.state==='double'){
   b.hp=b.hp.map((v,i)=>i===0||i===4?0:Math.ceil(v*.35))
   b.sh[0]=b.sh[4]=0;b.i=beginRound();t.shield=sum(b.sh)
  }
  if(c.state==='miss'||c.state==='wall'){
   b.hp=b.hp.map(v=>Math.ceil(v*.35));b.sh.fill(0);t.shield=0;b.r=2;b.i=0;b.order=[0]
  }
  if(c.state==='long')b.units[0].hp*=4
  if(c.state.startsWith('scale'))b.units[0].hp=Math.round(b.units[0].hp*Number(c.state.slice(5))/100)
  Object.assign(t,ledger)
  t.bagIn=sum(prior.bag)
 }
 const hit=meter.hit,end=meter.end,receive=receiveStrike,dance=lilyResult,appetite=keanuTurn
 meter.hit=function(i,u,raw,crit){
  t[['wolf','lily','keanu','ermagerd','suspense'][i]]+=Math.min(raw,u.hp)
  hit.call(this,i,u,raw,crit)
 }
 receiveStrike=async(...a)=>{t.attacks++;return receive(...a)}
 lilyResult=(...a)=>{dance(...a);if(b.rage>=15)t.rage=1}
 keanuTurn=async k=>{await appetite(k);if(b.nap)t.coma++}
 meter.end=function(win){
  preLoot=b.stock.slice()
  t.readyWolf=Number(b.resolve===20);t.readyArc=Number(b.instability===20);t.readyHarmony=Number(b.harmony===20)
  t.intact=Number(win&&!t.kos);t.endHP=sum(b.hp)
  end.call(this,win)
  if(['miss','wall'].includes(c.state))t.rounds--
 }
 function settle(v){
  const win=!!v.wins,ids=b.ids
  const reward=k=>sum(ids.map(id=>bestiary[id][k]))
  const badge=kindName==='seal'&&!prior.badges.includes(ids[0])
  check(!v.timeouts&&v.wins+v.losses===1,'Timeout '+JSON.stringify(c))
  check(sum(prior.bag)-sum(preLoot)===v.items&&preLoot.every((x,i)=>x>=0&&x<=prior.bag[i]),'Inventory spent')
  check(sum([v.wolf,v.lily,v.keanu,v.ermagerd,v.suspense])===v.damage,'Hit ledger')
  check(s.xp===prior.xp+(win?reward(5):0)&&s.gold===prior.gold+(win?reward(7)+(badge?25:0):0),'Rewards')
  check(s.chapter===prior.chapter+Number(win&&kindName==='story')&&s.badges.length===prior.badges.length+Number(win&&badge),'Story or seal')
  check(s.counts.every((n,i)=>n===prior.counts[i]+(win?ids.filter(j=>i===j).length:0)),'Bestiary')
  if(win){
   check(s.bag.join()===b.stock.join(),'Victory inventory')
   const loot=s.bag.map((x,i)=>x-preLoot[i])
   check(loot.every((x,i)=>x>=0&&x<=ids.filter(j=>(j>=8?2:j>=3?1:0)===i).length),'Drop slots')
   v.drops=sum(loot)
  }else check(s.bag.join()===prior.bag.join(),'Defeat consumed stock')
  v.coin=s.gold-prior.gold;v.goldOut=s.gold;v.xpOut=s.xp;v.bagOut=sum(s.bag)
  ;[v.potions,v.highs,v.feathers]=s.bag
  check(v.goldIn+v.extra+v.coin-v.spentGear-v.spentItems===v.goldOut,'Gold ledger')
  check(s.sp.every((x,i)=>x===spBudget[level()]-spentSP(s.talent[i])),'SP after level')
  backFromBattle()
 }
 function recover(move,ready,hp,weak,live){
  const p=c.play,i=b.i,first=opening
  opening=false
  const pick=a=>{choice=(Math.imul(choice,1664525)+1013904223)>>>0;return a[Math.floor(choice/4294967296*a.length)]}
  const ability=(k,j)=>{
   if(i===0&&k===1)t.wall++
   if(i===2&&k===1)t.meals++
   if(i===3&&k===0)t.burns++
   if(i===4&&k===0)t.toss++
   return move(k,j)
  }
  if(first&&['wall','miss'].includes(c.state))return ability(c.state==='wall'?1:2)
  if(mustRelease()){
   t.releases++
   const k=p==='random'?pick([0,1,2]):p==='blast'?0:p==='meditate'?2:p==='shot'||p==='noBurn'?1:hp[3]<.32?2:live.length>1?0:1
   return releaseArc(k)
  }
  if(p==='basic')return common(0)
  if(p==='casual')return i===3&&!b.dot[0]?ability(0):common(0)
  const alive=hp.map((_,j)=>j).filter(j=>hp[j]),down=hp.indexOf(0)
  const use=(k,j)=>{check(b.stock[k]&&itemOK(k,j),'Unavailable item');b.cmd='target';b.item=k;return common(2,j)}
  const awaken=k=>{t.primal++;b.cmd='primal';return act(k,undefined,true)}
  const oath=k=>{t.resolve++;b.cmd='ability';return unleash(k)}
  if(p==='random'||p==='random5'){
   aim(pick(live).index)
   // Preserve the Phase 4 choice pool and RNG sequence for archived comparisons.
   const moves=visibleMoves(i).filter(k=>(k!==advancedMoves[i].slot||p==='random5'&&!abilityValues(i,k).locked)&&ready(k))
   if(i===0&&b.resolve===20)moves.push(3,4)
   if(i===4&&b.harmony===20)moves.push(...primalNames.map((_,n)=>skills[4].length+n))
   const k=pick(moves)
   if(i===0&&(k===3||k===4))return oath(k)
   if(i===4&&k>=skills[4].length)return awaken(k-skills[4].length)
   return ability(k,i===2&&k===1?pick(alive.filter(j=>j!==2))??-1:i===4&&k===2?pick(alive):undefined)
  }
  const offense=p==='power',noItems=p==='noItems'||offense
  if(!noItems&&down>=0&&b.stock[2]&&!(p==='delay'&&b.r<=2&&hp[weak]<.45))
   return use(2,p==='reviveS'&&!hp[4]?4:down)
  if(!noItems&&hp[weak]<(p==='spend'?.98:.23)&&(b.stock[0]||b.stock[1])&&
    (p==='spend'||!(i===4&&ready(0)||i===2&&ready(1))))
   return use(b.stock[1]&&(!b.stock[0]||cap(weak)-b.hp[weak]>60)?1:0,weak)
  const cut=p==='early'?.9:p==='late'?.2:p==='fast'?.38:0
  if(i===0){
   if(p==='reactive'&&b.resolve===20&&aoe()&&ready(1)&&sum(b.sh)<100)return ability(1)
   if(b.resolve===20)return oath(!offense&&hp[weak]<.45?3:4)
   if(!offense&&p!=='noWall'&&ready(1)&&(aoe()||live.length>1)&&sum(b.sh)<100)return ability(1)
   return ability(ready(2)?2:0)
  }
  if(i===1)return ability(ready(2)?2:0)
  if(i===2){
   let ally=alive.filter(j=>j!==2).sort((a,b)=>hp[a]-hp[b])[0]
   if(p==='cover'&&hp[0]&&hp[0]<.5)ally=0
   if(!offense&&p!=='fast'&&ready(1)&&(hp[weak]<(cut||.5)||hungerPreview(2,b.hunger).coma))return ability(1,ally??-1)
   if(!offense&&p!=='fast'&&hungerPreview(2,b.hunger).coma)return hungerPreview(0,b.hunger).coma?common(1):ability(0)
   return ability(2)
  }
  if(i===3){
   if(p==='noBurn')return ready(2)?ability(2):ready(1)?ability(1):common(0)
   if(offense)return ability([0,1,2].filter(ready).sort((a,z)=>abilityValues(3,z).d-abilityValues(3,a).d)[0])
   return ability(!b.dot[0]?0:!b.dot[1]&&ready(2)?2:ready(1)?1:0)
  }
  if(b.harmony===20)return awaken(!offense&&hp[weak]<.58?0:1)
  if(p==='chain'){
   const k=[1,3,0,2].find(x=>ready(x)&&!b.chain.includes(x))??1
   return ability(k,k===2?weak:undefined)
  }
  if(!offense&&p!=='noToss'&&ready(0)&&hp[weak]<=(cut||.58))return ability(0)
  if(!offense&&ready(3)&&aoe()&&!b.ward&&!b.sanctuary)return ability(3)
  if(!offense&&ready(2)&&hp[weak]<(cut||.52)&&!b.regen[weak])return ability(2,weak)
  return ability(1)
 }
 function buy(plan,z){
  s.zone=z
  if(plan==='save'&&z!==3)return
  if(plan==='starter')return
  const store=z===3?3:2
  if(plan==='prepared')for(const [j,goal] of [[2,2],[1,2],[0,5]])while(s.bag[j]<goal&&s.gold>=price(store,j)){
   const before=s.gold
   buyItem(store,j)
   check(s.gold===before-price(store,j),'Item quote');ledger.spentItems+=before-s.gold
  }
  const slots=Array.from({length:10},(_,j)=>j).filter(j=>z===1?j%2:z===2?!(j%2):true)
  const rank=j=>s.equipment[j>>1][j%2]
  const quote=(j,n)=>meter.quote?.(rank(j),n)??costs[n]
  for(;;){
   const choices=slots.filter(j=>rank(j)<shopRank()&&quote(j,rank(j)+1)<=s.gold)
   if(!choices.length)return
   const weight=j=>plan==='focus'?j:plan==='aggressive'?j%2*10+rank(j):plan==='defensive'?(1-j%2)*10+rank(j):rank(j)
   choices.sort((a,b)=>weight(a)-weight(b)||a-b)
   const j=choices[0],old=s.gold
   let n=shopRank()
   if(plan==='economical'){if(rank(j)>0)return;n=1}
   if(['balanced','prepared','explorer'].includes(plan))n=rank(j)+1
   while(quote(j,n)>s.gold)n--
   const expected=quote(j,n)
   sel=j>>1;buyGear(j%2,n)
   check(rank(j)===n&&s.gold===old-expected,'Equipment quote')
   ledger.spentGear+=old-s.gold
   if(plan==='casual')return
  }
 }
 function visit(stage,plan){
  mode='world';s=journey
  if(plan==='explorer'){
   if(stage===0){
    s.zone=0;takeQuest(0);takeQuest(1);s.zone=4
    for(const id of [7,10,12])interact({kind:'herb',id})
    s.zone=0;claim(0)
    sel=4;equip(5);cache();equip(4)
   }
   if(stage===1){s.zone=0;claim(1);check(s.quests.join()==='2,2','Quest hand-in')}
   if(stage===5||stage===8){
    s.zone=stage===5?5:6
    for(let i=0;i<4;i++)chest(i+(stage===5?0:4))
   }
  }
  ledger.extra=s.gold-ledger.goldIn
  const zone=[0,0,0,1,2,-1,2,-1,3,3][stage]
  if(zone>=0)buy(plan,zone)
 }
 async function batch(test,plan,encounters,{lv=1,play='team',build=base,rank=0,ally=standard,state='clean',n=32,stock='411'}={}){
  const list=encounters.map((foe,j)=>{
   const r={test,plan,step:j+1,foe:'e'+foe,lv,play,path:'b'+build,rank,ally:'s'+ally,state,stock:'i'+stock,trials:0,startLevel:0,endLevel:0}
   for(const k of metrics)r[k]=0
   return r
  })
  for(let trial=0;trial<(quick?1:n);trial++){
   journey=freshRun(lv);journey.ally=code(ally);journey.bag=code(stock)
   journey.equipment=names.map(()=>[plan==='armor'?0:rank,rank])
   for(let j=0;j<list.length;j++){
    const r=list[j],ids=code(encounters[j])
    c={test,plan,build,play,state}
    ledger={goldIn:journey.gold,xpIn:journey.xp,extra:0,spentGear:0,spentItems:0}
    meter.stage?.(j)
    if(test==='economy')visit(j,plan)
    kindName=test==='road'?(['2','4','8'].includes(encounters[j])?'story':['53','9'].includes(encounters[j])?'seal':'wild'):['economy','series','behavior'].includes(test)?[2,4,8].includes(j)?'story':[5,9].includes(j)?'seal':'wild':'wild'
    const l=journeyLevel(journey)
    choice=(trial+47)*73291+133*j
    const v=await fight(l,1,[],0,1,ids,(plan==='armor'?7100:8200)+trial+100*j)
    r.trials++;r.startLevel+=l;r.endLevel+=level()
    for(const k of metrics)r[k]+=v[k]
    if(!v.wins)break
   }
  }
  rows.push(...list.filter(x=>x.trials))
 }
 async function pace(){
  const candidates={2:[490,540,590,640],4:[785,940,1020,1100,1180],8:[1360,1770,1900,2040,2200],9:[1690,2250,2450,2600,2750,2900,3050]}
  for(const e of bosses){
   const saved=bestiary[e][2],lv=Number(e)+1
   check(candidates[e].includes(saved),'Missing live candidate')
   for(const hp of candidates[e]){
    bestiary[e][2]=hp // Also makes Vesper rewind against the correct ceiling.
    for(const l of new Set([Math.max(1,lv-2),lv,Math.min(lv+2,10)]))
     for(const play of ['team','power','random','basic','chain','early','noWall','noBurn'])
      await batch('pace','hp'+hp,[e],{lv:l,play,n:48})
    // The modeled no-shop route reaches these fights below their displayed levels.
    for(const play of ['basic','casual','team'])
     await batch('entry','hp'+hp,[e],{lv:({2:2,4:3,8:6,9:7})[e],play,n:48})
    for(const rank of [1,2,3])for(const play of ['team','power','random'])
     await batch('kit','hp'+hp,[e],{lv,rank,play,n:32})
   }
   bestiary[e][2]=saved
  }
  return rows
 }
 async function run(){
  if(pacingStudy)return pace()
  // Include singles, Battle Lab formations and all additional ordered road packs.
  const roster=[...new Set([...bestiary.map((_,j)=>String(j)),...teams.map(a=>a.join('')),'00','01','31'])]
  for(const e of roster)for(let lv=1;lv<=10;lv++){
   await batch('roster','starter',[e],{lv})
   await batch('roster','geared',[e],{lv,rank:lv<3?0:lv<6?1:lv<9?2:3})
  }
  for(const e of bosses){
   const expected=Number(e)+1
   for(const lv of new Set([Math.max(1,expected-2),expected,10]))
    for(const play of [...styles,'noBurn','blast','shot','meditate','noToss'])
     await batch('boss',play,[e],{lv,play,n:48})
  }
  for(const length of [3,5,10])for(const [plan,play,stock] of [
   ['standard','team','411'],['empty','team','000'],['limited','team','100'],['spend','spend','411'],['basic','basic','411']
  ])await batch('series',plan+length,route.slice(0,length),{play,stock,n:48})
  for(const plan of ['casual','aggressive','defensive','balanced','economical','prepared','explorer'])
   await batch('economy',plan,route,{n:64})
  for(const play of styles)await batch('behavior',play,route,{play,n:48})
  for(const [plan,build,ally] of [['base',base,standard],['frustration','01010',standard],['appetite','00110',standard],
   ['mixed','22222',standard],['burst','10001',standard],['alternative',base,'41203'],['speed',base,'41235']]){
   for(const e of ['8','9'])for(const lv of [7,10])for(const play of ['team','power'])
    await batch('branch',plan,[e],{lv,play,build,ally,n:48})
   for(const play of ['team','power','noToss','noWall','fast'])
    await batch('endurance',plan,['9'],{lv:10,play,build,ally,state:'long',stock:'000',n:32})
  }
  for(const rank of [0,1,2,3]){
   for(const state of ['miss','wall'])for(const lv of [6,10])await batch('risk','barrier',['99'],{lv,rank,state,stock:'000'})
   for(const play of ['team','cover','delay','reviveS'])for(const stock of ['001','002'])
    for(const plan of ['revival','armor'])await batch('risk',plan,['99'],{lv:10,rank,state:'double',stock,play})
  }
  for(const e of ['8','9'])for(const lv of [Number(e)+1,7])for(const pct of [100,125,150,200])
   for(const play of ['team','chain','power','random'])
    await batch('tempo',play,[e],{lv,play,state:'scale'+pct,n:48})
  for(const play of ['team','reactive','noWall'])for(const lv of [4,7,10])
   for(const state of ['clean','long'])await batch('guard',play,['9'],{lv,play,state,n:48})
  for(const plan of ['starter','brass','moonsteel','starforged'])
   await batch('gearRoute',plan,route,{rank:['starter','brass','moonsteel','starforged'].indexOf(plan),n:48})
  return rows
 }
 return {configure,start,settle,recover,kind:()=>kindName,run,roundLimit:90,batch,rows}
}
