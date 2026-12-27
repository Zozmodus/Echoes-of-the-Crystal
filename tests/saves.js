()=>{
monsterIcon=()=>""
let results=[],eq=(a,b,n)=>results.push([n,JSON.stringify(a)===JSON.stringify(b)?'pass':[a,b]])
const load=q=>{backupPage(true);$('journey').value=typeof q==='string'?q:'AST1.'+btoa(JSON.stringify(q));importJourney();confirmJourney()}
let base={...fresh(),started:true,xp:440,gold:789,bag:[8,4,2],rate:.5,owned:names.map(()=>[[1,2],[2]]),equipment:names.map(()=>[2,2]),talent:names.map(()=>[0,2]),unread:names.map(()=>768)}
load(base)
eq(s.gold,789,'import')
writeSlot(1)
let snapshot=JSON.stringify(s),slot=localStorage[records[1]]
backupPage();let code=$('journey').value;s.gold=11;load(code)
eq(JSON.stringify(s),snapshot,'roundtrip')
eq(localStorage[records[1]],slot,'manual')
let legacy={...base,x:4,y:6}
for(let key of Object.keys(legacy))if(key.endsWith('Tree')||key==='bellwaterVersion'||key==="unread"||key==="saveVersion")delete legacy[key]
load(legacy)
eq([s.x,s.y,s.sp,s.talent],[12,14,Array(5).fill(8),names.map(()=>[])],'old code')
s.talent[0]=[0];save();loadSlot(0);eq(s.talent[0],[0],'once')
loadSlot(1)
eq(s.unread,base.unread,'unread')
buildEdit={lv:5,labMode:false};eq([8,10,12,18].map(skillVisibility),['full','upcoming','hidden','hidden'],'tiers');buildEdit=null
let prior=JSON.stringify(localStorage),story=JSON.stringify(s)
toolsOn=true;developerMenu(false);openLab();s.gold=9;save();eq(writeSlot(1),false,'lab manual');practice([0]);eq(training,true,'practice');save();backFromBattle();leaveLab()
eq(JSON.stringify(localStorage),prior,'lab storage');eq(JSON.stringify(s),story,'lab story')
for(let bad of ['AST1.!!!',{...base,bag:[-1,2,3]},{...base,x:999},{...base,unknown:1}])load(bad)
eq(JSON.stringify(localStorage),prior,'bad imports')
load({...base,sp:Array(5).fill(999),unread:Array(5).fill(1048575),talent:[[0,0],[19],[0,2],[6],[]]})
eq(s.talent,[[],[],[0,2],[],[]],'selective reset')
eq(s.unread[0],1023,'mask')
eq(s.sp,[8,8,6,8,8],'recalculation')
let passes=0;for(let lv=1;lv<=10;lv++)for(let i=0;i<5;i++){let q={...base,xp:thresholds[lv-1],talent:names.map(()=>[]),sp:Array(5).fill(999),unread:Array(5).fill(1048575)};q.talent[i]=[0];load(q);if(s.sp[i]===spBudget[lv]-1&&s.talent[i][0]===0&&s.unread[i]===tierMask(lv)&&s.nodes.every(v=>v===4))passes++}eq(passes,50,'hero levels')
function preview(q){backupPage(true);$('journey').value='AST1.'+btoa(JSON.stringify(q));importJourney()}
let old=localStorage[records[0]],orig=localStorage.setItem
preview(base);eq(panel,'Review journey','preview');eq(localStorage[records[0]],old,'before confirm');cancelJourney();confirmJourney();eq(localStorage[records[0]],old,'cancel')
localStorage.setItem=()=>{throw Error("quota")};load({...base,gold:777});eq([saveOK,s.gold,localStorage[records[0]]===old,panel],[false,777,true,'Progress not saved'],'quota');localStorage.setItem=orig
backupPage();eq(JSON.parse(atob($('journey').value.slice(5))).gold,777,'temporary export')
save();eq(localStorage[recoveryKey],old,'retry')
s.gold=222;save();eq(localStorage[recoveryKey],old,'stable backup')
reviewRecovery();confirmJourney();eq([s.gold,JSON.parse(localStorage[recoveryKey]).gold],[789,222],'swap')
for(let zone=0;zone<8;zone++){
 localStorage[records[1]]=JSON.stringify({...base,x:999,zone})
 loadSlot(1);eq([s.zone,can(s.x,s.y),panel,s.gold],[zone,true,'Location recovered',789],'map '+zone)
}
localStorage[records[0]]=JSON.stringify(legacy);loadSlot(0);eq(localStorage[recoveryKey],JSON.stringify(legacy),'migration backup')
let marker=localStorage[recoveryKey];loadSlot(0);eq(localStorage[recoveryKey],marker,'no repeat')
localStorage[records[0]]='bad';showTitleScreen();save();eq(localStorage[records[0]],'bad','title')
slots();reviewRecovery();confirmJourney();eq(s.gold,789,'recover unreadable')
old=localStorage[records[0]];load({...base,saveVersion:99});eq(localStorage[records[0]],old,'future code')
localStorage.setItem=function(k,v){if(k===records[0])throw Error('quota');orig.call(this,k,v)}
let rec=localStorage[recoveryKey];load({...base,gold:400});eq([localStorage[records[0]]===old,localStorage[recoveryKey]===rec],[true,true],'partial failure')
localStorage.setItem=orig
showTitleScreen();playCutscene=()=>{};old=localStorage[records[0]];begin();leaveInn();eq([localStorage[recoveryKey]===old,s.started,s.gold],[true,true,85],"new journey");
let beforeLab=JSON.stringify(localStorage);developerMenu(false);openLab();reviewRecovery();begin();loadSlot(1);save();leaveLab();eq(JSON.stringify(localStorage),beforeLab,"lab guards")
for(const [name,value] of results)if(value!=='pass')throw Error(name+' '+JSON.stringify(value))
return {checks:results.length}
}
