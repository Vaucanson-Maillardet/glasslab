// Short, interruptible movements on the content. The hit targets stay fixed.
function gestures(key,n,all,field) {
 const one = selector => $(selector,n)
 const many = selector => $$(selector,n)
 const ease = 'cubic-bezier(.2,.72,.24,1)'
 function play(el,frames,duration=360,delay=0,curve=ease) {
  if(!el||reduce.matches)return
  el._motion?.cancel()
  el._motion=el.animate(frames,{duration,delay,easing:curve,fill:'backwards'})
  return el._motion
 }
 function glide(el,x,y,delay=0,duration=330){
  play(el,[{translate:x+'px '+y+'px',opacity:.1},{translate:'0px 0px',opacity:1}],duration,delay)
 }
 function trace(el,ms=380,delay=0){
  if(!el||reduce.matches)return
  el.setAttribute('pathLength','1')
  play(el,[{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],ms,delay)
 }
 function pulse(el,ms=440,delay=0){
  play(el,[{opacity:.35},{opacity:1,offset:.55},{opacity:1}],ms,delay)
 }
 function turn(el,angle,ms=410){
  play(el,[{rotate:angle+'deg'},{rotate:'0deg'}],ms)
 }
 function ripple(el,color='currentColor',size=1.65){
  if(!el||reduce.matches)return
  const halo=document.createElement('em')
  halo.className='signal-ring'
  halo.style.color=color
  halo.setAttribute('aria-hidden','true')
  el.querySelector(':scope > .signal-ring')?.remove()
  el.append(halo)
  const anim=play(halo,[{scale:'.84',opacity:.85},{scale:String(size),opacity:0}],540)
  anim.onfinish=anim.oncancel=()=>halo.remove()
 }
 function sweep(el,reverse=false,delay=0){
  play(el,[{clipPath:reverse?'inset(0 0 0 100%)':'inset(0 100% 0 0)',opacity:.3},{clipPath:'inset(0 0 0 0)',opacity:1}],360,delay)
 }
 function fly(el,x,y){
  play(el,[{translate:'0px 0px'},{translate:x+'px '+y+'px',opacity:0,offset:.44},{translate:-x+'px '+-y+'px',opacity:0,offset:.46},{translate:'0px 0px',opacity:1}],430,0,'ease-in-out')
 }
 function waves(el){
  if(!el)return
  ;[...el.children].slice(1).reverse().forEach((arc,j)=>pulse(arc,250,j*65))
 }
 function selected(){
  return all.findIndex(b=>b.classList.contains('pick'))
 }
 let prior=selected()
 let lastRange=-Infinity
 function range(){
  if(reduce.matches)return
  const value=+field.value/(+field.max||100)
  if(key==='bright'){
   const sun=one(':scope > svg:last-child')
   sun.style.rotate=value*150+'deg'
   sun.style.opacity=.52+.48*value
   one('svg').style.opacity=1-.6*value
   return
  }
  if(performance.now()-lastRange<140)return
  lastRange=performance.now()
  if(key==='sound'){
   const s=one('button svg')
   if(value)waves(s)
   else trace(s.lastElementChild,245)
  }
  if(key==='music')pulse(one('.tracktime small'),230)
 }
 if(field?.type==='range')field.addEventListener('input',range)
 if(key==='fab'){
  n.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&all[0].getAttribute('aria-expanded')==='true'){
    e.stopPropagation();e.preventDefault();all[0].focus({preventScroll:true});all[0].click()
   }
  })
 }
 if(key==='find'){
  const glass=one('svg')
  field.addEventListener('focus',()=>turn(glass,-38,330))
  field.addEventListener('blur',()=>turn(glass,20,280))
 }
 if(key==='number'){
  let len=0
  field.addEventListener('input',()=>{
   const next=field.value.length
   if(next===len)return
   if(next===4)sweep(one('label > span'))
   else play(field,[{backgroundColor:'#ffffff4a'},{backgroundColor:'#0002'}],285)
   len=next
  })
 }
 if(key==='select'){
  const select=one('select')
  select.addEventListener('focus',()=>turn(one('svg:last-child'),180,310))
  select.addEventListener('change',()=>{
   play(one('svg path'),[{scale:'1 1'},{scale:'0.08 1'},{scale:'1 1'}],500,0,'ease-in-out')
   glide(select,0,-6)
  })
 }
 if(['task','check','radio'].includes(key)){
  n.addEventListener('change',e=>{
   const box=e.target
   if(!box.matches('input'))return
   if(key==='task'){
    const label=box.closest('label')
    play(one('b'),[{opacity:.44},{opacity:1}],310)
    glide($('span',label),box.checked?4:-4,0)
   }else if(key==='check')sweep(one('span'),!box.checked)
   else {
    const labels=many('label')
    glide($('span',box.closest('label')),box===field?5:-5,0)
    pulse(labels.find(l=>!l.contains(box)))
   }
  })
 }
 if(key==='hold'){
  const scan=()=>{
   if(!n.classList.contains('holding'))return
   many('svg path').forEach((p,j)=>trace(p,570,j*29))
  }
  n.addEventListener('pointerdown',scan)
  n.addEventListener('keydown',e=>{if(!e.repeat&&[' ','Enter'].includes(e.key))scan()})
  for(const name of ['pointerup','pointerleave','pointercancel','keyup','blur']){
   n.addEventListener(name,()=>many('svg path').forEach(p=>p._motion?.cancel()))
  }
 }
 if(key==='mail'||key==='chat'){
  field.addEventListener('focus',()=>{
   if(key==='mail')trace(one('svg path'),340)
   else glide(one('button svg'),0,5)
  })
 }
 return function feedback(button,valid){
  if(reduce.matches)return
  const i=all.indexOf(button)
  const icon=button?.querySelector('svg')
  const picked=selected(),from=prior
  prior=picked
  const dir=picked<from?-1:1
  const main=one('svg')
  switch(key){
   case 'add':trace(one('svg path'),370);break
   case 'nav':
    if(i===0)glide(icon,0,6)
    if(i===1)turn(icon,-45)
    if(i===2)sweep(icon,false,60)
    if(i===3){glide($('circle',icon),0,-4);trace($('path',icon))}
    break
   case 'music':
    if(i===1){pulse(one('.art'));glide(icon,0,4)}
    else if(i>=0){glide(one('.art'),i===0?-14:14,0);glide(one('.song'),i===0?-8:8,0,50)}
    break
   case 'switch':play(one('i'),[{boxShadow:'0 0 0 0 #ffffff90'},{boxShadow:'0 0 0 6px #ffffff00'}],360);break
   case 'weather':{
    const cloud=one('.sky svg')
    ;[...cloud.children].slice(0,5).forEach((ray,j)=>trace(ray,290,j*48))
    glide(cloud.lastElementChild,-6,0)
    break
   }
   case 'find':if(i===0)glide(icon,0,-6);break
   case 'sound':if(i===0){lastRange=-Infinity;range();glide(one('span'),+field.value?5:-5,0)}break
   case 'bank':
    many('.digits span').slice(0,3).forEach((slot,j)=>sweep(slot,n.getAttribute('aria-pressed')==='false',j*68))
    ;[...one('.row > svg').children].forEach((arc,j)=>trace(arc,285,j*45))
    break
   case 'dock':
    if(i===0)play(icon,[{rotate:'0deg'},{rotate:'-14deg'},{rotate:'10deg'},{rotate:'0deg'}],360)
    if(i===1)turn(icon,-125,550)
    if(i===2)glide(icon,0,7)
    if(i===3)pulse($('circle',icon),350)
    break
   case 'notif':sweep(one('small'),n.dataset.concealed==='yes');turn(icon,55);break
   case 'tabs':if(picked>=0)glide($('span',all[picked]),dir*4,0,40);break
   case 'clock':glide(one('time'),0,-9);sweep(one('small'),false,80);break
   case 'menu':
    if(i===0)glide($('rect',icon),-4,4)
    if(i===1)glide(icon,-7,0)
    if(i===2)fly(icon,0,-10)
    break
   case 'profile':if(i===0)ripple(one('.art'),'#b3ffea',1.45);break
   case 'info':if(main)Array.from(main.children).forEach((line,j)=>trace(line,310,45*j));break
   case 'quick':
    if(i===0)waves(icon)
    if(i===1)trace($('path',icon))
    if(i===2)fly(icon,9,-9)
    if(i===3)turn(icon,80)
    break
   case 'counter':if(i>=0)glide(one('b'),0,i?12:-12);break
   case 'mail':
    if(i!==0)break
    if(valid){fly(main,16,-7);trace($('path',icon),245)}
    else pulse(main)
    break
   case 'meter':glide(one('b'),0,7,70,380);break
   case 'msg':
    many('small path').forEach((path,j)=>trace(path,240,100+j*95))
    glide(one('span'),n.dataset.reply==='yes'?10:-10,0)
    break
   case 'crumb':many(':scope > svg').forEach((arrow,j)=>glide(arrow,-6*dir,0,55*(dir>0?j:1-j)));break
   case 'send':{
    const paths=many('svg path')
    for(const j of [0,2])play(paths[j],[{translate:'0px 4px',opacity:0},{opacity:1,offset:.29},{translate:'0px -7px',opacity:0}],610,0,'ease-in-out')
    trace(paths[1],340)
    break
   }
   case 'calendar':
    if(i===0||i===1)many('.row:last-child b').forEach((d,j)=>glide(d,i===0?-9:9,0,27*(i===0?6-j:j)))
    else if(i>1)sweep($('b',button))
    break
   case 'alert':if(i>=0)sweep(one('b'),i===0);break
   case 'pages':if(picked>0)glide($('span',all[picked]),dir*7,0,75);break
   case 'timer':
    if(i===1)turn(icon,310,525)
    else if(i===0)play(one('b'),[{opacity:.4},{opacity:1}],450)
    break
   case 'color':if(i>=0){ripple(button,button.style.backgroundColor,1.8);trace($('path',button),290)}break
   case 'fab':{
    const open=all[0].getAttribute('aria-expanded')==='true'
    const inset='inset(0 84px round 34px)',full='inset(0 0px round 34px)'
    const frames=[{clipPath:inset},{clipPath:full}]
    const plus=[{translate:'84px 0px'},{translate:'0px 0px'}]
    const ms=open?365:245
    const reveal=play(n,open?frames:frames.reverse(),ms)
    play(one('button svg'),open?plus:plus.reverse(),ms)
    all.slice(1).forEach((b,j)=>{
     if(open)glide($('svg',b),-16,0,75+50*j)
     else play($('svg',b),[{opacity:1},{opacity:0}],160,0)
    })
    if(!open)reveal.onfinish=()=>{
     if(all[0].getAttribute('aria-expanded')==='false')n.classList.remove('expanded')
    }
    break
   }
   case 'progress':if(i===0){sweep(one('progress'));pulse(one('small'),320,120)}break
   case 'ticket':fly(main,38,0);many('.row i').forEach((line,j)=>sweep(line,false,j*130));break
   case 'filter':if(i>=0)sweep($('span',button),!button.classList.contains('pick'));break
   case 'calc':if(i>=0){const out=one('output');if(i===3)sweep(out,true);else glide(out,i===2?11:0,i===0?-9:9)}break
   case 'chat':if(i===0){if(valid)fly(icon,0,-16);else pulse(icon)}break
   case 'badge':ripple(one('i'),n.getAttribute('aria-pressed')==='true'?'#ffcd61':'#68ffca',3);break
   case 'folder':play(main,[{transform:'perspective(130px) rotateX(-52deg)'},{transform:'perspective(130px) rotateX(0deg)'}],460);break
   case 'record':ripple(n,n.getAttribute('aria-pressed')==='true'?'#ff7171':'#fff',1.38);break
   case 'pin':glide(one('i svg'),n.getAttribute('aria-pressed')==='true'?-9:0,-5);turn(one(':scope > svg'),-60);break
  }
 }
}
