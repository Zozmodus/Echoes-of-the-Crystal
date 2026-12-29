// Paired seeds. Compare saving for finishers to spending 5 when a barrier is up.
makeJourney=>args=>{
 const q=makeJourney(args)
 let policy,casts=0
 function recover(move,ready,...rest){
  if(policy==='spend'&&b.i===0&&b.sh[0]>0&&b.resolve>=5&&b.resolve<20&&ready(6)&&available('move',0,6)){
   casts++
   return move(6)
  }
  return q.recover(move,ready,...rest)
 }
 async function run(){
  for(const [lv,foe] of [[5,'4'],[5,'8'],[7,'8'],[7,'9'],[10,'9'],[10,'99']]){
   for(const rank of [0,2])for(const build of ['00010','10010','20010']){
    for(policy of ['hold','spend','random5']){
     await q.batch('breaker',policy,[foe],{lv,rank,build,play:policy==='random5'?policy:'team',n:48,stock:'000'})
    }
   }
  }
  for(const plan of ['hold','spend','random5']){
   const rows=q.rows.filter(r=>r.plan===plan)
   const total=k=>args.sum(rows.map(r=>r[k]))
   console.log(plan,{trials:total('trials'),wins:total('wins'),rounds:total('rounds'),kos:total('kos')})
  }
  args.check(casts>0,'no Breaker opportunities')
  console.log('Deliberate casts',casts)
  return q.rows
 }
 return {...q,recover,run}
}
