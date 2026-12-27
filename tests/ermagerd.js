async()=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 Math.random=()=>.5
 let checks=0,casts=0,releases=0
 function eq(a,v,label){
  checks++
  if(a!==v)throw Error(label+' got '+a+' expected '+v)
 }
 const destruction=Array.from({length:10},(_,j)=>2*j)
 const knowledge=destruction.map(n=>n+1)
 const mixed=[0,3,5,6,9,11,12,14,16,19]
 function setup(row=[],n=0,id=3,lv=10,ids=[8]){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[3]=row.slice();s.equipment[3][0]=id%4
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[3]
  s.ally[3]=id
  reconcileSkills(s)
  eq(s.talent[3].length,row.length,'legal build')
  mode='world';startWild(ids)
  b.units.forEach(u=>u.hp=10000)
  b.order=[3,0,1,2,4];b.i=3;b.instability=n
 }
 async function cast(k){
  b.cmd='ability';casts++;await act(k)
 }
 async function phase(){
  b.order=[4];await advanceTurn(4)
 }
 for(const lv of [1,5,10])for(const path of [[],destruction,knowledge,mixed]){
  const row=path.slice(0,lv),t=k=>Number(row.includes(k))
  for(let id=0;id<6;id++){
   const stats=initialStats[3].map((x,j)=>x+spiritsData[id].stats[j]+
    ([0,3].includes(j)?3*(lv-1)+5*(id%4):lv-1)+
    [0,4*t(7),3*t(8),4*t(0)+5*t(12)+4*t(13),4*t(1)+4*t(13),4*t(4)+3*t(12)][j])
   const matk=n=>Math.round(stats[3]*(40+n)/40)
   const vey=x=>id===3?Math.round(x*1.1):x
   const ticks=(n,mask)=>vey((mask&1?17+6*t(3)+Math.floor(matk(n)/10):0)+(mask&2?28+8*t(5)+Math.floor(matk(n)/10):0))
   for(const n of [0,4,5,9,10,14,15,19]){
    setup(row,n,id,lv)
    const f=forecastValues(3,s.talent,lv,n).groups
    const penalty=Math.max(0,(n>=15?15:n>=10?5:0)-5*t(15))
    eq(attribute(3,4),Math.round(stats[4]*(100-penalty)/100),'defense')
    eq(attribute(3,3),matk(n),'Magic Attack')
    eq(attribute(3,1),stats[1],'Vitality')
    eq(attribute(3,2),stats[2],'Agility')
    eq(f.Stats['Magic Defense penalty %'],penalty,'penalty')
    for(const k of [0,1,2])for(const burn of [0,1]){
     setup(row,n,id,lv)
     b.dot[0]=burn
     const move=f[['Cinder Ink','Dark Star','Slow Eclipse'][k]]
     const next=Math.min(20,n+[4,6,7][k])
     const raw=matk(n)-15+[18+12*t(2),34+18*t(6)+16*burn,34+18*t(10)][k]
     const expected=n>=15&&t(16)?Math.round(vey(raw)*1.1):vey(raw)
     eq(move[k===1&&burn?'Against Burn':'Damage'],expected,'preview')
     const crit=Math.min(50,Math.round(stats[5]*.7)+(n>=15?8*t(14):0))
     eq(move['Crit %'],crit,'crit forecast')
     Math.random=()=>(crit+(burn?-.5:.5))/100
     await cast(k)
     Math.random=()=>.5
     eq(10000-b.life,burn?Math.round(expected*1.5):expected,'direct damage')
     eq(b.instability,next,'cast cost')
     eq(cooldownLeft(3,k),k,'cooldown')
     if(k===1)eq(b.dot[0],burn,'preserve Burn')
     else{
      const duration=3+t(k?11:9)
      eq(b.dot[k/2],duration,'duration')
      eq(move['First tick after cast'],ticks(next,k?2:1),'solo forecast')
      const hp=b.life
      await phase()
      eq(hp-b.life,ticks(next,k?2+burn:1),'combined tick')
      eq(b.dot[k/2],duration-1,'effect countdown')
      eq(b.instability,Math.min(20,next+1+(k?burn:0)),'charge types')
     }
    }
   }
   for(const k of [0,1,2])for(const mask of [0,1,2,3]){
    setup(row,20,id,lv,[0,1,2])
    aim(1);b.dot[0]=mask&1?4:0;b.dot[1]=mask&2?1:0
    b.units[2].hp=0;b.hp[3]=k===0&&mask===1?1:cap(3)-(mask===2?4:0)
    const hp=b.hp[3],base=vey(matk(20)-15+34+18*t(6))
    const blast=Math.round(base*(t(18)?165:140)/100)
    const extra=Math.round(ticks(20,mask)*(t(19)?150:100)/100)
    const shot=Math.round(base*1.1)+extra
    const recoil=Math.min(hp-1,Math.round(cap(3)*.2))
    const heal=Math.min(cap(3)-hp,Math.round(cap(3)*(t(17)?20:15)/100))
    const v=releaseValues()
    eq(v.blast,blast,'blast')
    eq(v.shot,shot,'shot')
    eq(v.extra,extra,'effect bonus')
    eq(v.heal,heal,'heal cap')
    eq(v.recoil,recoil,'recoil cap')
    eq(releaseMenu().includes(v.direct+' base + '+extra),true,'breakdown')
    b.cooldowns[3][2]=2
    const dots=b.dot.slice()
    Math.random=()=>0
    releases++;await releaseArc(k)
    Math.random=()=>.5
    eq(b.instability,0,'reset')
    eq(cooldownLeft(3,2),1,'one personal turn')
    eq(10000-b.life,[blast,shot,0][k],'release at full power')
    eq(10000-b.units[0].hp,k===0?blast:0,'other foe')
    eq(b.hp[3],hp+[-recoil,0,heal][k],'actual HP')
    eq(b.dot.join(),(k===0?dots.map(x=>Math.max(2,x)):dots).join(),'duration preservation')
    eq(b.units[2].dot.join(),'0,0','fallen foe')
    eq(b.meditation,k===2?2:0,'meditation')
   }
  }
 }
 // Duplicate effects charge once per type, including a fatal tick on an earlier foe.
 for(const row of [[],destruction,knowledge,mixed])for(const n of [0,8,13,16,19]){
  for(const k of [0,1,2]){
   setup(row,n,3,10,[0,1,2])
   b.units[0].dot=[1,0];b.units[0].hp=1
   b.units[1].dot=[2,2]
   aim(2);b.dot[0]=1
   const p=arcOutlook(k)
   eq(p.at,Math.min(20,n+[4,6,7][k]+2),'prior charge')
   eq(moveDetails(3,k,true).includes(p.damage+' damage at '+p.at),true,'live inspection')
   eq(b.instability,n,'inspection leaves meter')
   eq(b.dot.join(),'1,0','inspection leaves dots')
   await cast(k)
   const before=b.life
   await phase()
   eq(b.index,2,'selected foe')
   eq(before-b.life,p.damage,'ordered forecast')
   eq(b.instability,p.end,'round cap')
   eq(b.units[0].hp,0,'fatal tick')
   eq(b.units[1].dot.join(),'1,1','independent durations')
   eq(b.units[0].slayer,3,'tick credit')
  }
 }
 for(const row of [[],knowledge]){
  setup(row)
  for(const [k,expected] of [[0,5],[2,14],[1,20]]){
   b.order=[3];b.i=3;await cast(k)
   eq(b.instability,expected,'standard rotation')
  }
  eq(b.dot.join(),row.length?'1,2':'0,1','effects before release')
  b.i=3;b.order=[3,0]
  eq(mustRelease(),true,'mandatory release')
  const hp=b.life
  await common(0);await act(0);openCmd('items')
  eq(b.life,hp,'block attack and spell');eq(b.cmd,'main','block items')
  const v=releaseValues()
  await releaseArc(1);releases++
  eq(hp-b.life,v.shot,'rotation discharge')
  await phase()
  eq(b.instability,row.length?2:1,'recharge after release')
 }
 setup([],20)
 b.hp[3]-=80
 const recovery=Math.round(cap(3)*.15)
 eq(releaseValues().heal,recovery,'full meditation')
 await releaseArc(2);releases++
 const defense=attribute(3,4)
 eq(defense,Math.round((initialStats[3][4]+9+spiritsData[3].stats[4])*1.2),'defense buff')
 await phase();eq(b.meditation,1,'one more phase')
 eq(attribute(3,4),defense,'second phase defense')
 await phase();eq(b.meditation,0,'buff expiry')
 eq(attribute(3,4)<defense,true,'normal defense restored')
 setup(knowledge,20);b.hp[3]=1
 eq(releaseValues().heal,Math.round(cap(3)*.2),'Tranquil Mind')
 await releaseArc(2);releases++
 b.instability=15
 eq(attribute(3,4),Math.round((initialStats[3][4]+9+spiritsData[3].stats[4]+8)*1.1),'additive defense')
 for(const burn of [0,1]){
  setup();b.life=currentEnemy()[2]-17;b.r=3;b.dot[0]=burn
  const prior=b.life,damage=arcOutlook().damage
  const messages=[];render=()=>messages.push(b.msg)
  await phase();render=()=>{}
  eq(b.life,prior+(burn?0:17)-damage,'Vesper rewind')
  eq(messages.some(m=>m.includes(burn?'Burn broke':'+17 HP')),true,'rewind log')
 }
 setup([],20);b.r=3;b.life=currentEnemy()[2]
 await releaseArc(0);releases++
 const post=b.life,tick=arcOutlook().damage
 await phase()
 eq(b.life,post-tick,'Cataclysm stops rewind')
 eq(b.instability,2,'recharge both')
 setup([],18);b.dot[0]=1;b.dot[1]=1
 eq(arcHint(-3).includes('Ticks may overload'),true,'item warning')
 b.cmd='target';b.item=0;b.hp[3]--;b.stock[0]=1
 await common(2,3);eq(b.instability,18,'item')
 b.i=3;await common(1);eq(b.instability,13,'defend')
 setup([],4,3,1);Math.random=()=>.999
 await common(0);eq(b.life,10000,'miss');eq(b.instability,1,'miss reduction')
 b.i=3;await common(1);eq(b.instability,0,'floor')
 setup([],19);b.meditation=1;b.dot[0]=2
 await receiveStrike(b.units[0],[[3,999]],false)
 eq(b.instability+b.meditation,0,'KO reset')
 await phase()
 eq(b.instability,0,'no charging while fallen')
 setup([],19);await releaseArc(0)
 eq(b.instability,19,'no early release')
 eq(mechanicGuide(3).includes('role="meter"'),false,'guide omits live meter')
 finish(false);eq(b.instability,0,'end reset')
 return {casts,releases,checks}
}
