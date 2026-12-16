// The glass and the scenery share one stage. Only active interactions need a timeline.
function scenery(root,key,n,buttons){
 const scenesByKey={nav:11,star:12,clock:12,switch:12,music:13,ticket:11,weather:6,add:0,bank:14,bright:6,hold:14}
 if(!(key in scenesByKey))return
 const layer=document.createElement('div')
 layer.className='scenery scene-'+key
 layer.setAttribute('aria-hidden','true')
 root.prepend(layer)
 const base=scenesByKey[key]
 const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 const frame=markup=>'<svg width="100%" height="100%" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid '+(key==='switch'?'slice':'meet')+'" fill="none">'+markup+'</svg>'
 const stars=[[85,312],[156,199],[188,265],[303,142],[367,102],[466,152],[553,302],[702,218],[610,381],[502,362],[441,407],[266,337]]
 const lines=stars.map(([x,y])=>x+','+y).join(' ')
 let update=()=>{}
 if(key==='nav'){
  layer.innerHTML=frame(`<g transform="translate(0 367)"><g class="sailing">
    <g class="wake"><path d="M-65 4h114m-75 7h62m-93 8h59m-89-6h44m51 13h18" stroke="#ffe0bd" stroke-width="2.6" stroke-linecap="round" opacity=".8"/></g>
    <path d="M-34-10h70L21 0h-43z" fill="#171739"/>
    <path d="M0-12v-67" stroke="#1b1937" stroke-width="3"/>
    <path d="M4-75v59h29z" fill="#fff3cc"/><path d="M-4-64v48h-25z" fill="#ffb982"/>
    <path d="M0-80l-21 6 21 3z" fill="#ff6643"/>
  </g></g>`)
  update=()=>{
   const i=Math.max(0,buttons.findIndex(b=>b.classList.contains('pick')))
   layer.querySelector('.sailing').style.transform='translateX('+(170+i*152)+'px)'
  }
 }else if(key==='star'){
  layer.innerHTML=frame(`<g stroke="#c6eaff" stroke-width="1.7" stroke-linejoin="round"><polyline points="${lines}" pathLength="1" class="constellation"/></g>`+
   stars.map(([x,y],j)=>`<g class="spark" style="--at:${40*j}ms" transform="translate(${x} ${y})"><circle r="13" fill="#ffd491" opacity=".19"/><path d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10" fill="#fff4ba"/></g>`).join(''))
  update=()=>layer.classList.toggle('lit',n.getAttribute('aria-pressed')==='true')
 }else if(key==='switch'){
  layer.innerHTML='<div class="dawn"></div>'+frame('<g class="orbit"><circle cx="226" cy="127" r="87" fill="#ffe5b6" opacity=".2"/><circle cx="226" cy="127" r="59" fill="#fff3c9"/></g><path fill="#292450" d="M0 448l82-37 34 8 151-50 30 10 92-47 21 5 88 43 112-17 190 58v90H0z"/>')
  update=()=>layer.classList.toggle('lit',n.getAttribute('aria-checked')==='true')
 }else if(key==='clock'){
  const dial='M400 64H616a90 90 0 0 1 90 90V346a90 90 0 0 1-90 90H184a90 90 0 0 1-90-90V154a90 90 0 0 1 90-90Z'
  layer.innerHTML=frame(`<path d="${dial}" pathLength="60" stroke="#ffe7bc" opacity=".66" stroke-width="4" stroke-linecap="round" stroke-dasharray=".03 .97"/><g class="secondHand" style="offset-path:path('${dial}')"><circle r="15" fill="#fadb99" opacity=".26"/><circle r="7" fill="#ffeca6"/></g>`)
  update=()=>{
   const active=n.getAttribute('aria-pressed')==='true'
   layer.classList.toggle('lit',active)
   const hand=layer.querySelector('.secondHand')
   hand.getAnimations().forEach(a=>a.currentTime=Date.now()%60000)
  }
 }else if(key==='ticket'){
  layer.innerHTML=frame('<path class="flight" d="M48 285Q252 -120 735 238" pathLength="1" stroke="#ffe4ba" stroke-width="3"/><g fill="#fff"><circle cx="48" cy="285" r="7"/><circle cx="735" cy="238" r="7"/></g>')
  update=()=>layer.classList.toggle('lit',n.querySelector('b').textContent.startsWith('Vol'))
 }else if(key==='weather'){
  layer.innerHTML=frame('<g class="birds" stroke="#f4fcff" stroke-width="4" stroke-linecap="round">'+repeat(5,i=>`<path transform="translate(${84+i*42} ${122+Math.sin(i*1.6)*26}) scale(${.7+i*.06})" d="M-15-5Q-4-6 0 2Q5-7 16-6"/>`)+'</g>')
  update=()=>layer.classList.toggle('lit',n.querySelector('strong').textContent.includes('64'))
 }else if(key==='music'){
  layer.innerHTML=frame('<g class="spectrum" fill="#c6ffeb">'+repeat(44,i=>`<rect x="${154+11*i}" y="397" width="5" height="${12+26*Math.sin(i*.48)**2}" rx="2.5" style="--delay:-${(i*337)%1050}ms"/>`)+'</g>')
  update=()=>layer.classList.toggle('lit',n.classList.contains('running'))
 }else if(key==='bank'){
  layer.innerHTML=frame('<g class="rings" transform="translate(400 250)" stroke="#d7ffec" stroke-width="1.8">'+repeat(12,i=>`<ellipse rx="${326+4*i}" ry="${190+3*i}" transform="rotate(${i*4-22})" pathLength="1" style="--at:${i*28}ms"/>`)+'</g>')
  update=()=>layer.classList.toggle('lit',n.getAttribute('aria-pressed')==='true')
 }else if(key==='add'){
  layer.innerHTML='<i></i><i></i><i></i>'
  update=()=>{
   if(reduce.matches||!n.querySelector('span').textContent.includes('AjoutÃ©'))return
   for(const [i,ring] of [...layer.children].entries()){
    ring.getAnimations().forEach(a=>a.cancel())
    ring.animate([{transform:'scale(.3)',opacity:0},{opacity:.75,offset:.21},{transform:'scale(1.75)',opacity:0}],{duration:940,delay:i*102,easing:'cubic-bezier(.14,.55,.3,1)'})
   }
  }
 }else if(key==='bright'){
  layer.innerHTML='<div class="sunlight"></div>'
  update=()=>layer.style.opacity=String(Math.max(0,(+n.querySelector('input').value-40)/70))
  n.addEventListener('input',update)
 }else if(key==='hold'){
  layer.innerHTML=frame('<g stroke="#b3fff0" stroke-width="3">'+repeat(6,i=>`<path pathLength="1" class="scanLine" d="M${60+i*134} 500v-${66+i%3*12}l-27-27V100l27-27V0"/>`)+'</g>')
 }
 function sync(){
  layer.hidden=root.bg!==base
  if(!layer.hidden)update()
 }
 root.q.scene=sync
 sync()
 n.addEventListener('click',()=>{if(!layer.hidden)update()})
}
