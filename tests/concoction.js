async()=>{
 let checks=0,casts=0
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=f=>{f();return 0}
 function eq(v,w,label){checks++;if(v!==w)throw Error(label+' got '+v+' expected '+w)}
 function setup(lv,n,m,id,row=[]){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[3]=row.slice()
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[3]
  s.ally[3]=id
  reconcileSkills(s)
  mode='world';startWild([8,0]);aim(1)
  b.units.forEach(u=>u.hp=10000)
  b.order=[3,0,1,2,4];b.i=3;b.instability=n;b.cmd='ability'
  b.units[0].dot=[3,2];b.units[1].dot=[m&1,m&2]
 }
 setup(4,0,3,0);await act(3);eq(b.i,3,'level gate')
 setup(5,20,3,0);await act(3);eq(b.life,10000,'release first');eq(mustRelease(),true,'forced')
 for(const row of [[],Array.from({length:10},(_,i)=>2*i+1),Array.from({length:10},(_,i)=>2*i)])for(let n=0;n<20;n++)for(let m=0;m<4;m++)for(const id of [0,3])for(const crit of [false,true]){
  setup(10,n,m,id,row)
  const matk=attribute(3,3),p=Math.floor(matk/10),boost=d=>id===3?Math.round(d*1.1):d
  let direct=boost(Math.round(matk*1.2))
  if(n>=15&&row.includes(16))direct=Math.round(direct*1.1)
  const extra=boost((m&1?p+17+(row.includes(3)?6:0):0)+(m&2?p+28+(row.includes(5)?8:0):0))
  eq(abilityValues(3,3).d,direct,'direct')
  eq(moveCrit(3,3),moveCrit(3,1),'critical talent')
  Math.random=()=>crit?0:.99999
  await Promise.all([act(3),act(3)]);casts++
  eq(10000-b.life,(crit?Math.round(direct*1.5):direct)+extra,'damage')
  eq(b.units[0].hp,10000,'single target')
  eq(String(b.dot),[m&1,m&2].join(),'preserve duration')
  eq(b.instability,Math.min(n+5,20),'charge once')
  eq(cooldownLeft(3,3),3,'cooldown');eq(b.i,0,'one turn')
  b.i=3;await act(3);eq(b.i,3,'locked');eq(mustRelease(),n>=15,'next release')
 }
 for(const extra of [0,1]){
  setup(5,15,3,3)
  b.life=abilityValues(3,3).d+extra;Math.random=()=>.99
  await act(3);eq(b.units[1].slayer,3,'kill credit');eq(b.units[0].hp,10000,'no spill');eq(b.instability,20,'charge on KO')
 }
 frames[3]=Array.from({length:49},(_,id)=>({id,pivot:55,height:120}))
 function art(ms,m){
  const calls=[],g={save(){},restore(){}}
  for(const f of ['drawImage','fillRect'])g[f]=(...a)=>{
   if(a.some(v=>typeof v==='number'&&!Number.isInteger(v)))throw Error('fractional pixel')
   calls.push([f,...a,g.fillStyle])
  }
  paintFlask(g,{burn:m&1,blight:m&2},flaskFrame(ms),150,220,[610,259])
  eq(calls[0][1].id,13+flaskPoses[flaskFrame(ms)],"action atlas offset")
  return JSON.stringify(calls)
 }
 for(let m=0;m<4;m++){
  const cells=flaskStarts.map(at=>art(at,m))
  eq(new Set(cells).size,24,'distinct frames')
  cells.forEach((cell,j)=>eq(cell===art((flaskStarts[j+1]??flaskMs)-1,m),true,'frame hold'))
 }
 eq(new Set([0,1,2,3].map(m=>art(1950,m))).size,4,'four reactions')
 return {checks,casts}
}
