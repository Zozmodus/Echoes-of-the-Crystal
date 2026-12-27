async()=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 Math.random=()=>.5
 let checks=0,forms=0,orders=0
 function eq(a,v,label){
  checks++
  if(a!==v)throw Error(label+' got '+a+' expected '+v)
 }
 const healer=Array.from({length:10},(_,j)=>2*j)
 const guardian=healer.map(n=>n+1)
 const mixed=[0,3,4,7,9,10,13,14,17,18]
 function setup(row=[],h=0,id=4,lv=10){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[4]=row.slice();s.equipment[4][0]=id%4
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[4]
  s.ally[4]=id
  reconcileSkills(s)
  eq(s.talent[4].length,row.length,'legal build')
  mode='world';startWild([8,0])
  b.units.forEach(u=>u.hp=10000)
  b.order=[4,0,1,2,3];b.i=4;b.harmony=h
 }
 async function cast(k,primal=false,ally=0){
  b.i=4;b.cmd=primal?'primal':'ability'
  await act(k,undefined,primal)
  if(b.picking)await act(k,ally)
  eq(b.i,0,'turn completed')
  forms++
 }
 async function phase(){
  b.order=[3];await advanceTurn(3);b.order=[4,0,1,2,3]
 }
 function* permutations(left,order=[]){
  if(!left.length)yield order
  for(const k of left)yield*permutations(left.filter(x=>x!==k),[...order,k])
 }
 for(const order of permutations([0,1,2,3])){
  setup();orders++
  let meter=0
  for(const [i,k] of order.entries()){
   meter=Math.min(20,meter+(k?3:2)+[0,2,5,6][i])
   eq(harmonyStep(k).value,meter,'order forecast')
   await cast(k)
   eq(b.harmony,meter,'order gain')
   eq(b.chain.join(),order.slice(0,i+1).join(),'chain')
  }
  eq(meter,20,'full meter')
 }
 eq(orders,24,'permutations')
 for(const lv of [1,5,10])for(const path of [[],healer,guardian,mixed]){
  const row=path.slice(0,lv),t=k=>Number(row.includes(k))
  for(let id=0;id<6;id++)for(const h of [0,3,8,14,15,19,20]){
   setup(row,h,id,lv)
   const forecast=forecastValues(4,s.talent,lv,h).groups
   const stats=initialStats[4].map((v,j)=>v+spiritsData[id].stats[j]+
    ([0,3].includes(j)?3*(lv-1)+5*(id%4):lv-1)+
    [4*t(5)+5*t(13),4*t(1)+3*t(13),3*(t(4)+t(12)),3*t(0)+4*t(12),4*(t(8)+t(9)),0][j])
   stats[0]=Math.round(stats[0]*(100+h)/100)
   stats.forEach((x,j)=>eq(attribute(4,j),x,'stat scaling'))
   for(const primal of h===20?[false,true]:[false])for(let k=0;k<4;k++){
    setup(row,h,id,lv)
    b.hp.fill(1);b.hp[1]=0
    const f=forecast[primal?primalNames[k]:moveInfo(4,k)[0]]
    const boost=(100+h*1.5)/100
    const toss=Math.round((stats[3]+12+6*t(2))*boost*(primal?(t(18)?1.75:1.5):1))
    const grip=Math.round((stats[0]+15+12*t(3))*(primal?2.5:h>=15&&t(17)?1.15:1))
    const howl=Math.round((stats[3]+7+5*t(6))*boost*(primal?.6:1))
    const shieldValue=k===0?(primal?15:6*t(10)):k===3?(primal?20+10*t(19):6*t(7)):0
    if(primal){
     b.chain=[1,2,0,3];b.cooldowns[4]=[1,0,1,2]
     Math.random=()=>0
    }
    await cast(k,primal)
    Math.random=()=>.5
    eq(b.harmony,primal?0:Math.min(20,h+(k?3:2)),'resource')
    eq(f['Harmony after'],b.harmony,'resource preview')
    eq(b.chain.length,primal?0:1,'chain length')
    eq(b.hp[1]+b.sh[1]+b.regen[1],0,'fallen excluded')
    eq(b.sh[0],shieldValue,'barrier')
    eq(10000-b.life,k===1?grip:0,'damage')
    if(primal)eq(b.cooldowns[4].join(),'0,0,0,1','independent cooldown')
    else eq(cooldownLeft(4,k),[1,0,1,2][k],'cooldown')
    if(k===0){
     eq(f.Healing,toss,'heal forecast')
     eq(b.hp[0]-1,!primal&&t(16)?Math.round(toss*1.1):toss,'emergency')
     if(primal)eq('Rounds' in f,false,'instant Banquet')
    }
    if(k===1){
     eq(f.Damage,grip,'damage preview')
     eq(b.hp[4]-1,primal?Math.round(grip*.2):10*t(11),'self recovery')
     eq(b.units[0].weaken||0,primal?2:0,'weaken')
    }
    if(k===2){
     eq(f['HP per tick'],howl,'stored forecast')
     eq(b.regenPower[0],howl,'stored power')
     eq(b.regen[0],primal?2:3+t(14),'remaining')
     eq(b.hp[0]-1,primal?howl:0,'immediate')
     eq(b.regen[3],primal?2:0,'recipient')
    }
    if(k===3){
     eq(f['Magic reduction %'],primal?50:40+5*t(15),'magic ward')
     eq(b.ward,primal?0:3,'Roar duration')
     eq(b.sanctuary,primal?2:0,'Sanctuary duration')
     eq(physicalWard(),primal?20+5*t(19):0,'physical ward')
    }
   }
  }
 }
 setup();await cast(1);await cast(2)
 for(const type of [0,1,2]){
  b.i=4;b.cmd='main'
  if(type===2){b.cmd='target';b.item=0;b.stock[0]=1;b.hp[4]--}
  await common(type,4)
  eq(b.chain.join(),'1,2','interruption')
  eq(b.harmony,[9,11,11][type],'common gain')
 }
 eq(harmonyHint(1).includes('Restart chain'),true,'repeat warning')
 await cast(1);eq(b.harmony,14,'repeated gain');eq(b.chain.join(),'1','repeat resets')
 setup(healer,19);b.cmd='primal';await act(0,undefined,true)
 eq(b.harmony,19,'no early awakening')
 b.cmd='ability';b.hp[1]=0;await act(2);await act(2,1)
 eq(b.picking,true,'fallen target')
 openCmd('main');eq(b.harmony,19,'cancel')
 setup(guardian,20)
 b.units[0].hp=50;b.hp[4]-=30
 eq(primalPreview(1).includes('drain +10 HP'),true,'overkill preview')
 await cast(1,true);eq(cap(4)-b.hp[4],20,'overkill')
 eq(b.units[1].weaken||0,0,'no weakening transfer')
 setup(guardian,20);b.hp[4]-=2
 eq(primalPreview(1).includes('drain +2 HP'),true,'drain limit')
 await cast(1,true)
 eq(b.hp[4],cap(4),'drain cap')
 b.block[2]=true
 eq(incoming(2),Math.max(1,Math.ceil((Math.round(currentEnemy()[3]*.8)-Math.floor(attribute(2,1)/3))/2)),'weaken and Defend')
 await phase();eq(b.units[0].weaken,1,'weaken after one')
 await phase();eq(b.units[0].weaken,0,'weaken expiry')
 setup(healer,20)
 b.nap=2;b.hunger=20;b.hp[1]=0;b.hp[0]-=7;b.sh[0]=barrierCap(0)-3
 b.ailments=b.hp.map(()=>[{removable:false},{removable:true,id:1},{removable:true,id:2}])
 eq(primalPreview(0).includes('12 excess'),true,'excess preview')
 await cast(0,true)
 eq(b.sh[0],barrierCap(0),'Wolf shield')
 eq(b.ailments[0].length,2,'one cleanse')
 eq(b.ailments[0][1].id,2,'first removable')
 eq(b.ailments[1].length,3,'skip KO')
 eq(b.nap,2,'preserve sleep');eq(b.hunger,20,'preserve Hunger')
 eq(harmonyInfo().includes('Wolf +7 HP · +3 barrier · 12 excess'),true,'effective report')
 setup(healer)
 const toss=abilityValues(4,0).v
 b.hp[0]=cap(0)*.3;b.hp[1]=cap(1)*.3-1
 const before=b.hp.slice()
 await cast(0)
 eq(Math.round(b.hp[0]-before[0]),toss,'strict threshold')
 eq(Math.round(b.hp[1]-before[1]),Math.round(toss*1.1),'below threshold')
 setup(healer,20)
 s.talent[1]=Array.from({length:10},(_,j)=>2*j+1)
 b.sh[1]=56;lilyResult(0,false,false)
 eq(b.sh[1],64,'Fan Guard')
 await cast(0);eq(b.sh[1],65,'shared cap')
 eq(b.harmony,20,'hold maximum')
 setup(healer,20)
 await cast(3);await cast(3,true)
 eq(b.ward,3,'Roar retained')
 b.bastion=2
 eq(physicalWard(),25,'stronger Bastion')
 eq(incoming(0),Math.max(1,Math.ceil((currentEnemy()[3]-Math.floor(attribute(0,1)/3))*.75)),'one physical ward')
 b.r=2;b.meditation=2
 eq(enemyD(),Math.round(currentEnemy()[4]*.5),'one magic ward')
 eq(incoming(3),Math.max(1,enemyD()-Math.floor(attribute(3,4)/3)),'Meditation and Sanctuary')
 await phase();await phase()
 eq(b.sanctuary,0,'Sanctuary expiry')
 eq(enemyD(),Math.round(currentEnemy()[4]*.6),'Roar resumes')
 await phase();eq(b.ward,0,'Roar expiry')
 setup(guardian)
 b.meditation=2;b.r=2;await cast(3)
 eq(incoming(3),Math.max(1,Math.round(currentEnemy()[4]*.55)-Math.floor(attribute(3,4)/3)),'Meditation and Roar')
 setup(healer,20)
 b.rest=2;b.hp[2]=cap(2)-3;b.sh[2]=65
 await cast(2,false,2)
 const stored=b.regenPower[2]
 eq(regenSummary().includes('+'+stored+' HP × 4'),true,'stored power display')
 await phase()
 eq(b.hp[2],cap(2),'rested cap')
 eq(b.regen[2],3,'first tick')
 await cast(2,true)
 const replacement=b.regenPower[2]
 eq(replacement,Math.round((attribute(4,3)+12)*1.3*.6),'stored replacement')
 eq(b.regen[2],2,'renewal replaces')
 b.hp[0]=1;b.sh[0]=65
 await phase();eq(b.hp[0],1+replacement,'first after reset')
 await phase();eq(b.hp[0],1+2*replacement,'last tick')
 eq(b.regen[2]+b.regenPower[2],0,'expired power cleared')
 setup(healer)
 await cast(2,false,1)
 await receiveStrike(b.units[0],[[1,999],[4,999]],true)
 eq(b.regen[1]+b.regenPower[1],0,'KO clears regen')
 eq(b.harmony+b.chain.length,0,'KO clears chain')
 setup(guardian,20);await cast(3,true)
 finish(false)
 eq(b.sanctuary+b.harmony+b.ward,0,'battle cleanup')
 return {checks,forms,orders}
}
