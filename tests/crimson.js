()=>{
 const check=(test,message)=>{if(!test)throw Error(message)}
 // Keep a frame for every timestamp, even with dropped draws or manual replays.
 for(let i=0;i<228;i++)check(duetFrame((i+.25)*1000/24)===i,'duel frame '+i)
 check(duetFrame(-100)===0&&duetFrame(9500)===227&&duetFrame(60000)===227,'bounds')
 check(duetFrame(null)===115,'static block')
 const draws=[],g={scale(){},translate(){},restore(){},save(){},fillRect(){},drawImage(...args){draws.push(args)}}
 snowPass=()=>{}
 crimsonSheet={};guardSheet={}
 for(let i=0;i<20;i++)axeWolf(g,378,183,i)
 for(let i=0;i<24;i++)shieldBearer(g,i,280,219)
 for(let i=0;i<44;i++){
  const [sheet,x,y,w,h]=draws[i],k=i<20?i:i-20,cols=i<20?5:6
  check(sheet===(i<20?crimsonSheet:guardSheet)&&x===k%cols*320&&y===Math.floor(k/cols)*180&&w===320&&h===180,'whole pose '+i)
 }
 dutyArt(g,'rest',12)
 check(draws.length===46,'conversation')
 dutyArt(g,'duel',12)
 check(draws.at(-1)[0]===duetSheet&&draws.at(-1)[2]===576,'original combat block')
 let n=0
 for(const [,words,key] of dutyScenes[3].slice(2,9)){
  const clip=dutyFilms[key]
  check(clip.movie===gateFilm&&clip.start===n&&clip.still>=n&&clip.still<clip.end,'manual beat '+key)
  for(let i=0;i<clip.end-clip.start;i++)check(duetFrame((i+.2)*1000/24,clip)===n++,'timing '+key)
 }
 check(n===588&&duetFrame(null)===115,'gate timeline')
 return {frames:n,axePoses:20,guardPoses:24}
}
