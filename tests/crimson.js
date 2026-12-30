()=>{
 const assert=(test,reason)=>{if(!test)throw Error(reason)}
 const sample=tick=>crimsonBeat((tick+.1)*1000/60)
 const sequence=Array.from({length:249},(_,tick)=>sample(tick).pose)
 assert(sequence.filter((n,i)=>!i||n!==sequence[i-1]).join()===Array.from({length:20},(_,i)=>i).join(),'missing or repeated axe action')
 assert(sequence[69]===7&&sequence[191]===15,'contact timing')
 assert(sequence.slice(94,154).every(n=>n===9),'guard interruption')
 assert(sample(600).pose===19,'final hold')
 const draws=[]
 crimsonSheet={};dutySheet={};guardSheet={}
 const g={scale(){},save(){},restore(){},translate(){},fillRect(){},drawImage(...args){if(args[0]===crimsonSheet)draws.push(args)}}
 snowPass=dutySprite=dutyBurst=()=>{}
 beast.push([],[],[],[])
 for(let i=0;i<20;i++){
  dutyArt(g,'duel',0,(sequence.indexOf(i)+.1)*1000/60)
  const d=draws[i]
  assert(draws.length===i+1&&d[1]===i%5*320&&d[2]===Math.floor(i/5)*180&&d[3]===320&&d[4]===180,'whole cel '+i)
 }
 dutyArt(g,'duel',12)
 assert(draws.at(-1)[1]===1280&&draws.at(-1)[2]===540,'reduced motion block')
 const held=[]
 g.drawImage=(sheet,...args)=>{if(sheet===guardSheet)held.push(args)}
 for(let t=0;t<=360;t++)dutyArt(g,'duel',0,(t+.1)*1000/60)
 const guard=held.map(([x,y,w,h])=>{
  assert(w===320&&h===180&&x%320===0&&y%180===0,'uncut guard')
  return x/320+6*y/180
 })
 assert(guard.length===361&&guard.filter((v,i)=>!i||v!==guard[i-1]).join()===Array.from({length:24},(_,i)=>i).join(),'shield sequence')
 assert(guard[guardContact]===14&&guard[guardBash]===20,'block then bash')
 dutyArt(g,'duel',12)
 assert(held.at(-1).join()===held[guardContact].join(),'accessible brace')
 for(const art of ['part','rest'])dutyArt(g,art,12)
 assert(held.length===364,'farewell and conversation')
 return {axePoses:20,guardPoses:24}
}
