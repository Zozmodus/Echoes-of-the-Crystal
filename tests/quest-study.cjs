// Run the shipping battle engine in isolation. No save files or rendering.
const fs=require('node:fs'),vm=require('node:vm')
const {environment}=require('./engine.cjs')
const source=fs.readFileSync(__dirname+'/../index.html','utf8').split('<script>')[1].split('</script>')[0]
async function study(samples){
 render=save=toast=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 const check=(v,m)=>{if(!v)throw Error(m)}
 const result=[]
 for(const storyPace of [false,true]){
  s={...fresh(),started:true,storyPace};reconcileSkills(s);spawn();roam()
  const route=[0,1,2,3,4,5,6,7],log=[]
  for(const n of route){
   startWild(teams[n]);finish(true)
   log.push([level(),s.xp,s.gold,Math.floor(s.gold/costs[2])])
   backFromBattle()
  }
  let extra=0
  while(level()<7&&extra<10){startWild(teams[6]);finish(true);backFromBattle();extra++}
  check(level()>=7,'route')
  const fromThreshold=[]
  for(const team of [6,7]){
   s={...fresh(),started:true,storyPace,xp:thresholds[4]};reconcileSkills(s);spawn();roam()
   let battles=0
   while(level()<7&&battles<10){startWild(teams[team]);finish(true);backFromBattle();battles++}
   check(level()>=7,'threshold')
   fromThreshold.push(battles)
  }
  result.push({storyPace,log,extra,fromThreshold})
 }
 const policies=['casual','aggressive','defensive','balanced','optimized']
 async function turn(style,t){
  if(mustRelease())return releaseArc(0)
  const i=b.i,weak=b.hp.some((h,j)=>h&&h<.55*cap(j))
  const threatened=predator()&&marked()===i
  const ready=k=>available('move',i,k)&&!cooldownLeft(i,k)
  if(style===0)return t%4===0&&ready(0)?act(0):common(0)
  if(style===2&&threatened&&b.hp[i]<.7*cap(i))return common(1)
  let order=[[2,0],[3,2,0],[3,2,0],[3,0,1],[]][i]
  if(style===2||style===3){
   if(i===0&&(style===2||aoe()||predator()))order=[1,2,0]
   if(i===4)order=weak?[0,3,1]:aoe()?[3,1]:[1]
   if(i===2&&weak&&ready(1)){
    const target=b.hp.map((h,j)=>({j,p:h/cap(j)})).filter(x=>x.j!==2&&x.p>0&&x.p<.55).sort((a,b)=>a.p-b.p)[0]
    if(target){await act(1);return act(1,target.j)}
   }
  }
  if(style===4)order=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],[3,0,1]][i]
  const k=order.find(ready)
  return k===undefined?common(0):act(k)
 }
 for(let lv=5;lv<=10;lv++){
  const wins=policies.map(()=>[0,0])
  for(let style=0;style<5;style++)for(let gear=0;gear<2;gear++)for(let branch=0;branch<2;branch++)for(let seed=1;seed<=samples;seed++){
   let rng=seed
   Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
   s={...fresh(),started:true,xp:thresholds[lv-1],personal:[4,0,0,0,0]}
   s.talent=names.map(()=>Array.from({length:lv},(_,j)=>2*j+branch))
   check(s.talent.every(row=>validBuild(row,lv)),'build')
   s.equipment=names.map(()=>[2*gear,2*gear])
   reconcileSkills(s);spawn(4,22,7);roam();startWild([6],'duty')
   for(let t=1;mode==='fight'&&t<=125;t++)await turn(style,t+(seed-1)%4)
   check(['win','loss'].includes(mode),[mode,lv,style,gear,seed,b.i,b.cmd,b.picking])
   check(personalLearned(0)===(mode==='win')&&available('move',0,7)===(mode==='win'&&lv>=7),'reward')
   wins[style][gear]+=+(mode==='win')
  }
  result.push({lv,wins})
 }
 return {policies,perCell:2*samples,result}
}
vm.runInNewContext(source+'\n;('+study+')('+(process.argv.includes('--smoke')?1:20)+')',environment()).then(data=>console.log(JSON.stringify(data)))
