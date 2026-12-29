()=>{
 let checks=0,variants=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 apeIcons.push('a','b','c','d')
 render=()=>{};statusUI.active=()=>false
 s={...fresh(),started:true,xp:1570};reconcileSkills(s)
 const icons=advancedMoves.map((move,i)=>moveIcon(i,move.slot))
 ok(new Set(icons).size===5,'distinct icons')
 for(let i=0;i<5;i++){
  const {slot,name}=advancedMoves[i]
  ok(!advancedGuide(i,4).includes(name)&&advancedGuide(i,5).includes(icons[i]),'visibility')
  for(let n=0;n<=20;n++){
   mode='world';startWild([1,0]);aim(1);b.i=i;b.resolve=b.rage=b.instability=b.harmony=n;b.hunger=Math.min(n,19);b.sh[0]=n*5;b.hp[1]=1;b.units[1].dot=[n%2,n%4>=2?2:0]
   const before=JSON.stringify(b),a=abilityValues(i,slot),detail=moveDetails(i,slot,true)
   ok(!/undefined|NaN/.test(detail)&&detail.includes(name)&&detail.includes(icons[i]),'detail '+i)
   if(!i)ok(detail.includes(oathHint(slot))&&detail.includes('+'+Math.floor(b.sh[0]/4)),'barrier '+n)
   if(i===1)ok(detail.includes((100*(a.hit/100)**3).toFixed(1)+'%')&&detail.includes('>'+(a.d*3+a.finale)+'<'),'finale '+n)
   if(i===2)ok(detail.includes('>'+caadoHits(a,true).total+'<')&&detail.includes(hungerPreview(slot,b.hunger).after+'/20'),'meal '+n)
   if(i===3)ok(n===20?detail.includes('Release first'):detail.includes(mixFlask(b.dot,a.d).total+' / '+mixFlask(b.dot,a.d,true).total),'reaction '+n)
   if(i===4)ok(detail.includes(names[1])&&detail.includes('+'+a.rescue.gain+' HP'),'rescue '+n)
   ok(before===JSON.stringify(b),'read only')
  }
 }
 mode='studio';b=null;fx=null;toolsOn=testOrigin=false;replayAdvanced(0);ok(!fx,'guard')
 toolsOn=testOrigin=true;training=false;let save=JSON.stringify(s)
 for(let i=0;i<5;i++)for(let n=0;n<labVariants[i].length;n++){
  replayAdvanced(i,n);ok(fx.i===i&&fx.k===advancedMoves[i].slot&&fx.variant===n,'replay '+i+' '+n);variants++
 }
 ok(variants===19&&save===JSON.stringify(s),'isolated previews')
 function pixels(ms,shield){
  const out=[],capture=(...v)=>out.push([g.fillStyle,g.globalAlpha,...v])
  const g={save(){},restore(){},translate:capture,drawImage:capture,fillRect:capture}
  for(const front of [false,true])breakerEffects(g,{pivot:20,height:80},123,210,ms/1250,shield,front)
  return JSON.stringify(out)
 }
 breakerStarts.forEach((ms,j)=>{
  ok(breakerFrame(ms/1250)===j,'breaker frame '+j)
  for(const shield of [0,30,60,90,100])ok(pixels(ms,shield)===pixels((breakerStarts[j+1]??1250)-1,shield),'breaker hold '+j)
 })
 return {checks,variants}
}
