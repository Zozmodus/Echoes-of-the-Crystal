()=>{
 const check=(condition,msg)=>{if(!condition)throw Error(msg)}
 const budget=[0,2,3,4,6,8,10,13,16,19,24]
 const xp=[0,54,150,285,440,620,820,1040,1290,1570]
 let cases=0,forecasts=0,equipment=0,nodes=0
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 check(same(spBudget,budget)&&same(thresholds,xp),'Level thresholds or SP changed')
 for(let lv=1;lv<=10;lv++){
  check(journeyLevel({xp:xp[lv-1]})===lv,'Level threshold')
  if(lv>1)check(journeyLevel({xp:xp[lv-1]-1})===lv-1,'Early level')
 }
 for(const lv of [1,3,5,7,10]){
  for(const path of ['empty','left','right','mixed']){
   s={...fresh(),started:true,xp:xp[lv-1]}
   s.talent=names.map((_,i)=>path==='empty'?[]:Array.from({length:lv},(_,t)=>
    2*t+(path==='mixed'?(i+t)%2:Number(path==='right'))))
   s.sp.fill(999)
   s.unread=names.map(()=>1048575)
   const before=JSON.stringify(s.talent)
   const imported=prepareJourney(JSON.parse(atob(btoa(JSON.stringify(s)))))
   s=imported.q
   check(!imported.reset.length&&before===JSON.stringify(s.talent),'Migration lost skills')
   check(s.unread.every(n=>n===tierMask(lv)),'Unread mask')
   sel=0;spawn();roam()
   for(let i=0;i<5;i++){
    const id=names[i]+' '+lv+' '+path
    check(s.sp[i]===budget[lv]-spentSP(s.talent[i]),id+' SP')
    check(visibleMoves(i).length===[lv>=5?4:3,lv>=5?4:3,lv>=5?4:3,lv>=5?4:3,lv>=5?5:4][i],id+' permanent moves')
    const snapshot=JSON.stringify(s)
    for(const r of [0,10,20]){
     const data=forecastValues(i,s.talent,lv,r)
     check(Object.values(data.groups).every(g=>Object.values(g).every(Number.isFinite)),id+' numeric forecast')
     check(mode==='world'&&!simulated&&!previewTalents&&JSON.stringify(s)===snapshot,id+' leaked state')
     forecasts++
    }
    for(let rank=0;rank<=3;rank++){
     s.equipment[i]=[rank,rank]
     for(let support=0;support<6;support++){
      const stats=supportValues(i,support)
      check(stats.every(Number.isFinite)&&stats[0]>0,id+' support')
      check(stats[0]===hpBase[i]+13*(lv-1)+22*rank+(support===0?28:0)+2*stats[2],id+' HP')
      equipment++
     }
    }
    s.equipment[i]=[0,0];cases++
   }
  }
 }
 for(let i=0;i<5;i++){
  check(ways[i].length===20&&new Set(ways[i]).size===20,'Missing or duplicate names')
  for(let k=0;k<20;k++){
   const label=names[i]+' '+ways[i][k]
   check(explanation(i,k)?.trim()&&skillHints[i][k]?.trim(),label+' text')
   check(priceNode(k)===[1,1,1,2,2,2,3,3,3,4][k>>1],label+' cost')
   const a=names.map(()=>[]),z=names.map(()=>[])
   a[i]=Array.from({length:k>>1},(_,t)=>2*t+k%2)
   z[i]=[...a[i],k]
   check(validBuild(z[i],10)&&!validBuild([...z[i],k],10),label+' purchase')
   check(!validBuild(z[i],k>>1),label+' level gate')
   if(k>=2)check(!validBuild([k],10),label+' missing prerequisites')
   check([0,10,15,20].some(r=>!same(forecastValues(i,a,10,r),forecastValues(i,z,10,r))),label+' no visible effect')
   nodes++
  }
 }
 check(cases===100&&forecasts===300&&nodes===100&&equipment===2400,'coverage')
 return {cases,forecasts,nodes,equipment}
}
