()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 let n=0
 for(const [,words,art] of dutyScenes[4].slice(0,5)){
  const clip=dutyFilms[art]
  check(clip.movie===passageFilm&&clip.start===n,'start '+art)
  check(duetFrame(null,clip)===clip.still&&clip.still>=n&&clip.still<clip.end,'still '+art)
  for(let i=0;i<clip.end-clip.start;i++)check(duetFrame((i+.5)*1000/24,clip)===n++,'timing '+art)
  check(duetFrame(50000,clip)===n-1,'end '+art)
 }
 check(n===528&&dutyScenes[4][5][2]==='passBrief','missing briefing')
 check(dutyFilms.recallShield.still===381,'memory still')
 for(const poses of passagePoses){
  check(poses.length===16,'pose count')
  for(const [x,y,w,h] of poses)check(x>=0&&y>=200&&w>0&&w<=128&&h>0&&h<=88&&x+w<=1024&&y+h<=736,'cel bounds')
 }
 return {frames:n,poses:48,beats:5}
}
