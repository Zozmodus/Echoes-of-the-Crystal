()=>{
 let checks=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=()=>{};statusUI.active=()=>false;Math.random=()=>.99
 function setup(story){
  s={...fresh(),started:true,storyPace:story};reconcileSkills(s);spawn();roam()
 }
 const storyCoins=[12,21,63,32,107,57,63,90,180,315]
 for(const story of [false,true]){
  setup(story)
  for(const [id,row] of bestiary.entries()){
   const old=s.gold,amount=story?storyCoins[id]:row[7]
   startWild([id]);finish(true);finish(true)
   ok(s.gold===old+amount&&b.coin===amount&&b.goldBonus===amount-row[7],'coin '+id)
   ok(readSlot(0).gold===s.gold,'saved once')
   ok(outcome(true).includes('Story bonus')===story,'pace label')
   if(story&&id===6)ok(outcome(true).includes('Story bonus · +43 XP · +21 gold'),'combined breakdown')
   backFromBattle()
  }
  startWild([3,3]);finish(true)
  ok(b.coin===(story?63:42),'round total once')
  backFromBattle()
  for(const id of [5,9]){
   const base=id===5?59:210,paid=story?Math.round(base*1.5):base
   for(const extra of [25,0]){
    const old=s.gold;challenge(id);finish(true);finish(true)
    ok(b.coin===paid+extra&&s.gold===old+b.coin,'seal payout')
    ok(b.goldBonus===paid-base&&b.sealGold===extra,'seal excluded')
    ok(outcome(true).includes('Seal reward')===!!extra,'seal label')
    backFromBattle()
   }
  }
  const old=s.gold
  sellReport();sellReport();ok(s.gold===old+150,'report')
  chest(0);chest(0);ok(s.gold===old+195,'chest')
  s.found=[7,10,12];s.kills=3;s.quests=[1,1];claim(0);claim(1)
  ok(s.gold===old+340,'quest hand-ins')
  const prior=s.gold
  startWild([9]);finish(false);ok(s.gold===prior,'loss')
  retryBattle();b.cmd='escape';escapeBattle();ok(s.gold===prior,'escape')
  s.xp=820;s.personal=[4,0,0,0,0];reconcileSkills(s);spawn(4,22,7);roam()
  startWild([6],'duty');finish(true)
  ok(s.gold===prior&&s.xp===820&&personalLearned(0),'ability reward')
 }
 storyRates.gold=125
 const split=battleRewards(40,20,true)
 ok(split.reward===60&&split.coin===25,'independent rates')
 storyRates.gold=150
 return {checks}
}
