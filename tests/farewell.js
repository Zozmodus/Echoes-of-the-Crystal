()=>{
 const ok=(v,msg)=>{if(!v)throw Error(msg)}
 const sequence=dutyScenes[3].slice(9,15)
 ok(sequence.map(x=>x[2]).join()==='salute,depart,supper,returnShield,silence,missing','manual sequence')
 const scenes=sequence.filter(x=>x[2]!=='supper')
 let count=0
 for(const [,words,art] of scenes){
  const clip=dutyFilms[art]
  ok(clip.movie===farewellFilm&&clip.start===count,'missing scene '+art)
  ok(duetFrame(null,clip)===clip.still&&clip.still>=count&&clip.still<clip.end,'still '+art)
  ok(duetFrame(-1,clip)===count&&duetFrame(99999,clip)===clip.end-1,'bounds '+art)
  for(let i=0;i<clip.end-clip.start;i++)ok(duetFrame((i+.25)*1000/24,clip)===count++,'timing '+art)
 }
 ok(count===528&&scenes[4][1].includes('The Guild confirmed the disappearance.'),'timeline or dialogue')
 ok(duetFrame(1750,dutyFilms.returnShield)===232,'shield contact')
 ok(duetFrame(1750-1e-10,dutyFilms.returnShield)===232&&duetFrame(1749.99,dutyFilms.returnShield)===231,'contact rounding')
 return {frames:count,pages:scenes.length}
}
