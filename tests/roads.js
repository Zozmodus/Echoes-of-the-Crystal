()=>{
 const pick=Math.random
 let checks=0
 function verify(zone,lv,counts,x=0,y=0){
  s={...fresh(),zone,x,y,xp:thresholds[lv-1]}
  const seen={}
  for(let j=0;j<100;j++){
   Math.random=()=>j/100
   const pack=randomPack().join('')
   seen[pack]=(seen[pack]||0)+1
   checks++
  }
  if(JSON.stringify(seen)!==JSON.stringify(counts))throw Error('Encounter drift '+JSON.stringify(seen))
 }
 try{
  verify(5,2,{3:35,33:35,5:30})
  verify(5,3,{3:25,31:10,33:35,5:15,51:15})
  verify(6,6,{6:33,7:33,71:17,73:17})
  verify(4,1,{0:60,'00':24,1:16},5,15)
  verify(4,2,{1:55,'01':25,'000':20},12,15)
  verify(4,3,{3:60,10:40},12,9)
  verify(4,5,{5:42,61:32,31:26},21,9)
  verify(4,6,{6:45,7:55},24,6)
 }finally{Math.random=pick}
 return {checks}
}
