// Run with Node 22+. No game saves, browser, npm packages or network required.
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8')
const html = read('../time-bandit.html')
// The VM skips image loading. actual.cjs checks all the decoded cels separately.
const source = html.split('<script>')[1].split('</script>')[0]+"\n;beast[4]=Array.from({length:8},()=>({width:151,height:124}));"
assert.equal(html,read('../index.html'),'entry points differ')
assert.equal(html,read('../regression.html'),'release link differs')

const {environment}=require('./engine.cjs')
for(const name of ['dialogue','passage','farewell','crimson','finale','teamwork','readiness','memories','earned','rumors','shared','chimes','history','notices','navigation','markers','journal','gold','quests','pace','personal','presentation','advanced','saves','integrity','skills','redistribution','builds','equipment','economy','matrix','roads']){
 const result=vm.runInNewContext(source+'\n;('+read(name+'.js')+')()',environment(),{filename:name+'.js',timeout:120000})
 console.log('PASS',name,result)
}
require('./offline.cjs')
assert.equal(html,read('../resolve.html'),'Resolve release link differs')
assert.equal(html,read('../rage.html'),'Rage release link differs')
assert.equal(html,read('../hunger.html'),'Hunger release link differs')
assert.equal(html,read('../overload.html'),'Overload release link differs')
assert.equal(html,read('../awakening.html'),'Awakening release link differs')
for(const name of ['homecoming','learn','raise','siphon','serving','encore','duty','synergy','canopy','concoction','caado','roulette','breaker','wolf','lily','keanu','ermagerd','suspense','edges','turns','lab','chapter']){
 const watchdog=setTimeout(()=>{throw Error(name+' combat checks stalled')},30000)
 vm.runInNewContext(source+'\n;('+read(name+'.js')+')()',environment(),{filename:name+'.js'})
  .then(result=>console.log('PASS',name,result))
  .catch(error=>{console.error(error);process.exitCode=1})
  .finally(()=>clearTimeout(watchdog))
}
assert.equal(html,read('../pacing.html'),'Pacing release link differs')
assert.ok(html.includes('Build 6J.1G.1')&&html.includes('./shield-return-worker.js'))
const hp=vm.runInNewContext(source+'\n;bestiary.map(row=>row[2]).join(",")',environment())
assert.equal(hp,'83,162,540,221,1020,449,568,720,1900,3050','Encounter HP drift')
assert.equal(html,read('../resources.html'),'Resource release link differs')
assert.equal(html,read('../paths.html'),'Paths release link differs')
assert.equal(html,read('../roads.html'),'Roads release link differs')
assert.equal(html,read('../economy.html'),'Economy release link differs')
assert.equal(html,read('../verified.html'),'Verification release link differs')
assert.equal(html,read('../journey-saves.html'),'Save release link differs')
