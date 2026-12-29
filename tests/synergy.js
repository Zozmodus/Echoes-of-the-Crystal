async()=>{
 render=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 let checks=0,swaps=0,chains=0
 const eq=(a,v,label)=>{checks++;if(a!==v)throw Error(label+' got '+a+' expected '+v)}
 function setup(lv=10,rank=0){
  mode='world';b=null;Math.random=()=>.99999
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.equipment=names.map(()=>[rank,rank])
  reconcileSkills(s)
 }
 function equip(i,id){
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[i]
  s.ally[i]=id
 }
 function fight(order){
  startWild([1,0]);b.units.forEach(u=>u.hp=10000)
  b.order=order;b.i=order[0];b.cmd='ability'
 }
 for(const level of [4,5,10])for(let rank=0;rank<4;rank++)for(let i=0;i<5;i++)for(let id=0;id<6;id++){
  setup(level,rank)
  const before=JSON.stringify(s),from=s.ally[i],other=s.ally.indexOf(id)
  const preview=synergyValues(i,id),table=supportTable(i,from,id)
  const paired=other<0?null:synergyValues(other,from)
  eq(JSON.stringify(s),before,'comparison writes')
  const {name,slot}=advancedMoves[i]
  eq(table.includes(name),level>=5,'level gate')
  eq(/NaN|undefined|Infinity/.test(table),false,'comparison values')
  if(level<5)continue
  equip(i,id);swaps++
  if(paired)eq(JSON.stringify(synergyValues(other)),JSON.stringify(paired),'other hero')
  const value=key=>preview[name+' · '+key]
  const a=abilityValues(i,slot)
  eq(gearValues(i,1,rank)['Canopy Rescue · HP received'],Math.round(cap(i)/5),'armor')
  if(!i)eq(value('Full barrier'),a.d+Math.min(25,Math.floor(barrierCap(i)/4)),'shield cap')
  if(i===1){
   eq(value('Finale chance %'),Math.round((a.hit/100)**3*1000)/10,'finale')
   eq(value('All four hits'),3*a.d+a.finale,'sequence')
  }
  if(i===2){eq(value('Blade'),a.blade,'blade');eq(value('Burst'),a.burst,'burst')}
  if(i===3)eq(value('With Burn and Blight'),a.d+lingeringDamage([1,1]),'extra ticks')
  if(i===4)eq(value('If self-targeted'),Math.round(cap(i)/5),'rescue')
 }
 // Rescue, Breaker and two enemy strikes in a single round.
 for(const lv of [5,10])for(let rank=0;rank<4;rank++)for(const h of [0,15,20])for(const r of [5,15,20])for(const sh of [0,3,83,99,110]){
  setup(lv,rank);fight([4,0,1,2,3])
  b.harmony=h;b.chain=[2];b.resolve=r;b.hp[0]=1;b.sh[0]=Math.min(sh,barrierCap(0))
  b.regen[0]=3;b.regenPower[0]=42
  const after=Math.min(sh+15,barrierCap(0)),damage=Math.round(attackValue(0)*1.4)+Math.min(25,Math.floor(after/4))
  eq(moveDetails(4,4).includes('→ '+damage+' if retained'),true,'linked forecast')
  await act(4)
  eq(b.hp[0],1+Math.round(cap(0)*(200+3*h)/1000),'recipient armor')
  eq(b.regenPower[0]*b.regen[0],126,'stored regen')
  eq(b.harmony,Math.min(20,h+3),'repeat gibbon')
  await act(6);chains++
  eq(b.resolve,r-5,'spend once');eq(b.sh[0],after,'retained');eq(b.life,10000-damage,'breaker')
  const source=b.units[1]
  await receiveStrike(source,[[0,1]],false)
  eq(source.hp,10000-reprisalDamage(),'reprisal at earned resolve')
  const hp=source.hp
  await receiveStrike(source,[[0,1]],true)
  eq(source.hp,hp,'once per round')
 }
 // A skipped miss must not spend Silk Veil or trigger Fan Guard.
 for(const rolls of [[0,.999,.999,.999],[0,0,0,.999,0,0,0],[.999,0,.999,.999]]){
  setup();s.talent[1]=[1,3,4,7,9,10,13,14,15,17];reconcileSkills(s)
  fight([1,0,2,3,4]);b.hp[1]-=40;b.sh[1]=0;b.units[0].hp=1
  const hp=b.hp[1],miss=rolls[0]>.9
  Math.random=()=>rolls.shift()??.999
  await act(3)
  eq(b.rage,miss?7:0,'resolved misses only');eq(b.lilyMissed,miss,'first miss')
  eq(b.sh[1],miss?8:0,'fan guard');eq(b.hp[1],hp,'no skipped critical heal')
  eq(b.lilyReport.includes('Finale'),false,'no phantom finale')
  eq(b.units[1].hp,10000,'no spillover')
 }
 for(const id of [2,3])for(const hunger of [9,10,13,14,19]){
  setup();equip(2,id);fight([2,0,1,3,4]);b.r=2;b.hunger=hunger
  const bonus=hunger>=10?1.15:1,raw=attribute(2,3)*.8
  const d=Math.round(attribute(2,0)*.8*bonus)+Math.round((id===3?Math.round(raw*1.1):raw)*bonus)
  await act(3);eq(10000-b.life,d,'hybrid support')
  await endHungerRound()
  eq(b.hunger,hunger>=14?20:hunger+6-(id===2?2:0),'awake Oro relief')
 }
 for(const id of [2,3])for(const arc of [14,15,19,20]){
  setup();equip(3,id);fight([3,0,1,2,4]);b.instability=arc;b.units[0].dot=[2,3]
  const d=abilityValues(3,3).d+lingeringDamage(b.dot)
  await act(3)
  eq(b.life,arc===20?10000:10000-d,'one reaction')
  eq(b.dot.join(), '2,3','duration');eq(b.instability,Math.min(20,arc+5),'charge once')
  eq(b.i,arc===20?3:0,'forced release')
 }
 return {checks,swaps,chains}
}
