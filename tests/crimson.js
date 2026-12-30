()=>{
 const assert=(test,reason)=>{if(!test)throw Error(reason)}
 const sample=tick=>crimsonBeat((tick+.1)*1000/60)
 const sequence=Array.from({length:249},(_,tick)=>sample(tick).pose)
 assert(sequence.filter((n,i)=>!i||n!==sequence[i-1]).join()===Array.from({length:20},(_,i)=>i).join(),'missing or repeated axe action')
 assert(sequence[69]===7&&sequence[191]===15,'contact timing')
 assert(sequence.slice(94,154).every(n=>n===9),'guard interruption')
 assert(sample(600).pose===19,'final hold')
 const draws=[]
 crimsonSheet={};dutySheet={}
 const g={save(){},restore(){},translate(){},fillRect(){},drawImage(...args){if(args[0]===crimsonSheet)draws.push(args)}}
 snowPass=dutySprite=oldGuard=dutyBurst=()=>{}
 beast.push([],[],[],[])
 for(let i=0;i<20;i++){
  dutyArt(g,'duel',0,(sequence.indexOf(i)+.1)*1000/60)
  const d=draws[i]
  assert(draws.length===i+1&&d[1]===i%5*320&&d[2]===Math.floor(i/5)*180&&d[3]===320&&d[4]===180,'whole cel '+i)
 }
 dutyArt(g,'duel',12)
 assert(draws.at(-1)[1]===1280&&draws.at(-1)[2]===180,'reduced motion block')
 return {poses:20}
}
