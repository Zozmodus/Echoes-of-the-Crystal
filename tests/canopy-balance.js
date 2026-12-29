// Same encounters and seeds for each casting strategy. Hold Primal Awakening priority.
makeJourney=>args=>{
 const q=makeJourney(args)
 let policy
 const casts={critical:0,injured:0,always:0},below75={...casts}
 function recover(move,ready,hp,weak,live){
  if(policy!=='original'&&b.i===4&&harmonyNow()<20&&available('move',4,4)&&ready(4)&&
     (policy==='always'||(policy==='critical'?hp[weak]<.30:hp[weak]<.75))){
   casts[policy]++
   if(hp[weak]<.75)below75[policy]++
   return move(4)
  }
  return q.recover(move,ready,hp,weak,live)
 }
 async function run(){
  for(const [lv,foe] of [[5,'4'],[5,'8'],[7,'8'],[7,'9'],[10,'9'],[10,'99']]){
   for(const rank of [0,3])for(const build of ['00000','00001','00002'])for(const ally of ['01234','01243']){
    for(policy of ['original','critical','injured','always']){
     await q.batch('canopy',policy,[foe],{lv,rank,build,ally,n:32,stock:'000'})
    }
   }
  }
  for(const plan of ['original','critical','injured','always']){
   const rows=q.rows.filter(r=>r.plan===plan)
   const total=k=>args.sum(rows.map(r=>r[k]))
   console.log(plan,JSON.stringify({trials:total('trials'),wins:total('wins'),rounds:total('rounds'),kos:total('kos'),awakenings:total('primal')}))
  }
  if(!args.quick)args.check(casts.injured>0&&casts.injured===below75.injured&&casts.critical>0&&casts.always>0,'canopy strategies')
  console.log({casts,below75})
  return q.rows
 }
 return {...q,recover,run}
}
