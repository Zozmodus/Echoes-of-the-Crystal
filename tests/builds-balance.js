// Offline customization study. Every battle runs on fresh state with matched roll slots.
({fight,check,sum,meter,quick})=>{
 const base='00010',normal='01234',plain='0000000000',empty='000'
 const uniform=n=>String(n).repeat(10)
 const fields=('wins actions rounds damage kos intact physicalLoss magicLoss absorbed shield healed excessHeal items itemCost sleeps attacks endHP capHP '+
  'lunch toss roar releases primal judgment wolf lily keanu ermagerd suspense lootPoints').split(' ')
 const heroes=['wolf','lily','keanu','ermagerd','suspense']
 const ids={pack:[7,3],mixed:[5,7,3],group:[7,7,7],boss:[9],long:[9],heavy:[9,9]}
 const rows=[]
 let c,t,stock,entry,gearCost,paid,limit
 const swap=(i,x)=>{
  const a=normal.split(''),j=a.indexOf(String(x))
  if(j>=0)a[j]=a[i]
  a[i]=String(x)
  return a.join('')
 }
 function configure(){
  const {lv,path,gearCode,allies,bagCode,zone}=c
  s.zone=zone
  s.talent=Array.from(path,x=>Array.from({length:lv},(_,n)=>2*n+(x==='2'?n%2:Number(x))))
  s.equipment=heroes.map((_,i)=>Array.from(gearCode.slice(i*2,i*2+2),Number))
  s.ally=Array.from(allies,Number)
  s.bag=Array.from(bagCode,Number)
  limit=shopRank()
  check(s.ally.length===5&&s.ally.every(x=>spiritsData[x])&&new Set(s.ally).size===5,'Support conflict')
  check(gearCode.length===10&&s.equipment.flat().every(x=>tiers[x]),'Bad gear')
  check(s.talent.length===5&&s.talent.every(a=>a.length===lv&&spentSP(a)<=spBudget[lv]&&spentSP(a)===spentSP(s.talent[0])),'SP budget')
  gearCost=sum(s.equipment.flat().map(n=>costs[n]))
  paid=gearCost+sum(s.bag.map((n,j)=>n*price(2,j)))
  if(c.test==='gold')check(paid<=c.budget&&Math.max(...s.equipment.flat())<=limit,'Shop bounds')
  stock=s.bag.slice()
 }
 function start(v){
  t=v;entry=true
  for(const k of fields)if(!(k in t))t[k]=0
  const {state,enemy,hp}=c
  check(s.equipment.flat().join('')===c.gearCode&&s.ally.join('')===c.allies,'Loadout changed')
  check(s.talent.every((a,i)=>a.length===c.lv&&a.every((k,j)=>k===2*j+(c.path[i]==='2'?j%2:+c.path[i]))),'Skill drift')
  if(enemy==='long')b.units[0].hp*=4
  t.capHP=sum(b.hp)
  check(stock.join('')===c.bagCode&&b.stock.join('')===c.bagCode,'Starting inventory')
  b.hp=b.hp.map(x=>Math.ceil(x*hp/100))
  for(const j of state==='noWolf'?[0]:state==='noToss'?[4]:state==='double'?[0,4]:[]){
   b.hp[j]=0;b.sh[j]=0
  }
  if(['wall','miss','sleep','locked','stack'].includes(state)){b.r=2;b.sh.fill(0)}
  if(['sleep','stack'].includes(state)){b.hunger=20;b.nap=2}
  if(['locked','stack'].includes(state)){b.cooldowns[2][1]=1;b.cooldowns[4][0]=1}
  if(state==='stack'){b.cooldowns[0][1]=1;b.instability=20;b.hp[3]=9}
  t.shield=sum(b.sh)
  b.i=beginRound()
  if(state==='wall'||state==='miss'){b.i=0;b.order=[0]}
  check(!(b.i===2&&b.nap),'Sleeping opener')
  for(let i=0;i<5;i++){
   check(cap(i)>0&&criticalRate(i)<=50&&dropRate(i)<=60,'Stat limit')
   const rank=s.equipment[i][0]
   const armor=s.equipment[i][1]
   s.equipment[i][1]=0
   const without=cap(i)
   s.equipment[i][1]=armor
   check(cap(i)===without+22*armor,'Armor HP scaling')
   const magic=()=>attribute(i,3,s.ally[i],0,shieldRank(),0,false)
   const atk=attribute(i,0),mag=magic()
   if(i===3)check(attribute(i,3)===Math.round(mag*(40+b.instability)/40),'Arc scaling')
   s.equipment[i][0]=0
   const da=atk-attribute(i,0),dm=mag-magic()
   s.equipment[i][0]=rank
   check(da===(i?5:4)*rank&&dm===(i?5:0)*rank,'Unexpected slot bonus '+[c.test,c.state,i,rank,da,dm])
   if(i>0)check(offenseBonus(i,'attack')===rank*5&&offenseBonus(i,'magicAttack')===rank*5,'Weapon scaling')
   else check(shieldRank()===rank&&offenseBonus(i,'attack')===0,'Shield double count')
   check(spellDamage(i,100)===(s.ally[i]===3?110:100),'Spell multiplier')
  }
 }
 const oldHit=meter.hit,oldEnd=meter.end,receive=receiveStrike
 meter.hit=function(i,u,raw,crit){
  const net=Math.min(raw,u.hp)
  t[heroes[i]]+=net
  if(net===u.hp)t.lootPoints+=dropRate(i)
  oldHit.call(this,i,u,raw,crit)
 }
 receiveStrike=async(...args)=>{t.attacks++;return receive(...args)}
 meter.end=function(win){
  t.intact=Number(win&&!t.kos);t.endHP=sum(b.hp)
  t.itemCost=sum(stock.map((n,j)=>(n-b.stock[j])*price(2,j)))
  const offset=['wall','miss','sleep','locked','stack'].includes(c.state)?1:0
  oldEnd.call(this,win);t.rounds-=offset
 }
 function recover(move,ready,hp,weak,live){
  const i=b.i,first=entry
  entry=false
  if(first&&(c.state==='wall'||c.state==='miss'))return move(c.state==='wall'?1:2)
  if(mustRelease()){t.releases++;return releaseArc(hp[3]<.32?2:live.length>1?0:1)}
  const use=(k,j)=>{check(b.stock[k]&&itemOK(k,j),'Invalid item');b.cmd='target';b.item=k;return common(2,j)}
  const down=hp.indexOf(0)
  if(down>=0&&b.stock[2])return use(2,down)
  if(hp[weak]<.3&&(b.stock[0]||b.stock[1])&&!(i===4&&ready(0)||i===2&&ready(1)))
   return use(b.stock[1]&&(!b.stock[0]||cap(weak)-b.hp[weak]>60)?1:0,weak)
  if(i===0){
   if(b.resolve===20){b.cmd='ability';if(hp[weak]>=.45)t.judgment++;return unleash(hp[weak]<.45?3:4)}
   if(ready(1)&&(aoe()||live.length>1)&&sum(b.sh)<100)return move(1)
   return move(ready(2)?2:0)
  }
  if(i===1)return move(ready(2)?2:0)
  if(i===2){
   const ally=hp.reduce((a,v,j)=>j!==2&&v&&(a<0||v<hp[a])?j:a,-1)
   if(ready(1)&&(hp[weak]<.5||hungerPreview(2,b.hunger).coma)){t.lunch++;return move(1,ally)}
   if(hungerPreview(2,b.hunger).coma)return hungerPreview(0,b.hunger).coma?common(1):move(0)
   return move(2)
  }
  if(i===3)return move(!b.dot[0]?0:!b.dot[1]&&ready(2)?2:ready(1)?1:0)
  if(b.harmony===20){t.primal++;b.cmd='primal';return act(hp[weak]<.58?0:1,undefined,true)}
  if(ready(0)&&hp[weak]<=.58){t.toss++;return move(0)}
  if(ready(3)&&aoe()&&!b.ward&&!b.sanctuary){t.roar++;return move(3)}
  if(ready(2)&&hp[weak]<.52&&!b.regen[weak])return move(2,weak)
  return move(1)
 }
 async function measure(test,tag,enemy,{lv=10,hp=100,path=base,gearCode=plain,allies=normal,bagCode=empty,state='clean',n=16,zone=3,budget=0,seed=5100}={}){
  c={test,tag,enemy,lv,hp,path,gearCode,allies,bagCode,state,zone,budget}
  const r={test,tag,enemy,lv,hp,state,build:'b'+path,gear:'g'+gearCode,support:'s'+allies,bag:'i'+bagCode,zone,budget,seed,trials:quick?1:n}
  for(const k of fields)r[k]=0
  for(let j=0;j<r.trials;j++){
   const v=await fight(lv,1,[],0,1,ids[enemy],seed+j)
   check(!v.timeouts&&v.wins+v.losses===1,'Timeout '+JSON.stringify(c))
   check(sum(heroes.map(k=>v[k]))===v.damage,'Contributor ledger')
   check(v.itemCost<=paid-gearCost&&v.items<=sum(stock),'Item cost')
   check(v.endHP<=v.capHP,'Party HP')
   for(const k of fields)r[k]+=v[k]
  }
  Object.assign(r,{gearCost,paid,shopMax:limit})
  rows.push(r)
  return r
 }
 function* permutations(prefix=''){
  if(prefix.length===5){yield prefix;return}
  for(let j=0;j<spiritsData.length;j++)if(!prefix.includes(j))yield* permutations(prefix+j)
 }
 function shopping(plan,budget,rank){
  const slots=Array(10).fill(0),items=[0,0,0]
  let gold=budget
  if(plan==='reserve')for(const k of [2,1,0,0])if(gold>=price(2,k)){items[k]++;gold-=price(2,k)}
  const order={
   weapon:[0,2,4,6,8,1,3,5,7,9],armor:[1,3,5,7,9,0,2,4,6,8],
   lily:[2,3,4,6,0,8,1,5,7,9],core:[1,9,0,8,3,5,7,2,4,6],
   even:[0,2,4,6,8,1,3,5,7,9],cheap:[0,1,2,3,4,5,6,7,8,9],
   reserve:[1,9,0,8,3,5,7,2,4,6]
  }[plan]
  for(let j=0;j<order.length;j++){
   const allowance=plan==='even'?Math.max(Math.min(costs[1],gold),Math.floor(gold/(order.length-j))):gold
   let n=plan==='cheap'?1:rank
   while(n&&costs[n]>allowance)n--
   slots[order[j]]=n;gold-=costs[n]
  }
  check(gold>=0&&budget-gold===sum(slots.map(n=>costs[n]))+sum(items.map((n,k)=>n*price(2,k))),'Budget ledger')
  return {gearCode:slots.join(''),bagCode:items.join('')}
 }
 async function run(){
  const paths=Array.from({length:243},(_,j)=>j.toString(3).padStart(5,'0'))
  const options=[...permutations()]
  check(options.length===720&&new Set(options).size===720,'Unique supports')
  for(const path of paths){
   for(const enemy of ['mixed','long','heavy'])
    await measure('tree','screen',enemy,{path,hp:enemy==='heavy'?35:100,n:12})
   for(const state of ['wall','miss'])
    await measure('tree','screen','heavy',{path,state,hp:35,n:12})
  }
  for(const [lv,zone] of [[3,0],[6,2],[10,3]]){
   for(const n of [0,1,2,3])for(const enemy of ['mixed','long','heavy']){
    await measure('gear','rank'+n,enemy,{lv,zone,gearCode:uniform(n),hp:enemy==='heavy'?35:100,n:24})
    if(n)for(const [tag,slot] of [['weapon',0],['armor',1],['uneven',2]]){
     const gearCode=Array.from(plain,(_,j)=>Number(slot===2?j<4:j%2===slot)*n).join('')
     await measure('gear',tag+n,enemy,{lv,zone,gearCode,hp:enemy==='heavy'?35:100,n:24})
    }
   }
  }
  for(const allies of options)for(const enemy of ['long','heavy'])
   await measure('ally','screen',enemy,{allies,n:8,hp:enemy==='heavy'?35:100})
  // Test recovery separately so the original screen and holdout stay comparable.
  for(const allies of options)
   await measure('crisis','support','heavy',{allies,state:'double',hp:35,bagCode:'002',n:8})
  for(const path of paths)
   await measure('crisis','tree','heavy',{path,state:'double',hp:35,bagCode:'002',n:8})
  // Compare independent finalists on unused seeds. Pair survival before speed.
  function shortlist(test,key){
   const totals=new Map()
   for(const r of rows.filter(x=>x.test===test)){
    const id=r[key].slice(1),a=totals.get(id)||{id,w:0,k:0,n:0}
    a.w+=r.wins;a.k+=r.kos;a.n+=r.actions;totals.set(id,a)
   }
   const all=[...totals.values()]
   const rank=(a,b)=>b.w-a.w||a.k-b.k||a.n-b.n||a.id.localeCompare(b.id)
   const safe=all.sort(rank).slice(0,3)
   const fast=all.sort((a,b)=>b.w-a.w||a.n-b.n||rank(a,b)).slice(0,3)
   return [...new Set([...safe,...fast].map(x=>x.id))]
  }
  const shortTrees=shortlist('tree','build'),shortAllies=shortlist('ally','support')
  for(const path of new Set([base,'22222',...shortTrees]))
   for(const allies of new Set([normal,...shortAllies]))
    for(const enemy of ['mixed','long','heavy'])
     await measure('final','holdout',enemy,{path,allies,hp:enemy==='heavy'?35:100,n:32,seed:6100})
  // Vary one hero's path, slot and assigned companion. A taken companion swaps owners.
  for(let i=0;i<5;i++)for(const branch of ['0','1']){
   const path=base.slice(0,i)+branch+base.slice(i+1)
   for(const slot of [-1,0,1])for(const id of [[0,2,4],[1,2,5],[2,3,4],[3,0,4],[4,0,2]][i]){
    const gearCode=Array.from(plain,(_,j)=>slot>=0&&j===2*i+slot?3:0).join('')
    for(const enemy of ['long','heavy'])await measure('combo',heroes[i],enemy,{path,gearCode,allies:swap(i,id),hp:enemy==='heavy'?35:100})
   }
  }
  for(const [tag,path,gearCode,allies] of [
   ['base',base,plain,normal],['mixed','22222',plain,normal],['opposite','11101',plain,normal],
   ['armor',base,'03'.repeat(5),normal],['all',base,uniform(3),normal],
   ['swap',base,plain,'41230'],['finalist',shortTrees[0],uniform(3),shortAllies[0]]
  ]){
   for(const state of ['clean','noWolf','noToss','double','sleep','locked','stack','wall','miss']){
    const bags=['noWolf','noToss','double'].includes(state)?[empty,'002']:[empty]
    for(const bagCode of bags)await measure('rescue',tag,'heavy',{path,gearCode,allies,bagCode,state,hp:state==='stack'?18:35,n:32,seed:7100})
   }
  }
  // Locate the first uniform armor rank that supports this revival order.
  for(const n of [0,1,2,3])for(const bagCode of [empty,'001','002']){
   for(const state of ['double','noToss'])
    await measure('threshold','armor'+n,'heavy',{gearCode:('0'+n).repeat(5),bagCode,state,hp:35,n:32,seed:7100})
  }
  for(const [lv,zone,rank,budget] of [[3,0,1,275],[6,2,2,550],[10,3,3,1100]]){
   for(const plan of ['weapon','armor','even','lily','core','reserve','cheap']){
    const kit=shopping(plan,budget,rank)
    for(const [enemy,state,hp] of [['mixed','clean',100],['long','clean',100],['heavy','clean',35],['heavy','miss',35],['heavy','noToss',35]])
     await measure('gold',plan,enemy,{...kit,zone,lv,budget,state,hp,n:32})
   }
  }
  return rows
 }
 return {configure,start,recover,run,roundLimit:90}
}
