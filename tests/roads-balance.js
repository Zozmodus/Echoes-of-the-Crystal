// Party commands and rewards come from the journey runner. No player telemetry.
makeJourney=>args=>{
 const q=makeJourney(args),{meter,check}=args
 let strongest,stats
 const end=meter.end
 meter.end=function(win){
  const r=stats.get(b.ids.join(''))
  r[b.r>4?'long':'round'+b.r]++
  if(!this.t.attacks)r.unopposed++
  r.charged+=Number(b.rage>0)
  r.hungry+=Number(b.hunger>=10)
  r.forms+=Number(b.chain.length>=2)
  end.call(this,win)
 }
 function recover(move,ready,hp,weak,live){
  if(strongest)aim(live.reduce((x,y)=>x.hp>=y.hp?x:y).index)
  return q.recover(move,ready,hp,weak,live)
 }
 async function run(){
  const out=[]
  async function sample(test,plan,pack,options){
   strongest=plan==='strong'
   stats=new Map(pack.map(k=>[k,{round1:0,round2:0,round3:0,round4:0,long:0,unopposed:0,charged:0,hungry:0,forms:0}]))
   await q.batch(test,plan,pack,{n:32,stock:'000',...options})
   for(const r of q.rows.splice(0)){
    const z=stats.get(r.foe.slice(1))
    check(z.round1+z.round2+z.round3+z.round4+z.long===r.trials,'Round totals')
    out.push({...r,...z})
   }
  }
  for(const [foes,levels] of [[['0','00','000','1','01','10'],[1,2]],[['3','31','33','5','51','53'],[3,5]],[['6','61','7','71','73','76'],[5,6,8]]]){
   for(const foe of foes)for(const lv of levels)for(const plan of ['team','strong','basic','random','mixed','brass']){
    await sample('group',plan,[foe],{lv,rank:Number(plan==='brass'),build:plan==='mixed'?'22222':'00010',play:['basic','random'].includes(plan)?plan:'team'})
   }
  }
  const routes={story:['2','4','8'],skip:['000','2','33','4','61','73','8'],standard:['000','10','2','33','4','53','61','73','8','9'],
   revised:['000','10','2','31','4','53','61','71','8','9'],extra:['0','00','000','1','10','2','3','31','33','4','5','51','53','6','61','7','71','73','8','9']}
  for(const [plan,pack] of Object.entries(routes))for(const play of ['team','noItems','random','basic','casual','power'])
   for(const build of ['00010','22222'])await sample('road',plan,pack,{play,build,stock:'411'})
  return out
 }
 return {...q,recover,run}
}
