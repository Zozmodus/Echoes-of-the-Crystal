()=>{
 let checks=0,legal=0,refunds=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 const stub={remove(){},focus(){},classList:{add(){},remove(){}},setAttribute(){},getAttribute(){return ''},removeAttribute(){},closest(){return stub},querySelector(){return stub},scrollTop:0,clientHeight:340,scrollHeight:550}
 ui().querySelector=()=>stub
 function start(lv){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  reconcileSkills(s);sel=0;spawn();roam();buildEdit=null;skillsPage()
 }
 start(10)
 inspectSkill(0);study(0);previewSkills()
 const draft=buildEdit.rows
 for(const bad of [draft.slice(0,4),draft.concat([[]]),[...draft.slice(0,4),[0,0]],[[2],...draft.slice(1)],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],...draft.slice(1)]]){
  buildEdit.rows=bad;applySkills()
  ok(buildEdit&&s.talent.every(r=>!r.length),'invalid party applied')
 }
 buildEdit.rows=draft;applySkills();applySkills()
 draft[0].push(1)
 ok(same(s.talent[0],[0]),'detached draft changed committed row')
 for(let lv=1;lv<=10;lv++){
  for(let path=0;path<4;path++){
   start(lv)
   const before=JSON.stringify(s.talent)
   for(let i=0;i<5;i++){
    pickSkills(i)
    const row=Array.from({length:path===3?0:lv},(_,j)=>j*2+(path===2?(i+j)%2:path))
    if(row.length)editRow(row,'Path')
    ok(same(buildEdit.rows[i],row),'path blocked')
   }
   if(path!==3){
    stepBuild();stepBuild();ok(!buildEdit.rows[3].length,'cross hero undo')
    stepBuild(true);stepBuild(true)
    previewSkills()
    ok(!/NaN|undefined|Infinity/.test(ui().innerHTML),'review numbers')
    ok(JSON.stringify(s.talent)===before,'preview mutated story')
    const predicted=names.map((_,i)=>buildValues(i,buildEdit.rows,lv))
    applySkills()
    const saved=prepareJourney(JSON.parse(localStorage.getItem(records[0]))).q
    ok(same(saved.talent,s.talent)&&same(saved.sp,s.sp),'saved SP')
    names.forEach((_,i)=>{
     ok(spentSP(s.talent[i])+s.sp[i]===spBudget[lv],'budget')
     ok(predicted[i]['Max HP']===cap(i)&&predicted[i].Attack===attribute(i,0)&&predicted[i]['Basic damage']===attackValue(i),'preview mismatch')
    })
    skillsPage()
    for(let i=0;i<5;i++){pickSkills(i);resetMenu();refundSkills(-1);confirmRefund();confirmRefund()}
    previewSkills();applySkills()
   }
   ok(s.talent.every(r=>!r.length)&&s.sp.every(v=>v===spBudget[lv]),'full refund')
  }
 }
 start(10)
 for(let n=0;n<54;n++)editRow(n%2?[]:[0],'Repeat')
 ok(buildEdit.undo.length===50,'history cap')
 stepBuild();editRow([1],'Branch');stepBuild(true)
 ok(same(buildEdit.rows[0],[1])&&!buildEdit.redo.length,'stale redo')
 editRow([0,1,2,4],'Hybrid')
 inspectSkill(0);refundSkills(0)
 ok(same(buildEdit.rows[0],[1,2,4]),'alternate prerequisite')
 inspectSkill(1);refundSkills(1)
 ok(ui().innerHTML.includes('2 dependent skills'),'refund warning')
 drawSkills();confirmRefund()
 ok(same(buildEdit.rows[0],[1,2,4]),'cancelled cascade')
 previewSkills();s.talent[0]=[0];reconcileSkills(s);applySkills()
 ok(buildEdit&&same(s.talent[0],[0]),'stale preview applied')
 endSkills();discardBuild()
 start(5);save()
 const record=localStorage.getItem(records[0]),write=localStorage.setItem
 inspectSkill(0);study(0);previewSkills()
 localStorage.setItem=()=>{throw Error('Quota')}
 try{applySkills()}finally{localStorage.setItem=write}
 ok(!saveOK&&same(s.talent[0],[0])&&localStorage.getItem(records[0])===record,'session-only edit')
 save();ok(saveOK,'save recovery')
 const story=localStorage.getItem(records[0])
 bestiary.forEach((_,id)=>icons[id]='stub')
 toolsOn=true;panel='Developer Tools';openLab();skillsPage(true)
 editRow([1,3],'Lab');previewSkills();applySkills()
 ok(same(labPlan[0],[1,3])&&same(s.talent[0],[0]),'practice allocation')
 leaveLab()
 ok(!testOrigin&&same(s.talent[0],[0])&&localStorage.getItem(records[0])===story,'practice save leak')
 // Independent bitmask oracle for all level 10 combinations and their refunds.
 for(let mask=0;mask<1<<20;mask++){
  const row=[]
  let gap=false,valid=true,total=0
  for(let j=0;j<10;j++){
   const bits=(mask>>(2*j))&3
   if(!bits)gap=true
   else if(gap||j===9&&bits===3)valid=false
   for(let p=0;p<2;p++)if(bits&(1<<p)){row.push(2*j+p);total+=[1,1,1,2,2,2,3,3,3,4][j]}
  }
  ok(validBuild(row,10)===(valid&&total<=24),'legality '+mask)
  if(!valid||total>24)continue
  legal++
  for(const k of row){
   const left=afterRefund(row,k)
   const expected=row.filter(n=>n!==k&&(row.includes(k^1)||n<k))
   ok(same(left,expected)&&validBuild(left,10),'cascade '+mask)
   refunds++
  }
 }
 return {checks,legal,refunds}
}
