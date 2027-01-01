()=>{
 render=toast=()=>{}
 statusUI.active=()=>false
 s={...fresh(),started:true,xp:820,personal:[5,0,0,0,0]}
 grantTechnique(s,0);reconcileSkills(s);spawn();roam()
 let checks=0
 function ok(v,label){if(!v)throw Error(label);checks++}
 function tap(className){
  const tag=ui().innerHTML.match(new RegExp('<div class='+className+'[^>]*>'))?.[0]
  ok(tag,'missing dialogue '+className)
  const code=tag.match(/onclick="([^"]+)"/)?.[1]
  return code?Function(code):null
 }
 const before=JSON.stringify(s)
 for(const n of [2,3,4,5]){
  dutyPage(n,0,true)
  for(let j=0;j<dutyScenes[n].length;j++){
   ok(dutyCursor?.j===j&&dutyCursor.n===n,'wrong cue '+n+' '+j)
   const click=tap('dutyDialogue')
   if(j===dutyScenes[n].length-1){
    ok(!click,'text must never confirm an exit or battle')
    dutyNext(n,j)
   }else{
    ok(click,'missing tap')
    click.call({isConnected:true})
    click.call({isConnected:false})
    dutyNext(n,j)
    ok(dutyCursor.j===j+1,'stale tap skipped a line')
   }
  }
 }
 showLesson(0,0,'memory')
 for(let j=0;j<10;j++){
  ok(lessonCursor.j===j,'overlook line '+j)
  const click=tap('personalHead')
  if(j<9){click.call({isConnected:true});click.call({isConnected:false})}
 }
 ok(before===JSON.stringify(s),'replay changed progression')
 return {checks}
}
