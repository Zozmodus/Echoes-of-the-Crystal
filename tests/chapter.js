async()=>{
 shieldIcon=()=>""
 render=toast=()=>{}
 setTimeout=f=>{f();return 0}
 playCutscene=(_,done)=>done()
 Math.random=()=>.15
 let stepsTaken=0,battles=0,checks=0
 const ok=(v,label)=>{if(!v)throw Error(label+' in '+s.zone+' at '+s.x+','+s.y);checks++}
 function visit(kind,id=0){
  roam()
  const o=optionsHere().find(o=>o.kind===kind&&(typeof id==='string'?o.label===id:o.id===id))
  ok(o,'missing '+kind+id)
  seek(o)
  let limit=200
  while(route.length&&--limit)walk(route.shift(),++stepsTaken*200)
  ok(limit&&!pendingFight,'walk '+kind)
  arrive()
 }
 function reload(){
  const state=JSON.stringify({...s,stamp:0})
  ok(writeSlot(1),'manual save');loadSlot(1)
  ok(JSON.stringify({...s,stamp:0})===state,'restore')
 }
 async function fight(){
  ok(mode==='fight','fight');battles++
  let turn=0
  while(mode==='fight'&&++turn<300){
   const i=b.i
   if(mustRelease())await releaseArc(0)
   else if(i===4&&!cooldownLeft(4,0)&&b.hp.some((x,j)=>x&&x<cap(j)*.65))await act(0)
   else if(i===0&&!cooldownLeft(0,1)&&b.r%2===0)await act(1)
   else if(i===3)await act(b.dot[0]&&!cooldownLeft(3,1)?1:0)
   else if(i===1)await act(cooldownLeft(1,2)?0:2)
   else if(i===2&&b.hunger<10)await act(2)
   else await common(0)
  }
  ok(mode==='win','battle '+b.ids+' '+mode)
  backFromBattle()
 }
 function talk(){
  ok(mode==='talk','dialogue')
  for(let n=0;mode==='talk'&&n<40;n++)next()
  const old=b;next();ok(old===b,'repeated next')
 }
 for(const story of [false,true])for(const extra of [false,true]){
  showTitleScreen();pacePage(true);choosePace(story,true)
  ok(s.storyPace===story,'pace choice')
  ok(s.started&&s.zone===0,'arrival')
  s.rate=0
  visit('inn');ok(s.zone===7,'inn');visit('door')
  if(extra)for(const j of [0,1]){visit('quest',j);takeQuest(j)}
  visit('story');talk();await fight();reload()
  visit('exit')
  if(extra){
   for(const j of [7,10,12])visit('herb',j)
   visit('hunt');await fight()
   visit('travel',0)
   for(const j of [0,1]){visit('quest',j);claim(j)}
   visit('exit');visit('travel',1);visit('house','Bakehouse')
   s.bread=true;save();visit('exit')
   visit('travel',4);for(let j=0;j<4;j++)visit('chest',j)
   visit('boss',5);challenge(5);await fight();visit('exit')
  }
  visit('travel',2);leaveInn();ok(s.zone===2,'duplicate opening')
  visit('story',1);talk();await fight();reload();visit('exit')
  visit('travel',3)
  if(extra){visit('shop');sel=2;buyGear(0,3);ok(s.equipment[2][0]===3,'purchase')}
  visit('story',2);talk();await fight();reload();visit('exit')
  if(extra){
   visit('travel',5);for(let j=4;j<8;j++)visit('chest',j)
   visit('boss',9);challenge(9);await fight();visit('exit')
   visit('travel',3);visit('exchange');sellReport();visit('exit')
  }
  visit('travel',0);visit('boat');talk()
  ok(s.won&&s.chapter===3,'ferry')
  if(extra){
   visit('boat');collectLoafReward();visit('boat');collectHoney()
   ok(s.delivered&&s.honey&&s.paid&&s.opened.length===8&&s.badges.length===2&&s.quests.every(q=>q===2),'optional progress')
  }else ok(!s.equipment.flat().some(Boolean)&&!s.talent.flat().length&&!s.badges.length&&!s.quests.some(Boolean),'minimal route')
  reload();ok(s.won&&readSlot(0).won,'completion persists')
 }
 return {checks,battles,stepsTaken}
}
