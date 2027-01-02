const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const {loadImage,createCanvas}=require('@napi-rs/canvas')
const root=__dirname+'/../',html=fs.readFileSync(root+'index.html','utf8')
const env=require('./engine.cjs').environment(),run=s=>vm.runInNewContext(s,env)
;(async()=>{
 run(html.split('<script>')[1].split('</script>')[0])
 run('render=toast=()=>{};statusUI.active=()=>false;s={...fresh(),started:true,xp:820,personal:[5,0,0,0,0]};grantTechnique(s,0);reconcileSkills(s);spawn();roam()')
 const before=run('JSON.stringify(s)'),slot=JSON.stringify(env.localStorage)
 const preview=createCanvas(640,1440),g=preview.getContext('2d')
 const start=run("dutyScenes[3].findIndex(x=>x[2]==='dent0')")
 const get=()=>run('ui().innerHTML')
 function click(tag,connected=true){
  const fn=tag.match(/onclick="([^"]+)"/)[1]
  run('(function(){'+fn+'}).call({isConnected:'+connected+'})')
 }
 const button=name=>get().match(new RegExp('<button [^>]*>'+name+'</button>'))[0]
 const pos=n=>assert.equal(run('dutyCursor.j'),start+n)
 run('dutyPage(3,'+start+',true)')
 for(let i=0;i<4;i++){
  pos(i)
  const markup=get(),img=markup.match(/<img src="([^"]+)"/)[1]
  assert.equal(img,'dent-'+i+'.webp')
  const pic=await loadImage(root+img)
  assert.equal(pic.width,1374)
  assert.equal(pic.height,[570,570,538,601][i])
  const line=run('dutyScenes[3][dutyCursor.j][1]')
  assert(markup.includes(line))
  const scale=Math.min(640/pic.width,262/pic.height),y=360*i
  g.fillStyle='#101327';g.fillRect(0,y,640,360)
  g.drawImage(pic,(640-pic.width*scale)/2,y+(262-pic.height*scale)/2,pic.width*scale,pic.height*scale)
  g.font='bold 16px DejaVu Serif';g.fillStyle='#ffda80';g.fillText('Wolf',18,y+289)
  g.font='16.4px DejaVu Serif';g.fillStyle='white'
  let l='',dy=0
  for(const word of line.split(' ')){
   if(g.measureText(l+word).width>480){g.fillText(l,18,y+312+dy);dy+=19;l=''}
   l+=word+' '
  }
  g.fillText(l,18,y+312+dy);assert(dy<=19)
  g.fillStyle='#ffda80';g.fillText('Next',552,y+318)
  pos(i)
  const image=markup.match(/<button class="dentArt"[^>]+>/)[0]
  if(i<3){click(image);click(image,false);pos(i+1);click(button('‹ Back'));pos(i);click(button('Next'))}
 }
 click(button('Replay'));pos(0)
 click(button('‹ Back'));pos(-1)
 run('dutyNext(3,'+(start-1)+')')
 for(let i=0;i<4;i++){pos(i);click(get().match(/<div class=dutyDialogue[^>]+>/)[0])}
 pos(4);assert(get().includes('You were on another assignment.'))
 assert.equal(run('JSON.stringify(s)'),before);assert.equal(JSON.stringify(env.localStorage),slot)
 assert(!/setTimeout|setInterval|requestAnimationFrame/.test(html.split('function illustratedDutyPage(')[1].split('function dutyPage(')[0]))
 if(process.env.DENT_PREVIEW)fs.writeFileSync(process.env.DENT_PREVIEW,preview.toBuffer('image/jpeg'))
 console.log('PASS four manual panels, tap, stale tap, Back, Next, Replay, prior and next dialogue, save integrity')
})().catch(e=>{console.error(e);process.exitCode=1})
