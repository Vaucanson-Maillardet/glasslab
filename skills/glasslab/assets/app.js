const grid=$('#gallery'), modal=$('#detail'), bar=$('#bar'), prefs=$('#settings'),walls=$('#scenes'),search=$('#query'), cats=$('#cats')
let page='grid',mode='item',cat=0,pinned=-1,subject=0,wall=-1,mods={},shown=[],favs=[],current,codeMode=false,swap,alarm,stored=true,lastFocus
const params=[[4,'Transparence',100,' %'],[5,'Réfraction',75,' px'],[3,'Flou',32,' px'],[6,'Reflet',100,' %'],[8,'Saturation',220,' %']]
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()
const fmt=n=>n.toLocaleString('fr-FR')
const note=s=>{
 clearTimeout(alarm);$('#status').textContent=s
 alarm=setTimeout(()=>$('#status').textContent='',2400)
}
const resetAll=()=>{cat=0;pinned=wall=-1;subject=0;mods={};search.value=''}
const cfg=(d)=>{const a=[...effects[d.e]];Object.assign(a,d.m);return a}
const id=d=>[d.i,d.e,d.bg,...params.map(([k])=>cfg(d)[k])].join(':')
const saved=d=>favs.some(a=>id(a)===id(d))
const iconBtn=(c,l,n,sz=18)=>`<button class="${c}" title="${l}" aria-label="${l}">${I(n,sz)}</button>`
const heart=d=>{let v=saved(d),t=(v?'Retirer des favoris':'Ajouter aux favoris')+' · '+items[d.i][1]+' · '+effects[d.e][1];return `<button class="love" aria-pressed="${v}" aria-label="${t}" title="${t}">${I('heart',17,v)}</button>`}
function syncHearts(){
 $$('.card',grid).forEach((el,j)=>{
  const btn=$('.love',el)
  const v=saved(shown[j])
  if(btn.getAttribute('aria-pressed')!==String(v)){
   btn.setAttribute('aria-pressed',v)
   btn.title=(v?'Retirer des favoris':'Ajouter aux favoris')+' · '+items[shown[j].i][1]+' · '+effects[shown[j].e][1]
   btn.setAttribute('aria-label',btn.title)
   $('svg',btn).setAttribute('fill',v?'currentColor':'none')
  }
 })
 $('#qty').textContent=favs.length||''
 const b=$('.save',modal)
 if(b&&current){
  const v=saved(current)
  b.setAttribute('aria-pressed',v);b.innerHTML=I('heart',19,v);b.style.color=v?'#ff6982':''
  b.title=v?'Retirer des favoris':'Ajouter aux favoris';b.setAttribute('aria-label',b.title)
 }
}
const cueButton=$('#soundCue')
function reflectSound(){
 cueButton.innerHTML=I(cues?'volume-2':'volume-x',18)
 cueButton.title=cues?'Couper le son des favoris':'Activer le son des favoris'
 cueButton.setAttribute('aria-pressed',cues)
}
reflectSound()
cueButton.onclick=()=>{
 cues=!cues;if(!cues)bell?.pause();reflectSound()
 try{localStorage.setItem('LiquidLab.chime',cues?'on':'off')}catch{}
}
function toggleFav(d){
 const had=saved(d)
 if(!had)chime()
 if(had)favs=favs.filter(a=>id(a)!==id(d))
 else favs.unshift(structuredClone(d))
 try{localStorage.setItem('LiquidLab.favs15',JSON.stringify(favs))}catch{stored=false}
 if(page==='likes')render()
 syncHearts()
 if(!had&&!reduce.matches){
  const button=modal.open?$('.save',modal):$('.love',grid.children[shown.indexOf(d)]||grid)
  if(button)$('svg',button).animate([{clipPath:'inset(100% 0 0 0)',opacity:.5},{clipPath:'inset(0% 0 0 0)',opacity:1}],{duration:300,easing:'ease-out'})
 }
 if(!modal.open)note((had?'Retiré des favoris':'Ajouté aux favoris')+(!stored?' · pour cette session':''))
}
function theme(light){
 document.documentElement.classList.toggle('light',light)
 const t=$('#theme');t.innerHTML=I(light?'moon':'sun',20);t.title=light?'Thème sombre':'Thème clair';t.setAttribute('aria-label',t.title)
 try{localStorage.setItem('LiquidLab.theme',light?'light':'dark')}catch{}
}
const match=(d,q)=>{
 const a=items[d.i],f=effects[d.e]
 const contents=normalize([a[1],a[5],groups[a[2]],f[1],f[0],kinds[f[2]],scenes[d.bg],f[9]].join(' '))
 return q.split(' ').every(s=>contents.includes(s))
}
function data(){
 if(page==='likes')return favs.slice()
 const list=mode==='item'?items:effects
 return list.map((a,j)=>{
  const i=mode==='item'?j:subject,e=mode==='item'?(pinned>=0?pinned:a[3]):j,bg=wall<0?items[i][4]:wall
  return {i,e,bg,m:{...mods}}
 })
}
function render(){
 const switchPage=grid.children.length>0&&document.activeElement!==search
 if(switchPage&&!reduce.matches){
  const pane=page==='refs'?$('#references'):grid
  pane._fade?.cancel()
  pane._fade=pane.animate([{opacity:.42},{opacity:1}],{duration:225,easing:'ease-out'})
 }
 updateBar()
 const previous=shown
 const ref=page==='refs',like=page==='likes',byItem=mode==='item'||like
 const q=normalize(search.value)
 const options=byItem?groups:kinds
 const arr=data()
 shown=ref?[]:arr.filter(d=>(!cat||cat===(byItem?items[d.i][2]:effects[d.e][2])))
 $('#references').hidden=!ref;grid.hidden=ref;bar.hidden=ref;$('#mode').hidden=page!=='grid';$('.actions').hidden=like
 $('#pageTitle').textContent=ref?'Sources':like?'Favoris':'Liquid Glass'
 $('#subtitle').innerHTML=ref?'Les références derrière la collection.':like?`${favs.length} combinaison${favs.length===1?'':'s'} ${stored?'sur cet appareil':'pour cette session'}`:`${items.length} composants<i></i>${effects.length} effets<i></i>${fmt(items.length*effects.length)} combinaisons`
 for(const el of $$('nav button,#mode button')){
  const on=(el.dataset.go||el.dataset.mode)===(el.dataset.go?page:mode)
  el.classList.toggle('selected',on);el.setAttribute('aria-pressed',on)
 }
 cats.innerHTML=options.map((t,i)=>`<button data-cat="${i}" class="chip${cat===i?' selected':''}" aria-pressed="${cat===i}">${t}</button>`).join('')
 if(!cats.hidden&&cats.offsetWidth){
  const active=$('.selected',cats)
  if(active)cats.scrollLeft=Math.max(0,active.offsetLeft-cats.offsetLeft-cats.offsetWidth/2+active.offsetWidth/2)
 }
 const tags=[]
 if(page==='grid'){
  if(wall>=0)tags.push(['wall',scenes[wall]])
  if(pinned>=0&&byItem)tags.push(['pinned',effects[pinned][1]])
  if(!byItem)tags.push(['subject',items[subject][1],true])
  
 }
 $('#active').hidden=ref||!tags.length
 $('#active').innerHTML=`${shown.length} résultat${shown.length===1?'':'s'} ${tags.map(([k,t,choose])=>`<button data-clear="${k}">${t}${I(choose?'chevron-down':'x',14)}</button>`).join('')}${tags.length||q?`<button id="reset">Réinitialiser</button>`:''}`
 const back=$('#back')
 back.innerHTML=`<span class="stack">${(wall>=0?[wall]:[0,1,2]).map(i=>`<i class="swatch" style='background-image:${previewPhoto(i)}'></i>`).join('')}</span>Fonds${I('chevron-down',15)}`
 back.title='Choisir le fond';back.setAttribute('aria-label',back.title)
 $('#tune').title='Réglages';$('#tune').setAttribute('aria-label','Réglages')
 if(page==='grid'&&shown.length&&shown.length===previous.length&&shown.every((d,i)=>d.i===previous[i].i&&d.e===previous[i].e&&grid.children[i]?.querySelector('.stage')?.q)){
  shown.forEach((d,i)=>{
   const stage=$('.stage',grid.children[i])
   stage.q.n.classList.toggle('custom',Object.keys(mods).length>0)
   restyle(stage,cfg(d),d.bg)
  })
  filterCards();syncHearts();return
 }
 release(grid)
 grid.innerHTML=shown.map((d,j)=>{
  const a=items[d.i],f=effects[d.e],title=byItem?a[1]:f[1],desc=byItem?f[1]:a[1]
  return `<article class="card" data-idx="${j}" aria-label="${title}, ${desc}">
  <div class="stage"></div>${heart(d)}${iconBtn('expand','Agrandir · '+title,'expand',16)}
  <div class="meta"><button class="card-title" title="Explorer et personnaliser">${title}<small>${desc}${like?' · '+scenes[d.bg]:''}</small></button>${iconBtn('codebtn','Code · '+title,'code-xml',19)}</div></article>`
 }).join('')
 if(!ref&&!shown.length){
  const empty=like&&!favs.length
  grid.innerHTML=`<div class="empty">${I(empty?'heart':'search-x',37)}<h2>${empty?'Aucun favori pour le moment':'Aucun résultat'}</h2><p>${empty?'Utilise le cœur d’un aperçu pour conserver ta combinaison.':'Essaie une autre recherche ou efface les filtres.'}</p><button class="chip solid" id="empty">${empty?'Explorer la galerie':'Effacer les filtres'}</button></div>`
 }
 $$('.stage',grid).forEach((root,j)=>{
  const d=shown[j]
  show(root,items[d.i][0],cfg(d),d.bg)
 })
 $('#qty').textContent=favs.length||''
 filterCards()
}
function filterCards(){
 const q=normalize(search.value)
 let found=0
 const cards=grid.querySelectorAll('.card')
 cards.forEach((card,j)=>{
  const keep=!q||match(shown[j],q)
  if(keep)found++
  if(card.hidden===keep)card.hidden=!keep
 })
 let msg=$('.nothing',grid)
 if(cards.length&&!found){
  if(!msg){msg=document.createElement('p');msg.className='nothing';msg.textContent='Aucun résultat';grid.append(msg)}
 }else msg?.remove()
}
function go(next,home=false){
 closePops()
 if(page!==next||home){cat=0;search.value=''}
 if(home){mode='item';resetAll()}
 page=next;render();window.scrollTo(0,0)
}
function sceneList(value,mini){
 return `<div class="wallpapers">${scenes.map((label,j)=>`<button title="${label}" aria-label="${label}" data-bg="${j}" aria-pressed="${value===j}"><i style='background-image:${previewPhoto(j)}'></i>${mini?'':label}</button>`).join('')}</div>`
}
const popTitle=label=>`<div class="rowhead"><h2>${label}</h2>${iconBtn('icon close','Fermer','x')}</div>`
function closePops(){
 for(const s of [prefs,walls])s.hidden=true
 for(const s of $$('.actions button'))s.setAttribute('aria-expanded','false')
}
function settings(force){
 const open=force||prefs.hidden
 closePops()
 if(!open)return
 $('#tune').setAttribute('aria-expanded','true');prefs.hidden=false
 const byItem=mode==='item'
 prefs.innerHTML=popTitle('Réglages de la grille')+
 (byItem?select('Effet',effects,pinned,'matter','Effets d’origine'):select('Composant',items,subject,'subject'))+
 `<p class="help">Chaque réglage modifié s’applique à toute la grille.</p>`+
 controls(null,true)+`<div class="line"><button class="textbtn" data-reset>Réinitialiser</button><button class="chip solid close">Terminé</button></div>`
}
function chooseWall(){
 const open=walls.hidden
 closePops()
 if(!open)return
 $('#back').setAttribute('aria-expanded','true');walls.hidden=false
 walls.innerHTML=popTitle('Fond de la grille')+sceneList(wall,false)+`<div class="line"><button class="textbtn" data-bg="-1">${I('rotate-ccw',14)} Fonds d’origine</button><button class="chip" id="upload">${I('upload',14)}Importer</button><input id="file" hidden type="file" accept="image/jpeg,image/png,image/webp,image/avif"></div>`
}
async function addImage(file){
 if(!file)return
 try{
  const path=URL.createObjectURL(file)
  const im=new Image()
  im.src=path
  try{await im.decode()}finally{URL.revokeObjectURL(path)}
  const canvas=document.createElement('canvas'),s=Math.min(1,1800/Math.max(im.width,im.height))
  canvas.width=im.width*s;canvas.height=im.height*s
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#141419';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height)
  photos.push(canvas.toDataURL('image/webp',.9));scenes.push('Import '+(photos.length-15));wall=photos.length-1
  try{localStorage.setItem('LiquidLab.custom',JSON.stringify(photos.slice(15)))}catch{stored=false;note('Image conservée pour cette session seulement')}
  closePops();render()
 }catch{note('Impossible de lire ce fichier image')}
}
function select(label,arr,j,key,auto){
 return `<label class="inputrow">${label}<select data-type="${key}">${auto?`<option value="-1" ${j===-1?'selected':''}>${auto}</option>`:''}${arr.map((a,i)=>`<option value="${i}" ${i===j?'selected':''}>${a[1]}</option>`).join('')}</select></label>`
}
const controls=(d,global=false)=>params.map(([k,label,max,u])=>{
 const vals=(global?data().map(el=>cfg(el)[k]):[cfg(d)[k]]).map(v=>k===4?100-v:v)
 const mixed=vals.some(v=>v!==vals[0])
 return `<label class="knob"><span>${label}<output>${mixed?'Variable':vals[0]+u}</output></span><input type="range" min="0" max="${max}" data-index="${k}" value="${vals[0]}" aria-label="${label}"></label>`
}).join('')
function modify(e,global){
 const s=e.target
 if(!s.matches('input[type=range][data-index]'))return
 const k=+s.dataset.index,val=k===4?100-Number(s.value):Number(s.value)
 $('output',s.parentNode).textContent=s.value+params.find(a=>a[0]===k)[3]
 if(global){
  mods[k]=val;updateBar()
  $$('.stage',grid).forEach((root,j)=>{
   shown[j].m[k]=val
   root.q.n.classList.add("custom");root.fx=cfg(shown[j]);optics(root,root.fx)
   if(root.onScreen)queuePaint(root)
  })
 }else{
  current.m[k]=val
  const root=$('.big .stage',modal)
  root.fx=cfg(current);optics(root,root.fx);queuePaint(root)
 }
 if(global||favs.length)syncHearts()
}
function sheet(j,code=false){
 lastFocus=document.activeElement;swap=j;current=structuredClone(shown[j]);codeMode=code
 modal.innerHTML=`<div class="modalwrap"><div class="rowhead"><h2 id="modalName"></h2><div class="subtools">${iconBtn('icon prev','Précédent','chevron-left')}${iconBtn('icon next','Suivant','chevron-right')}${iconBtn('icon save','Ajouter aux favoris','heart')}${iconBtn('icon exit','Fermer','x',20)}</div></div><div class="duo"><div class="big"><div class="stage"></div><div class="bgrow"></div></div><section class="inspector"></section></div></div>`
 modal.showModal();redraw()
 modal.scrollTop=0;$('.exit',modal).focus({preventScroll:true})
}
function redraw(){
 const d=current
 const label=items[d.i][1],material=effects[d.e]
 $('#modalName').textContent=label
 const container=$('.big',modal)
 const s=$('.stage',container)
 if(s.q?.key===items[d.i][0])restyle(s,cfg(d),d.bg)
 else{
 release(container)
 if(s.childElementCount&&!reduce.matches){
  s._fade?.cancel()
  s._fade=s.animate([{opacity:.36},{opacity:1}],{duration:260,easing:'ease-out'})
  enter($('#modalName'),3)
 }
 s.classList.add('movable')
 s.removeAttribute('style')
 show(s,items[d.i][0],cfg(d),d.bg)
 }
 $('.bgrow',container).innerHTML=sceneList(d.bg,true)+`<div class="comparisons"><button data-compare="effect">${I('blend',15)}Comparer les effets</button><button data-compare="item">${I('blocks',15)}Comparer les composants</button></div>`
 $$('.prev,.next',modal).forEach(b=>b.disabled=grid.querySelectorAll('.card:not([hidden])').length<2)
 inspector()
 syncHearts()
}
function inspector(){
 const d=current,f=effects[d.e],p=$('.inspector',modal)
 p.innerHTML=`<div class="segment"><button data-view="edit" class="${!codeMode?'selected':''}">${I('sliders-horizontal',16)}Réglages</button><button data-view="code" class="${codeMode?'selected':''}">${I('code-xml',17)}Code</button></div>`+
 (!codeMode?
 `${select('Composant',items,d.i,'item')}${select('Effet',effects,d.e,'fx')}<p>${f[9]}</p>${controls(d)}<div class="line"><button class="chip restore">${I('rotate-ccw',15)}Réinitialiser</button><button class="chip solid export">${I('download',16)}Exporter</button></div>`:
 `<div class="rowhead"><strong>${f[1]}</strong><button class="textbtn copy">${I('copy',15)}Copier le CSS</button></div><pre></pre><p>Le CSS reprend la surface, la teinte et le flou. Le fichier HTML inclut aussi le composant interactif, le fond et le calcul optique en JavaScript.</p><div class="line"><button class="chip solid export">${I('download',17)}Télécharger le HTML</button></div>`)
 if(codeMode)$('pre',p).textContent=cssText(d)
}
function cssText(d){
 const f=cfg(d),v=variables(f)
 const r=getComputedStyle($('.gl',modal)).borderTopLeftRadius
 return `/* ${items[d.i][1]} · ${f[1]} · Surface CSS */\n.verre {\n  color: ${v['--fg']};\n  border: 1px solid rgb(255 255 255 / ${Math.round(f[6]*.7)}%);\n  border-radius: ${r};\n  background: radial-gradient(ellipse at 22% 0%, rgb(255 255 255 / ${v['--halo']}), transparent 55%),\n    ${v['--glaze']},\n    ${v['--veil']};\n  -webkit-backdrop-filter: blur(${f[3]}px) saturate(${f[8]}%);\n  backdrop-filter: blur(${f[3]}px) saturate(${f[8]}%);\n  box-shadow: ${v['--shadow']};\n  text-shadow: ${v['--ts']};\n}`
}
function exportHTML(d,b){
 const pics={}
 for(const k of new Set([d.bg,...(d.i===2?[6,8,0]:d.i===15?[6]:[])]))pics[k]=photos[k]
 const body=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${items[d.i][1]} · ${effects[d.e][1]}</title><style>${$('#font').textContent}\n${$('#parts').textContent}\nbody{margin:0}.stage{min-height:100vh;min-height:100dvh}</style></head><body><main class="stage movable"></main><script>\n'use strict';\nconst photos=${JSON.stringify(pics)};\nconst icons=${JSON.stringify(icons)};\n${runtime}\nshow(document.querySelector('main'),'${items[d.i][0]}',${JSON.stringify(cfg(d))},${d.bg});\n<\/script></body></html>`
 const u=URL.createObjectURL(new Blob([body],{type:'text/html;charset=utf-8'}))
 const a=document.createElement('a');a.href=u;a.download=`GlassLab-${items[d.i][0]}-${effects[d.e][0]}.html`;a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)
 feedback(b,'HTML exporté')
}
function feedback(b,s){
 const old=b.innerHTML
 b.innerHTML=I('check',15)+s;b.disabled=true
 setTimeout(()=>{b.innerHTML=old;b.disabled=false},1500)
}
async function copy(b){
 try{await navigator.clipboard.writeText(cssText(current));feedback(b,'Copié')}
 catch{
  const r=document.createRange();r.selectNodeContents($('pre',modal))
  getSelection().removeAllRanges();getSelection().addRange(r)
  feedback(b,document.execCommand('copy')?'Copié':'Ctrl + C')
 }
}
function turn(delta){
 if(shown.length<2)return
 for(let k=0;k<shown.length;k++){
  swap=(swap+delta+shown.length)%shown.length
  if(!grid.children[swap].hidden)break
 }
 current=structuredClone(shown[swap]);redraw()
}
modal.addEventListener('close',()=>{
 release(modal);modal.innerHTML=''
 lastFocus?.focus({preventScroll:true})
})
modal.onclick=e=>{
 if(e.target===modal){modal.close();return}
 const b=e.target.closest('button')
 if(!b||b.closest('.stage'))return
 if(b.dataset.compare){
  modal.close();resetAll();page='grid';mode=b.dataset.compare;wall=current.bg
  subject=current.i;pinned=mode==='item'?current.e:-1
  if(mode==='item')mods={...current.m}
  render();window.scrollTo(0,0);return
 }
 if(b.matches('.save'))toggleFav(current)
 if(b.matches('.exit'))modal.close()
 if(b.matches('.restore')){current.m={};redraw()}
 if(b.matches('.copy'))copy(b)
 if(b.matches('.export'))exportHTML(current,b)
 if(b.matches('[data-view]')){codeMode=b.dataset.view==='code';inspector()}
 if(b.matches('.prev,.next'))turn(b.matches('.next')?1:-1)
 if(b.matches('[data-bg]')){current.bg=+b.dataset.bg;redraw()}
}
modal.oninput=e=>modify(e,false)
modal.onchange=e=>{
 const b=e.target
 if(!b.dataset.type)return
 if(b.dataset.type==='fx'){current.e=+b.value;current.m={}}
 else current.i=+b.value
 redraw()
}
grid.onclick=e=>{
 const el=e.target.closest('.card')
 if(e.target.closest('#empty')){
  if(page==='likes'&&!favs.length)go('grid',true)
  else{resetAll();render()}
 }
 if(!el||e.target.closest('.sample')||e.target.closest('.stage')&&performance.now()-($('.stage',el).skip||-1000)<240)return
 const j=+el.dataset.idx
 if(e.target.closest('.love')){toggleFav(shown[j]);return}
 sheet(j,!!e.target.closest('.codebtn'))
}
$('#mode').onclick=e=>{
 const b=e.target.closest('button')
 if(!b||b.dataset.mode===mode)return
 mode=b.dataset.mode;cat=0;search.value='';closePops();render()
}
cats.onclick=e=>{const b=e.target.closest('button');if(b){cat=+b.dataset.cat;closePops();render();$$('button',cats)[cat].focus({preventScroll:true})}}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.go)}
$('#brand').onclick=()=>go('grid',true)
$('#theme').onclick=()=>theme(!document.documentElement.classList.contains('light'))
$('#back').onclick=chooseWall;$('#tune').onclick=()=>settings(false)
$('#active').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.id==='reset')resetAll()
 if(b.dataset.clear==='wall')wall=-1
 if(b.dataset.clear==='mods')mods={}
 if(b.dataset.clear==='pinned')pinned=-1
 if(b.dataset.clear==='subject'){settings(true);$('select',prefs).focus();return}
 render()
}
prefs.oninput=e=>modify(e,true)
prefs.onchange=e=>{
 if(e.target.matches('input'))return
 if(e.target.matches('select')){
  if(e.target.dataset.type==='matter')pinned=+e.target.value
  else subject=+e.target.value
  settings(true)
 }
 render()
}
bar.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.matches('[data-reset]')){pinned=-1;subject=0;mods={};settings(true);render()}
 if(b.matches('.close'))closePops()
 if(b.matches('#upload'))$('#file').click()
 if(b.dataset.bg!==undefined){wall=+b.dataset.bg;closePops();render()}
}
walls.onchange=e=>addImage(e.target.files[0])
search.oninput=()=>{
 if(page==='refs'){page='grid';render();return}
 closePops()
 filterCards()
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('aside,.actions,#active'))closePops()})
document.addEventListener('keydown',e=>{
 if(modal.open){
  if(e.target.matches('select,input'))return
  if(e.key==='ArrowRight')turn(1)
  if(e.key==='ArrowLeft')turn(-1)
  return
 }
 if(e.key==='Escape'){
  if(!prefs.hidden||!walls.hidden)closePops()
  else if(document.activeElement===search){search.value='';search.blur();filterCards()}
 }
 if(e.target.matches('input,textarea,select'))return
 if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
  e.preventDefault();search.focus();search.select()
 }
})
$('#up').onclick=()=>window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
$$('[data-i]').forEach(x=>x.outerHTML=I(x.dataset.i,20))
try{
 const custom=JSON.parse(localStorage.getItem('LiquidLab.custom')||'[]')
 for(const pic of custom)if(/^data:image\/(webp|png);base64,[A-Za-z0-9+/=]+$/.test(pic)){photos.push(pic);scenes.push('Import '+(photos.length-15))}
 const oldFavs=localStorage.getItem('LiquidLab.favs')
 const nextFavs=localStorage.getItem('LiquidLab.favs11')
 const nowFavs=localStorage.getItem('LiquidLab.favs15')
 const base=nextFavs?11:10
 favs=JSON.parse(nowFavs||nextFavs||oldFavs||'[]').map(d=>!nowFavs&&d.bg>=base?{...d,bg:d.bg+15-base}:d).filter(d=>Number.isInteger(d.i)&&items[d.i]&&Number.isInteger(d.e)&&effects[d.e]&&Number.isInteger(d.bg)&&photos[d.bg]&&d.m&&Object.entries(d.m).every(([k,v])=>Number.isFinite(v)&&v>=0&&params.some(([j,,max])=>String(j)===k&&v<=max)))
 theme(localStorage.getItem('LiquidLab.theme')==='light')
}catch{stored=false;favs=[]}
const panel=$('#livePanel')
const motionButton=$('#motionButton')
const triplet=[[4,'Transparence',100,'%'],[5,'Réfraction',75,'px'],[3,'Flou',32,'px']]
function applyValues(){
 const previews=grid.querySelectorAll('.stage')
 previews.forEach((root,j)=>{
  const d=shown[j]
  d.m={...mods}
  root.fx=cfg(d);if(root.q.n.classList.contains("custom")!==(Object.keys(mods).length>0))root.q.n.classList.toggle("custom")
  if(root.onScreen){
   if(!root.q?.lens)optics(root,root.fx)
   else{
    const f=root.fx
    const color=parseInt(f[7].slice(1),16)
    const light=((color>>16)*.21+(color>>8&255)*.72+(color&255)*.07)*f[4]/100
    root.q.n.classList.toggle('black',light>118||f[0]==='milk'&&f[4]>=35)
   }
   queuePaint(root)
  }
  if(!root.onScreen)root.q.needsTint=true
  const like=$('.love',root.parentElement)
  if(like.getAttribute('aria-pressed')!==String(saved(d)))like.outerHTML=heart(d)
 })
}
function updateBar(){
 panel.hidden=page!=='grid'
 
 if(panel.hidden)return
 const chosen=data()
 $('#sliders').innerHTML=triplet.map(([k,label,max,u])=>{
  const v=cfg(chosen[0])[k],a=k===4?100-v:v
  const mixed=chosen.some(d=>cfg(d)[k]!==v)
  return `<label class="level"><span>${label}<output>${mixed?'Auto':a+' '+u}</output></span><input type="range" min="0" max="${max}" value="${a}" data-tweak="${k}" aria-label="${label} de la grille" style="--pct:${100*a/max}%"></label>`
 }).join('')
 $('#transparent').setAttribute('aria-pressed',mods[3]===0&&mods[4]===0)
}
$('#sliders').oninput=e=>{
 const s=e.target
 if(!s.matches('input'))return
 const k=+s.dataset.tweak,val=+s.value
 mods[k]=k===4?100-val:val
 s.style.setProperty('--pct',(100*val/s.max)+'%')
 $('output',s.parentNode).textContent=val+(k===4?' %':' px')
 $('#transparent').setAttribute('aria-pressed',mods[3]===0&&mods[4]===0)
 applyValues()
}
$('#transparent').onclick=()=>{
 if(mods[3]===0&&mods[4]===0){delete mods[3];delete mods[4]}
 else{mods[3]=0;mods[4]=0}
 applyValues();updateBar()
}
$('#auto').onclick=()=>{mods={};applyValues();updateBar()}


render()
