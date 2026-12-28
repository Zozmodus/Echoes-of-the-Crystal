async()=>{
 render=save=toast=()=>{}
 roam=()=>{mode='world'}
 statusUI.active=()=>false
 setTimeout=f=>{f();return 0}
 Math.random=()=>.4
 let checks=0
 function eq(a,v,label){
  checks++
  if(a!==v)throw Error(label+' got '+a+' expected '+v)
 }
 function setup(ids=[8],actor=0){
  s={...fresh(),started:true}
  startWild(ids)
  b.order=[actor];b.i=actor
 }
 function won(){
  eq(mode,'win','victory')
  const state=JSON.stringify(s)
  finish(true);retryBattle();escapeBattle()
  eq(JSON.stringify(s),state,'settle only once')
  eq(b.harmony+b.hunger+b.rage+b.resolve+b.instability,0,'gauge cleanup')
 }
 for(const effect of [0,1]){
  setup()
  b.life=1;b.dot[effect]=1
  await advanceTurn(0)
  eq(b.units[0].slayer,3,'tick attribution')
  won()
 }
 setup()
 b.guard=true;b.resolve=20;b.life=1;b.sh[0]=barrierCap(0)
 await advanceTurn(0)
 eq(b.units[0].slayer,0,'counter victory')
 won()
 setup([0,1,0,1],3)
 b.hp[3]=1;b.instability=20
 b.units.forEach(u=>u.hp=1)
 await releaseArc(0)
 eq(b.hp[3],1,'nonlethal recoil')
 eq(s.counts.slice(0,2).join(),'2,2','multi-KO ledger')
 eq(s.xp,96,'multi-KO XP')
 won()
 setup([0],2)
 b.hunger=19;b.life=1;b.cmd='ability'
 await act(2)
 eq(b.nap,0,'no sleep on victory')
 won()
 setup([0],4)
 b.harmony=19;b.life=1;b.cmd='ability'
 await act(1)
 won()
 setup()
 b.hp.fill(1);b.r=2;b.stock[0]--
 await advanceTurn(0)
 eq(mode,'loss','total wipe')
 eq(b.hp.some(Boolean),false,'no revival on wipe')
 eq(s.bag[0],4,'loss refunds stock')
 retryBattle()
 const retry=b
 retryBattle()
 eq(b,retry,'duplicate retry')
 eq(b.stock[0],4,'fresh retry stock')
 eq(b.hp.every((v,j)=>v===cap(j)),true,'retry HP')
 setup()
 b.order=[0,1,2,3,4];b.stock[0]=0
 openCmd('items');chooseItem(0);chooseItem(1);chooseItem(2)
 eq(b.cmd,'items','empty stock or invalid targets')
 b.hp[3]-=10;chooseItem(0)
 eq(b.cmd,'items','exhausted item')
 chooseItem(1);b.hp[4]=0;chooseItem(2)
 eq(b.item,1,'stale tap cannot replace selected item')
 await Promise.all([common(2,3),common(2,3)])
 eq(b.stock[1],0,'single spend')
 eq(b.i,1,'single turn')
 eq(b.hp[3],cap(3),'effective healing')
 b.cooldowns[4][0]=1
 openCmd('items');chooseItem(2);await common(2,4)
 eq(b.hp[4],50,'revive')
 eq(cooldownLeft(4,0),1,'revival preserves cooldown')
 chooseItem(0);escapeBattle()
 eq(mode,'fight','stale escape')
 openCmd('escape');busy=true;escapeBattle()
 eq(mode,'fight','busy escape')
 busy=false;escapeBattle()
 eq(mode,'world','escape')
 eq(s.bag.join(),b.stock.join(),'escape stock')
 eq(s.xp,0,'no escape rewards')
 const after=JSON.stringify(s)
 b.stock[0]=9;escapeBattle()
 eq(JSON.stringify(s),after,'duplicate escape')
 setup()
 b.sh[0]=barrierCap(0)-1
 eq(shield(0,99),1,'barrier overflow')
 eq(heal(0,100),0,'overheal')
 return {checks}
}
