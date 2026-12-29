async()=>{
 let checks=0,casts=0,rolls=0
 render=()=>{}
 statusUI.active=()=>false
 setTimeout=f=>{f();return 0}
 function eq(v,w,label){checks++;if(v!==w)throw Error(label+' got '+v+' expected '+w)}
 function setup(lv,row,h,id,rank,rest){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[2]=row.slice();s.equipment[2][0]=rank
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[2]
  s.ally[2]=id
  reconcileSkills(s)
  mode='world';startWild([8,0]);aim(1)
  b.units.forEach(u=>u.hp=10000)
  b.order=[2,0,1,3,4];b.i=2;b.hunger=h;b.rest=rest;b.cmd='ability'
 }
 for(let lv of [1,4,5,10]){
  setup(lv,[],0,0,0,0)
  eq(visibleMoves(2).includes(3),lv>=5,'level gate')
  if(lv<5){await act(3);eq(b.i,2,'locked')}
 }
 const mastery=Array.from({length:10},(_,i)=>i*2),appetite=mastery.map(n=>n+1)
 for(const row of [[],mastery,appetite,[0,3,5,6,9,11,13,15,17,18]]){
  for(let h=0;h<20;h++)for(const id of [0,2,3])for(const rank of [0,3])for(const rest of [0,2])for(const crit of [false,true]){
   setup(10,row,h,id,rank,rest)
   const mod=h>=10?1.15:1
   const blade=Math.round(attribute(2,0)*.8*mod)
   const raw=attribute(2,3)*.8
   const burst=Math.round((id===3?Math.round(raw*1.1):raw)*mod)
   const a=abilityValues(2,3),after=Math.min(20,h+6)
   eq(a.blade,blade,'physical');eq(a.burst,burst,'magic');eq(a.d,blade+burst,'sum')
   eq(a.willSleep,h>=14,'sleep warning')
   eq(hungerPreview(3,h).after,after,'forecast')
   eq(moveCrit(2,3),criticalRate(2),'no Flare crit bonus')
   rolls=0;Math.random=()=>{rolls++;return crit?0:.99999}
   await Promise.all([act(3),act(3)])
   casts++;eq(rolls,1,'shared crit')
   eq(10000-b.life,crit?criticalDamage(2,a.d):a.d,'actual damage')
   eq(b.units[0].hp,10000,'other enemy')
   eq(b.hunger,after,'cost');eq(!!b.nap,h>=14,'coma')
   eq(b.sh[2],h>=14&&row.includes(15)?20:0,'sleep barrier')
   eq(b.cooldowns[2][3],3,'timer');eq(b.i,0,'one turn')
   b.i=2;await act(3);eq(b.i,2,'cooldown guard')
  }
 }
 setup(5,[],10,0,0,0);b.units[1].hp=1
 await act(3);eq(b.units[1].slayer,2,'kill credit');eq(b.units[0].hp,10000,'no retarget')
 eq(b.hunger,16,'cost after early KO')
 eq(caadoStarts[8],830,'slash');eq(caadoStarts[12],1230,'burst');eq(caadoStarts[16],1660,'meter')
 caadoBodies.push(...Array.from({length:35},(_,i)=>({id:i,height:101,pivot:58})))
 function art(ms){
  const g={save(){},restore(){},strokeText(){},fillText(){}},calls=[]
  for(const fn of ['fillRect','drawImage','translate'])g[fn]=(...v)=>{
   if(v.some(x=>typeof x==='number'&&!Number.isInteger(x)))throw Error('subpixel '+fn)
   calls.push([fn,...v,g.fillStyle])
  }
  paintCaado(g,caadoHits(abilityValues(2,3,true),false),caadoFrame(ms),155,239,[455,416])
  return JSON.stringify(calls)
 }
 const frames=caadoStarts.map(art)
 eq(new Set(frames).size,18,'distinct frames')
 for(const h of [0,9,10,13,14,19])for(const rest of [0,2]){
  setup(10,appetite,h,3,3,rest)
  for(let i=0;i<18;i++){
   const end=(caadoStarts[i+1]??caadoMs)-1
   eq(art(end)===frames[i],true,'unchanged sprite and effects')
  }
 }
 return {checks,casts}
}
