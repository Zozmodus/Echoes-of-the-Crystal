()=>{
 let checks=0
 const ok=(v,m)=>{checks++;if(!v)throw Error(m)}
 render=toast=()=>{};statusUI.active=()=>false
 const begin=(xp,storyPace=false)=>{
  s={...fresh(),started:true,xp,storyPace};reconcileSkills(s);spawn();roam()
 }
 const state=k=>questState(questBook[k])
 begin(0)
 ok(new Set(questBook.map(d=>d.id)).size===9,'unique IDs')
 ok(new Set(questBook.map(d=>d.kind)).size===4,'four categories')
 for(let i=0;i<2;i++){
  ok(state(i).state==='available','side offer')
  takeQuest(i,true);ok(state(i).tracked&&state(i).state==='active','tracking')
  if(i===0)s.found=[7,10,12];else s.kills=3
  ok(state(i).state==='ready','turn in')
  s.track=3;claim(i);const gold=s.gold;claim(i);track(i)
  ok(state(i).done&&s.gold===gold&&state(3).tracked,'single award and preserved pin')
 }
 for(const [i,lv] of [3,5,9,9].entries()){s.chapter=i;ok(state(2).recommended===lv,'story level')}
 s.won=true;ok(state(2).done,'ferry')
 for(const a of [[9],[5],[9,5]]){
  s.badges=a;ok(state(3).recommended===(a.includes(5)?10:6)&&state(3).done===(a.length===2),'seals')
 }
 for(const pace of [false,true]){
  for(const xp of [439,440,619,620,819,820,1570]){
   begin(xp,pace)
   for(let i=0;i<5;i++){
    const a=state(4+i)
    ok(a.eligible===(xp>=440)&&a.recommended===7&&!a.usable,'discovery')
   }
   interact(optionsHere().find(o=>o.kind==="inn"))
   ok(state(4).state===(xp<440?'locked':'active'),'start')
   if(xp<440)continue
   s.personal[0]=5;delete s.personalPin
   ok(state(4).done&&available('move',0,7)===(xp>=820),'separate use requirement')
   ok(writeSlot(1)&&personalLearned(0,readSlot(1)),'early save')
   backupPage();const code=$('journey').value
   begin(0);backupPage(true);$('journey').value=code;importJourney();confirmJourney()
   ok(s.xp===xp&&state(4).done&&state(4).usable===(xp>=820)&&s.storyPace===pace,'backup')
  }
  begin(819,pace);s.personal=[5,0,0,0,0];startWild([0]);finish(true)
  ok(b.activated.length===1&&outcome(true).includes(intercession)&&available('move',0,7),'automatic')
  backFromBattle();startWild([0]);finish(true);ok(!b.activated.length,'once')
  begin(819,pace);startWild([0]);finish(true)
  ok(!available('move',0,7)&&!b.activated.length,'no free reward')
 }
 return {checks}
}
