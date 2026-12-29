async()=>{
 let checks=0,casts=0
 const check=(v,msg)=>{if(!v)throw Error(msg)}
 const eq=(a,b,label)=>{checks++;check(a===b,label+' got '+a+' expected '+b)}
 render=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0}
 function setup(lv,row,r,weapon=0,id=0){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[1]=row.slice();s.equipment[1][0]=weapon
  const old=s.ally.indexOf(id)
  if(old>=0)s.ally[old]=s.ally[1]
  s.ally[1]=id
  reconcileSkills(s);startWild([8,0]);b.order=[1,0,2,3,4];b.i=1;b.rage=r
  b.units.forEach(u=>u.hp=10000);aim(1);b.cmd='ability';b.hp[1]-=40;b.sh[1]=0
 }
 for(const lv of [1,4,5,10]){
  setup(lv,[],0);eq(visibleMoves(1).includes(3),lv>=5,'unlock')
  if(lv<5){await act(3);eq(b.i,1,'early')}
 }
 const left=Array.from({length:10},(_,i)=>2*i),right=left.map(i=>i+1)
 for(const row of [[],left,right,[1,3,4,7,9,10,13,14,17,19]]){
  for(const r of [0,14,15,19,20])for(const rank of [0,3])for(const id of [0,1,4])for(let mask=0;mask<8;mask++)for(const critical of [false,true]){
   setup(10,row,r,rank,id)
   const a=abilityValues(1,3),base=attackValue(1),d=Math.round(base*.75),hp=b.hp[1]
   const hits=[0,1,2].filter(i=>mask&(1<<i)).length
   const rolls=[0,1,2].map(i=>mask&(1<<i)?0:.99999)
   if(a.hit===100&&hits<3)continue
   Math.random=()=>rolls.length?rolls.shift():critical?0:.99999
   const first=act(3);await act(3);await first;casts++
   const expected=hits*(critical?criticalDamage(1,d):d)+(hits===3?(critical?criticalDamage(1,base):base):0)
   eq(a.d,d,'strike');eq(a.finale,base,'finisher')
   eq(10000-b.life,expected,'target');eq(b.units[0].hp,10000,'other')
   eq(b.i,0,'one turn');eq(b.cooldowns[1][3],hits?3:2,'cooldown')
   eq(b.rage,Math.min(20,r+2*(3-hits)+(hits<3&&row.includes(7)?5:0)),'rage')
   eq(b.sh[1],hits<3&&row.includes(15)?8:0,'barrier')
   eq(b.hp[1]-hp,(hits&&critical&&row.includes(10)?10:0)+(hits&&r>=15&&row.includes(17)?8:0),'healing')
   eq(!!b.prima,hits>0&&row.includes(14),'prima')
   b.i=1;await act(3);eq(b.i,1,'cooldown block')
  }
 }
 setup(10,right,0);Math.random=()=>.99999;await act(3)
 eq(b.rage,11,'first miss');b.i=1;b.cooldowns[1][3]=0;await act(3);eq(b.rage,17,'second miss')
 setup(10,left,20);Math.random=()=>0;b.units[1].hp=1;await act(3)
 eq(b.units[1].slayer,1,'credit');eq(b.units[0].hp,10000,'no retarget')
 eq(b.lilyReport.includes(' · 1 damage'),true,'overkill report')
 // Inspect the drawing calls on both sides of every hold. No curves, filtered
 // scaling or subpixel coordinates may enter the new raster layers.
 for(let n=0;n<=3;n++){
  setup(10,left,20)
  const q=roulettePlan(abilityValues(1,3),n)
  const schedule=n===3?rouletteTimes:rouletteShort
  frames[1]=Array.from({length:37},(_,i)=>({id:i,height:113,pivot:61}))
  function sample(t){
   const calls=[]
   const g={save(){},restore(){}}
   for(const fn of ['fillRect','drawImage','strokeText','fillText'])g[fn]=(...v)=>{
    if(v.some(x=>typeof x==='number'&&!Number.isInteger(x)))throw Error('subpixel '+fn)
    calls.push([fn,...v,g.fillStyle])
   }
   paintRoulette(g,q,rouletteFrame(t,n),158,251,[463,259])
   return JSON.stringify(calls)
  }
  const poses=new Set()
  for(let j=0;j<16;j++){
   const start=schedule[j],end=schedule[j+1]??q.ms
   eq(rouletteFrame(start,n),j,'frame onset')
   const a=sample(start);poses.add(a)
   check(a===sample(end-1),'changed inside a held frame')
   checks++
  }
  eq(poses.size,16,'distinct frames')
  if(n>0){
   q.strikes.slice(1).forEach(h=>h.skipped=true);q.gain=0
   check(!/Rage MAX|Crimson Finale|MISS/.test(sample(schedule[13])),'post-KO label')
   q.gain=2
   check(sample(schedule[13]).includes('+2 Rage'),'earned Rage label')
  }
 }
 setup(10,left,15);b.prima=true
 const rolls=[0,0,0,0,.99999,0,.99999]
 Math.random=()=>rolls.shift()
 const {d,finale}=abilityValues(1,3)
 await act(3)
 eq(rolls.length,0,'one crit roll per landed strike')
 eq(10000-b.life,2*criticalDamage(1,d)+d+finale,'independent crits')
 eq(!!b.prima,true,'Prima renewal')
 setup(10,left,15);b.prima=true;Math.random=()=>.99999;await act(3)
 eq(!!b.prima,false,'Prima spent')
 return {checks,casts}
}
