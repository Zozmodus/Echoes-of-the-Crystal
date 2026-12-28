// The live benchmark uses the player formulas and actual journey settlement.
makeJourney=>args=>{
 const q=makeJourney(args),{check}=args
 const out=[],base='00010'
 let turns,step
 args.meter.stage=j=>{step=j}
 function recover(...a){turns[step][b.i]++;return q.recover(...a)}
 async function sample(test,plan,foes,options){
  turns=foes.map(()=>[0,0,0,0,0]);step=-1
  await q.batch(test,plan,foes,options)
  for(const r of q.rows.splice(0)){
   const counts=turns[r.step-1]
   check(counts.reduce((a,b)=>a+b,0)===r.actions,'Turn ledger')
   out.push({...r,...Object.fromEntries(counts.map((x,i)=>['turns'+i,x]))})
  }
 }
 async function run(){
  for(let i=0;i<5;i++)for(const lv of [1,3,5,7,10])for(const rank of [0,1,2,3])for(let id=0;id<6;id++){
   const party=[0,1,2,3,4],other=party.indexOf(id)
   if(other>=0)party[other]=i
   party[i]=id
   for(const path of [0,1,2]){
    const build=base.split('');build[i]=path
    const foe=({1:'000',3:'2',5:'4',7:'8',10:'9'})[lv]
    await sample('grid','hero'+i+'path'+path,[foe],{lv,rank,ally:party.join(''),build:build.join(''),n:8,stock:'000'})
   }
  }
  const all=['000','10','2','31','4','53','61','71','8','9']
  for(const [plan,play,build,pack] of [
   ['casual','casual',base,all],['attack','power','10001',all],['guard','early','01110',all],
   ['explore','team',base,['0','00','000','1','10','2','3','31','33','4','5','51','53','6','61','7','71','73','8','9']],
   ['minimal','team',base,['2','4','8']],['maximum','team',base,all],
   ['hybrid','random','22222',all],['conserve','noItems',base,all],['reference','team',base,all]
  ])await sample('road',plan,pack,{lv:plan==='maximum'?10:1,rank:plan==='maximum'?3:0,build,play,n:48,stock:plan==='minimal'?'000':'411'})
  return out
 }
 return {...q,recover,run}
}
