// Le moteur et les commandes de dÃ©monstration sont aussi inclus dans lâ€™export individuel.
const I=(n,s=20,f=false)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||''}</svg>`
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const resourceCache=new Map()
function photo(i){
 if(!resourceCache.has(i)){
  const [info,bytes]=(i>=10000?thumbs[i-10000]:photos[i]).split(',')
  const data=Uint8Array.fromBase64?Uint8Array.fromBase64(bytes):Uint8Array.from(atob(bytes),c=>c.charCodeAt(0))
  const path=URL.createObjectURL(new Blob([data],{type:info.slice(5,info.indexOf(';'))}))
  resourceCache.set(i,'url("'+path+'")')
 }
 return resourceCache.get(i)
}
const mix=(hex,p)=>`rgb(${hex.slice(1).match(/../g).map(a=>parseInt(a,16)).join(' ')} / ${p}%)`
const limit=(v,min,max)=>Math.min(max,Math.max(min,v))
function variables(f){
 const [id,,,blur,op,bend,shine,tint,sat]=f
 const grad={
  aurora:'linear-gradient(115deg,#57ffff70,#96aeff24 29%,#ef95ff75 52%,#fff5b34a 84%,#6acbff7d)',
  silver:'linear-gradient(156deg,#ffffffb3,#ffffff20 36%,#10102145 38%,#ffffff66 80%,#c6def755)',
  amber:'linear-gradient(12deg,#a841004a,#fff00005 65%,#ffeca47e)',
  rose:'linear-gradient(36deg,#fe2b765c,transparent 65%,#fff6b761)',
  ice:'linear-gradient(150deg,#efffff4f,transparent 35%,#569bfa26 65%,#ffffff1c)',
  mesh:'repeating-linear-gradient(45deg,#ffffff38 0 1px,transparent 1px 3px),repeating-linear-gradient(-45deg,#0d091833 0 1px,transparent 1px 3px)',
  holo:'repeating-linear-gradient(110deg,#fe84d575,#80f4ff6b 14%,#acfd9f69 26%,#fff59075 38%,#ff86c280 55%) var(--x,50%) 0 / 230% 100%',
  flute:'repeating-linear-gradient(90deg,#ffffff2b,transparent 4px,#17112c1e 10px,#ffffff40 12px)',
  ripple:'repeating-linear-gradient(0deg,#ffffff36,transparent 4px,#17112c22 9px,#ffffff30 11px)',
  grid:'repeating-linear-gradient(90deg,#ffffff2a,transparent 4px,#0001 11px,#fff2 14px),repeating-linear-gradient(0deg,#ffffff2a,transparent 4px,#0001 11px,#fff2 14px)',
  gleam:'linear-gradient(117deg, transparent 37%,#fff1 42%,#fff7 48%,#fff1 49%,transparent 56%) var(--x,50%) 0 / 210% 100%'
 }[id]||'linear-gradient(transparent,transparent)'
 const dark=id==='milk'&&op>=35
 const ext=id==='neon'?'0 0 22px hsla(var(--h,270),100%,72%,.82),':id==='bevel'?'inset 0 0 0 5px #1111,inset 0 0 0 6px #fff8,':''
 const a=shine/100, rim=id==='hollow'?'.18':(.75*a).toFixed(2)
 return {
 '--veil':mix(tint,op),'--glaze':grad,'--blur':`${blur}px`,'--sat':`${sat}%`,'--fg':dark?'#131822':'#fff',
 '--lit':a,'--halo':id==='spot'?'.55':`${(a*.15).toFixed(2)}`,'--ts':dark?'none':'0 1px 5px rgb(3 5 15 / .42),0 0 1px #0006',
 '--shadow':`${ext}0 8px 25px -5px rgb(0 3 21 / .23), 0 2px 6px -1px rgb(0 4 25 / .12), inset 0 1px 1.2px rgb(255 255 255 / ${rim}), inset 1px 0 1.3px rgb(255 255 255 / ${a*.36}), inset -1px -1px 1px rgb(255 255 255 / ${a*.52}), inset 0 -3px 8px rgb(255 255 255 / ${a*.22}), inset 0 1px 11px rgb(255 255 255 / ${a*.18})`
 }
}
function optics(root,f){
 const node=$('.gl',root)
 Object.entries(variables(f)).forEach(([k,v])=>node.style.setProperty(k,v))
 node.dataset.fx=f[0]
 const color=parseInt(f[7].slice(1),16)
 const light=((color>>16)*.21+(color>>8&255)*.72+(color&255)*.07)*f[4]/100
 node.classList.toggle('black',light>118||f[0]==='milk'&&f[4]>=35)
 if(root.q)root.q.changed=true
}

function previewPhoto(i){return photo(typeof thumbs!=='undefined'&&thumbs[i]?i+10000:i)}
// Le calcul des pixels reste sur le GPU. Les surfaces sont rÃ©utilisÃ©es au dÃ©filement.
const loaded=new Map(),idle=[],visibleStages=new Set(),tiles=new WeakMap()
let count=0,gpu=true
function loadImage(i){
 if(!loaded.has(i)){
  const img=new Image()
  img.src=photo(i).slice(5,-2)
  loaded.set(i,img.decode().then(()=>img))
 }
 return loaded.get(i)
}
const shaderIds='liquid frost smoke clear milk ice lens hollow prism bevel fluid facet flute ripple grain hammer grid mesh aurora amber jade rose ink silver spot gleam tilt jelly neon holo'.split(' ')
const vs=`#version 300 es
void main(){
 vec2 a=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(a,0.,1.);
}`
const fsGPU='FRAGMENT_SHADER'
function createLens(){
 const canvas=document.createElement('canvas')
 canvas.className='lens'
 canvas.setAttribute('aria-hidden','true')
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false,premultipliedAlpha:false,depth:false,stencil:false})
 if(!gl){document.documentElement.classList.add('software');gpu=false;return null}
 count++
 const program=gl.createProgram()
 for(const [t,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fsGPU]]){
  const shader=gl.createShader(t)
  gl.shaderSource(shader,code)
  gl.compileShader(shader)
  gl.attachShader(program,shader)
  gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
  gpu=false;console.error(gl.getProgramInfoLog(program));return null
 }
 gl.useProgram(program)
 const U={}
 for(const name of 'size centre field optics tint touch radius baseLod darkText shine effect finish SATURATION wave'.split(' '))U[name]=gl.getUniformLocation(program,name)
 const tex=gl.createTexture()
 gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT)
 const item={canvas,gl,program,U}
 canvas.onwebglcontextlost=e=>{
  e.preventDefault()
  const root=item.root
  if(root&&root.q){root.q.n.classList.remove('painted');root.q.lens=null}
  canvas.remove();count--;if(idle.includes(item))idle.splice(idle.indexOf(item),1)
 }
 return item
}
function freeLens(root){
 const q=root.q
 if(!q)return
 cancelAnimationFrame(q.raf)
 q.raf=0
 if(q.lens){
  const item=q.lens
  item.canvas.remove();item.root=null
  q.n.classList.remove('painted')
  if(!item.gl.isContextLost())idle.push(item)
  q.lens=null
  q.state=[-.48,-.6,0,0];q.goal=[-.48,-.6,0,0];q.until=q.time=0;q.was=false;q.alpha=null;q.optical=null
 }
}
function fetchLens(root){
 const q=root.q
 if(!q||!q.img||!gpu||!root.onScreen)return false
 if(q.lens)return true
 const hit=idle.findIndex(l=>l.texImage===q.img)
 const item=(hit>=0?idle.splice(hit,1)[0]:idle.shift())||(count<13&&createLens())
 if(!item)return false
 q.lens=item
 optics(root,root.fx)
 item.root=root
 q.n.prepend(item.canvas)
 const {gl}=item
 const quality=Math.min(1,(q.detail?2560:1120)/Math.max(q.img.width,q.img.height))
 if(item.texImage!==q.img||item.res!==quality){
  let tex=q.img
  if(quality<1&&!q.detail&&tiles.has(q.img))tex=tiles.get(q.img)
  else if(quality<1){
   tex=document.createElement('canvas')
   tex.width=Math.round(q.img.width*quality);tex.height=Math.round(q.img.height*quality)
   const p=tex.getContext('2d')
   p.imageSmoothingQuality='high';p.drawImage(q.img,0,0,tex.width,tex.height)
   if(!q.detail)tiles.set(q.img,tex)
  }
  if(item.texW===tex.width&&item.texH===tex.height)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,tex)
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex)
  item.texW=tex.width;item.texH=tex.height
  gl.generateMipmap(gl.TEXTURE_2D)
  item.texImage=q.img;item.res=quality
 }
 q.resize=true
 return true
}
function measure(root,q){
 const W=root.clientWidth,H=root.clientHeight
 if(!W||!H)return false
 const z=q.zoom=Math.min(1.65,W/394,H/222)
 root.style.setProperty('--scale',z)
 q.cx=W*.5;q.cy=H*.5
 const box=q.n.getBoundingClientRect()
 const w=box.width/z,h=box.height/z
 if(!w||!h)return false
 q.mx=Math.max(0,(W-box.width)/2-8);q.my=Math.max(0,(H-box.height)/2-8)
 if(q.detail){
  q.x=limit(q.x,-q.mx,q.mx);q.y=limit(q.y,-q.my,q.my)
  q.sample.style.translate=q.x||q.y?(q.x/z)+'px '+(q.y/z)+'px':'none'
  const handle=$('.drag',root)
  handle.classList.toggle('flip',q.y>0)
  $('span',handle).textContent=q.x||q.y?'Recentrer':'DÃ©placer le verre'
 }
 if(q.lens){
  const {gl,U,canvas,texW,texH}=q.lens
  const factor=Math.max(W/texW,H/texH)
  const k=Math.min(q.detail?3:2,Math.max(q.detail?1.6:1,devicePixelRatio))*z
  const nw=Math.round(w*k),nh=Math.round(h*k)
  if(canvas.width!==nw)canvas.width=nw
  if(canvas.height!==nh)canvas.height=nh
  gl.viewport(0,0,nw,nh)
  gl.uniform2f(U.size,w,h)
  gl.uniform1f(U.radius,Math.min(w/2,h/2,parseFloat(getComputedStyle(q.n).borderTopLeftRadius)))
  gl.uniform2f(U.field,texW*factor/z,texH*factor/z)
  gl.uniform1f(U.baseLod,Math.log2(z/factor)-.08)
  q.k=k;q.nh=nh
 }
 q.resize=false
 return true
}
function draw(root,t){
 const q=root.q
 if(!q)return
 q.raf=0
 if(!root.onScreen||!root.isConnected||(!q.detail&&scrolling))return
 fetchLens(root)
 if(q.resize&&!measure(root,q))return
 const f=root.fx,n=q.n
 const dt=Math.min(.04,Math.max(.001,(t-(q.time||t-16))/1000))
 q.time=t
 if(q.until&&t>q.until){q.goal[3]=0;q.until=0}
 let animating=false
 for(let i=0;i<4;i++){
  const next=reduce.matches?1:1-Math.exp(-dt*(i<2?32:i===2?(q.goal[i]?21:12):q.goal[i]?42:16))
  const diff=q.goal[i]-q.state[i]
  if(Math.abs(diff)<.004)q.state[i]=q.goal[i]
  else{q.state[i]+=diff*next;animating=true}
 }
 // La teinte et le contraste Ã©voluent sur la mÃªme horloge que le reflet.
 const alpha=f[4]*.01, targetInk=Number(n.classList.contains('black'))
 if(q.alpha==null||reduce.matches){
  q.alpha=alpha;q.ink=q.endInk=targetInk;q.fadeStart=null
 }
 if(Math.abs(q.alpha-alpha)<.001)q.alpha=alpha
 else{
  q.alpha+=(alpha-q.alpha)*(1-Math.exp(-Math.min(dt,.024)*29))
  animating=true
 }
 if(targetInk!==q.endInk){
  q.fadeStart=t;q.fromInk=q.ink;q.endInk=targetInk
 }
 if(q.fadeStart!=null){
  const u=Math.min(1,(t-q.fadeStart)/215)
  q.ink=q.fromInk+(q.endInk-q.fromInk)*u*u*(3-2*u)
  if(u===1)q.fadeStart=null
  else animating=true
 }
 if(!q.optical)q.optical=[f[3],f[5],f[6],f[8]]
 const targets=[f[3],f[5],f[6],f[8]]
 for(let j=0;j<4;j++){
  const gap=targets[j]-q.optical[j]
  if(reduce.matches||Math.abs(gap)<.04)q.optical[j]=targets[j]
  else{q.optical[j]+=gap*(1-Math.exp(-Math.min(dt,.024)*31));animating=true}
 }
 const [blur,bend,shine,sat]=q.optical
 const [x,y,hover,press]=q.state
 const beam=(x+1)*50
 if(!q.lens&&(q.changed||animating||q.was)){
  n.style.setProperty('--dir',140+x*57*hover+'deg')
  n.style.setProperty('--x',beam+'%')
  n.style.setProperty('--y',50+y*50+'%')
  n.style.setProperty('--beam',100-beam+'%')
  n.style.setProperty('--h',225+beam)
  n.style.setProperty('--sweep',hover*.26+press*.13)
  q.changed=false
 }
 const phase=q.wave?limit((t-q.wave.start)/720,0,1):1
 if(phase===1||reduce.matches)q.wave=null
 else animating=true
 q.was=animating
 if(q.lens){
  const {gl,U}=q.lens
  gl.uniform2f(U.centre,(q.cx+q.x)/q.zoom,(q.cy+q.y)/q.zoom)
  gl.uniform4f(U.optics,bend,blur,q.k,q.nh)
  const color=parseInt(f[7].slice(1),16)
  gl.uniform4f(U.tint,(color>>16)/255,(color>>8&255)/255,(color&255)/255,q.alpha)
  gl.uniform1f(U.SATURATION,sat*.01)
  gl.uniform1f(U.shine,shine*.01)
  gl.uniform1i(U.finish,n.classList.contains("cached")?1:0)
  gl.uniform1i(U.effect,shaderIds.indexOf(f[0]))
  gl.uniform1f(U.darkText,q.ink)
  gl.uniform3f(U.wave,q.wave?.x||0,q.wave?.y||0,q.wave?phase:1)
  gl.uniform4f(U.touch,x,y,hover,press)
  gl.drawArrays(gl.TRIANGLES,0,3)
  q.changed=false;n.classList.add('painted')
 }
 if(animating||q.until)queuePaint(root)
}
function dormant(q){
 return q&&!q.wave&&!q.detail&&!q.lens&&!q.goal[2]&&!q.goal[3]&&q.n.matches('.cached:not(.custom)')&&hasScrolled&&!q.n.matches('.expanded')
}
function queuePaint(root){
 const q=root.q
 if(!q||q.raf||dormant(q)||!root.onScreen||!q.img||(!q.detail&&scrolling))return
 q.raf=requestAnimationFrame(t=>draw(root,t))
}
const sizeWatch=new ResizeObserver(es=>{
 for(const e of es){
  const r=e.target.closest('.stage')
  if(r?.q){
   if(r===e.target&&!r.q.detail&&e.contentRect.width>0){
    const z=Math.min(1.65,Math.round(e.contentRect.width)/394,Math.round(e.contentRect.height)/222)
    if(r.q.zoom!==z){r.q.zoom=z;r.style.setProperty('--scale',z)}
   }
   r.q.resize=true;queuePaint(r)
  }
 }
})
let hasScrolled=false,scrolling=false,scrollTimer=0
const sleeping=new Set()
function finishScroll(){
 scrolling=false
 for(const root of sleeping)if(!root.onScreen&&root.q)freeLens(root)
 sleeping.clear()
 const pending=[...visibleStages].filter(r=>r.q&&!dormant(r.q)&&(!r.q.lens||r.q.resize||r.q.was||r.q.changed))
 function paintOne(){
  if(scrolling)return
  const root=pending.shift()
  if(root&&root.onScreen&&root.q)queuePaint(root)
  if(pending.length)requestAnimationFrame(paintOne)
 }
 paintOne()
}
window.addEventListener('scroll',()=>{
 hasScrolled=true;scrolling=true;clearTimeout(scrollTimer);scrollTimer=setTimeout(finishScroll,115)
},{passive:true})
const watch=new IntersectionObserver(es=>{
 for(const {target:r,isIntersecting:on} of es)if(r.q&&!on){
  r.onScreen=false;r.querySelector('.scenery')?.classList.add('sleep')
  if(r.q.n.matches('.d-record,.d-music'))r.q.n.classList.add('offstage')
  visibleStages.delete(r)
  if(scrolling)sleeping.add(r)
  else freeLens(r)
 }
 for(const {target:r,isIntersecting:on} of es)if(r.q&&on){
  if(r.q.needsTint){
   const f=r.fx,n=r.q.n,c=parseInt(f[7].slice(1),16)
   n.style.setProperty('--veil',mix(f[7],f[4]))
   n.classList.toggle('black',((c>>16)*.21+(c>>8&255)*.72+(c&255)*.07)*f[4]/100>118||f[0]==='milk'&&f[4]>=35)
   r.q.needsTint=false
  }
  r.onScreen=true;r.querySelector('.scenery')?.classList.remove('sleep')
  if(r.q.key==='clock')r.q.scene()
  if(r.q.n.matches('.d-record,.d-music'))r.q.n.classList.remove('offstage')
  visibleStages.add(r);sleeping.delete(r);queuePaint(r)
 }
 for(const r of visibleStages)if(!r.q.lens&&idle.length)queuePaint(r)
},{rootMargin:'25px'})
function release(container){
 for(const root of $$('.stage',container)){
  watch.unobserve(root);sizeWatch.unobserve(root);visibleStages.delete(root);sleeping.delete(root)
  if(root.q){sizeWatch.unobserve(root.q.n);freeLens(root)}
  root.cleanup?.();root.q=null
 }
}
function react(root,q){
 const n=q.n
 function lighting(e){
  if(reduce.matches||scrolling&&!q.detail&&e.type!=='pointerdown')return
  const b=n.getBoundingClientRect()
  q.goal[0]=limit((e.clientX-b.left)/b.width*2-1,-1,1)
  q.goal[1]=limit((e.clientY-b.top)/b.height*2-1,-1,1)
  q.goal[2]=1
  queuePaint(root)
 }
 const release=()=>{if(q.goal[3])q.until=Math.max(performance.now(),q.pressed+78);queuePaint(root)}
 root.onpointermove=lighting
 root.onpointerleave=()=>{q.goal[2]=q.goal[3]=0;queuePaint(root)}
 root.onpointerdown=e=>{lighting(e);if(!reduce.matches){q.pressed=performance.now();q.until=0;q.goal[3]=1}}
 root.onpointerup=root.onpointercancel=release
 return {lighting,release}
}

function cachePreview(q,f,bg){
 const {key,n,detail}=q
 if(detail||typeof resting==='undefined'||!resting[key])return
 const item=items.find(a=>a[0]===key)
 const match=item[4]===bg&&f.join('|')===effects[item[3]].join('|')
 n.classList.toggle('cached',match)
 if(match)n.style.setProperty('--rest','url("'+resting[key]+'")')
}
function restyle(root,f,bg){
 const q=root.q
 root.fx=f;optics(root,f);queuePaint(root)
 const imgKey=!q.detail&&typeof thumbs!=='undefined'&&thumbs[bg]?10000+bg:bg
 q.imgKey=imgKey
 if(root.bg===bg&&q.img)return
 loadImage(imgKey).then(img=>{
  if(root.q!==q||q.imgKey!==imgKey)return
  freeLens(root)
  cachePreview(q,root.fx,bg)
  root.bg=bg;q.img=img;root.style.backgroundImage=photo(imgKey)
  q.scene?.();q.resize=q.changed=true;queuePaint(root)
 })
}

function show(root,key,f,bg){
 const detail=root.classList.contains('movable')
 root.bg=bg;root.fx=f
 const imgKey=!detail&&typeof thumbs!=='undefined'&&thumbs[bg]?10000+bg:bg
 root.style.backgroundImage=photo(imgKey)
 root.innerHTML=`<div class="sample">${component(key)}</div>`
 const n=$('.gl',root),sample=$('.sample',root)
 n.insertAdjacentHTML('afterbegin','<em class="spec" aria-hidden="true"></em>')
 const q=root.q={key,imgKey,detail,n,sample,x:0,y:0,raf:0,resize:true,changed:true,state:[-.48,-.6,0,0],goal:[-.48,-.6,0,0]}
 cachePreview(q,f,bg)
 if(key==='nav')n.insertAdjacentHTML('beforeend','<em class="keeper" aria-hidden="true"></em>')
 optics(root,f);actions(root,key,n)
 const {lighting,release}=react(root,q)
 if(detail){
  const handle=document.createElement('button')
  handle.className='drag'
  handle.innerHTML=I('move',16)+'<span>DÃ©placer le verre</span>'
  root.appendChild(handle)
  handle.title='Glisse le verre ou utilise les flÃ¨ches. Clique pour recentrer.'
  const place=(x,y)=>{
   if(!q.zoom)return
   q.x=Math.round(limit(x,-q.mx,q.mx)*devicePixelRatio)/devicePixelRatio
   q.y=Math.round(limit(y,-q.my,q.my)*devicePixelRatio)/devicePixelRatio
   sample.style.translate=q.x||q.y?`${q.x/q.zoom}px ${q.y/q.zoom}px`:'none'
   handle.classList.toggle('flip',q.y>0)
   $('span',handle).textContent=q.x||q.y?'Recentrer':'DÃ©placer le verre'
   queuePaint(root)
  }
  let returning=0
  handle.onclick=()=>{
   cancelAnimationFrame(returning)
   if(reduce.matches||(!q.x&&!q.y))return place(0,0)
   const {x,y}=q,origin=performance.now()
   const tick=t=>{
    if(root.q!==q)return
    const u=limit((t-origin)/340,0,1),k=(1-u)**3
    place(x*k,y*k)
    if(u<1)returning=requestAnimationFrame(tick)
   }
   returning=requestAnimationFrame(tick)
  }
  handle.onkeydown=e=>{
   const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key]
   if(!delta)return
   e.preventDefault();e.stopPropagation();cancelAnimationFrame(returning);place(q.x+delta[0],q.y+delta[1])
  }
  let start
  root.onpointerdown=e=>{
   cancelAnimationFrame(returning);lighting(e);q.until=0;q.pressed=performance.now();q.goal[3]=reduce.matches?0:1;
   if(e.button||!e.isPrimary||!q.zoom||e.target.closest('input,select,label,.d-hold'))return
   start={x:e.clientX,y:e.clientY,ox:q.x,oy:q.y,id:e.pointerId,dragged:false}
  }
  root.onpointermove=e=>{
   lighting(e)
   if(!start||start.id!==e.pointerId||!e.buttons)return
   const dx=e.clientX-start.x,dy=e.clientY-start.y
   if(!start.dragged&&Math.hypot(dx,dy)<5)return
   if(!start.dragged){root.setPointerCapture(e.pointerId);root.classList.add('dragging')}
   start.dragged=true;place(start.ox+dx,start.oy+dy)
  }
  root.onpointerup=root.onpointercancel=()=>{release();root.classList.remove('dragging');start=null}
 }
 watch.observe(root);sizeWatch.observe(root);sizeWatch.observe(n)
 loadImage(imgKey).then(img=>{if(root.q!==q||q.imgKey!==imgKey)return;q.img=img;queuePaint(root)})
}

