()=>{
 monsterIcon=()=>''
 let checks=0
 const copy=x=>JSON.parse(JSON.stringify(x))
 const canonical=x=>JSON.stringify(x,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?state(v):v)
 const eq=(a,b,n)=>{checks++;if(canonical(a)!==canonical(b))throw Error(n)}
 const state=({stamp,...rest})=>Object.fromEntries(Object.entries(rest).sort(([a],[b])=>a.localeCompare(b)))
 const q={...fresh(),started:true,xp:1570,gold:1234,ally:[5,3,4,2,1],leader:3,
  owned:names.map(()=>[[1,2,3],[1,3]]),equipment:names.map(()=>[2,3]),
  talent:names.map((_,i)=>Array.from({length:10},(_,j)=>2*j+(j+i)%2)),
  unread:[1,2,4,8,16],bag:[8,7,6],quests:[2,2],kills:3,found:[7,10,12],
  badges:[5,9],opened:[0,2,5,7],visits:[0,3,5,6],won:true,chapter:3,bread:true}
 eq(reconcileSkills(q),[],'fixture')
 s=copy(q);spawn();roam();save()
 for(let k=1;k<=3;k++){slots();manual(k);eq(state(readSlot(k)),q,'slot '+k)}
 const manuals=()=>records.slice(1).map(k=>localStorage[k]),prior=manuals()
 backupPage();const code=$('journey').value
 for(let k=1;k<=3;k++){
  loadSlot(k);eq(state(s),q,'resume')
  backupPage(true);$('journey').value=code;importJourney();confirmJourney()
  eq(state(readSlot(0)),q,'autosave');eq(manuals(),prior,'manual unchanged')
 }
 const keys=['wolfTree','lilyTree','keanuTree','ermagerdTree','suspenseTree']
 keys.forEach((key,i)=>{
  const old=copy(q);delete old[key]
  const expected=copy(q);expected.talent[i]=[];expected.sp[i]=24
  eq(prepareJourney(copy(old)).q,expected,'legacy import '+key)
  localStorage[records[0]]=JSON.stringify(old);loadSlot(0)
  eq(state(s),expected,'legacy local '+key)
  eq(localStorage[recoveryKey],JSON.stringify(old),'backup '+key)
  s.talent[i]=[0];reconcileSkills(s);save();loadSlot(0)
  eq(s.talent[i],[0],'no second reset');eq(localStorage[recoveryKey],JSON.stringify(old),'no rotation')
 })
 for(const bad of [{started:true},...Object.entries({wolfTree:2,rate:2,kills:4,ally:[1,1,2,3,4],opened:[0,0],found:[7,7,7],badges:[9,9],visits:[8]}).map(([key,v])=>({...q,[key]:v}))]){
  for(const local of [true,false]){
   let rejected=false
   try{prepareJourney(copy(bad),local)}catch{rejected=true}
   eq(rejected,true,'invalid data')
  }
 }
 const get=localStorage.getItem,set=localStorage.setItem
 for(const key of [recoveryKey,records[0],records[1],records[2]]){
  if(key===records[2])localStorage.removeItem(key)
  const before=JSON.stringify(localStorage)
  let fail=false,armed=true
  localStorage.setItem=function(k,v){set.call(this,k,v);if(k===key&&armed){fail=true;armed=false}}
  localStorage.getItem=function(k){if(fail&&key===k){fail=false;throw Error('readback')}return get.call(this,k)}
  protectNext=true;s.gold++
  if(key===records[1]){slots();manual(1);saveManual(1);eq(panel,'Manual save failed','warning')}
  else eq(writeSlot(key===records[2]?2:0),false,'interruption')
  localStorage.getItem=get;localStorage.setItem=set
  eq(JSON.stringify(localStorage),before,'rollback '+key)
 }
 s=copy(q);s.quests=[0,0];spawn();roam()
 const repeat=()=>{for(let k=0;k<2;k++){takeQuest(k);claim(k)}collectHoney();collectLoafReward();sellReport();chest(1)}
 repeat();eq(s.gold,q.gold+395+treasure[1][0],'payout');eq(s.quests,[2,2],'quests')
 const paid=copy(state(s));repeat();eq(state(s),paid,'repeat');loadSlot(0);repeat();eq(state(s),paid,'after reload')
 return {checks}
}
