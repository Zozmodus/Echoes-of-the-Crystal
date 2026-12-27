()=>{
 let valid=0,totals=[],fail=0
 for(let lv=1;lv<=10;lv++){
  let count=0
  function walk(row,t){
   if(t===lv){count++;return}
   count++
   for(let extra of [[t*2],[t*2+1],[t*2,t*2+1]]){
    let next=[...row,...extra]
    if(spentSP(next)>spBudget[lv])continue
    if(!validBuild(next,lv))fail++
    if(t===9&&next.includes(18)&&next.includes(19))fail++
    for(let k of next)if(!validBuild(afterRefund(next,k),lv))fail++
    walk(next,t+1)
   }
  }
  walk([],0);totals.push(count);valid+=count
 }
 if(fail||valid!==38246||totals[9]!==25820)throw Error(JSON.stringify({valid,totals,fail}))
 return {valid,totals,fail}
}
