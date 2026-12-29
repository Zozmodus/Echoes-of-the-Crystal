()=>{
 for(let n=0;n<4;n++)shieldPictures[n]={toDataURL:()=>"stub"}
 let comparisons=0,swaps=0
 for(let lv=1;lv<=10;lv++)for(let path=0;path<4;path++)for(let rank=0;rank<4;rank++){
  s={...fresh(),started:true,xp:thresholds[lv-1]};reconcileSkills(s);spawn();roam()
  s.talent=names.map((_,i)=>Array.from({length:path===3?0:lv},(_,j)=>2*j+(path===2?(i+j)%2:path)))
  s.equipment=names.map(()=>[rank,rank]);reconcileSkills(s)
  for(let i=0;i<5;i++)for(let id=0;id<6;id++){
   sel=i
   const old=s.ally.slice(),other=old.indexOf(id)
   if(id===old[i])continue
   const priorMoves=JSON.stringify(visibleMoves(i).map(j=>abilityValues(i,j,false)))
   const dance=i===1?chance(id):0
   const target=supportValues(i,id),prior=other<0?null:supportValues(other,old[i])
   equip(id)
   if(s.ally[i]!==id||spellDamage(i,100)!==(id===3?110:100)||guardianHP(i)!==(id===0?28:0))throw Error('passive owner')
   if(i===1&&chance()!==dance)throw Error('dance')
   if(dropRate(i)!==Math.min(60,5+attribute(i,5)+(id===5?10:0)))throw Error('loot')
   if(i===2){
    b={r:2,hunger:5,hp:[1,1,1,1,1]}
    endHungerRound()
    if(b.hunger!==(id===2?3:5))throw Error('meal relief')
   }
   for(const [hero,values] of [[i,target],[other,prior]]){
    if(!values)continue
    const actual=[cap(hero),...supportStats.map((_,j)=>attribute(hero,j)),accuracy(hero),criticalRate(hero),dropRate(hero)]
    if(!actual.every((v,k)=>Number.isFinite(v)&&v===values[k]))throw Error([hero,values,actual])
    comparisons++
   }
   if(new Set(s.ally).size!==5)throw Error('duplicate')
   equip(old[i]);if(String(s.ally)!==String(old))throw Error('reverse')
   if(priorMoves!==JSON.stringify(visibleMoves(i).map(j=>abilityValues(i,j,false))))throw Error('retained passive')
   swaps++
  }
 }
 const ok=(v,msg)=>{if(!v)throw Error(msg)}
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 let previews=0,shields=0
 for(let lv=1;lv<=10;lv++)for(let path=0;path<4;path++){
  s={...fresh(),started:true,xp:thresholds[lv-1],zone:3,gold:1000}
  s.talent=names.map((_,i)=>Array.from({length:path===3?0:lv},(_,t)=>2*t+(path===2?(i+t)%2:path)))
  reconcileSkills(s);spawn();roam()
  for(let i=0;i<5;i++)for(let k=0;k<=1;k++){
   sel=i
   for(let rank=0;rank<4;rank++)grantGear(i,k,rank)
   for(let rank of [1,2,3,2,1,0]){
    const before=JSON.stringify(s)
    if(!i&&!k){
     const shield=shieldStats(rank),counter=[10,15,20].map(r=>reprisalDamage(r,rank)),finisher=judgment(rank)
     inspectShield(rank);ok(before===JSON.stringify(s),'shield mutation')
     confirmShield();confirmShield()
     ok(shieldRank()===rank&&same(shield,[attribute(0,0),attribute(0,1),attribute(0,4),cap(0),attackValue(0),abilityValues(0,0).d,Math.min(barrierCap(0),abilityValues(0,1).protection),abilityValues(0,2).d,Math.min(barrierCap(0),abilityValues(0,2).protection)]),'shield stats')
     ok(same(counter,[10,15,20].map(r=>reprisalDamage(r)))&&finisher===judgment(),'counter or Judgment')
     shields++;continue
    }
    const values=gearValues(i,k,rank)
    inspectGear(k,rank);ok(before===JSON.stringify(s),'preview mutation')
    ok(!/undefined|NaN|Infinity/.test($('supportDialog').innerHTML),'bad value')
    confirmGear();confirmGear()
    ok(s.equipment[i][k]===rank&&s.gold===1000,'free change')
    if(k)ok(values['Max HP']===cap(i)&&values['Armor reduction']===rank*2,'armor')
    else{
     ok(values.Attack===attribute(i,0)&&values['Magic Attack']===attribute(i,3)&&values['Basic damage']===attackValue(i),'weapon')
     for(const j of visibleMoves(i)){
      const a=abilityValues(i,j),name=moveInfo(i,j)[0]+' · '
      for(const [field,label] of Object.entries({d:'damage',v:'heal',regen:'heal per tick',selfHeal:'self heal'}))
       if(a[field])ok(a[field]===values[name+label],'move '+name)
      if(i===3&&j===3)ok(!(name+'first tick' in values),'no new affliction')
      if(i===3&&(j===0||j===2))ok(values[name+'first tick']===tickForecast(j),'tick')
     }
    }
    previews++
   }
  }
 }
 s={...fresh(),started:true,zone:3,gold:320};sel=2;reconcileSkills(s);spawn();roam()
 inspectGear(0,3,true);dismissSupport();confirmGear()
 ok(s.gold===320&&!s.equipment[2][0],'cancel')
 inspectGear(0,3,true);sel=3;confirmGear()
 ok(s.gold===320,'stale selection')
 sel=2;inspectGear(0,3,true);s.gold--;confirmGear()
 ok(s.gold===319&&!s.equipment[2][0],'insufficient')
 s.gold++;inspectGear(0,3,true);confirmGear();confirmGear()
 ok(!s.gold&&s.equipment[2][0]===3,'exact cost')
 wear(0,0);wear(0,3);ok(!s.gold&&s.equipment[2][0]===3,'re-equip')
 const old=s.ally.slice()
 for(const id of ['1',null,1.5,6,-1,NaN]){inspectSupport(sel,id);equip(id)}
 mode='fight';equip(1);wear(0,0);mode='world'
 ok(!supportPreview&&same(s.ally,old)&&s.equipment[2][0]===3,'invalid action')
 inspectSupport(2,1);dismissSupport();confirmSupport()
 ok(same(old,s.ally),'cancel support')
 inspectSupport(2,1);confirmSupport();confirmSupport()
 ok(s.ally[1]===2&&s.ally[2]===1,'support exchange')
 sel=1;inspectSupport(1,2);sel=2;confirmSupport()
 ok(s.ally[1]===2&&s.ally[2]===1,'stale companion preview')
 const record=localStorage.getItem(records[0]),saved=prepareJourney(JSON.parse(record)).q
 for(const k of ['ally','equipment','owned','gold'])ok(same(saved[k],s[k]),'save '+k)
 bestiary.forEach((_,id)=>icons[id]='stub')
 toolsOn=true;panel='Developer Tools';openLab();sel=2;wear(0,0);equip(5);lab();leaveLab()
 ok(!testOrigin&&localStorage.getItem(records[0])===record&&s.ally[2]===1&&s.equipment[2][0]===3,'lab isolation')
 return {comparisons,swaps,previews,shields}
}
