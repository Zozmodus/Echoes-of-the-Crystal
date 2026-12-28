// One hero at a time against a fixed party. All hooks live in the study VM.
makeJourney=>args=>{
 const q=makeJourney(args),{meter,check}=args
 let row,hero
 const heal=meter.heal,shield=meter.shield
 const owner=(fn,i)=>function(...a){
  const prev=owner.id;owner.id=i
  try{return fn(...a)}finally{owner.id=prev}
 }
 serveLunch=owner(serveLunch,2)
 lilyResult=owner(lilyResult,1)
 applyApe=owner(applyApe,4)
 meter.heal=function(j,v){
  const pre=this.t.healed
  heal.call(this,j,v)
  if(owner.id===hero)row.directHeal+=this.t.healed-pre
 }
 meter.shield=function(j,v){
  const pre=this.t.shield
  shield.call(this,j,v)
  if(owner.id===hero)row.directShield+=this.t.shield-pre
 }
 function recover(...a){
  if(b.i===hero){
   row.turns++
   if(hero===2&&b.rest)row.rested++
   if(hero===2&&b.hunger>=10)row.hungry++
   if(hero===1&&b.rage>=15)row.furious++
  }
  return q.recover(...a)
 }
 async function run(){
  const out=[]
  for(hero=0;hero<5;hero++)for(const path of [0,1,2])for(const lv of [1,3,5,7,10]){
   const build=Array.from('00010');build[hero]=path
   const variants=path&&lv>=7&&hero===2?['prior','high','wake','both']:path===1&&lv===10&&hero===1?['prior','rage']:['prior']
   for(const plan of variants)for(const play of ['team','power'])for(const rank of [0,1]){
    for(const foe of lv>=7?['8','9']:[{1:'000',3:'2',5:'4'}[lv]]){
     pathPlan=plan
     row={hero,branch:path,turns:0,rested:0,hungry:0,furious:0,directHeal:0,directShield:0}
     await q.batch('paths',plan,[foe],{lv,build:build.join(''),rank,play,n:32,stock:'000'})
     const r=q.rows.pop()
     check(r.trials&&row.turns,'empty study')
     out.push({...r,...row,damageByHero:r[['wolf','lily','keanu','ermagerd','suspense'][hero]]})
    }
   }
  }
  return out
 }
 return {...q,recover,run}
}
