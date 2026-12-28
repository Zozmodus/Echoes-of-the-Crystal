async()=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 let checks=0,actions=0
 function eq(a,v,label){
  checks++
  if(a!==v)throw Error(label+' got '+a+' expected '+v)
 }
 const precision=Array.from({length:10},(_,j)=>2*j)
 const frustration=precision.map(n=>n+1)
 const mixed=[1,3,4,7,9,10,13,14,17,19]
 function setup(row,r=0,id=1,lv=10,weapon=0){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[1]=row.slice();s.equipment[1][0]=weapon
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[1]
  s.ally[1]=id
  reconcileSkills(s)
  eq(s.talent[1].length,row.length,'legal build')
  startWild([8,0])
  b.units[0].hp=10000;b.order=[1,0,2,3,4];b.i=1
  b.rage=r;b.lilyMissed=r>0;b.hp[1]-=30
 }
 async function play(k,outcome){
  actions++
  b.i=1;b.cmd=k<0?'main':'ability'
  let rolls=[]
  // Exercise the real percentage roll half a point either side of the threshold.
  Math.random=()=>{
   const n=rolls.length?criticalRate(1):k<0?accuracy(1):chance()
   const success=rolls.length?outcome===2:outcome!==0
   rolls.push(n)
   return (n+(success ? -0.5 : 0.5))/100
  }
  if(k<0)await common(0)
  else await act(k)
  return rolls
 }
 for(const lv of [1,5,10])for(const path of [[],precision,frustration,mixed]){
  const row=path.slice(0,lv),t=k=>Number(row.includes(k))
  for(let id=0;id<6;id++)for(const r of [0,5,10,14,15,19,20]){
   const weapon=id%weaponStats.length
   setup(row,r,id,lv,weapon)
   const f=forecastValues(1,s.talent,lv,r).groups
   const agi=lv-1+spiritsData[id].stats[2]+3*t(0)+4*t(12)
   const luck=21+lv-1+spiritsData[id].stats[5]+3*(t(4)+t(12)+t(13))
   const atk=Math.round((18+3*(lv-1)+weaponStats[weapon].attack+spiritsData[id].stats[0]+4*t(1)+6*t(13))*(100+r*(t(19)?3.25:2.5))/100)
   eq(f.Stats.Attack,atk,'Rage scaling')
   eq(f.Stats.Vitality,10+lv-1+spiritsData[id].stats[1]+3*t(5),'Vitality')
   for(let k=-1;k<3;k++){
    const move=f[k<0?'Basic attack':skills[1][k][0]]
    const hit=Math.min(100,50+agi+(k<0?5*t(2):5*t(8)+(id===1?15:0)))
    const base=atk+[3,69+15*t(6),1+22*t(11),100+20*t(16)][k+1]
    const critical=Math.round(base*(t(18)?180:150)/100)
    const after=Math.min(20,r+[4+2*t(3),5,8+3*t(9),6][k+1]+(r?0:5*t(7)))
    eq(move['Hit %'],hit,'hit forecast')
    eq(move.Damage,base,'damage preview')
    eq(move['Critical damage'],critical,'critical preview')
    eq(move['Rage after miss'],after,'miss forecast')
    for(const outcome of [0,1,2]){
     setup(row,r,id,lv,weapon)
     const before=b.hp[1],rolls=await play(k,outcome)
     eq(rolls[0],hit,'combat accuracy')
     eq(rolls.length,outcome?2:1,'roll count')
     if(outcome)eq(rolls[1],Math.min(50,Math.round(luck*.7)),'crit chance')
     eq(10000-b.life,[0,base,critical][outcome],'actual damage')
     eq(b.rage,outcome?r:after,'Rage')
     eq(b.sh[1],outcome?0:8*t(15),'Fan Guard')
     eq(b.hp[1]-before,(outcome&&r>=15?8*t(17):0)+(outcome===2&&k>=0?10*t(10):0),'healing')
     eq(b.prima,!!(outcome&&k>=0&&t(14)),'charge')
     eq(cooldownLeft(1,2),Number(k===2&&!!outcome),'Silk cooldown')
    }
   }
  }
 }
 setup(mixed,15)
 const rate=criticalRate(1)
 b.hp[1]=cap(1)-3
 eq(moveDetails(1,0,true).includes('Total HP on crit'),true,'capped crit preview')
 await play(0,2)
 eq(b.msg.includes('+3 HP'),true,'effective healing')
 eq(criticalRate(1),rate+5,'Prima Donna')
 await play(2,1)
 eq(criticalRate(1),rate+5,'no stacking')
 eq(b.msg.includes('renewed'),true,'renewal')
 b.i=1
 await common(1)
 eq(b.prima,true,'defend preserves charge')
 eq(b.rage,15,'defend preserves Rage')
 eq(cooldownLeft(1,2),0,'personal cooldown')
 b.i=1;b.hp[1]--;b.cmd='target';b.item=0
 await common(2,1)
 eq(b.rage,15,'item preserves Rage')
 eq(b.prima,true,'item preserves charge')
 eq((await play(-1,0))[0],accuracy(1),'charged miss')
 eq(b.prima,false,'miss spends charge')
 eq(b.rage,20,'capped gain')
 await play(0,1)
 eq((await play(-1,2))[1],rate+5,'charged basic crit')
 eq(b.prima,false,'basic spends charge')
 setup(frustration,20);b.sh[1]=63
 await play(1,0)
 eq(b.sh[1],65,'barrier cap')
 eq(b.msg.includes('Rage MAX · +2 barrier'),true,'max Rage report')
 setup(mixed)
 await play(1,0)
 eq(b.rage,16,'first Waltz')
 await play(2,1)
 await receiveStrike(b.units[0],[[1,999]],true)
 eq(b.rage,0,'KO clears Rage');eq(b.prima,false,'KO clears Prima')
 eq(cooldownLeft(1,2),1,'KO pauses cooldown')
 b.i=0;b.cmd='target';b.stock[2]=1;b.item=2
 await common(2,1)
 eq(b.hp[1],50,'revive')
 eq(rageGain(1,0),11,'post revive forecast')
 await play(1,0)
 eq(b.rage,11,'first bonus cannot repeat')
 finish(false)
 eq(b.rage,0,'battle reset')
 setup(mixed)
 await play(1,0)
 eq(b.rage,16,'fresh bonus')
 return {actions,checks}
}
