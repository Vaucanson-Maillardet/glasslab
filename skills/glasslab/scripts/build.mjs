import {readFileSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

const read = file => readFileSync(new URL('../assets/'+file,import.meta.url),'utf8')
const json = file => JSON.parse(read(file+'.json'))
const catalog = json('catalog')
const {items,effects,scenes} = catalog
const args = process.argv.slice(2)
const [command, output, key, material, scene, transparency] = args
function fail(message) { console.error(message); process.exit(1) }
if (command === 'list') {
  console.log(items.map(([id,label])=>id+'  '+label).join('\n'))
  console.log('\n'+effects.map(([id,name])=>id+'  '+name).join('\n'))
  console.log('\n'+scenes.map((name,i)=>i+'  '+name).join('\n'))
  process.exit(0)
}
if (!['gallery','component'].includes(command) || !output?.endsWith('.html') ||
    args.length > (command==='gallery'?2:6))
  fail('Usage: node build.mjs list | gallery FILE.html | component FILE.html ITEM [EFFECT [SCENE [TRANSPARENCY]]]')
const font = read('font.css')
const parts = read('components.css') + '\n' + read('scenes.css')
const photos = json('backgrounds')
const runtime = read('runtime.js').replace("'FRAGMENT_SHADER'",()=>JSON.stringify(read('prism.frag'))) + '\n' + read('motion.js') + '\n' + read('scenes.js') + '\n' + read('components.js')
const icons = json('icons')
const define = data => Object.entries(data).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')
const license = read('../LICENSE').replaceAll('*/','* /')
let result
if(command==='gallery'){
  const defs = define({credits:read('credits.txt'),icons,runtime})
  const js = [define({resting:json('lenses'),thumbs:json('thumbnails'),photos,...catalog}),runtime,read('references.js'),read('app.js')].join('\n')
  const slots = {MAINSTYLE:read('gallery.css'),PARTSTYLE:parts,FONTSTYLE:font,DEFINITIONS:defs,CODE:js}
  result = read('gallery.html').replace(/\/\*([A-Z]+)\*\//g,(s,key)=>slots[key]??s)
}else{
  const item = items.find(row=>row[0]===key)
  if(!item) fail('Unknown component. Run list for IDs.')
  const preset = material ? effects.find(row=>row[0]===material) : effects[item[3]]
  if(!preset) fail('Unknown effect. Run list for IDs.')
  const fx = [...preset]
  const bg = scene===undefined ? item[4] : Number(scene)
  if(!Number.isInteger(bg)||!photos[bg]) fail('Invalid scene index.')
  if(transparency!==undefined){
    const t = Number(transparency)
    if(!Number.isFinite(t)||t<0||t>100) fail('Transparency must be between 0 and 100.')
    fx[4] = 100-t
  }
  const include = new Set([bg,...(key==='music'?[0,6,8]:key==='profile'?[6]:[])])
  const pics = Object.fromEntries([...include].map(i=>[i,photos[i]]))
  result = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${item[1]} · ${fx[1]}</title>
<style>${font}\n${parts}\nbody{margin:0}.stage{min-height:100vh;min-height:100dvh}</style></head>
<body><main class="stage movable"></main><script>
'use strict';
${define({photos:pics,icons})}
${runtime}
show(document.querySelector('main'),${JSON.stringify(key)},${JSON.stringify(fx)},${bg})
</script></body></html>`
}
result=result.replace('/* Copyright',()=> '/* '+license+' */\n/* Copyright')
writeFileSync(resolve(output), result, {flag:'wx'})
console.log(resolve(output))
