// Repository-only acceptance runner. No network, package installs or baseline writes.
const {execFileSync}=require('node:child_process')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8')
const args=process.argv.slice(2)
if(args.some(x=>!['--archive','--smoke','--checks-only'].includes(x)))throw Error('Unknown check option')
const run=(name,...flags)=>execFileSync(process.execPath,[path.join(__dirname,name+'.cjs'),...flags],{stdio:'inherit'})
const shell=read('index.html'),worker=read('sw.js')
const assets=JSON.parse(worker.match(/const files=(.+)/)[1])
assert.equal(assets.length,95)
assert.equal(new Set(assets).size,assets.length)
assert(!assets.some(x=>x.startsWith('tests/')))
assert(!shell.includes('balance.cjs')&&!shell.includes('heroStudy'))
assert.equal(shell,read('summit.html'))
assert.equal(worker,read('summit-worker.js'))
console.log('Shell bytes',Buffer.byteLength(shell),'Offline entries',assets.length)
run('sprite-masters')
run('accusation')
run('summit')
run('release')
run('regression')
run('integration',...(args.includes('--smoke')||args.includes('--checks-only')?['--smoke']:[]))
if(!args.includes('--checks-only')){
 run('quest-study',...(args.includes('--smoke')?['--smoke']:[]))
 const list=['final','journey','roads','economy','paths','resource','pacing','breaker','roulette','caado','concoction','canopy','phase5']
 if(args.includes('--archive'))list.push('baseline','wolf','lily','keanu','ermagerd','suspense','defense','recovery','offense','vulnerability','builds','historical')
 for(const study of list){
  const flags=study==='baseline'?[]:study==='historical'?['--journey','--historical']:['--'+study]
  if(args.includes('--smoke'))flags.push('--smoke')
  console.log('Checking',study)
  run('balance',...flags)
 }
}
