// Paired seeds across three levels, supports, weapon ranks and Lily paths.
makeJourney=>args=>{
 const q=makeJourney(args)
 let policy,casts=0,peak=0
 const outcomes=[0,0,0,0],settle=rouletteSettle
 rouletteSettle=a=>{outcomes[a.hits]++;settle(a)}
 function recover(move,ready,...rest){
  if(policy==='roulette'&&b.i===1&&ready(3)&&available('move',1,3)){
   casts++;peak=Math.max(peak,chance());return move(3)
  }
  return q.recover(move,ready,...rest)
 }
 async function run(){
  for(const [lv,foe] of [[5,'4'],[5,'8'],[7,'8'],[7,'9'],[10,'9'],[10,'99']]){
   for(const rank of [0,3])for(const build of ['00010','01010','02010'])for(const ally of ['01234','04231']){
    for(policy of ['original','roulette']){
     await q.batch('roulette',policy,[foe],{lv,rank,build,ally,n:32,stock:'000'})
    }
   }
  }
  for(const plan of ['original','roulette']){
   const rows=q.rows.filter(r=>r.plan===plan)
   const total=k=>args.sum(rows.map(r=>r[k]))
   console.log(plan,{trials:total('trials'),wins:total('wins'),rounds:total('rounds'),kos:total('kos'),lily:total('lily')})
  }
  args.check(casts>0&&args.sum(outcomes)===casts,'outcome count')
  console.log({casts,outcomes,peak})
  return q.rows
 }
 return {...q,recover,run}
}
