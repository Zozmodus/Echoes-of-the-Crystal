// Test-only party policies. Observe hits before the engine caps them at remaining HP.
({fight,check,sum,meter,quick})=>{
 const encounters={pack:[7,3],mixed:[5,7,3],group:[7,7,7],vesper:[8],boss:[9],long:[9],heavy:[9,9]}
 const keys=['resolve','rage','hunger','instability','harmony']
 const metrics=('wins losses rounds actions damage raw overkill rewind kos physicalLoss magicLoss absorbed healed recoil sleeps attempts misses crits critDamage '+
 'enemyActions firstSlot0 firstSlot1 firstSlot2 firstKills firstAction firstRound tickKills burnTicks blightTicks dualTicks tickHP tickOver lostBurn lostBlight refreshes overwritten '+
 'cataclysm discharge meditation dischargeHP blastHP wall bastion judgment meals flares tosses grips primal held peakRound peakCommand multiBurst '+
 'wolf lily keanu ermagerd suspense').split(' ')
 for(const key of keys)metrics.push(key+'End',key+'Full',key+'Up',key+'Down')
 const hero=['wolf','lily','keanu','ermagerd','suspense']
 let setup,t,rounds,burst,command,waiting
 const charged=()=>['charged','opening'].includes(setup.test)
 for(const name of hero)metrics.push(name+'Over')
 function configure(){
  s.talent=hero.map((_,i)=>Array.from({length:setup.lv},(_,j)=>2*j+Number(setup.build[i])))
  s.bag=[0,0,0]
 }
 function start(stats){
  t=stats;rounds=[];burst=[];waiting={};command=0
  for(const k of metrics)t[k]=0
  if(setup.enemy==='long')b.units[0].hp*=4
  b.hp=b.hp.map(x=>Math.ceil(x*setup.hp/100))
  if(charged())Object.assign(b,{resolve:20,rage:15,hunger:14,instability:20,harmony:20})
  for(const k of keys){
   const descriptor=Object.getOwnPropertyDescriptor(b,k)
   // The base runner watches Lily's Rage. Keep its accessor alive.
   let v=b[k]
   if(descriptor.get)continue
   Object.defineProperty(b,k,{configurable:true,get:()=>v,set:n=>{
    if(meter.record){t[k+'Up']+=Math.max(0,n-v);t[k+'Down']+=Math.max(0,v-n)}
    v=n
   }})
  }
 }
 const {hit,end}=meter,receive=receiveStrike
 receiveStrike=async(...args)=>{t.enemyActions++;return receive(...args)}
 meter.hit=function(i,u,raw,crit){
  const net=Math.min(raw,u.hp),tick=i===3&&!!b.ticking
  t.raw+=raw;t.overkill+=raw-net;t[hero[i]]+=net;t[hero[i]+'Over']+=raw-net
  rounds[b.r]=(rounds[b.r]||0)+net
  if(!tick&&!(i===0&&b.oathFx?.kind<2)){
   command+=net;t.peakCommand=Math.max(t.peakCommand,command)
  }
  if(tick){
   const [a,c]=b.ticking
   t[a&&c?'dualTicks':a?'burnTicks':'blightTicks']++
   t.tickHP+=net;t.tickOver+=raw-net
  }
  if(i===3&&b.arcFx)t[b.arcFx.k?'dischargeHP':'blastHP']+=net
  if(net===u.hp){
   if(!t.firstKills){t["firstSlot"+u.index]++;t.firstKills++;t.firstAction=t.actions;t.firstRound=b.r}
   t.tickKills+=Number(tick)
   t.lostBurn+=u.dot[0];t.lostBlight+=u.dot[1]
  }
  hit.call(this,i,u,raw,crit)
 }
 meter.end=function(win){
  for(const k of keys){t[k+'End']=b[k];t[k+'Full']=Number(b[k]===20)}
  t.rageUp=t.generated-(charged()?15:0)
  t.rageDown=(charged()?15:0)+t.rageUp-b.rage
  t.peakRound=Math.max(0,...rounds.filter(Boolean))
  t.multiBurst=burst.filter(x=>x>=2).length
  end.call(this,win)
 }
 function recover(move,ready,hp,weak,live){
  const {plan:p}=setup,i=b.i
  command=0
  const lowest=a=>a.reduce((x,y)=>y.hp<x.hp?y:x)
  let target=live[0]
  if(['weak','hybrid','area'].includes(p))target=lowest(live)
  if(p==='danger')target=live.reduce((x,y)=>bestiary[y.id][aoe()?4:3]>bestiary[x.id][aoe()?4:3]?y:x)
  if(i===3&&['spread','hybrid'].includes(p)&&!mustRelease()){
   const clean=live.filter(u=>!u.dot[0])
   if(clean.length)target=clean.reduce((x,y)=>y.hp>x.hp?y:x)
  }
  aim(target.index)
  const hold=k=>{
   if(p!=='delay'&&p!=='sync')return false
   if(p==='sync'&&(b.resolve===20&&k!==0||b.harmony===20&&k!==4||b.instability===20||burst[b.r]))return false
   if(waiting[k])return false
   waiting[k]=true;t.held++;return true
  }
  const spend=()=>{waiting[i]=false;burst[b.r]=(burst[b.r]||0)+1}
  if(mustRelease()){
   const useArea=p==='blast'||live.length>1&&!['shot','focus','weak','danger','spread','hybrid'].includes(p)
   const k=['meditate','calmTeam'].includes(p)?2:useArea?0:1
   t[['cataclysm','discharge','meditation'][k]]++
   if(k!==2)spend()
   return releaseArc(k)
  }
  if(i===0){
   if(b.resolve===20&&!hold(i)){
    b.cmd='ability'
    if(p==='guard'||p==='shieldTeam'){t.bastion++;return unleash(3)}
    spend();t.judgment++;return unleash(4)
   }
   if((p==='guard'||p==='shieldTeam')&&ready(1)){t.wall++;return move(1)}
   return move(ready(2)?2:0)
  }
  if(i===1)return move(p==='waltz'&&b.rage<15?1:ready(2)?2:0)
  if(i===2){
   const ally=hp.reduce((a,v,j)=>j!==2&&v&&(a<0||v<hp[a])?j:a,-1)
   if(ready(1)&&(['lunch','both','shieldTeam','calmTeam'].includes(p)&&hp[weak]<=.6||p==='pace'&&hungerPreview(2,b.hunger).coma)){
    t.meals++;return move(1,ally)
   }
   if(p==='flash'&&hungerPreview(2,b.hunger).coma)return move(0)
   t.flares++;return move(2)
  }
  if(i===3){
   const direct=()=>ready(1)?move(1):common(0)
   if(p==='direct')return direct()
   let k
   if(p==='burn')k=b.dot[0]?-1:0
   else if(p==='blight')k=!b.dot[1]&&ready(2)?2:-1
   else if(p==='refresh')k=ready(2)?2:0
   else k=!b.dot[0]?0:!b.dot[1]&&ready(2)?2:-1
   if(k<0)return direct()
   if(b.dot[k/2]){t.refreshes++;t.overwritten+=b.dot[k/2]}
   return move(k)
  }
  const heal=['toss','both','shieldTeam','calmTeam'].includes(p)&&hp[weak]<=.6
  if(b.harmony===20&&!hold(i)){
   b.cmd='primal';t.primal++
   if(heal)t.tosses++
   else spend()
   return act(heal?0:1,undefined,true)
  }
  if(heal&&ready(0)){t.tosses++;return move(0)}
  t.grips++;return move(1)
 }
 async function run(){
  const rows=[]
  async function compare(test,enemy,lv,hp,plans,builds=['00010']){
   let baseline=[]
   for(const build of builds)for(const plan of plans){
    if(plan===plans[0]&&test!=='branches')baseline=[]
    setup={test,enemy,lv,hp,build,plan}
    const r={...setup,build:'b'+build,trials:quick?2:48,prevented:0,extra:0}
    for(const k of metrics)r[k]=0
    for(let j=0;j<r.trials;j++){
     const v=await fight(lv,1,[],0,1,encounters[enemy],3100+j)
     check(!v.timeouts&&v.wins+v.losses===1,'Timeout '+JSON.stringify(setup))
     check(v.raw===v.damage+v.overkill&&sum(hero.map(k=>v[k]))===v.damage&&sum(hero.map(k=>v[k+'Over']))===v.overkill,'Damage ledger')
     check(v.tickHP<=v.ermagerd&&v.tickOver<=v.overkill&&v.peakCommand<=v.peakRound,'Damage components')
     check(!v.wins||v.firstKills&&v.firstAction<=v.actions,'Missing kill')
     for(const k of keys){
      const start=charged()?[20,15,14,20,20][keys.indexOf(k)]:0
      check(start+v[k+'Up']-v[k+'Down']===v[k+'End'],'Resource ledger '+k)
     }
     baseline[j]??=v.enemyActions
     const delta=baseline[j]-v.enemyActions
     r.prevented+=Math.max(0,delta);r.extra+=Math.max(0,-delta)
     for(const k of metrics)r[k]+=v[k]
    }
    rows.push(r)
   }
  }
  const builds=Array.from({length:32},(_,n)=>n.toString(2).padStart(5,'0'))
  for(const e of ['mixed','boss','long'])await compare('branches',e,10,100,['both'],builds)
  for(const e of ['pack','mixed','group','heavy'])for(const l of [3,10])
   await compare('target',e,l,100,['focus','weak','danger','spread','area','hybrid'])
  for(const e of ['pack','vesper','boss','long','group'])
   await compare('effects',e,10,100,['direct','burn','blight','shot','refresh','blast'])
  for(const e of ['mixed','group','boss','long','heavy']){
   await compare('opening',e,10,100,['weak','area'])
   await compare('timing',e,10,100,['now','delay','sync','pace','flash','waltz'],['00010','11101'])
   await compare('charged',e,10,100,['now','delay','sync','pace','flash','meditate'])
   await compare('roles',e,10,35,['now','lunch','toss','both','guard','meditate','shieldTeam','calmTeam'],['00010','11101'])
  }
  return rows
 }
 return {configure,start,recover,run,roundLimit:90}
}
