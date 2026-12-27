// Run with Node 22+. No game saves, browser, npm packages or network required.
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8')
const html = read('../time-bandit.html')
const source = html.split('<script>')[1].split('</script>')[0]
assert.equal(html,read('../index.html'),'entry points differ')
assert.equal(html,read('../regression.html'),'release link differs')

function memoryStorage(){
 return {getItem(k){return this[k]??null},setItem(k,v){this[k]=String(v)},removeItem(k){delete this[k]}}
}
// Rendering and media are intentionally idle. Test real layout separately in mobile.html.
function environment(){
 const el=new Proxy(function(){return el},{
  get:(target,key)=>key in target?target[key]:key==='then'?undefined:el
 })
 return {console,performance,window:el,document:el,navigator:{},location:{protocol:'file:'},
  Image:function(){return el},localStorage:memoryStorage(),sessionStorage:memoryStorage(),
  btoa,atob,setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},
  requestAnimationFrame(){},matchMedia:()=>({matches:false}),addEventListener(){},
  innerWidth:390,innerHeight:844}
}
for(const name of ['saves','skills','builds','matrix']){
 const result=vm.runInNewContext(source+'\n;('+read(name+'.js')+')()',environment(),{filename:name+'.js',timeout:120000})
 console.log('PASS',name,result)
}
require('./offline.cjs')
