const {performance}=require('node:perf_hooks')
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
module.exports={environment}
