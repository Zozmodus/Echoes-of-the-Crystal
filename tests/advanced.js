()=>{
 let checks=0
 const check=(v,m)=>{if(!v)throw Error(m);checks++}
 for(const xp of [0,439,440,441,1570]){
  s={...fresh(),started:true,xp}
  reconcileSkills(s)
  check(writeSlot(1),'save')
  s=readSlot(1)
  const before=JSON.stringify(s)
  for(let i=0;i<5;i++){
   const a=advancedState(i)
   check(a.earned===(xp>=440),'threshold')
   check(advancedGuide(i).includes(a.name)===a.earned,'guide disclosure')
   check(a.usable===(i===0&&xp>=440)&&available('move',i,a.slot)===a.usable,'publication')
   check(visibleMoves(i).length===(i===4||i===0&&xp>=440?4:3),'core moves')
  }
  check(JSON.stringify(s)===before,'save mutation')
 }
 render=()=>{}
 for(const xp of [439,440]){
  s={...fresh(),started:true,xp}
  reconcileSkills(s);spawn();roam();startWild([0]);finish(true)
  check(level()>=5&&outcome(true).includes('Advanced ability milestone')===(xp===439),'victory crossing')
  backFromBattle()
 }
 // Stand-in definitions exercise publication without shipping a combat command.
 toolsOn=testOrigin=true
 for(let i=1;i<5;i++){
  const {slot,name,id}=advancedState(i)
  const size=skills[i].length
  skills[i][slot]=[name,'test',id]
  check(!available('move',i,slot),'incomplete command')
  moveCards[i][slot]=[name,'Physical']
  skillCooldowns[i][slot]=3
  check(moveInfo(i,slot)[0]===name&&moveIcon(i,slot),'book entry')
  for(simulated=1;simulated<=10;simulated++){
   check(available('move',i,slot)===(simulated>=5),'lab level gate')
   check(visibleMoves(i).includes(slot)===(simulated>=5),'visible list')
  }
  simulated=0
  check(advancedState(i).usable,'return from practice')
  skills[i].length=moveCards[i].length=skillCooldowns[i].length=size
 }
 return {checks}
}
