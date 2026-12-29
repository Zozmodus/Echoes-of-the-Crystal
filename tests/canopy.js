async()=>{
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=fn=>{fn();return 0}
 Math.random=()=>.5
 let checks=0,casts=0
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
 setup([],0,4,4);await act(4);eq(b.i,4,'level gate')
 setup([],0,4,5);eq(canopyTarget(),0,'full health tie')
 b.hp[0]=0;eq(canopyTarget(),1,'skip fallen')
 b.hp[1]=b.hp[2]=b.hp[3]=0
 const advance=advanceTurn;advanceTurn=async()=>{}
 await act(4);advanceTurn=advance;eq(b.sh[4],15,'solo barrier');eq(b.hp[4],cap(4),'solo cap')
 for(const row of [[],healer,guardian,mixed])for(let h=0;h<=20;h++)for(let target=0;target<5;target++)for(const chain of [[],[2,1],[0,1,3]]){
  setup(row,h,(target+h)%6)
  b.chain=chain.slice()
  b.hp[target]=h%2?1:cap(target)-1
  b.sh[target]=h%3===0?barrierCap(target)-4:0
  b.regen[target]=2;b.regenPower[target]=32
  const expected=Math.round(cap(target)*(.20+.003*h)+1e-10)
  const prior=b.hp.slice(),sh=b.sh.slice(),q=abilityValues(4,4).rescue
  eq(q.target,target,'recipient');eq(q.amount,expected,'single multiplier')
  eq(moveDetails(4,4).includes('undefined'),false,'inspection')
  eq(JSON.stringify(harmonyStep(4)),JSON.stringify(harmonyStep(2)),'Gibbon identity')
  await Promise.all([act(4),act(4)]);casts++
  prior[target]=Math.min(cap(target),prior[target]+expected)
  sh[target]=Math.min(barrierCap(target),sh[target]+15)
  eq(String(b.hp),String(prior),'single heal');eq(String(b.sh),String(sh),'single shield')
  eq(b.regen[target],2,'regen retained');eq(b.regenPower[target],32,'regen amount')
  eq(b.i,0,'one action');eq(cooldownLeft(4,4),3,'cooldown');eq(cooldownLeft(4,2),0,'independent')
  eq(String(b.chain),chain.length===3?'0,1,3,2':'2','form order')
  eq(b.harmony,Math.min(h+(chain.length===3?9:3),20),'Harmony gain')
  b.i=4;await act(4);eq(b.i,4,'cooldown guard')
 }
 setup();b.hp[0]=0;b.hp[1]=Math.floor(cap(1)*.5);b.hp[2]=Math.floor(cap(2)*.3)
 eq(canopyTarget(),2,'percent comparison')
 setup();const old=b
 const pending=act(4);setup();await pending
 eq(old.sh[0],0,'stale cast');eq(b.harmony,0,'replacement fight')
 canopyBodies.push(...Array.from({length:6},(_,id)=>({id,pivot:120,width:213,height:241})))
 gibFrames.push(Array.from({length:8},(_,id)=>({id})))
 function art(ms,target,hp){
  const g={save(){},restore(){}},calls=[]
  for(const key of ['fillRect','drawImage','translate','scale','fillText','strokeText'])g[key]=(...a)=>{
   if(a.some(x=>typeof x==='number'&&!Number.isInteger(x)))throw Error('fractional '+key)
   calls.push([key,...a,g.fillStyle])
  }
  b.hp[target]=hp
  paintCanopy(g,{target,gain:25,barrier:15},canopyFrame(ms),normalParty)
  return JSON.stringify(calls)
 }
 for(let target=0;target<5;target++){
  const cells=canopyStarts.map(ms=>art(ms,target,1))
  eq(new Set(cells).size,30,'distinct frames')
  cells.forEach((cell,j)=>eq(art((canopyStarts[j+1]??canopyMs)-1,target,cap(target))===cell,true,'same motion at full HP'))
 }
 return {checks,casts}
}
