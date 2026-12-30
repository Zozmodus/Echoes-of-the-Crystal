()=>{
 let checks=0
 const check=(value,label)=>{if(!value)throw Error(label);checks++}
 const slots=[7,4,4,4,5]
 render=toast=()=>{};statusUI.active=()=>false
 for(const lv of [5,6,7,8,10])for(const branch of [0,1])for(const gear of [0,2]){
  s={...fresh(),started:true,xp:thresholds[lv-1],personal:[5,5,6,6,7]}
  s.talent=names.map(()=>Array.from({length:lv},(_,j)=>j*2+branch))
  s.equipment=names.map(()=>[gear,gear])
  slots.forEach((_,i)=>grantTechnique(s,i))
  reconcileSkills(s);spawn(4,22,7);roam()
  const snapshot=JSON.stringify(s)
  for(const [i,k] of slots.entries()){
   const name=moveInfo(i,k)[0],guide=mechanicGuide(i)
   check(!/NaN|undefined/.test(guide)&&guide.includes(name)===(lv>=7),'guide '+name)
   check(Boolean(moveDetails(i,k))===(lv>=7),'visibility')
   if(lv<7)continue
   const detail=moveDetails(i,k)
   check(!/undefined|NaN|Requires 5 Resolve/.test(detail),'detail '+name)
   check(!visibleMoves(i).some(j=>j!==k&&moveIcon(i,j)===moveIcon(i,k)),'icon')
   for(const r of [0,10,20]){
    const data=forecastValues(i,s.talent,lv,r).groups
    check(Object.values(data).every(v=>Object.values(v).every(Number.isFinite)),'finite')
    if(r===20&&(i===2||i===3))continue
    const row=data[name]
    check(row['Cooldown in turns']===skillCooldowns[i][k],'cooldown')
    if(i===1){
     check(!('Cooldown on miss' in row)&&row['Power %']===70,'fixed cooldown')
     check(row['Rose Jeté Rage after one miss']===r+repriseGain(0,1,r,!r),'rage')
    }
    if(i===2)check(row['Self heal']===Math.round(.1*cap(2))&&row['Hunger after']===Math.max(0,r-6),'portion')
    if(i===3)check(row['Instability after']===Math.max(0,r-4),'siphon')
    if(i===4)check(row['Wolf HP restored']===raiseAmount(0),'revival')
   }
  }
  check(JSON.stringify(s)===snapshot&&mode==='world','preview side effects')
  if(lv<7)continue
  startWild([9]);b.i=1
  check(!moveDetails(1,4).includes('Resolve'),'no Wolf cost')
  for(const source of [0,1,2,3]){
   b.lastDance=source
   const before=JSON.stringify(b)
   const values=forecastValues(1,s.talent,lv,0).groups.Encore
   check(values[skills[1][source][0]+(source===3?' per strike':' damage')]===encoreValues(true).d,'live repeat')
   check(before===JSON.stringify(b),'fight preview side effects')
  }
 }
 return {checks}
}
