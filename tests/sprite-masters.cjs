const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const rects=name=>JSON.parse(html.match(new RegExp('const '+name+'=(.*)'))[1])
const lodge=rects('lodgeRects'),ridge=rects('overlookRects')
const cell=(file,...rect)=>({file:file+'.png',rect})
const walk=row=>cell('walk-v6',2,2+112*row,108,108)
const party=(row,col=0)=>cell('party-v2',240*col,160*row,240,160)
const masters={
 Wolf:{map:walk(0),story:cell('overlook',...ridge[0]),combat:party(0)},
 Ermagerd:{map:walk(2),story:cell('overlook',...ridge[9]),combat:party(2,1)},
 Lily:{illustration:{file:'gilt-art.webp',rect:[1920,0,960,392]},map:walk(1),story:cell('lily-story-v6',0,0,144,144),combat:party(1)},
 Keanu:{map:walk(3),story:null,combat:cell('0ce67ceb72f28a41',244,0,192,226)},
 Suspense:{map:cell('47bf43e8c563c2b5',498,0,65,116),story:null,combat:cell('47bf43e8c563c2b5',243,0,252,246)}
}
const illustrated=(x,y,w,h)=>({file:'gilt-art.webp',rect:[x,y,w,h]})
const scenes={
 innPanel0:{style:'illustration',poses:{Mercenary:{file:'accusation-0.webp',rect:[0,0,965,399]}}},
 innPanel1:{style:'illustration',poses:{Wolf:{file:'accusation-1.webp',rect:[0,0,965,399]}}},
 innPanel2:{style:'illustration',poses:{Ermagerd:{file:'accusation-2.webp',rect:[0,0,965,399]}}},
 innPanel3:{style:'illustration',poses:{Wolf:{file:'accusation-3.webp',rect:[0,0,965,399]}}},
 guildFriend:{style:'illustration',poses:{ShieldBearer:{file:'banter-1.webp',rect:[0,0,1122,463]}}},
 guildAxe:{style:'illustration',poses:{Wolf:{file:'banter-2.webp',rect:[0,0,1950,807]}}},
 ...Object.fromEntries([570,570,538,601].map((h,i)=>['dent'+i,{
  style:'illustration',poses:{Wolf:{file:'dent-'+i+'.webp',rect:[0,0,1374,h]}}
 }])),
 'shield-return':{style:'illustration',poses:{Wolf:{file:'wolf-home.webp',rect:rects('wolfHomePanels')[2]}}},
 wolfMaster:{style:'illustration',poses:{Wolf:{file:'wolf-illustration.webp',rect:[0,0,1536,1024]}}},
 wolfFaces:{style:'illustration',poses:{Wolf:{file:'wolf-expressions.webp',rect:[0,0,1254,1254]}}},
 gilt:{style:'illustration',poses:{Vela:illustrated(960,420,892,365),Stranger:illustrated(960,0,960,392)}},
 inn:{style:'map',poses:{Wolf:cell('lodge',...lodge[0][4]),Ermagerd:cell('lodge',...lodge[1][9])}},
 academy:{style:'story'},market:{style:'map'},town:{style:'map'},gateTalk:{style:'story'},overlook:{style:'story'},pass:{style:'story'},memory:{style:'story'},
 battle:{style:'combat'},interception:{style:'combat'}
}
function resolve(scene,name,style=scenes[scene]?.style){
 const shot=scenes[scene]
 assert(shot && style===shot.style,'Wrong sprite category for '+scene)
 const ref=shot.poses?.[name]??masters[name]?.[style]
 assert(ref,'Missing '+style+' reference for '+name)
 return ref
}
function check(src){
 function section(a,b){
  const start=src.indexOf(a),end=src.indexOf(b,start)
  assert(start>=0&&end>start,a)
  return src.slice(start,end)
 }
 const inn=section('function lodgeImage(','function seated(')
 for(const key of ['wizard=lodgeWalk','cel(1,j,242,199)','g.drawImage(wizard,','g.drawImage(lodgeSheet,'])assert(inn.includes(key),key)
 assert.doesNotMatch(inn,/ridgeSheet|overlookRects|frames\[|dutySprite|passageSheet/)
 const overlook=section('function overlookImage(','const passageFilm=')
 assert.match(overlook,/overlookRects\[k\]/)
 assert.doesNotMatch(overlook,/lodgeWalk|lodgeSheet|frames\[/)
 const talk=section('function gateTalkImage(','const dutyFilms=')
 assert.match(talk,/overlookRects\[k\]/)
 assert.match(talk,/drawImage\(ridgeSheet,/)
 assert.doesNotMatch(talk,/lodgeWalk|lodgeSheet|frames\[/)
 const combat=section('function paintInterception(','function playShieldMemory(')
 assert.match(combat,/frames\[ally\]\[pose\]/)
 assert.doesNotMatch(combat,/lodgeWalk|lodgeSheet|overlookRects/)
}
if(require.main===module){
 check(html)
 for(const scene of ['shield-return','wolfMaster','wolfFaces','dent0','dent1','dent2','dent3']){
  const file=resolve(scene,'Wolf').file
  assert(fs.readFileSync(path.join(__dirname,'..',file)).toString('ascii',8,12)==='WEBP')
 }
 assert.equal(resolve('guildFriend','ShieldBearer').file,'banter-1.webp')
 assert.equal(resolve('guildAxe','Wolf').file,'banter-2.webp')
 assert.throws(()=>resolve('guildFriend','ShieldBearer','story'),/Wrong sprite/)
 const plates=rects('giltPanels')
 for(const [name,i] of [['Lily',2],['Vela',4],['Stranger',1]])assert.deepEqual(resolve('gilt',name),illustrated(...plates[i]))
 assert.throws(()=>resolve('gilt','Wolf'),/Missing illustration/)
 assert.throws(()=>resolve('gilt','Lily','story'),/Wrong sprite/)
 for(const name of Object.keys(masters))for(const scene of ['town','inn','battle','interception','overlook']){
  if(scene==='overlook'&&!masters[name].story)continue
  const {file,rect:[x,y,w,h]}=resolve(scene,name)
  const png=fs.readFileSync(path.join(__dirname,'..',file))
  assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=png.readUInt32BE(16)&&y+h<=png.readUInt32BE(20),name+' '+file)
 }
 for(const name of ['Wolf','Ermagerd'])assert.deepEqual(resolve('gateTalk',name),resolve('overlook',name))
 assert.throws(()=>resolve('battle','Wolf','story'),/Wrong sprite/)
 const eighth=rects('eighthRects')
 assert.equal(eighth.length,31)
 for(const [x,y,w,h] of eighth)assert(w>0&&h>0&&x+w<=2560&&y+h<=2000)
 const room=fs.readFileSync(path.join(__dirname,'../meridian-academy.png'))
 assert.deepEqual([room.readUInt32BE(16),room.readUInt32BE(20)],[1672,941])
 assert(html.includes('steps-pair.webp')&&html.includes('steps-hall.webp'))
 // Full-body story cells, Vela in rows 0–1 and Lily in rows 2–3.
 assert(html.includes('cell%8*384,(a*2+Math.floor(cell/8))*320,384,320'))
 assert(html.includes('steps-hall.webp')&&html.includes("academyActor('',lilyStoryPoses[pose])"))
 assert.throws(()=>resolve('academy','Keanu'),/Missing story/)
 assert.deepEqual(resolve('academy','Lily'),cell('lily-story-v6',0,0,144,144))
 assert.deepEqual(resolve('market','Lily'),walk(1))
 assert.deepEqual(resolve('battle','Lily'),party(1))
 const atlas=fs.readFileSync(path.join(__dirname,'../'+masters.Lily.story.file))
 assert.deepEqual([atlas.readUInt32BE(16),atlas.readUInt32BE(20)],[576,288])
 assert.throws(()=>resolve('inn','Ermagerd','story'),/Wrong sprite/)
 assert.throws(()=>check(html.replace('cel(1,j,242,199)','actor(overlookRects[9])')))
 console.log('PASS sprite references, Frostpine staging and interception')
}
module.exports={masters,scenes,resolve,check}
