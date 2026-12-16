const tracks=[['Dunes','Solstice',8],['Azur','Nacre',0],['Altitude','Solstice',6]]
const symbols=[['house','Accueil'],['search','Recherche'],['heart','Favoris'],['user-round','Profil']]
function component(key){
 const btn=(name,label,sz=22,fill=false,c='')=>`<button class="${c}" aria-label="${label}" title="${label}">${I(name,sz,fill)}</button>`
 const pick=(data,idx=0)=>data.map(([name,label],j)=>btn(name,label,23,j===idx,j===idx?'pick':'')).join('')
 const group=(arr,i=0)=>arr.map((label,j)=>`<button class="${j===i?'pick':''}"><span>${label}</span></button>`).join('')
 const svg=(n,s=22)=>I(n,s,true)
 let inner='',tag='div',attributes='',outer=''
 switch(key){
  case 'add':tag='button';inner=`${I('plus',25)}<span>Ajouter</span>`;break
  case 'nav': inner=pick(symbols);break
  case 'music':inner=`<div class="row"><i class="art" style='background-image:${previewPhoto(8)}'></i><div class="song"><b>Dunes</b><small>Solstice</small></div>${btn('skip-back','Piste précédente',19,true)}${btn('play','Lecture',24,true)}${btn('skip-forward','Piste suivante',19,true)}</div><input type="range" min="0" max="120" value="44" aria-label="Position de lecture" style="--pct:36.67%">`;break
  case 'switch':tag='button';attributes='role="switch" aria-label="Activer" aria-checked="true"';inner='<i></i>';break
  case 'weather':tag='button';inner=`<div class="row">${svg('navigation',15)} Annecy</div><div class="row"><strong>18°</strong><span class="sky">${I('cloud-sun',45)}</span></div><div class="row">Éclaircies <small>21° / 12°</small></div>`;break
  case 'find':inner=`${I('search',23)}<input type="text" spellcheck="false" autocorrect="off" autocapitalize="off" aria-label="Recherche fictive" placeholder="Rechercher" autocomplete="off">${btn('mic','Simuler une dictée',21)}`;break
  case 'sound':inner=`${btn('volume-2','Couper ou remettre le son')}<input type="range" value="64" aria-label="Volume" style="--pct:64%"><span>64</span>`;break
  case 'bank':tag='button';attributes='aria-label="Afficher le numéro fictif" aria-pressed="false"';inner=`<div class="row"><b>${I('layers',18)} Prisme</b>${I('nfc',23)}</div><div class="digits"><span>••••</span><span>••••</span><span>••••</span><span>0482</span></div><div class="row"><small>A. MARTIN</small><em class="duet"></em></div>`;break
  case 'dock':inner=pick([['phone','Appels'],['compass','Explorer'],['message-circle','Messages'],['camera','Photos']],-1);break
  case 'notif':inner=`<i>${svg('message-circle',22)}</i><div><b>Louise</b><small>On se retrouve à 18 h ?</small></div>${btn('x','Masquer le message',17)}`;break
  case 'star':tag='button';attributes='aria-label="Ajouter aux favoris de la démo" aria-pressed="false"';inner=starMark(39)+'<i class="twinkles" aria-hidden="true"></i>';break
  case 'tabs':inner=group(['Jour','Semaine','Mois'],1);break
  case 'clock':tag='button';attributes='aria-pressed="false" title="Afficher les secondes"';inner=`<time></time><small></small>`;break
  case 'menu':inner=[['copy','Dupliquer'],['folder-open','Déplacer'],['share','Partager']].map(([n,t])=>`<button>${I(n,17)}${t}</button>`).join('');break
  case 'pass':inner=`${I('lock-keyhole')}<input aria-label="Exemple de mot de passe" type="password" value="Démonstration" readonly><button aria-label="Afficher le mot de passe" aria-pressed="false" title="Afficher le mot de passe"><svg class="blink" width="25" height="25" viewBox="0 0 28 28" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="lower" d="M3 14Q14 26 25 14"/><path class="upper" d="M3 14Q14 26 25 14"/><circle cx="14" cy="14" r="3.5" stroke="none" fill="currentColor"/><path class="lashes" d="M6 17l-2 2.5m6.8-.5-1 3.2m7.4-3.2 1 3.2M22 17l2 2.5"/></svg></button>`;break
  case 'profile':inner=`<i class="art" style='background-image:${previewPhoto(6)}'></i><div><b>Club Alpin</b><small>Annecy, France</small></div><button>Suivre</button>`;break
  case 'score':inner=[1,2,3,4,5].map(j=>`<button aria-label="${j} sur 5" data-lit="${j<=4}">${starMark(25)}</button>`).join('');break
  case 'info':tag='button';inner=`${I('lightbulb')}<span>Une astuce ?</span>`;break
  case 'quick':inner=pick([['wifi','Wi-Fi'],['bluetooth','Bluetooth'],['plane','Mode avion'],['moon','Mode nuit']],0);break
  case 'counter':inner=`${btn('minus','Diminuer')}<b>2</b>${btn('plus','Augmenter')}`;break
  case 'mail':inner=`${I('mail')}<input type="email" placeholder="Adresse e-mail" aria-label="Adresse e-mail" autocomplete="off">${btn('arrow-right','Tester la saisie')}`;break
  case 'task':inner=`<b>Aujourd’hui</b>${['Préparer le café','Arroser les plantes','Sortir le chien'].map((l,i)=>`<label><input type="checkbox" ${i?'':'checked'}><span>${l}</span></label>`).join('')}`;break
  case 'meter':tag='button';inner=`<div><svg class="activity" viewBox="0 0 112 112" fill="none" stroke="currentColor" stroke-width="11" aria-hidden="true"><circle cx="56" cy="56" r="50" opacity=".22"/><circle cx="56" cy="56" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="28" stroke-linecap="round" transform="rotate(-90 56 56)"/></svg><b>72 %</b></div>`;break
  case 'msg':tag='button';inner=`<span>Partant pour une balade ?</span><small>14:35 ${I('check-check',16)}</small>`;break
  case 'crumb':inner=['Atelier','Projets','Verre'].map((l,i)=>`<button class="${i===2?'pick':''}">${l}</button>`).join(I('chevron-right',16));break
  case 'send':tag='button';inner=`${I('cloud-upload',25)}<span>Importer</span>`;break
  case 'calendar':inner=`<div class="row">${btn('chevron-left','Semaine précédente',18)}<b aria-live="polite"></b>${btn('chevron-right','Semaine suivante',18)}</div><div class="row days">${[...'LMMJVSD'].map(v=>`<button><small>${v}</small><b></b></button>`).join('')}</div>`;break
  case 'check':tag='label';inner=`<input type="checkbox" checked><span>Rester connecté</span>`;break
  case 'number':inner=`<label><span>Code de vérification</span><input inputmode="numeric" placeholder="····" maxlength="4" aria-label="Quatre chiffres" autocomplete="off"></label>`;break
  case 'alert':inner=`<b>Quitter la session ?</b><div class="row"><button>Annuler</button><button>Quitter</button></div>`;break
  case 'hold':tag='button';inner=`${I('fingerprint',28)}<span>Maintenir</span>`;break
  case 'stat':tag='button';inner=`<div class="row"><b>Visites</b><small>7 jours</small>${I('trending-up',22)}</div><strong>12 480</strong><svg viewBox="0 0 216 55" width="216" height="55" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M1 50 Q26 16 42 36 T90 31 T135 15 T180 23 T215 4"/></svg>`;break
  case 'pages':inner=btn('chevron-left','Page précédente')+group(['1','2','3','4'],1)+btn('chevron-right','Page suivante');break
  case 'timer':inner=`<b><span>05</span>:<span>00</span></b>${btn('play','Démarrer ou suspendre',23,true)}${btn('rotate-ccw','Recommencer')}`;break
  case 'select':inner=`${I('globe')}<select aria-label="Langue"><option>Français</option><option>English</option><option>Español</option><option>Italiano</option></select>${I('chevron-down')}`;break
  case 'color':inner=['#3feaaf','#51adff','#c6a9ff','#fd89bd','#ffcd57'].map((c,i)=>`<button aria-label="${['Vert','Bleu','Violet','Rose','Jaune'][i]}" style="background:${c}">${i===2?I('check',20):''}</button>`).join('');break
  case 'fab':inner=btn('plus','Afficher ou masquer les outils',30)+btn('pen-line','Écrire')+btn('camera','Photo')+btn('image','Image');break
  case 'progress':inner=`<div class="row"><b>Collection.zip</b>${btn('play','Démarrer ou suspendre',17,true)}</div><progress value="54" max="100"></progress><small>54 %</small>`;break
  case 'ticket':tag='button';inner=`<div class="row"><strong>CDG</strong><i></i>${I('plane',21)}<i></i><strong>NRT</strong></div><div class="row">Paris <span>Tokyo</span></div><div class="row"><b>Siège 12A</b><small>Porte F24</small></div>`;break
  case 'radio':inner=`${['Clair','Sombre'].map((t,j)=>`<label><input type="radio" name="theme${++seq>>1}" ${j?'':'checked'}><span>${t}</span></label>`).join('')}`;break
  case 'filter':inner=group(['Photo','Vidéo','Audio']);break
  case 'calc':inner=`<output aria-live="polite">0</output><div class="row">${group(['−','+','×2','C'],-1)}</div>`;break
  case 'chat':inner=`<input type="text" aria-label="Message de démonstration" placeholder="Écrire un message…" autocomplete="off">${btn('arrow-up','Simuler un envoi')}`;break
  case 'badge':tag='button';inner=`<i></i><span>En ligne</span>`;break
  case 'folder':tag='button';inner=`${I('folder-open',38)}<b>Inspiration</b><small>24 fichiers</small>`;break
  case 'record':tag='button';attributes='aria-label="Simuler un enregistrement" aria-pressed="false"';inner=I('mic',32)+'<em class="recordLevels" aria-hidden="true">'+Array.from({length:24},(_,j)=>`<i style="rotate:${j*15}deg;--peak:${1.4+(j*13%9)/6};--phase:-${j*107%610}ms"></i>`).join('')+'</em>';break
  case 'bright':inner=`${I('sun-dim',28)}<input type="range" value="70" aria-label="Luminosité" style="--pct:70%">${I('sun',24)}`;break
  case 'pin':tag='button';attributes='aria-pressed="false"';inner=`<i>${I('map-pin',22)}</i><div><b>Les Quais</b><span>320 m · 4 min à pied</span></div>${I('navigation',18,true)}`;break
 }
 return `<${tag} class="gl d-${key}" ${attributes}>${inner}</${tag}>${outer}`
}
function starMark(size){
 const path=icons.star
 return `<svg class="starMark" viewBox="0 0 24 24" width="${size}" height="${size}" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" aria-hidden="true"><g>${path}</g><g class="gold" fill="currentColor">${path}</g></svg>`
}
let seq=-1,ac,cues=true
try{cues=localStorage.getItem('LiquidLab.chime')!=='off'}catch{}
// A tiny PCM bell is prepared once. Playback never creates a Web Audio device.
function makeBell(){
 const rate=24000,count=9600
 const wav=new ArrayBuffer(44+count*2),view=new DataView(wav)
 const tag=(i,s)=>[...s].forEach((ch,j)=>view.setUint8(i+j,ch.charCodeAt(0)))
 const u16=(i,v)=>view.setUint16(i,v,true),u32=(i,v)=>view.setUint32(i,v,true)
 tag(0,'RIFF');u32(4,wav.byteLength-8);tag(8,'WAVEfmt ');u32(16,16)
 u16(20,1);u16(22,1);u32(24,rate);u32(28,rate*2);u16(32,2);u16(34,16)
 tag(36,'data');u32(40,count*2)
 const tones=[[1046.5,.018,.058,.30],[1568,.058,.028,.33],[2093,.02,.008,.13]]
 for(let j=0;j<count;j++){
  let sample=0
  for(const [hz,delay,peak,length] of tones){
   const t=j/rate-delay
   if(t>0&&t<length)sample+=peak*Math.sin(t*hz*2*Math.PI)*Math.min(1,t/.008)*Math.exp(-7*t/length)
  }
  view.setInt16(44+2*j,Math.round(32767*sample),true)
 }
 const player=new Audio()
 player.preload='auto'
 player.src=URL.createObjectURL(new Blob([wav],{type:'audio/wav'}))
 return player
}
let bell
function chime(){
 if(!cues)return
 try{
  bell??=makeBell()
  if(!bell.paused)bell.pause()
  bell.currentTime=0
  bell.play().catch(()=>{})
 }catch{}
}
if(typeof thumbs!=='undefined'){
 const prepare=()=>{if(cues)bell??=makeBell()}
 if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:800})
 else setTimeout(prepare,220)
}
function enter(el,dy=4,delay=0){
 if(!el||reduce.matches)return
 el._arrival?.cancel()
 el._arrival=el.animate([{opacity:.12,transform:'translateY('+dy+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,delay,fill:'backwards',easing:'cubic-bezier(.19,.74,.24,1)'})
}
function actions(root,key,n){
 if(key==='star'&&typeof thumbs==='undefined'){
  const audioBtn=document.createElement('button')
  audioBtn.className='localCue'
  const state=()=>{audioBtn.innerHTML=I(cues?'volume-2':'volume-x',18);audioBtn.setAttribute('aria-pressed',cues);audioBtn.setAttribute('aria-label','Son des favoris')}
  audioBtn.onclick=()=>{cues=!cues;if(!cues)bell?.pause();state()}
  state();root.append(audioBtn)
 }
 const all=$$('button',n),field=$('input',n),txt=$('span',n),bold=$('b',n)
 let running=false,timer,timeout,sound,step=0,val=0
 const later=(fn,ms=1450)=>{clearTimeout(timeout);timeout=setTimeout(fn,ms)}
 root.cleanup=()=>{clearTimeout(timeout);clearInterval(timer);sound?.()}
 const change=(b,name,s=20,f=false)=>{
  const old=$('svg:not(.activity)',b)
  if(old){old.outerHTML=I(name,s,f);if(key!=='nav')enter($('svg',b),2)}
 }
 const tip=(t)=>{
  let a=$('.note',root)
  if(!a){a=document.createElement('span');a.className='note';a.role='status';root.append(a)}
  a.textContent=t;later(()=>a.remove())
 }
 if(key==='task'){
  const count=()=>bold.textContent='Aujourd’hui  ·  '+$$('input:checked',n).length+'/3'
  n.onchange=count;count()
 }
 if(key==='find'){let filled=false;field.oninput=()=>{if(filled===!!field.value)return;filled=!!field.value;change(all[0],field.value?'x':'mic',20);all[0].title=field.value?'Effacer':'Simuler une dictée';all[0].setAttribute('aria-label',all[0].title)}}
 let runner
 const point=i=>{
  if(['tabs','pages','crumb','calendar'].includes(key)&&all[i]){
   const slide=b=>{
    const a=n.getBoundingClientRect(),r=b.getBoundingClientRect(),z=a.width/n.offsetWidth
    Object.assign(runner.style,{left:'0',top:'0',transform:'translate('+((r.left-a.left)/z)+'px,'+((r.top-a.top)/z)+'px)',width:r.width/z+'px',height:r.height/z+'px',borderRadius:getComputedStyle(b).borderRadius})
   }
   if(!runner){
    runner=document.createElement('span');runner.className='runner';n.append(runner)
    slide(all.find(b=>b.classList.contains('pick'))||all[i])
    n.classList.add('tracking');runner.getBoundingClientRect()
   }
   slide(all[i])
  }
  all.forEach((b,j)=>{if(key==='calendar'&&j<2)return;b.classList.toggle('pick',j===i);b.setAttribute('aria-pressed',j===i)})}
 if(key==='fab')all[0].setAttribute('aria-expanded','false')
 if(key==='music')$('.art',n).insertAdjacentHTML('beforeend','<em class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></em>')
 if(key==='music')field.insertAdjacentHTML('beforebegin','<div class="tracktime"><small>0:44</small><small>2:00</small></div>')
 const updateRange=()=>{
  if(key==='music')$('.tracktime small',n).textContent=Math.floor(field.value/60)+':'+String(field.value%60).padStart(2,'0')
  field.style.setProperty('--pct',(field.value/(field.max||100)*100)+'%')
  if(key==='sound'){txt.textContent=field.value;const icon=+field.value>50?'volume-2':+field.value?'volume-1':'volume-x';if(all[0].dataset.icon!==icon){change(all[0],icon);all[0].dataset.icon=icon}}
  if(key==='bright')root.style.setProperty('--dim',.58*(1-field.value/100))
 }
 if(field?.type==='range')field.oninput=updateRange
 const today=new Date()
 let selectedDay=(today.getDay()+6)%7
 const calendar=()=>{
  const base=new Date(today.getFullYear(),today.getMonth(),today.getDate()-(today.getDay()+6)%7+step,12)
  all.slice(2).forEach((el,j)=>{
   const d=new Date(base);d.setDate(d.getDate()+j)
   $('b',el).textContent=d.getDate();el.setAttribute('aria-label',d.toLocaleDateString('fr-FR',{dateStyle:'full'}))
   if(j===selectedDay){
    const title=d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})
    if(bold.textContent!==title)bold.textContent=title
   }
  })
 }
 if(key==='calendar'){
  calendar();all[2+selectedDay].classList.add('pick')
  n.onkeydown=e=>{
   const index=all.indexOf(e.target)-2
   if(index<0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-index,End:6-index}[e.key]
   if(delta===undefined)return
   e.preventDefault();e.stopPropagation()
   const target=index+delta
   step+=7*Math.floor(target/7)
   const button=all[2+(target+7)%7]
   button.focus({preventScroll:true});button.click()
  }
 }
 if(['nav','filter','tabs','pages','quick','calendar','crumb','color','score','profile','dock'].includes(key)){
  all.forEach((b,j)=>{if(key!=='calendar'||j>=2)b.setAttribute('aria-pressed',key==='color'?j===2:key==='score'?j===3:b.classList.contains('pick'))})
 }
 let clock
 if(key==='clock'){
  clock=()=>{
   const date=new Date()
   const stamp=date.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',...(val?{second:'2-digit'}:{})})
   const time=$('time',n)
   if(time.textContent!==stamp){
    if(val){
     let last=$('span',time)
     if(!last||time.firstChild.textContent!==stamp.slice(0,-2)){
      last=document.createElement('span');last.style.display='inline-block'
      time.replaceChildren(stamp.slice(0,-2),last)
     }
     last.textContent=stamp.slice(-2)
     if(root.onScreen)enter(last,-4)
    }else time.textContent=stamp
   }
   const label=date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})
   if($('small',n).textContent!==label)$('small',n).textContent=label
  }
  clock();timer=setInterval(clock,1000)
 }
 if(key==='number')field.oninput=()=>{field.value=field.value.replace(/\D/g,'');n.classList.toggle('complete',field.value.length===4);$('label span',n).textContent=field.value.length===4?'Code complet':'Code de vérification'}
 if(['mail','chat','find'].includes(key))field.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();if(key==='find')field.blur();else all[0].click()}
 }
 if(key==='hold'){
  let start=()=>{
   if(n.classList.contains('holding')||txt.textContent==='Validé')return
   n.classList.add('holding')
   later(()=>{n.classList.remove('holding');txt.textContent='Validé';change(n,'check',28);enter(txt);later(()=>{txt.textContent='Maintenir';change(n,'fingerprint',28)})},950)
  }
  const end=()=>{if(n.classList.contains('holding')){clearTimeout(timeout);n.classList.remove('holding')}}
  n.onpointerdown=e=>{if(e.button===0)start()};n.onpointerleave=n.onpointerup=n.onpointercancel=n.onblur=end
  n.onkeydown=e=>{if([' ','Enter'].includes(e.key)&&!e.repeat)start()};n.onkeyup=end
 }
 const playMusic=()=>{
  ac??=new AudioContext()
  ac.resume()
  let pos=0,stopped=false,loop
  const master=ac.createGain()
  master.gain.value=.045;master.connect(ac.destination)
  function beat(){
   if(stopped)return
   const notes=[[0,7,12,16,19,16,14,7],[0,3,7,12,14,15,12,7],[0,5,9,12,16,21,19,16]][step]
   const osc=ac.createOscillator(),gain=ac.createGain(),now=ac.currentTime
   osc.frequency.value=[146.83,196,164.81][step]*2**(notes[(Math.floor(+field.value*2)+pos++)%8]/12)
   gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.9,now+.03)
   gain.gain.exponentialRampToValueAtTime(.001,now+1.6);osc.connect(gain);gain.connect(master)
   osc.start();osc.stop(now+1.65);loop=setTimeout(beat,440)
  }
  beat()
  sound=()=>{stopped=true;clearTimeout(loop);master.gain.setTargetAtTime(0,ac.currentTime,.025)}
 }
 const toggle=(b,fun,ms=1000)=>{
  clearInterval(timer);running=!running
  n.classList.toggle('running',running)
  change(b,running?'pause':'play',key==='progress'?17:24,true)
  b.setAttribute('aria-label',running?'Pause':'Lecture');b.title=running?'Pause':'Lecture'
  if(running)timer=setInterval(fun,ms)
 }
 const apply=e=>{
  const b=e.target.closest('button'),i=all.indexOf(b)
  if(key==='add'){
   txt.textContent='Ajouté'
   change(n,'check',25)
   later(()=>{txt.textContent='Ajouter';change(n,'plus',25);enter(txt,2)})
  }
  if(key==='send'){
   n.classList.add('uploading')
   n.setAttribute('aria-busy','true')
   txt.textContent='Import…'
   later(()=>{
    n.classList.remove('uploading');n.setAttribute('aria-busy','false')
    txt.textContent='Importé';change(n,'check',25);enter(txt)
    later(()=>{txt.textContent='Importer';change(n,'cloud-upload',25);enter(txt,2)},1150)
   },650)
  }
  if(key==='clock'){val^=1;n.setAttribute('aria-pressed',!!val);n.title=val?'Masquer les secondes':'Afficher les secondes';clock()}
  if(key==='switch')n.setAttribute('aria-checked',n.getAttribute('aria-checked')!=='true')
  if(key==='weather'){
   val^=1;$('strong',n).textContent=val?'64°':'18°';$('small',n).textContent=val?'70° / 54°':'21° / 12°'
   tip(val?'Fahrenheit':'Celsius')
  }
  if(key==='bank'){
   val^=1;n.setAttribute('aria-pressed',!!val);n.setAttribute('aria-label',val?'Masquer le numéro fictif':'Afficher le numéro fictif')
   $$('.digits span',n).slice(0,3).forEach((el,j)=>{el.textContent=val?['1234','0000','0000'][j]:'••••'
    })
  }
  if(key==='star'){val^=1;n.setAttribute('aria-pressed',!!val);n.setAttribute('aria-label',val?'Retirer des favoris de la démo':'Ajouter aux favoris de la démo');if(val)chime()}
  if(key==='info')txt.textContent=(val^=1)?'Glisse le verre en vue large':'Une astuce ?'
  if(key==='meter'){
   const previous=parseInt(bold.textContent),v=previous>=100?0:Math.min(100,previous+10)
   bold.textContent=v+' %';$('.activity circle:last-child',n).setAttribute('stroke-dashoffset',100-v)
  }
  if(key==='msg'){n.dataset.reply=val?'no':'yes';txt.textContent=(val^=1)?'Avec plaisir !':'Partant pour une balade ?';$('small',n).firstChild.textContent=val?'14:36 ':'14:35 '}
  if(key==='stat'){$('strong',n).textContent=(val^=1)?'8 215':'12 480';$('small',n).textContent=val?'Hier':'7 jours';$('path:last-of-type',n.lastElementChild).setAttribute('transform',val?'translate(216,0) scale(-1,1)':'')}
  if(key==='ticket'){val^=1;bold.textContent=val?'Vol GL 128':'Siège 12A';$('small',n).textContent=val?'Départ 12 h 40':'Porte F24'}
  if(key==='badge'){n.setAttribute('aria-pressed',!val);txt.textContent=(val^=1)?'Absent':'En ligne';$('i',n).style.background=val?'#ffc455':''}
  if(key==='folder'){val^=1;change(n,val?'folder-closed':'folder-open',38);$('small',n).textContent=val?'3 sous-dossiers':'24 fichiers'}
  if(key==='record'){val^=1;n.setAttribute('aria-pressed',!!val);n.setAttribute('aria-label',val?'Arrêter la simulation':'Simuler un enregistrement');change(n,val?'square':'mic',val?24:32,!!val);tip(val?'Simulation · micro désactivé':'Arrêt')}
  if(key==='pin'){val^=1;n.setAttribute('aria-pressed',!!val);txt.textContent=val?'À vélo · 1 min':'320 m · 4 min à pied';change(n,val?'bike':'map-pin',22)}
  if(i<0)return
  if(['nav','tabs','crumb'].includes(key)){
   point(i)

  }
  if(['quick','filter'].includes(key))b.setAttribute('aria-pressed',b.classList.toggle('pick'))
  if(key==='dock'){point(i);tip(b.title)}
  if(key==='find'){field.value=field.value?'':'Verre';field.oninput();field.focus()}
  if(key==='pass'){val^=1;field.type=val?'text':'password';b.setAttribute('aria-pressed',!!val);b.title=val?'Masquer le mot de passe':'Afficher le mot de passe';b.setAttribute('aria-label',b.title);enter(field,0)}
  if(key==='profile'){b.textContent=(val^=1)?'Abonné':'Suivre';b.setAttribute('aria-pressed',!!val)}
  if(key==='score'){
   const before=all.filter(el=>el.dataset.lit==='true').length
   all.forEach((el,j)=>{
    el.style.setProperty('--delay',Math.max(0,i>=before?j-before:before-j-1)*38+'ms')
    el.dataset.lit=String(j<=i);el.setAttribute('aria-pressed',j===i)
   })
  }
  if(key==='counter'){const v=limit(+bold.textContent+(i===0?-1:1),0,99);bold.textContent=v;all[0].disabled=v===0;all[1].disabled=v===99}
  if(key==='mail'||key==='chat'){
   if(!field.value.trim()||!field.checkValidity())tip(key==='mail'?'Adresse invalide':'Écris un message')
   else{tip('Démo · aucun envoi');field.value=''}
  }
  if(key==='notif'){val^=1;n.dataset.concealed=val?'yes':'no';$('small',n).textContent=val?'Message masqué':'On se retrouve à 18 h ?';change(b,val?'eye':'x',18);b.title=val?'Afficher le message':'Masquer le message';b.setAttribute('aria-label',b.title)}
  if(key==='menu'){point(i);tip('Démo · '+b.textContent)}
  if(key==='alert'){bold.textContent=i?'Session fermée':'Session conservée';later(()=>bold.textContent='Quitter la session ?')}
  if(key==='pages'){
   const cur=all.findIndex(o=>o.classList.contains('pick'))
   point(limit(i===0?cur-1:i===5?cur+1:i,1,4))
  }
  if(key==='sound'){field.value=+field.value?(val=+field.value,0):val||64;updateRange()}
  if(key==='music'){
   if(i!==1){
    step=(step+(i?1:2))%3
    const [t,who,p]=tracks[step]
    bold.textContent=t;$('small',n).textContent=who;$('.art',n).style.backgroundImage=previewPhoto(p)
    field.value=0;updateRange()
   }else{
    toggle(b,()=>{field.value=(+field.value+1)%121;updateRange()})
    if(running)playMusic();else sound?.()
   }
  }
  if(key==='color')all.forEach((el,j)=>{el.innerHTML=i===j?I('check',20):'';el.setAttribute('aria-pressed',i===j)})
  if(key==='calendar'){
   if(i>1){selectedDay=i-2;point(i)}
   else step+=i===0?-7:7
   calendar()
  }
  if(key==='fab'){
   const expanded=all[0].getAttribute('aria-expanded')!=='true'
   all[0].setAttribute('aria-expanded',expanded)
   if(i>0){all[0].focus({preventScroll:true});tip(b.title)}
   all.slice(1).forEach(item=>item.disabled=!expanded)
   if(expanded||reduce.matches)n.classList.toggle('expanded',expanded)
  }
  if(key==='progress'){
   const prog=$('progress',n)
   if(prog.value===100)prog.value=0
   toggle(b,()=>{prog.value++;$('small',n).textContent=prog.value+' %';if(prog.value===100){toggle(b);change(b,'check',19);enter(bold);b.title='Relancer';b.setAttribute('aria-label',b.title)}},100)
  }
  if(key==='timer'){
   const display=()=>$$('span',bold).forEach((el,j)=>{
    const digits=String(j?val%60:Math.floor(val/60)).padStart(2,'0')
    if(el.textContent===digits)return
    el.textContent=digits
    if(root.onScreen)enter(el,running?-7:7)
   })
   if(val===0||i===1)val=300
   if(i===1){if(running)toggle(all[0]);display()}
   else toggle(b,()=>{val--;display();if(!val)toggle(b)})
  }
  if(key==='calc'){
   val=limit([val-1,val+1,val*2,0][i],-999999,999999)
   $('output',n).textContent=val
  }
 }
 const motion=gestures(key,n,all,field)
 const feedback={
   add:'span',send:'span',notif:'small',weather:'strong,small',pin:'span',info:'span',profile:'button',
   badge:'span',ticket:'b,small',folder:'small',stat:'strong,small',msg:'span,small',
   alert:'b',calendar:'.row:first-child b'
 }
 n.onclick=e=>{
  const selector=feedback[key]
  const labels=selector&&!reduce.matches?$$(selector,n):[]
  const before=labels.map(el=>el.textContent+el.style.backgroundImage)
  if(key==='send'&&n.classList.contains('uploading'))return
  const source=e.target.closest('button')
  if(!source&&all.length)return
  if(!reduce.matches&&['add','meter','pin','record','color'].includes(key)){
   const r=n.getBoundingClientRect()
   root.q.wave={start:performance.now(),x:e.detail?2*(e.clientX-r.left)/r.width-1:0,y:e.detail?2*(e.clientY-r.top)/r.height-1:0}
   queuePaint(root)
  }
  const valid=(key==='chat'||key==='mail')&&field.value.trim()&&field.checkValidity()
  apply(e)
  motion(source,valid)
  labels.forEach((el,j)=>{
   if(before[j]!==el.textContent+el.style.backgroundImage)enter(el,key==='counter'&&e.target.closest('button')===all[0]?-6:5,Math.min(j*24,140))
  })
  if(key==='score'&&!reduce.matches){
   const b=e.target.closest('button')
   if(b)enter($('svg',b),-2)
  }
  if(key==='stat'&&!reduce.matches){
   const path=$('path',n.lastElementChild),length=path.getTotalLength()
   path.animate([{strokeDasharray:length,strokeDashoffset:length},{strokeDasharray:length,strokeDashoffset:0}],{duration:480,easing:'ease-out'})
  }
 }
 scenery(root,key,n,all)
}
