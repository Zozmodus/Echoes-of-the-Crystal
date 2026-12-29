async()=>{
 render=()=>{};statusUI.active=()=>false;setTimeout=fn=>{fn();return 0}
 let checks=0,casts=0
 const check=(v,label)=>{checks++;if(!v)throw Error(label)}
 function setup(lv,row,r,shield,rank=0){
  s={...fresh(),started:true,xp:thresholds[lv-1]}
  s.talent[0]=row.slice();s.equipment[0]=[rank,0];reconcileSkills(s)
  startWild([8,0]);b.units.forEach(u=>u.hp=10000)
  b.i=0;b.order=[0,1,2,3,4];b.resolve=r;b.sh[0]=shield;b.index=1;b.cmd='ability'
 }
 for(let j=0;j<12;j++)check(motion(0,6,breakerStarts[j]/1250)[1]===13+breakerPoses[j],'frame '+j)
 check(duration(0,6)*contact(0,6)===630,'impact')
 for(const lv of [1,4,5,10]){
  setup(lv,[],20,0)
  check(visibleMoves(0).includes(6)===(lv>=5),'level '+lv)
  if(lv<5){await act(6);check(b.resolve===20&&b.i===0,'early cast')}
 }
 for(const row of [[],...[0,1].map(n=>Array.from({length:10},(_,i)=>2*i+n))]){
  for(const rank of [0,1,2,3])for(const r of [0,4,5,9,10,14,15,19,20])for(const shield of [0,1,30,31,60,61,90,91,99,100,110]){
   Math.random=()=>.8
   setup(10,row,r,shield,rank)
   const expected=Math.round(attackValue(0)*1.4)+Math.min(25,Math.floor(shield/4))
   const a=abilityValues(0,6,true)
   check(a.d===expected&&a.locked===(r<5),'forecast')
   const hp=b.units[1].hp
   await Promise.all([act(6),act(6)])
   if(r<5){check(b.i===0&&b.resolve===r&&b.units[1].hp===hp&&!cooldownLeft(0,6),'locked');continue}
   casts++
   check(b.units[1].hp===hp-expected&&b.units[0].hp===10000,'single target')
   check(b.resolve===r-5&&b.sh[0]===shield&&!b.guard,'spending')
   check(cooldownLeft(0,6)===3&&b.i===1,'cooldown')
   b.i=0;await act(6)
   check(b.units[1].hp===hp-expected&&b.resolve===r-5,'cooldown block')
   for(let n=2;n>=0;n--){completeCooldownTurn(0,-1,false);check(cooldownLeft(0,6)===n,'countdown')}
  }
 }
 setup(5,[],15,85);Math.random=()=>0
 const detail=moveDetails(0,6,true)
 check(detail.includes('Bastion Breaker')&&!detail.includes('Physical · Taunt'),'label')
 check(oathGuide().includes('−5')&&oathHint(6).includes('15 → 10'),'guide')
 const hit=abilityValues(0,6,true).d
 await act(6);check(b.units[1].hp===10000-criticalDamage(0,hit),'critical')
 return {checks,casts}
}
