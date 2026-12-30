()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const obj=(kind,id)=>optionsHere().find(o=>o.kind===kind&&(id===undefined||id===o.id))
 const mark=(...args)=>marker(obj(...args))
 function begin(xp){
  s={...fresh(),started:true,xp};reconcileSkills(s);spawn();roam()
 }
 begin(439)
 ok(!mark('inn'),'hidden inn')
 interact(obj('inn'));ok(!personalStage(0)&&panel!=='Wolf','locked opening')
 begin(440)
 ok(!mark('inn'),'no advance reveal')
 const pin=s.track
 interact(obj('inn'))
 ok(panel==='Wolf'&&personalStage(0)===1&&s.track===pin&&!s.personalPin,'natural encounter')
 ok(readSlot(0).personal[0]===1,'discovery saved')
 roam();ok(mark('rest').kind==='ability'&&mark('rest').state===4,'resume below level')
 personalTalk(0);recordPersonal(0)
 ok(personalStage(0)===2&&!mark('rest'),'opening complete')
 roam();spawn(2,12,11)
 ok(mark('inn').kind==='ability','Frostpine')
 interact(obj('inn'));ok(panel===wolfQuest,'resume unpinned')
 begin(820)
 s.personal=[0,1,0,0,0];personalPage(1);visitPersonal(1);interact(obj('inn'))
 ok(panel===names[1]&&!personalStage(0),'other companion takes priority')
 begin(0)
 ok(mark('story').kind==='main'&&mark('story').state===4&&mark('story').tracked,'early story')
 s.xp=820;ok(mark('story').state===2,'tracked')
 s.track=4;ok(mark('story').state===1,'active')
 s.chapter=3;ok(!mark('story')&&mark('boat').kind==='main','ferry')
 s.won=true;ok(!mark('boat'),'completed')
 ok(mark('quest',0).state===0,'available')
 takeQuest(0,true);ok(mark('quest',0).state===1&&mark('exit').kind==='side','collection route')
 spawn(4,5,16);ok(mark('herb').state===2,'herb')
 s.found=[7,10,12];ok(!obj('herb')&&mark('travel',0).tracked,'return route')
 spawn(0,12,14);ok(mark('quest',0).state===3&&mark('quest',0).tracked,'turn in')
 claim(0);ok(!mark('quest',0),'claimed')
 spawn(5,3,16);s.track=3
 ok(!mark('chest')&&mark('boss').kind==='special'&&mark('boss').tracked,'keeper only')
 s.badges=[5];ok(!mark('boss')&&mark('exit').kind==='special','second seal')
 s.badges.push(9);ok(!mark('exit'),'no route after completion')
 for(let i=0;i<12;i++)ok(markerFrame(i*125)===(i<8?i:0),'pose '+i)
 calmUI=true;ok(markerFrame(375)===0,'reduced motion')
 return {checks}
}
