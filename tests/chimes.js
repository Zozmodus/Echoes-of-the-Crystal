()=>{
 let checks=0,played=[],stops=0
 const ok=(v,m)=>{if(!v)throw Error(m);checks++}
 render=toast=renderQuestBanner=()=>{};statusUI.active=()=>false
 document={hidden:false,getElementById:document.getElementById,createElement:document.createElement,querySelector:document.querySelector,documentElement:root,body:root}
 s={...fresh(),started:true,xp:440};reconcileSkills(s);spawn();roam()
 ac={state:'running',createBuffer:(c,n,r)=>({duration:n/r,data:new Float32Array(n),getChannelData(){return this.data}}),
  createGain:()=>({gain:{},connect(){}}),createBufferSource:()=>({connect(){},start(){played.push(this.buffer)},stop(){stops++}})}
 let t=0
 const tick=(n=1)=>{while(n--)paintQuestNotice(t+=100)}
 for(const [event,i,seconds] of [['discover',1,.65],['accept',0,.3],['update',2,.35],['ready',1,.55],['finish',0,1.1],['discover',4,.9]]){
  resetNotices();announceQuest(i,event,'Test')
  const before=played.length
  panel='Options';tick(6);panel='';tick(3);ok(played.length===before,'early sound')
  tick(5);ok(played.length===before+1&&played.at(-1).duration===seconds,event)
  const a=played.at(-1).data
  ok(a.some(v=>v>.1)&&a.every(v=>Math.abs(v)<1),'clean samples')
  document.hidden=true;tick();document.hidden=false;tick(8)
  ok(!questVoice&&played.length===before+1,'no replay')
 }
 ok(stops===6,'stop on hide')
 resetNotices();questNPC(1);ok(questNotices[0].event==='discover','first offer')
 roam();tick(6);resetNotices();loadSlot(0);questNPC(1);ok(!questNotices.length,'seen offer retained')
 roam();questNPC(0);takeQuest(0);ok(questNotices.length===1&&questNotices[0].event==='accept','immediate acceptance')
 questAudio=false;tick(7);questAudio=true;tick(4);ok(played.length===7,'no retroactive audio')
 resetNotices();longNotices=true;calmUI=true;questCountDone(0);questCountDone(1);tick()
 ok(played.length===8&&questNotices[0].duration===5000&&noticeDrawn.f===7,'grouped extended still')
 tick(49);ok(!played[8]&&questNotices.length===1,'still visible')
 tick();ok(!questNotices.length,'expired')
 ac=null;announceQuest(1,'finish','Test');tick(5);ok(played.length===8,'master mute')
 return {checks}
}
