// Offline only. Add observers inside a fresh VM copy, never edit the player script.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {environment}=require('./engine.cjs')
const file=name=>path.join(__dirname,name)
const read=name=>fs.readFileSync(file(name),'utf8')
const html=read('../index.html')
require('node:assert/strict').equal(html,read('../time-bandit.html'))
let source=html.split('<script>')[1].split('</script>')[0]
function before(anchor,observe){
 if(source.split(anchor).length!==2)throw Error('Review instrumentation: '+anchor)
 source=source.replace(anchor,()=>observe+';'+anchor)
}
// Record HP actually removed, excluding overkill, without duplicating combat formulas.
before('unit.hp=Math.max(0,unit.hp-amount)','meter.hit(i,unit,amount,false)')
before('unit.hp=Math.max(0,unit.hp-damage)','meter.hit(action.i,unit,damage,meter.critical)')
before('b.sh[j]-=z;b.hp[j]=Math.max','meter.incoming(j,dmg,z,magic,source)')
before('b.life+=restored','meter.t.rewind+=restored')
before('b.finished=true;','meter.end(win)')
before('b.hp[i]=Math.min(cap(i),before+v)','meter.heal(i,v)')
before('b.sh[j]=Math.min(barrierCap(j),before+x)','meter.shield(j,x)')
// These effects clamp before calling heal or shield. Count the discarded part once.
before('recipients.push({j,gain,shieldGain,wasted,remove})','meter.t.excessHeal+=amount-gain;meter.t.excessShield+=wasted')
before('return {j,gain:heal(j,gain),barrier:shield(j,barrier)}','meter.t.excessHeal+=(j===2?meal.selfHeal:meal.v)-gain;meter.t.excessShield+=meal.partyShield-barrier')
before('heal(3,v.heal);b.meditation=2','meter.t.excessHeal+=Math.round(cap(3)*meditationPercent()/100)-v.heal')
before('b.hp[ally]=vitality','meter.item(n,ally,vitality)')
before('b.hp[3]-=v.recoil','meter.t.recoil+=v.recoil')
before('if(crit)d=criticalDamage(i,d)\n   msg','meter.critical=crit')
before('if(crit)d=criticalDamage(i,d)\nif(d)msg','meter.critical=crit')
const wolf=process.argv.includes('--wolf'),lily=process.argv.includes('--lily')
const keanu=process.argv.includes('--keanu'),ermagerd=process.argv.includes('--ermagerd')
const suspense=process.argv.includes('--suspense'),defense=process.argv.includes('--defense')
const pacing=process.argv.includes('--pacing'),journey=process.argv.includes('--journey')
const resource=process.argv.includes('--resource')
const paths=process.argv.includes('--paths')
const roads=process.argv.includes('--roads')
const economy=process.argv.includes('--economy')
const finalStudy=process.argv.includes('--final')
const breaker=process.argv.includes('--breaker')
const roulette=process.argv.includes('--roulette')
const canopy=process.argv.includes('--canopy')
const concoction=process.argv.includes('--concoction')
const caado=process.argv.includes('--caado')
const phase5=process.argv.includes('--phase5')
const historical=!phase5&&!canopy&&!concoction&&!caado&&!roulette&&!breaker&&!finalStudy&&!economy&&!roads&&!paths&&!resource&&!pacing&&(!journey||process.argv.includes('--historical'))
if(paths||historical||resource){
 const rules=[
  ['talent(1,19)?4:2.5',"talent(1,19)?(pathPlan==='rage'?4:3.25):2.5",'talent(1,19)?3.25:2.5'],
  ['talent(2,19)?30:20',"talent(2,19)?(['wake','both'].includes(pathPlan)?30:25):20",'talent(2,19)?25:20'],
  ['if(t(13)&&hunger>=10)d=Math.round(d*1.15)',"if(['high','both'].includes(pathPlan)&&t(13)&&hunger>=10)d=Math.round(d*1.15)",'']
 ]
 for(const [live,study,prior] of rules){
  if(source.split(live).length!==2)throw Error('Review paths hook '+live)
  source=source.replace(live,paths?study:prior)
 }
 if(paths)source+='\n;let pathPlan;'
}
const builds=process.argv.includes('--builds')
const vulnerability=process.argv.includes('--vulnerability')
const offense=process.argv.includes('--offense')
const recovery=process.argv.includes('--recovery')
if(resource){
 before('const earned=Math.min(6-b.absorbedPoints,gains)','gains+=meter.protection(protectedAllies)')
 before('b.ticking=b.dot.slice()', 'meter.overlap(chargedTypes)')
 before('b.instability=0;b.arcFlash=null','meter.release(k)')
 source=source.replace('const ragePercent=', 'let ragePercent=')
}
if(recovery){
 before('recovered=heal(0,amount)',"meter.note('protectors',0,amount,Math.min(amount,cap(0)-b.hp[0]))")
 before('recipients.push({j,gain,shieldGain,wasted,remove})','meter.portion(k,primal,j,amount,gain)')
 before('return {j,gain:heal(j,gain),barrier:shield(j,barrier)}',"meter.note('lunch',j,j===2?meal.selfHeal:meal.v,gain)")
 before('heal(3,v.heal);b.meditation=2',"meter.note('meditation',3,Math.round(cap(3)*meditationPercent()/100),v.heal)")
 before('const gain=heal(j,b.regenPower[j])','meter.tick(j)')
 before("heal(j,bonus(j,'regen')","meter.support(j)")
}
if(defense){
 const pattern='const aoe=()=>b.r%2===0,enemyD='
 if(source.split(pattern).length!==2)throw Error('Review attack pattern hook')
 source=source.replace(pattern,'const aoe=()=>meter.magic(b.r),enemyD=')
}
if(suspense)before('if(--b.regen[j]===0)','meter.regrowth(j,gain)')
if([wolf,lily,keanu,ermagerd,suspense,defense,recovery,offense,vulnerability,builds,journey,pacing,resource,paths,roads,economy,finalStudy,breaker,roulette,caado,concoction,canopy].filter(Boolean).length>1)throw Error('Choose one study')
if(wolf)before('const prior=b.resolve\n b.absorbedPoints+=earned','meter.t.phaseLimit+=gains-earned')
const studyName=wolf?'wolf':lily?'lily':keanu?'keanu':ermagerd?'ermagerd':suspense?'suspense':defense?'defense':recovery?'recovery':offense?'offense':vulnerability?'vulnerability':builds?'builds':journey?'journey':''
if(ermagerd){
 before('b.instability=0;b.arcFlash=null','meter.releaseCheck(k)')
 before('b.life+=restored','meter.rewindCheck()')
}
// The archived 4D.5 studies have HP-dependent baselines. Only restore those
// four entries in the test VM. Live pacing and journey runs use shipped data.
source+='\n;const pacingStudy='+pacing+';'
if(historical){
 const silk='if(first&&talent(1,7))gain+=5'
 if(!source.includes(silk))throw Error('Review historical Silk Veil')
 source=source.replace(silk,'if(first&&talent(1,7))gain+=3')
}
if(historical)source+='[490,785,1360,1690].forEach((hp,i)=>bestiary[[2,4,8,9][i]][2]=hp);'
const report=phase5?'phase5.csv':finalStudy?'final-4e4f.csv':economy?'economy-balance.csv':roads?'roads-balance.csv':paths?'paths-balance.csv':resource?'resource-balance.csv':pacing?'pacing-balance.csv':journey&&!historical?'journey-4e4c.csv':studyName?studyName+'-balance.csv':'baseline.csv'
const extension=phase5?'('+read('phase5-balance.js')+')('+read('journey-balance.js')+')':canopy?'('+read('canopy-balance.js')+')('+read('journey-balance.js')+')':concoction?'('+read('concoction-balance.js')+')('+read('journey-balance.js')+')':caado?'('+read('caado-balance.js')+')('+read('journey-balance.js')+')':roulette?'('+read('roulette-balance.js')+')('+read('journey-balance.js')+')':breaker?'('+read('breaker-balance.js')+')('+read('journey-balance.js')+')':finalStudy?'('+read('final-balance.js')+')('+read('journey-balance.js')+')':economy?'('+read('economy-balance.js')+')('+read('journey-balance.js')+')':roads?'('+read('roads-balance.js')+')('+read('journey-balance.js')+')':paths?'('+read('paths-balance.js')+')('+read('journey-balance.js')+')':resource?'('+read('resource-balance.js')+')('+read('journey-balance.js')+')':pacing?read('journey-balance.js'):studyName?read(studyName+'-balance.js'):'null'
const quick=process.argv.includes('--smoke'),write=process.argv.includes('--write')
if((breaker||roulette||caado||concoction||canopy)&&write)throw Error('Advanced ability study does not replace Phase 4 baselines')
console.log(phase5?'Phase 5 paired strategies':canopy?'Canopy Rescue':concoction?'Volatile Concoction':caado?'Sizzling Caado':roulette?'Crimson Roulette':breaker?'Bastion Breaker':finalStudy?'Live acceptance benchmark':economy?'Equipment and supplies':roads?'Road encounters':paths?'Specializations':resource?'Resource timing':historical?'4D.5 historical HP':pacing?'Boss HP sweep':'Live journey')
if(quick&&write)throw Error('Only full runs can update the baseline')
// Sample once per enemy phase, before any enemy acts or damage over time ticks.
const timing={phases:0,healersAlive:0,bothCooling:0,bothUnavailable:0,roar:0,longestRoar:0}
const context=environment()
if(finalStudy){
 let previous,streak=0
 context.observePhase=state=>{
  if(previous!==state){previous=state;streak=0}
  timing.phases++
  const lunch=state.cooldowns[2][1],banana=state.cooldowns[4][0]
  if(state.hp[2]&&state.hp[4]){
   timing.healersAlive++
   if(lunch&&banana)timing.bothCooling++
  }
  if((!state.hp[2]||state.nap||lunch)&&(!state.hp[4]||banana))timing.bothUnavailable++
  if(state.ward){timing.roar++;timing.longestRoar=Math.max(timing.longestRoar,++streak)}
  else streak=0
 }
 before('let chosen=b.index,chargedTypes=new Set()', 'observePhase(b)')
}
const run=vm.runInNewContext(source+'\n;let meter;const heroStudy=('+extension+');('+read('balance.js')+')',context,{filename:'balance-vm.js'})
const watchdog=setTimeout(()=>{throw Error('Balance run stalled')},600000)
run(quick).then(({rows,trainingCount,checks})=>{
 const cols=Object.keys(rows[0])
 const csv=[cols,...rows.map(r=>cols.map(k=>r[k]))].map(row=>row.join(',')).join('\n')+'\n'
 if(write)fs.writeFileSync(file(report),csv)
 else if(!canopy&&!concoction&&!caado&&!roulette&&!breaker&&!quick&&read(report)!==csv)throw Error('Baseline drift. Inspect combat changes before refreshing.')
 if(finalStudy)console.log('Enemy phase timing',timing)
 console.log({trainingCount,checks,rows:rows.length,battles:rows.reduce((n,r)=>n+r.trials,0)})
}).catch(e=>{console.error(e);process.exitCode=1}).finally(()=>clearTimeout(watchdog))
