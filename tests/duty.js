async()=>{
 let checks=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m+' '+[mode,panel,s.zone,s.x,s.y,personalStage(0)])}
 render=()=>{};statusUI.active=()=>false;setTimeout=f=>{f();return 0};Math.random=()=>.999
 s={...fresh(),started:true,xp:820,personal:[2,0,0,0,0]};reconcileSkills(s);spawn(7,12,10);s.homeTown=2;roam()
 ok(personalPublished(0)&&!available('move',0,7),'older opening')
 for(let n=2;n<=4;n++){
  for(let k=0;k<6&&panel!==wolfQuest;k++){
   personalPage(0);dutyRoute()
   while(route.length)walk(route.shift(),performance.now())
   if(goal)arrive()
  }
  ok(panel===wolfQuest,'reach scene '+n)
  ok(readSlot(0)?.personal[0]===n,'save before scene')
  for(let j=0;j<dutyScenes[n].length;j++){
   const tag=ui().innerHTML.match(/<div class=dutyDialogue[^>]*>/)?.[0]
   ok(tag,'live dialogue')
   if(j===dutyScenes[n].length-1){
    ok(!tag.includes('onclick'),'explicit confirmation')
    dutyNext(n,j)
   }else{
    const action=tag.match(/onclick="([^"]+)"/)[1]
    Function(action).call({isConnected:true})
    ok(dutyCursor.j===j+1,'single tap')
   }
  }
 }
 ok(ravager()&&mode==='fight'&&b.shaken&&b.life===2450,'pass')
 const stock=s.bag.join()
 b.stock[0]++;finish(false)
 ok(s.bag.join()===stock&&!personalLearned(0),'defeat')
 retryBattle();ok(b.shaken&&b.mark===1,'retry')
 earnResolve(5);ok(b.resolve===2,'shaken')
 await advanceTurn(b.order.at(-1))
 ok(b.link?.left===1&&b.awake&&available('move',0,7)&&!personalLearned(0),'trial')
 b.cmd='escape';escapeBattle()
 ok(mode==='world'&&!available('move',0,7)&&personalStage(0)===4,'escape')
 startWild([6],'duty');ok(b.shaken&&!b.link,'clean restart')
 await advanceTurn(b.order.at(-1))
 await advanceTurn(b.order.at(-1))
 ok(!b.link&&b.r===3&&predator(),'expires')
 b.life=0;await advanceTurn(b.i)
 ok(mode==='win'&&personalLearned(0)&&personalLearned(0,readSlot(0))&&s.xp===820,'victory')
 backFromBattle();ok(panel===wolfQuest&&lessonCursor.i===0,'ending')
 lessonRows(0).forEach(()=>nextLesson(lessonCursor.id))
 ok(panel==='Personal quest','journal')
 roam();startWild([0]);b.i=0;b.order=[0,1,2,3,4]
 await act(7);await act(7,0);ok(b.picking&&!b.link,'no self target')
 await act(7,3)
 ok(b.link?.left===2&&cooldownLeft(0,7)===3,'cast')
 const hp=b.hp.slice()
 b.sh[0]=5;b.sh[3]=10
 await receiveStrike(null,[[0,10],[3,65],[3,35]],true)
 ok(hp[0]-b.hp[0]===45&&hp[3]-b.hp[3]===50,'combined packets with barriers')
 for(let i=0;i<3;i++)await receiveStrike(null,[[3,10]],false)
 ok(b.coverGain===4,'resolve cap')
 b.hp[0]=1;await receiveStrike(null,[[3,10]],true)
 ok(!b.hp[0]&&!b.link,'cover falls')
 // Real move choices at both ends of the eligible level range, without gear upgrades.
 let wins=0
 for(const xp of [440,620,820,1570])for(let j=1;j<=30;j++){
  let seed=j
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  s={...fresh(),started:true,xp,personal:[4,0,0,0,0]};reconcileSkills(s);spawn(4,22,7);roam();startWild([6],'duty')
  let t=0
  while(mode==='fight'&&++t<125){
   if(b.awake&&xp<820)ok(!available('move',0,7)&&!visibleMoves(0).includes(7),'script only')
   if(mustRelease())await releaseArc(0)
   else{
    const i=b.i,k=[[1,2,0],[2,3,0],[2,3,0],[0,3,1],[3,0,1]][i].find(k=>!cooldownLeft(i,k))
    await act(k)
   }
  }
  if(mode!=='win')throw Error([mode,xp,j,t,b.i,b.life,b.r,b.hp])
  ok(personalLearned(0)&&available('move',0,7)===(xp>=820),'earned and gated')
  wins++
 }
 return {checks,wins}
}
