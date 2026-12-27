()=>{
let n=0,count=0
const ok=(v,msg)=>{if(!v)throw Error(msg);n++}
const dummy={remove(){},focus(){},scrollIntoView(){},classList:{add(){},remove(){}},setAttribute(){},getAttribute(){return 'ability · NEW'},removeAttribute(){},closest(){return {offsetTop:123}},querySelector(){return dummy},scrollTop:0,clientHeight:340,scrollHeight:550}
ui().querySelector=()=>dummy
function start(lv){s={...fresh(),started:true,xp:thresholds[lv-1]};reconcileSkills(s);sel=0;spawn();roam();buildEdit=null;skillsPage()}
for(let lv=1;lv<=10;lv++){
 start(lv)
 for(let i=0;i<5;i++){
  pickSkills(i)
  ok(ui().innerHTML.split('data-node=').length-1===lv*2,'visible')
  ok(ui().innerHTML.includes(lv===10?'Maximum level':'XP to Lv'),'xp')
  for(let k=0;k<20;k++){
   if(lv===10)for(let r of [0,10,20]){
    let h=forecastHTML(k,r);count++
    ok(!/NaN|undefined|Infinity/.test(h)&&h.includes(r+'/20'),'forecast '+i+' '+k+' '+r)
   }
   inspectSkill(k)
   ok(panel==='Skill details','inspection')
   if(k>=2*lv){study(k);ok(!buildEdit.rows[i].length,'hidden')}
   else ok(dummy.innerHTML.includes('Learn skill'),'learn action')
   closeInspection()
  }
  filterSkills(2);jumpSkill();ok(buildEdit.jump.k===1,'filter');filterSkills(0)
  jumpSkill();ok(buildEdit.jump.k===0,'cycle 0');jumpSkill();ok(buildEdit.jump.k===1,'cycle 1')
  inspectSkill(0);study(0);study(0);ok(buildEdit.rows[i].length===1&&s.talent[i].length===0,'double')
  inspectSkill(0);refundSkills(0);ok(!buildEdit.rows[i].length&&panel==='Skill trees','refund')
  stepBuild();ok(buildEdit.rows[i][0]===0,'undo')
  stepBuild(true);ok(!buildEdit.rows[i].length,'redo')
  if(lv>1){
   inspectSkill(0);study(0);inspectSkill(2);study(2);inspectSkill(0);refundSkills(0)
   ok(panel==='Refund skills'&&buildEdit.rows[i].length===2,'confirm')
   confirmRefund();ok(buildEdit.rows[i].length===0,'cascade')
  }
 }
}
start(10)
for(let i=0;i<5;i++){
 pickSkills(i)
 for(let k=0;k<20;k+=2){inspectSkill(k);study(k)}
 ok(buildEdit.rows[i].length===10,'path')
 inspectSkill(19);previewSwap(19);previewSwap(19,true)
 ok(buildEdit.rows[i].includes(19)&&!buildEdit.rows[i].includes(18),'swap')
 // Compare both directions against the row that will be committed.
 for(const target of [18,19]){
  inspectSkill(target)
  const originalForecast=forecastValues
  let proposed
  try{
   forecastValues=(hero,rows,lv,r)=>{
    proposed=rows[hero].slice()
    return originalForecast(hero,rows,lv,r)
   }
   ok(forecastHTML(target,20).includes('After mastery swap'),'swap label')
  }finally{forecastValues=originalForecast}
  ok(validBuild(proposed,10)&&proposed.includes(target)&&!proposed.includes(target^1),'exclusive mastery forecast')
  previewSwap(target);previewSwap(target,true)
  ok(!changedRow(proposed,buildEdit.rows[i]),'forecast matches swap')
 }
 resetMenu();refundSkills(-1);ok(panel==='Refund skills','reset confirmation')
 confirmRefund();ok(!buildEdit.rows[i].length,'reset')
 inspectSkill(0);study(0)
}
previewSkills();applySkills();ok(s.talent.every(a=>a.length===1),'apply')
start(3);s.unread[0]=48;filterSkills(1);jumpNew();ok(buildEdit.jump.k===4,'jump');inspectSkill(4);closeInspection();jumpNew();ok(buildEdit.jump.k===5&&buildEdit.filters[0]===0,'cross branch');inspectSkill(5);closeInspection();ok(!s.unread[0],'cleared')
start(5)
inspectSkill(0);study(0);inspectSkill(2);study(2)
pickSkills(1);inspectSkill(1);study(1)
endSkills();ok(panel==='Unsaved changes','discard guard');discardBuild()
ok(s.talent.every(row=>!row.length),'discard leaves story alone')
start(5)
inspectSkill(0);study(0);inspectSkill(3);study(3)
resetMenu();refundSkills(-2)
ok(panel==='Refund skills'&&buildEdit.refund.keep.length===0,'branch dependency')
confirmRefund();stepBuild()
ok(buildEdit.rows[0].length===2,'branch undo')
inspectSkill(0);skillsPage()
ok(buildEdit.rows[0].length===2,'reopen keeps edits')
ok(new Set(branchMarks.flat()).size===10&&names.every((_,i)=>pathIcon(i,18)===pathIcon(i,0)&&pathIcon(i,19)===pathIcon(i,1)),'marks')
toggleMotion();ok(motionReduced(),'motion');toggleMotion();ok(!motionReduced(),'default')
return {checks:n,forecasts:count}
}
