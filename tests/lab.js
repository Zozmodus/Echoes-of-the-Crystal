async()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)}
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 shieldIcon=monsterIcon=()=>'';render=()=>{};setTimeout=f=>{f();return 0}
 Math.random=()=>.25
 const stub={remove(){},focus(){},classList:{add(){},remove(){}},setAttribute(){},getAttribute(){return ''},removeAttribute(){},closest(){return stub},querySelector(){return stub},scrollTop:0,clientHeight:340,scrollHeight:550}
 ui().querySelector=()=>stub
 s={...fresh(),started:true,xp:440,gold:525,talent:names.map(()=>[0,2,4,6,8])}
 sel=0;reconcileSkills(s);spawn();roam()
 for(let k=0;k<4;k++)ok(writeSlot(k),'setup')
 localStorage.setItem(recoveryKey,localStorage.getItem(records[0]))
 const snapshot=()=>JSON.stringify([...records,recoveryKey].map(k=>localStorage.getItem(k)))
 const disk=snapshot(),memory=JSON.stringify(s),originalTrail=trail,originalLand=land
 let sessions=0,fights=0,builds=0,gear=0,swaps=0,previews=0,writes=0
 const put=localStorage.setItem,remove=localStorage.removeItem
 localStorage.setItem=function(key,value){if([...records,recoveryKey].includes(key))writes++;put.call(this,key,value)}
 localStorage.removeItem=function(key){if([...records,recoveryKey].includes(key))writes++;remove.call(this,key)}
 function guards(){
  save();slots();manual(1);saveManual(1);loadSlot(0);reviewRecovery();backupPage();backupPage(true);importJourney();confirmJourney();begin()
  for(let k=0;k<4;k++)ok(!writeSlot(k),'save bypass')
  let blocked=false
  try{putRecord(records[0],'test')}catch{blocked=true}
  ok(blocked&&!writes&&disk===snapshot(),'storage changed')
 }
 developerMenu(false);openLab();ok(!testOrigin,'tools disabled')
 rememberTools(true);ok(storedTools()&&localStorage.getItem(toolsKey)===null,'session tools')
 for(let n=0;n<100;n++){
  developerMenu(n%2===0);openLab()
  ok(atLabMenu()&&s!==testOrigin.s&&land!==originalLand,'sandbox')
  sessions++
  guards()
  for(const bad of [[],[10],[-1],[1.5],['1'],Array(2),[0,0,0,0,0]])ok(!practice(bad),'bad formation')
  for(const lv of [99,-1,null,2.5])ok(!practice([0],lv),'bad level')
  for(let i=0;i<5;i++){
   sel=i;skillsPage(true)
   const row=Array.from({length:10},(_,t)=>t*2+(n+i)%2)
   editRow(row,'practice');previewSkills();applySkills()
   ok(same(labPlan[i],row)&&validBuild(row,10)&&atLabMenu(),'build')
   builds++
   grantGear(i,1,3);wear(1,3);ok(s.equipment[i][1]===3,'armor');gear++
   const id=(i+1)%5;equip(id);ok(s.ally[i]===id&&new Set(s.ally).size===5,'companion');swaps++
   lab()
  }
  const plan=JSON.stringify(labPlan)
  ok(new Set(labPlan.flat()).size>=10,'allocation')
  const preview=watchMove(n%10),current=b
  ok(!practice([0])&&b===current&&busy,'overlapping preview')
  await preview
  ok(!busy&&level()===n%10+1&&skillRows().every((row,i)=>validBuild(row,level())&&row.every(k=>s.talent[i].includes(k))),'preview leak')
  previews++;backFromBattle()
  for(let id=0;id<10;id++){
   const ids=n%4===0?[id]:n%4===1?teams[id]:n%4===2?[id,id]:[id,1,0,1]
   const atLevel=n%4===0?id+1:0
   const state=JSON.stringify(s)
   ok(practice(ids,atLevel)&&training&&b.kind==='test','enter fight')
   ok(level()===(atLevel||10)&&same(b.stock,[5,3,2]),'level or inventory')
   ok(names.every((_,i)=>advancedState(i).earned===((atLevel||10)>=5)),'practice ability level')
   ok(atLevel?skillRows().every((row,i)=>validBuild(row,level())&&row.every(k=>s.talent[i].includes(k))):same(skillRows(),labPlan),'level override')
   ok(new Set(b.units.map(u=>u.dot)).size===ids.length,'shared enemy effects')
   const fight=b
   practice([0]);fieldPreview(0);previewJourney(null);startWild([0])
   ok(b===fight&&mode==='fight','lost active fight')
   guards()
   b.stock[0]--;b.units[0].dot[0]=2
   const result=(n+id)%3
   if(result===0){b.cmd='escape';escapeBattle()}
   else{
    if(result===1){b.units.forEach(u=>u.hp=0);finish(true)}
    else{b.hp.fill(0);finish(false)}
    ok(mode===(result===1?'win':'loss'),'outcome')
    backFromBattle()
   }
   ok(!b&&!busy&&!fx&&!training&&!practiceBuild&&!simulated&&atLabMenu(),'retained battle')
   ok(names.every((_,i)=>advancedState(i).earned===(s.xp>=440)),'journey ability level')
   ok(JSON.stringify(s)===state&&JSON.stringify(labPlan)===plan,'reward or skill mutation')
   fights++
  }
  clearLabPlan();ok(!labPlan,'clear')
  s.gold=0;s.bag[0]=0;s.quests[0]=2;s.badges.push(5);s.counts[0]++;s.talent[0]=[]
  guards();leaveLab()
  ok(!testOrigin&&originalTrail===trail&&land===originalLand&&JSON.stringify(s)===memory&&disk===snapshot(),'journey leak')
 }
 // Also play fights to completion with the real turn engine and instant animation waits.
 let victories=0,defeats=0,actions=0
 developerMenu(false);openLab()
 for(let trial=0;trial<1000;trial++){
  const id=trial%10,group=Math.floor(trial/10)%4
  const foes=group===0?[id]:group===1?teams[id]:group===2?[id,id]:[id,1,0,1]
  const state=JSON.stringify(s)
  ok(practice(foes,1+Math.floor(trial/100)),'autoplay start')
  let turns=0
  while(mode==='fight'){
   ok(++turns<300&&!busy,'autoplay stalled')
   if(mustRelease())await releaseArc(0)
   else if(b.i===3)await act(0)
   else await common(0)
   actions++
  }
  ok(mode==='win'||mode==='loss','result')
  if(mode==='win')victories++;else defeats++
  backFromBattle()
  ok(JSON.stringify(s)===state&&snapshot()===disk&&atLabMenu(),'autoplay mutation')
 }
 leaveLab()
 ok(JSON.stringify(s)===memory&&victories&&defeats,'autoplay coverage')
 rememberTools(true,true);ok(storedTools()&&sessionStorage.getItem(toolsKey)===null,'remember tools')
 disableTools();ok(!toolsOn&&!storedTools()&&!canPreview()&&!writes,'disable')
 return {sessions,fights,builds,gear,swaps,previews,writes,victories,defeats,actions}
}
