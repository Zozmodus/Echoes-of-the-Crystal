// Paired quest-ownership trials in the actual engine. No player saves or rendering.
const fs=require('node:fs'),vm=require('node:vm'),{environment}=require('./engine.cjs')
const src=fs.readFileSync(__dirname+'/../index.html','utf8').split('<script>')[1].split('</script>')[0]
async function trials(samples){
 render=save=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 const slots=[7,4,4,4,5],casts=slots.map(()=>0),results={},cells={}
 let trial,checks=0,battles=0
 function check(ok,label){checks++;if(!ok)throw Error(label+' '+JSON.stringify(trial))}
 async function turn(){
  if(mustRelease())return releaseArc(0)
  const i=b.i,ready=k=>available('move',i,k)&&!cooldownLeft(i,k)
  const down=b.hp.indexOf(0),low=b.hp.some((v,j)=>v&&v<.55*cap(j))
  const cast=async(target)=>{
   casts[i]++
   await act(slots[i])
   if(target!==undefined){check(b.picking,'target');await act(slots[i],target)}
  }
  if(trial.simple&&b.r%2===0)return common(0)
  if(ready(slots[i])){
   if(i===4&&down>=0)return cast(down)
   if(i===3&&b.dot.some(Boolean)&&arcNow()>=4)return cast()
   if(i===2&&b.hunger>=10)return cast()
   if(i===1&&[0,2,3].includes(b.lastDance))return cast()
   if(i===0&&b.hp[0]>.45*cap(0)){
    const j=b.hp.findIndex((h,n)=>n&&h&&h<.6*cap(n)&&(hpAtRisk(n)>0||b.r===1))
    if(j>0)return cast(j)
   }
  }
  if(trial.simple)return ready(0)?act(0):common(0)
  const k=[[1,2,0],[3,2,0],[3,2,0],[0,2,1],low?[4,0,3,1]:[1,3]][i].find(ready)
  return k===undefined?common(0):act(k)
 }
 for(const lv of [5,6,7,8,10])for(const enemy of [6,8,9])for(const branch of [0,1])for(const gear of [0,2])for(const [stress,simple] of [[false,false],[true,false],[false,true]])for(let seed=1;seed<=samples;seed++){
  let baseline
  for(let mask=0;mask<32;mask++){
   trial={lv,enemy,branch,gear,stress,simple,seed,mask}
   let rng=seed*7919
   Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
   const owned=i=>Boolean(mask&(1<<i))
   s={...fresh(),started:true,xp:thresholds[lv-1],storyPace:!!(seed%2),personal:[5,5,6,6,7].map((stage,i)=>owned(i)?stage:0)}
   s.talent=names.map(()=>Array.from({length:lv},(_,j)=>j*2+branch))
   s.equipment=names.map(()=>[gear,gear])
   slots.forEach((k,i)=>{if(owned(i))grantTechnique(s,i)})
   check(!reconcileSkills(s).length&&s.talent.every(row=>row.length===lv),'skill path')
   spawn(4,22,7);roam();startWild(teams[enemy])
   // Separate rescue fixtures from unmodified encounters.
   if(stress){
    b.hp[1]=0;b.sh[1]=0;b.hp[2]=Math.ceil(.35*cap(2));b.sh[2]=0
    b.i=beginRound()
   }
   slots.forEach((k,i)=>check(available('move',i,k)===(owned(i)&&lv>=7),'level/ownership'))
   let actions=0
   while(mode==='fight'&&actions++<190){
    const before=[b.i,b.r].join()
    await turn()
    check(mode!=='fight'||!busy&&!b.picking&&before!==[b.i,b.r].join(),'stalled '+[b.i,b.cmd,b.picking,b.r])
    check(b.hp.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=cap(i)),'HP')
    check([b.resolve,b.rage,b.hunger,b.instability,b.harmony].every(v=>v>=0&&v<=20),'resource')
   }
   check(['win','loss'].includes(mode),'timeout')
   const signature=[mode,b.r,actions,...b.hp,rng].join()
   if(!mask)baseline=signature
   if(lv<7)check(signature===baseline,'early advantage')
   const group=(stress?'rescue-':simple?'simple-':'')+(mask===0?'none':mask===31?'all':'partial')
   for(const [table,key] of [[results,[lv,enemy,group].join('/')],[cells,[branch,gear,group].join('/')]]){
    const row=table[key]??={n:0,wins:0,turns:0,rounds:0,standing:0}
    row.n++;row.wins+=+(mode==='win');row.turns+=actions;row.rounds+=b.r;row.standing+=b.hp.filter(Boolean).length
   }
   battles++
  }
 }
 check(casts.every(Boolean),'untested move '+casts)
 // Isolate story flags from travel and verify that quest ownership is optional.
 const paths=[]
 for(const storyPace of [false,true])for(const branch of [0,1,null])for(const gear of [0,2]){
  trial={storyPace,branch,gear,simple:false}
  let rng=7919
  Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
  s={...fresh(),started:true,xp:thresholds[4],storyPace}
  s.equipment=names.map(()=>[gear,gear])
  spawn(4,22,7);roam()
  const route=[]
  for(const enemy of [2,4,5,9,8]){
   s.talent=names.map(()=>branch===null?[]:Array.from({length:level()},(_,j)=>2*j+branch))
   check(!reconcileSkills(s).length,'story build')
   if(enemy===5||enemy===9)startWild(teams[enemy],'seal')
   else battle([2,4,8].indexOf(enemy))
   const lv=level()
   for(let n=0;mode==='fight'&&n<190;n++)await turn()
   check(['win','loss'].includes(mode),'story timeout')
   route.push([enemy,lv,mode])
   if(mode==='loss')break
   backFromBattle()
  }
  const clear=s.chapter===3&&s.badges.length===2
  check(!slots.some((k,i)=>personalLearned(i)),'unearned ability')
  if(branch!==null)check(clear,'optional path '+JSON.stringify(route))
  paths.push({storyPace,branch,gear,route,clear})
 }
 return {battles,checks,casts,results,cells,paths}
}
vm.runInNewContext(src+'\n;('+trials+')('+(process.argv.includes('--smoke')?1:4)+')',environment()).then(r=>console.log(JSON.stringify(r)))
