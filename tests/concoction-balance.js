// Same encounters and seeds for each casting strategy. Always release at 20.
makeJourney=>args=>{
 const q=makeJourney(args)
 let policy
 const casts={both:0,any:0,always:0},boosted={...casts}
 function recover(move,ready,hp,weak,live){
  if(policy!=='original'&&b.i===3&&!mustRelease()&&available('move',3,3)&&ready(3)&&
     (policy==='always'||(policy==='both'?b.dot.every(Boolean):b.dot.some(Boolean)))){
   casts[policy]++
   if(b.dot.some(Boolean))boosted[policy]++
   return move(3)
  }
  return q.recover(move,ready,hp,weak,live)
 }
 async function run(){
  for(const [lv,foe] of [[5,'4'],[5,'8'],[7,'8'],[7,'9'],[10,'9'],[10,'99']]){
   for(const rank of [0,3])for(const build of ['00000','00010','00020'])for(const ally of ['01234','01243']){
    for(policy of ['original','both','any','always']){
     await q.batch('concoction',policy,[foe],{lv,rank,build,ally,n:32,stock:'000'})
    }
   }
  }
  for(const plan of ['original','both','any','always']){
   const rows=q.rows.filter(r=>r.plan===plan)
   const total=k=>args.sum(rows.map(r=>r[k]))
   console.log(plan,JSON.stringify({trials:total('trials'),wins:total('wins'),rounds:total('rounds'),kos:total('kos'),damage:total('ermagerd'),releases:total('releases')}))
  }
  if(!args.quick)args.check(casts.any>0&&casts.any===boosted.any&&casts.both>0&&casts.always>0,'concoction strategies')
  console.log({casts,boosted})
  return q.rows
 }
 return {...q,recover,run}
}
