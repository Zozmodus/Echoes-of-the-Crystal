()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false
 const road=makeLand(4).objs
 function check(kind,target){
  const step=trackedStep(),o=stepObject(step)
  ok(o?.kind===kind,'next step '+kind+' at '+s.zone)
  ok(marker(o)?.tracked,'tracked local marker '+kind)
  ok(pathTo(o.x,o.y),'reachable '+kind)
  const dest=atlasObjective(step,road)
  ok((dest.kind==='travel'?dest.id:dest.kind)===target,'atlas '+target)
 }
 for(const storyPace of [true,false]){
  s={...fresh(),started:true,xp:440,storyPace};reconcileSkills(s);spawn();roam()
  const before=JSON.stringify(s)
  changeTracker(1)
  ok(trackerHTML(trackedStep()).includes('Lantern Span')&&localStorage.getItem(trackerKey)==='Expanded','expanded')
  changeTracker(2);ok(!trackerHTML(trackedStep()),'hidden')
  changeTracker(0);ok(!trackerHTML(trackedStep()).includes('Lv '),'compact')
  ok(JSON.stringify(s)===before,'display is not journey data')
  check('story',0);s.chapter=1;check('exit',2)
  spawn(4,5,16);check('travel',2)
  spawn(2,12,11);check('story',2)
  s.track=0;s.quests[0]=1;s.found=[7,10];check('exit','herb')
  spawn(4,5,16);check('herb','herb')
  ok(trackedStep().a.text.includes('2/3'),'live count')
  s.found.push(12);check('travel',0);spawn(0,12,14);check('quest',0)
  ok(trackedStep().mark.state===3,'turn in')
  s.track=1;s.quests[1]=1;check('exit','hunt')
  s.track=3;check('exit',4);spawn(5,3,16);check('boss',4)
  s.badges=[5];check('exit',5);s.badges.push(9);ok(!trackedStep(),'finished')
  s.personalPin=1;s.personal=[2,0,0,0,0];check('exit',2)
  spawn(2,12,11);check('inn',2)
  s.homeTown=2;spawn(7,12,10);check('rest',2)
  ok(!marker(optionsHere().find(o=>o.kind==='door')),'no competing exit')
  ok(currentPlace()==='Frostpine Inn'&&trackedStep().here,'correct inn')
  s.personal[0]=3;check('door',2);spawn(2,4,7);check('exit',2)
  s.personal[0]=4;check('exit','pass');spawn(4,22,5);check('pass','pass')
  ok(!directionCard(trackedStep()).includes('stranded'),'spoiler protection')
  s.passSeen=true;ok(trackedStep().a.text.includes('stranded'),'retry')
  delete s.personalPin;s.track=4
  ok(!trackedStep()&&!directionCard(null),'untracked')
 }
 return {checks}
}
