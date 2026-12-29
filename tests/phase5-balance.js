// Each policy uses the same opponent, assignment, build, gear and combat seeds.
makeJourney=>args=>{
 const q=makeJourney(args),{check}=args
 let plan,injured,unspent,counts
 function configure(){
  q.configure()
  if(unspent)s.talent=names.map(()=>[])
 }
 function start(t){
  q.start(t)
  if(injured>=0){
   b.hp[injured]=Math.ceil(cap(injured)*.15)
   b.sh[injured]=0
   t.shield=args.sum(b.sh)
  }
 }
 function recover(move,ready,hp,weak,live){
  const i=b.i,k=advancedMoves[i].slot
  const eligible=available('move',i,k)&&ready(k)&&!mustRelease()
  const use=()=>{counts[i]++;return move(k)}
  if(eligible&&plan!=='original'){
   if(i===4&&(plan!=='backup'||!ready(0))&&b.harmony<20&&(plan==='frequent'||hp[weak]<.50))return use()
   if(!['rescue','backup'].includes(plan)){
    if(i===0&&b.resolve>=5&&b.resolve<20&&(plan==='frequent'||b.sh[0]>=20&&b.resolve>=15))return use()
    if(i===1&&(plan==='frequent'||chance()>=65))return use()
    if(i===2&&(plan==='frequent'||b.hunger>=10&&b.hunger<=13&&hp[weak]>=.5))return use()
    if(i===3&&(plan==='frequent'||b.dot.every(x=>x>0)))return use()
   }
  }
  return q.recover(move,ready,hp,weak,live)
 }
 async function run(){
  const output=[]
  for(const [lv,foe,target] of [[4,'4'],[5,'4'],[5,'8'],[7,'9'],[10,'9'],[10,'99'],...[0,1,2,3,4].flatMap(j=>[[5,'9',j],[5,'99',j]])]){
   injured=target??-1
   const stress=injured>=0
   for(const build of ['none','00000','11111','22222']){
    unspent=build==='none'
    for(plan of stress?['original','rescue','backup']:['original','timed','frequent']){
     counts=[0,0,0,0,0]
     for(const rank of [0,1,3])for(const ally of ['01234','24130']){
      await q.batch('phase5',plan,[foe],{lv,rank,ally,build:unspent?'00000':build,n:8,stock:'000'})
     }
     const rows=q.rows.splice(0),r={lv,foe:'e'+foe,injured,build:'b'+build,plan}
     for(const key of ['trials','wins','rounds','actions','kos','damage','absorbed','healed','excessHeal','sleeps','releases','primal','endHP'])r[key]=args.sum(rows.map(row=>row[key]))
     names.forEach((name,i)=>r[name+'Casts']=counts[i])
     if(lv<5)check(!args.sum(counts),'early unlock')
     output.push(r)
    }
   }
  }
  for(const name of names)check(output.some(r=>r[name+'Casts']>0),'no casts for '+name)
  return output
 }
 return {...q,configure,start,recover,run}
}
