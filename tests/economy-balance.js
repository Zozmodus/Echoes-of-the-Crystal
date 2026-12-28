// Replay the game's purchases, drops, skill commands, quest and reward accounting.
makeJourney=>args=>{
 const q=makeJourney(args),{meter,check,sum}=args,rows=[]
 const base=costs.slice(),gearBuy=buyGear,itemBuy=buyItem,finishMeter=meter.end
 let scheme,table,row,state,open,spent
 meter.quote=(rank,n)=>costs[n]-(scheme==='credit'?Math.floor(costs[rank]/2):0)
 buyGear=(k,n)=>{
  const list=costs[n],expected=meter.quote(s.equipment[sel][k],n)
  costs[n]=expected
  try{gearBuy(k,n)}finally{costs[n]=list}
 }
 buyItem=(k,j)=>{
  const before=s.bag[j]
  itemBuy(k,j)
  check(s.bag[j]===before+1,'Supply purchase')
  row['buy'+j]++
 }
 meter.stage=j=>{row=table[j]}
 function start(t){
  q.start(t)
  open=b.stock.slice()
  const gear=s.equipment.flat()
  for(let n=1;n<=3;n++)row['tier'+n]+=gear.filter(x=>x===n).length
  if(state==='down'||state==='locked'){
   b.hp=b.hp.map((v,i)=>state==='down'&&(i===2||i===4)?0:Math.ceil(v*.21))
   b.sh.fill(0);t.shield=0
   if(state==='locked')b.cooldowns[2][1]=b.cooldowns[4][0]=1
   b.i=beginRound()
  }
 }
 meter.end=function(win){
  spent=open.map((n,j)=>n-b.stock[j])
  finishMeter.call(this,win)
 }
 function settle(t){
  q.settle(t)
  check(sum(spent)===t.items,'Spend reconciliation')
  for(let j=0;j<3;j++){
   row['use'+j]+=spent[j]
   row['drop'+j]+=t.wins?s.bag[j]-open[j]+spent[j]:0
  }
 }
 async function run(){
  const route=['000','10','2','31','4','53','61','71','8','9']
  async function sample(test,plan,foes,options){
   state=options.state
   table=foes.map(()=>({scheme,tier1:0,tier2:0,tier3:0,buy0:0,buy1:0,buy2:0,use0:0,use1:0,use2:0,drop0:0,drop1:0,drop2:0}))
   await q.batch(test,plan,foes,{n:32,...options})
   for(const r of q.rows.splice(0)){
    const a=table[r.step-1]
    check(a.drop0+a.drop1+a.drop2===r.drops,'Loot reconciliation')
    rows.push({...r,...a})
   }
  }
  for(scheme of ['current','lower','credit']){
   costs.splice(0,4,...(scheme==='lower'?[0,55,135,280]:base))
   for(const plan of ['starter','save','aggressive','defensive','balanced','focus','economical','casual','prepared','explorer'])
    for(const play of ['team','noWall','spend','late'])await sample('economy',plan,route,{play})
  }
  scheme='current'
  for(const state of ['down','locked'])for(const lv of [6,10])for(const stock of ['000','400','020','001','002','411'])
   await sample('emergency','rescue',['9'],{lv,state,stock,play:'team'})
  return rows
 }
 return {...q,start,settle,run}
}
