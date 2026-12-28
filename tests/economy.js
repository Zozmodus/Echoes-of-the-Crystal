()=>{
 let checks=0
 function eq(a,v,label){checks++;if(a!==v)throw Error(label+' got '+a+' expected '+v)}
 const init=(zone,gold)=>{mode='world';s={...fresh(),started:true,zone,gold};sel=1}
 shop=save=tone=()=>{}
 for(let z=0;z<4;z++)for(const k of [2,3])for(let j=0;j<3;j++){
  const cost=[15,35,55][j]-(k===3?5:0)
  init(z,cost-1)
  eq(shopBalance(cost),'Need 1 more gold','shortfall')
  const n=s.bag[j]
  buyItem(k,j)
  eq(s.bag[j],n,'insufficient funds')
  s.gold=cost
  eq(shopBalance(cost),'0 gold left','exact change')
  buyItem(k,j)
  const valid=k===2||z===3
  eq(s.gold,valid?0:cost,'item price')
  eq(s.bag[j],n+Number(valid),'stock')
 }
 for(let z=0;z<4;z++)for(const k of [0,1])for(let n=1;n<=3;n++)for(let i=0;i<5;i++){
  const cost=[0,55,155,320][n]
  init(z,cost);sel=i
  const valid=n<=[1,2,2,3][z]&&!(z===1&&k===0||z===2&&k===1)
  buyGear(k,n)
  eq(s.gold,valid?0:cost,'gear price')
  eq(s.equipment[i][k],valid?n:0,'equip')
  if(valid){
   s.gold=500
   buyGear(k,n)
   eq(s.gold,500,'duplicate purchase')
   eq(ownedRanks(i,k).includes(n),true,'ownership')
  }
 }
 init(0,300)
 const snapshot=JSON.stringify(s)
 for(const j of [-1,3,1.5,NaN,'0',null])buyItem(2,j)
 buyItem(0,0);buyItem(3,1)
 mode='fight';buyGear(1,1);buyItem(2,0)
 eq(JSON.stringify(s),snapshot,'invalid purchases')
 b={hp:names.map((_,j)=>cap(j)),rest:0}
 for(let i=0;i<5;i++){
  const full=cap(i)
  for(const hp of [0,1,full-7,full]){
   b.hp[i]=hp
   for(let n=0;n<3;n++){
    const expected=n===2?(hp?0:50):hp?Math.min(full-hp,[60,120][n]):0
    eq(itemGain(n,i),expected,'effective healing')
    eq(itemOK(n,i),expected>0,'target validity')
    eq(itemPreview(n,i).includes('+'+expected+' HP'),expected>0,'preview')
   }
  }
 }
 return {checks}
}
