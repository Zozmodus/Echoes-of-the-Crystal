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
 for(const art of ['part','rest'])dutyArt(g,art,12)
 check(draws.length===48,'farewell and conversation')
 let still
 duetImage=i=>{still=i;return {}}
 dutyArt(g,'duel',12)
 check(still===115,'Ravager memory must use the contact pose')
 return {frames:228,axePoses:20,guardPoses:24}
}
