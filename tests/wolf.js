async()=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 Math.random=()=>.5
 let checks=0
 function eq(actual,expected,label){
  checks++
  if(actual!==expected)throw Error(label+' got '+actual+' expected '+expected)
 }
 const left=Array.from({length:10},(_,n)=>n*2),right=left.map(n=>n+1)
 function setup(row=left,r=0,rank=0,id=0,ids=[8,0],lv=10){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[0]=row.slice();s.equipment[0]=[rank,0]
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[0]
  s.ally[0]=id
  reconcileSkills(s)
  startWild(ids)
  b.units.forEach(u=>u.hp=10000)
  b.i=0;b.order=[0,1,2,3,4];b.resolve=r
  return b.units[0]
 }
 for(const row of [left,right,[],left.map((n,j)=>n+j%2)]){
  for(let rank=0;rank<4;rank++)for(let id=0;id<6;id++){
   const t=k=>Number(row.includes(k))
   setup([],0,rank,id)
   const baseline=[0,1,4,5].map(j=>attribute(0,j))
   setup(row,0,rank,id)
   const stats=[0,1,4,5].map(j=>attribute(0,j))
   const bonuses=[4*t(1)+6*t(15),3*t(0)+4*t(10)+5*t(12),4*t(4)+3*t(10)+4*t(12),3*t(5)+3*t(15)]
   stats.forEach((x,j)=>eq(x,baseline[j]+bonuses[j],'passive stat'))
   const atk=stats[0]-21,vit=stats[1]-30,boost=w=>Math.round((atk*w+vit*(10-w))/10)
   for(const k of [-2,-1,0,1,2]){
    const u=setup(row,16,rank,id)
    const f=forecastValues(0,s.talent,10,16).groups
    const move=f[['Defend','Shield Bash','Iron Oath','Night Wall','Gate Crash'][k+2]]
    eq(b.sh.join(),Array(5).fill(20*t(18)).join(),'opening')
    b.sh.fill(0)
    if(k<0)await common(-1-k)
    else await act(k)
    const damage=[0,24+boost(7)+6*t(3),32+boost(7)+15*t(7),0,56+boost(6)+18*t(11)][k+2]
    eq(10000-u.hp,damage,'damage '+k)
    eq(damage,move.Damage||0,'damage forecast')
    eq(b.resolve,16+[3,1,2,2,3][k+2],'action points')
    eq(b.resolve,move['Resolve after'],'Resolve forecast')
    const shieldValue=k>0?Math.round(((k===1?24:28)+boost(3))*(100+15*t(8))*56/4000):k===-2?5*t(6):k===-1?5*t(2):0
    eq(b.sh[0],shieldValue,'Wolf barrier')
    eq(b.sh[0],move['Wolf from empty']||move['Barrier each']||move['Self barrier']||0,'barrier forecast')
    eq(b.sh.slice(1).join(),Array(4).fill(k===1||k===-2?Math.min(65,shieldValue):0).join(),'party barrier')
    eq(!!b.guard,k>=0,'taunt')
    if(k>=0)eq(cooldownLeft(0,k),k?1:0,'cooldown')
   }
  }
 }
 setup([],16,0,0,[8],5);b.sh[0]=64
 await act(1)
 eq(hpAtRisk(0),20,"partial shield forecast")
 eq(b.sh[0],85,'level 5 cap');eq(b.sh[1],42,'level 5 wall')
 for(const row of [left,right])for(const r of [9,10,15,20])for(const magic of [false,true]){
  const u=setup(row,r)
  b.sh.fill(0);b.spiritUsed=true
  const rate=(row===left?[0,50,75,100]:[0,60,90,170])[[9,10,15,20].indexOf(r)]
  const f=forecastValues(0,s.talent,10,r).groups
  const expected=Math.round(f['Shield Bash'].Damage*rate/100)
  await receiveStrike(u,[[0,1]],magic)
  eq(10000-u.hp,expected,'counter damage')
  eq(expected,f.Stats['Counter damage'],'counter forecast')
  eq(b.sh[0],row===right&&r>=15?8:0,'Black Sunrise')
  if(rate)eq(b.oathReport.includes(magic?'Spectral':'Shield Reprisal'),true,'counter type')
  await receiveStrike(b.units[1],[[0,1]],magic)
  eq(b.units[1].hp,10000,'second attacker')
 }
 let u=setup(right,7);b.sh[0]=6
 await receiveStrike(u,[[0,2],[0,4]],false)
 eq(b.resolve,10,'one absorption plus Fighting Spirit')
 eq(b.reprised,true,'threshold on contact')
 eq(b.hp[0],cap(0),'full absorption')
 await receiveStrike(u,[[0,0]],false,true)
 eq(b.resolve,10,'empty redirect')
 await receiveStrike(u,[[0,1]],false,true)
 eq(b.resolve,13,'redirect, no second spirit')
 u=setup(left)
 await receiveStrike(u,[[1,2]],false)
 eq(b.protectorHP,0,'full HP does not cost healing')
 b.hp[0]-=25;b.hp[1]=5;b.sh[1]=4
 await receiveStrike(u,[[1,3],[1,4],[2,5],[3,5],[4,5]],true)
 eq(b.hp[1],2,'partial barrier')
 eq(b.resolve,6,'phase limit')
 eq(b.hp[0],cap(0)-10,'protector healing limit')
 await receiveStrike(u,[[2,1]],false)
 eq(b.protectorHP,15,'phase healing cap')
 u=setup(left);b.hp[1]=4
 await receiveStrike(u,[[1,4]],false)
 eq(b.resolve,6,'prevent fatal hit')
 u=setup(left,20);b.hp[0]=1
 await receiveStrike(u,[[0,21],[2,1]],true)
 eq(b.resolve,0,'KO reset');eq(u.hp,10000,'KO counter')
 b.order=[4];await advanceTurn(4)
 eq(b.sh[1],20,'no Lodestar on KO')
 for(const ids of [[8],[0,1,2]])for(const k of [0,3,4]){
  u=setup(left,20,0,0,ids);b.sh[0]=109;b.sh[1]=65;b.hp[1]-=4;b.hp[4]=0;b.sh[4]=0
  const damage=judgment()
  if(k){b.cmd='ability';await unleash(k)}
  else await act(0)
  eq(b.resolve,k?0:20,'hold or spend')
  eq(b.sh[4],0,'fallen barrier')
  eq(b.hp[4],0,'fallen healing')
  if(k===3){
   eq(b.hp[1],cap(1),'Living Fortress')
   eq(b.msg.includes('Party +91 barrier · 149 excess · +4 HP'),true,b.msg)
   eq(b.bastion,2,'duration')
  }
  if(k===4){
   eq(b.sh[0],0,'consume self barrier')
   eq(b.sh[1],65,'retain ally barrier')
   b.units.forEach(o=>eq(10000-o.hp,damage,'Judgment all foes'))
  }
  const priorHP=u.hp;b.order=[4];await advanceTurn(4)
  eq(b.absorbedPoints,0,'phase reset')
  eq(b.reprised,false,'counter reset')
  eq(b.bastion,k===3?1:0,'phase countdown')
  if(!k)eq(priorHP-u.hp,attackValue(0),'held counter')
  if(k===3){
   eq(b.resolve,ids.length===1?5:6,'real taunt')
   b.order=[4];await advanceTurn(4)
   eq(b.bastion,0,'expires after magic phase')
  }
 }
 setup(left);b.sh.fill(0);b.order=[4];await advanceTurn(4)
 eq(b.sh.join(),'5,5,5,5,5','Lodestar once')
 return {checks}
}
