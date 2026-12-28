async()=>{
 render=save=toast=()=>{}
 roam=()=>{mode='world'}
 setTimeout=f=>{f();return 0}
 Math.random=()=>.25
 let checks=0,casts=0
 const check=(ok,label)=>{checks++;if(!ok)throw Error(label)}
 const expected=[[0,1,1],[0,0,1],[0,1,0],[0,1,2],[1,0,1,2]]
 function setup(i){
  s={...fresh(),started:true,xp:thresholds[9]};reconcileSkills(s)
  mode='world';startWild([9,8]);b.order=[i,(i+1)%5];b.i=i
 }
 for(let i=0;i<5;i++)for(const [k,duration] of expected[i].entries())for(const miss of (i===1?[false,true]:[false])){
  setup(i);openCmd('ability')
  Math.random=()=>miss?.999:0
  await act(k)
  if(b.picking)await act(k,0)
  casts++
  let left=Math.max(0,duration-Number(miss))
  const verify=()=>check(cooldownLeft(i,k)===left,'timer '+[i,k,left])
  check(b.i===(i+1)%5,'one action');verify()
  completeCooldownTurn(b.i,-1,false);verify()
  b.hp[i]=0;completeCooldownTurn(i,-1,false);verify()
  b.hp[i]=1;b.i=i;openCmd('ability')
  if(left){
   check(cooldownBadge(i,k).includes(left+' turn'),'badge')
   await act(k);check(b.i===i&&!b.picking,'cooldown lock')
   while(left){completeCooldownTurn(i,-1,false);left--;verify()}
   check(cooldownBadge(i,k).includes('Ready'),'freshly available')
  }
  resetCooldowns();verify()
 }
 for(const type of [0,1,2]){
  setup(4);b.cooldowns[4][3]=2;b.hp[1]--
  if(type===2){openCmd('items');chooseItem(0)}
  await Promise.all([common(type,1),common(type,1)])
  check(b.cooldowns[4][3]===1&&b.i===0,'duplicate command')
 }
 for(const [i,k] of [[2,1],[4,2]]){
  setup(i);selectEnemy(1);openCmd('ability');await act(k);selectEnemy(0)
  check(b.picking&&b.index===1,'ally selection target lock')
  openCmd('ability');await act(k,0)
  check(!b.picking&&b.i===i&&!cooldownLeft(i,k),'cancel ally selection')
 }
 setup(0);openCmd('items');b.hp[0]--;chooseItem(0);openCmd('items')
 check(b.item===null,'cancelled item')
 await act(0);check(b.i===0,'stale ability from inventory')
 openCmd('main');openCmd('target');check(b.cmd==='main','orphan target')
 selectEnemy('1');selectEnemy(-1);check(!b.index,'bad target')
 busy=true;selectEnemy(1);busy=false;check(!b.index,'animation lock')
 statusUI.active=()=>true;selectEnemy(1);openCmd('ability')
 check(!b.index&&b.cmd==='main','inspection lock');statusUI.active=()=>false
 setup(0);b.order=[0,2,3];b.nap=1;b.cooldowns[2][1]=1
 await advanceTurn(0)
 check(b.i===3&&!cooldownLeft(2,1),'sleep counts once')
 setup(3);b.instability=20;b.cooldowns[3][2]=2
 await common(0);check(b.i===3&&cooldownLeft(3,2)===2,'overload lock')
 await releaseArc(2);check(b.i===4&&cooldownLeft(3,2)===1,'release spends turn')
 setup(0);b.cooldowns[0][1]=1;b.resolve=20;b.cmd='ability';await unleash(3)
 check(!b.resolve&&!cooldownLeft(0,1)&&b.bastion===2,'finisher')
 setup(4);b.harmony=20;b.cooldowns[4][3]=2;openCmd('primal');await act(3,undefined,true)
 check(!b.harmony&&cooldownLeft(4,3)===1&&b.sanctuary===2,'awakened turn')
 setup(0);b.resolve=15;b.cooldowns[0][2]=1
 await receiveStrike(b.units[0],[[0,1]],false)
 const hp=b.units[0].hp
 await receiveStrike(b.units[0],[[0,1]],false)
 check(hp<3050&&b.units[0].hp===hp&&cooldownLeft(0,2)===1,'single counter, no timer tick')
 setup(3);b.order=[3];b.units[0].hp=1;b.units[0].dot=[1,1];b.units[1].dot=[2,2]
 await advanceTurn(3)
 check(b.index===1&&b.units[0].hp===0&&b.instability===2,'retarget and count each effect once')
 setup(4)
 // Cross armor tiers with magic/physical, Defend, Roar, Bastion and Sanctuary.
 let defense=0
 for(let rank=0;rank<=3;rank++)for(let mask=0;mask<32;mask++)for(let j=0;j<5;j++){
  s.equipment[j][1]=rank
  const magic=!!(mask&1),guard=!!(mask&2),roar=!!(mask&4),wall=!!(mask&8),sanctuary=!!(mask&16)
  b.r=magic?2:1;b.block[j]=guard;b.ward=+roar;b.bastion=+wall;b.sanctuary=+sanctuary
  const raw=magic?Math.round(currentEnemy()[4]*(sanctuary?.5:roar?(100-roarPercent())/100:1)):currentEnemy()[3]
  const reduction=magic?0:Math.max(wall?25:0,sanctuary?sanctuaryPhysical():0)
  const net=raw-Math.floor(attribute(j,magic?4:1)/3)-2*rank
  check(incoming(j)===Math.max(1,Math.ceil(net*((100-reduction)/100)/(guard?2:1))),'defense order')
  defense++
 }
 setup(4);b.order=[4];b.hp[1]=0;b.regen[1]=3;b.regenPower[1]=99
 b.regen[0]=1;b.regenPower[0]=999;b.ward=1;b.sanctuary=1;b.bastion=1
 await advanceTurn(4)
 check(!b.hp[1]&&!b.regen[1]&&!b.regenPower[1]&&!shield(1,15),'fallen ally')
 check(!b.ward&&!b.sanctuary&&!b.bastion&&!b.regen[0]&&b.hp[0]===cap(0),'expiry and healing cap')
 for(const outcome of ['escape','loss','win']){
  setup(1);selectEnemy(1)
  b.units.forEach(u=>{u.dot=[3,2];u.weaken=2})
  b.ailments[0].push('test');b.block.fill(true);b.sh.fill(12)
  b.cooldowns[0][1]=1;b.regen.fill(3);b.regenPower.fill(7)
  Object.assign(b,{item:1,cmd:'escape',rage:20,hunger:15,harmony:20,instability:19,resolve:20,ward:2,bastion:1,sanctuary:2})
  if(outcome==='escape')escapeBattle()
  else{b.picking=true;finish(outcome==='win')}
  check(b.units.every(u=>!u.dot.some(Boolean)&&!u.weaken)&&!b.ailments.flat().length,'effects cleared')
  check(![...b.block,...b.sh,...b.regen,...b.regenPower,...b.cooldowns.flat(),b.ward,b.bastion,b.sanctuary,b.rage,b.resolve,b.hunger,b.instability,b.harmony].some(Boolean),'party reset')
  selectEnemy(1);openCmd('items')
  check(!b.index&&!b.picking&&b.item===null&&b.cmd==='main','commands cleared')
  if(outcome==='loss'){retryBattle();check(mode==='fight'&&!b.finished&&!b.cooldowns.flat().some(Boolean),'retry')}
 }
 return {checks,casts,defense}
}
