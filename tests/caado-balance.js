// Same seeds and enemy sets for each strategy. Retain Field Lunch when needed.
makeJourney=>args=>{
 const q=makeJourney(args)
 let policy
 const casts={safe:0,window:0,always:0},boosted={...casts}
 function recover(move,ready,hp,weak,live){
  if(policy!=='original'&&b.i===2&&available('move',2,3)&&ready(3)&&!(ready(1)&&hp[weak]<.5)&&
     (policy==='always'||b.hunger<14&&(policy==='safe'||b.hunger>=10))){
   casts[policy]++
   if(b.hunger>=10)boosted[policy]++
   return move(3)
  }
  return q.recover(move,ready,hp,weak,live)
 }
 async function run(){
  for(const [lv,foe] of [[5,'4'],[5,'8'],[7,'8'],[7,'9'],[10,'9'],[10,'99']]){
   for(const rank of [0,3])for(const build of ['00010','00110','00210'])for(const ally of ['01234','01324']){
    for(policy of ['original','safe','window','always']){
     await q.batch('caado',policy,[foe],{lv,rank,build,ally,n:32,stock:'000'})
    }
   }
  }
  for(const plan of ['original','safe','window','always']){
   const rows=q.rows.filter(r=>r.plan===plan)
   const total=k=>args.sum(rows.map(r=>r[k]))
   console.log(plan,JSON.stringify({trials:total('trials'),wins:total('wins'),rounds:total('rounds'),kos:total('kos'),damage:total('keanu'),sleeps:total('sleeps')}))
  }
  if(!args.quick)args.check(casts.window>0&&casts.window===boosted.window&&casts.safe>0&&casts.always>0,'caado strategies')
  console.log({casts,boosted})
  return q.rows
 }
 return {...q,recover,run}
}
