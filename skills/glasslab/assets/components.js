const tracks=[['Dunes','Solstice',8],['Azur','Nacre',0],['Altitude','Solstice',6]]
const symbols=[['house','Accueil'],['search','Recherche'],['heart','Favoris'],['user-round','Profil']]
function component(key){
 const btn=(name,label,sz=22,fill=false,c='')=>`<button class="${c}" aria-label="${label}" title="${label}">${I(name,sz,fill)}</button>`
 const pick=(data,idx=0)=>data.map(([name,label],j)=>btn(name,label,23,j===idx,j===idx?'pick':'')).join('')
 const group=(arr,i=0)=>arr.map((label,j)=>`<button class="${j===i?'pick':''}">${label}</button>`).join('')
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
  case 'star':tag='button';attributes='aria-label="Ajouter aux favoris de la démo" aria-pressed="false"';inner=I('star',38);break
  case 'tabs':inner=group(['Jour','Semaine','Mois'],1);break
  case 'clock':inner=`<time></time><small></small>`;break
  case 'menu':inner=[['copy','Dupliquer'],['folder-open','Déplacer'],['share','Partager']].map(([n,t])=>`<button>${I(n,17)}${t}</button>`).join('');break
  case 'pass':inner=`${I('lock-keyhole')}<input aria-label="Exemple de mot de passe" type="password" value="Démonstration" readonly>${btn('eye','Afficher ou masquer')}`;break
  case 'profile':inner=`<i class="art" style='background-image:${previewPhoto(6)}'></i><div><b>Club Alpin</b><small>Annecy, France</small></div><button>Suivre</button>`;break
  case 'score':inner=[1,2,3,4,5].map(j=>btn('star',j+' sur 5',25,j<4)).join('');break
  case 'info':tag='button';inner=`${I('lightbulb')}<span>Une astuce ?</span>`;break
  case 'quick':inner=pick([['wifi','Wi-Fi'],['bluetooth','Bluetooth'],['plane','Mode avion'],['moon','Mode nuit']],0);break
  case 'counter':inner=`${btn('minus','Diminuer')}<b>2</b>${btn('plus','Augmenter')}`;break
  case 'mail':inner=`${I('mail')}<input type="email" placeholder="Adresse e-mail" aria-label="Adresse e-mail" autocomplete="off">${btn('arrow-right','Tester la saisie')}`;break
  case 'task':inner=`<b>Aujourd’hui</b>${['Préparer le café','Arroser les plantes','Sortir le chien'].map((l,i)=>`<label><input type="checkbox" ${i?'':'checked'}>${l}</label>`).join('')}`;break
  case 'meter':tag='button';inner=`<div><svg class="activity" viewBox="0 0 112 112" fill="none" stroke="currentColor" stroke-width="11" aria-hidden="true"><circle cx="56" cy="56" r="50" opacity=".22"/><circle cx="56" cy="56" r="50" pathLength="100" stroke-dasharray="100" stroke-dashoffset="28" stroke-linecap="round" transform="rotate(-90 56 56)"/></svg><b>72 %</b></div>`;break
  case 'msg':tag='button';inner=`<span>Partant pour une balade ?</span><small>14:35 ${I('check-check',16)}</small>`;break
  case 'crumb':inner=['Atelier','Projets','Verre'].map((l,i)=>`<button class="${i===2?'pick':''}">${l}</button>`).join(I('chevron-right',16));break
  case 'send':tag='button';inner=`${I('cloud-upload',25)}<span>Importer</span>`;break
  case 'calendar':inner=`<div class="row">${btn('chevron-left','Semaine précédente',18)}<b></b>${btn('chevron-right','Semaine suivante',18)}</div><div class="row">${[...'LMMJVSD'].map(v=>`<button><small>${v}</small><b></b></button>`).join('')}</div>`;break
  case 'check':tag='label';inner=`<input type="checkbox" checked>Rester connecté`;break
  case 'number':inner=`<label>Code de vérification<input inputmode="numeric" placeholder="····" maxlength="4" aria-label="Quatre chiffres" autocomplete="off"></label>`;break
  case 'alert':inner=`<b>Quitter la session ?</b><div class="row"><button>Annuler</button><button>Quitter</button></div>`;break
  case 'hold':tag='button';inner=`${I('fingerprint',28)}<span>Maintenir</span>`;break
  case 'stat':tag='button';inner=`<div class="row"><b>Visites</b><small>7 jours</small>${I('trending-up',22)}</div><strong>12 480</strong><svg viewBox="0 0 216 55" width="216" height="55" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M1 50 Q26 16 42 36 T90 31 T135 15 T180 23 T215 4"/></svg>`;break
  case 'pages':inner=btn('chevron-left','Page précédente')+group(['1','2','3','4'],1)+btn('chevron-right','Page suivante');break
  case 'timer':inner=`<b>05:00</b>${btn('play','Démarrer ou suspendre',23,true)}${btn('rotate-ccw','Recommencer')}`;break
  case 'select':inner=`${I('globe')}<select aria-label="Langue"><option>Français</option><option>English</option><option>Español</option><option>Italiano</option></select>${I('chevron-down')}`;break
  case 'color':inner=['#3feaaf','#51adff','#c6a9ff','#fd89bd','#ffcd57'].map((c,i)=>`<button aria-label="${['Vert','Bleu','Violet','Rose','Jaune'][i]}" style="background:${c}">${i===2?I('check',20):''}</button>`).join('');break
  case 'fab':inner=btn('plus','Afficher ou masquer les outils',30)+btn('pen-line','Écrire')+btn('camera','Photo')+btn('image','Image');break
  case 'progress':inner=`<div class="row"><b>Collection.zip</b>${btn('play','Démarrer ou suspendre',17,true)}</div><progress value="54" max="100"></progress><small>54 %</small>`;break
  case 'ticket':tag='button';inner=`<div class="row"><strong>CDG</strong><i></i>${I('plane',21)}<i></i><strong>NRT</strong></div><div class="row">Paris <span>Tokyo</span></div><div class="row"><b>Siège 12A</b><small>Porte F24</small></div>`;break
  case 'radio':inner=`${['Clair','Sombre'].map((t,j)=>`<label><input type="radio" name="theme${++seq>>1}" ${j?'':'checked'}>${t}</label>`).join('')}`;break
  case 'filter':inner=group(['Photo','Vidéo','Audio']);break
  case 'calc':inner=`<output aria-live="polite">0</output><div class="row">${group(['−','+','×2','C'],-1)}</div>`;break
  case 'chat':inner=`<input type="text" aria-label="Message de démonstration" placeholder="Écrire un message…" autocomplete="off">${btn('arrow-up','Simuler un envoi')}`;break
  case 'badge':tag='button';inner=`<i></i><span>En ligne</span>`;break
  case 'folder':tag='button';inner=`${I('folder-open',38)}<b>Inspiration</b><small>24 fichiers</small>`;break
  case 'record':tag='button';attributes='aria-label="Simuler un enregistrement"';inner=I('mic',32);break
  case 'bright':inner=`${I('sun-dim',28)}<input type="range" value="70" aria-label="Luminosité" style="--pct:70%">${I('sun',24)}`;break
  case 'pin':tag='button';attributes='aria-pressed="false"';inner=`<i>${I('map-pin',22)}</i><div><b>Les Quais</b><span>320 m · 4 min à pied</span></div>${I('navigation',18,true)}`;break
 }
 return `<${tag} class="gl d-${key}" ${attributes}>${inner}</${tag}>${outer}`
}
let seq=-1,ac
function actions(root,key,n){
 const all=$$('button',n),field=$('input',n),txt=$('span',n),bold=$('b',n)
 let running=false,timer,timeout,sound,step=0,val=0
 const later=(fn,ms=1450)=>{clearTimeout(timeout);timeout=setTimeout(fn,ms)}
 root.cleanup=()=>{clearTimeout(timeout);clearInterval(timer);sound?.()}
 const change=(b,name,s=20,f=false)=>{
  const old=$('svg:not(.activity)',b)
  if(old)old.outerHTML=I(name,s,f)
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
 if(key==='find'){field.oninput=()=>{change(all[0],field.value?'x':'mic',20);all[0].title=field.value?'Effacer':'Simuler une dictée';all[0].setAttribute('aria-label',all[0].title)}}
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
  all.forEach((b,j)=>{b.classList.toggle('pick',j===i);b.setAttribute('aria-pressed',j===i)})}
 if(key==='fab')all[0].setAttribute('aria-expanded','false')
 if(key==='music')field.insertAdjacentHTML('beforebegin','<div class="tracktime"><small>0:44</small><small>2:00</small></div>')
 const updateRange=()=>{
  if(key==='music')$('.tracktime small',n).textContent=Math.floor(field.value/60)+':'+String(field.value%60).padStart(2,'0')
  field.style.setProperty('--pct',(field.value/(field.max||100)*100)+'%')
  if(key==='sound'){txt.textContent=field.value;const icon=+field.value>50?'volume-2':+field.value?'volume-1':'volume-x';if(all[0].dataset.icon!==icon){change(all[0],icon);all[0].dataset.icon=icon}}
  if(key==='bright')root.style.setProperty('--dim',.58*(1-field.value/100))
 }
 if(field?.type==='range')field.oninput=updateRange
 const today=new Date()
 const calendar=()=>{
  const base=new Date(today.getFullYear(),today.getMonth(),today.getDate()-(today.getDay()+6)%7+step,12)
  all.slice(2).forEach((el,j)=>{
   const d=new Date(base);d.setDate(d.getDate()+j)
   $('b',el).textContent=d.getDate();el.setAttribute('aria-label',d.toLocaleDateString('fr-FR',{dateStyle:'full'}))
   if(j===3)bold.textContent=d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})
  })
 }
 if(key==='calendar'){calendar();all[2+(today.getDay()+6)%7].classList.add('pick')}
 if(['nav','filter','tabs','pages','quick','calendar','crumb','color','score','profile','dock'].includes(key)){
  all.forEach((b,j)=>{if(key!=='calendar'||j>=2)b.setAttribute('aria-pressed',key==='color'?j===2:key==='score'?j===3:b.classList.contains('pick'))})
 }
 if(key==='clock'){
  const clock=()=>{
   const date=new Date()
   $('time',n).textContent=date.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})
   $('small',n).textContent=date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})
  }
  clock();timer=setInterval(clock,30000)
 }
 if(key==='number')field.oninput=()=>{field.value=field.value.replace(/\D/g,'');n.classList.toggle('complete',field.value.length===4)}
 if(['mail','chat','find'].includes(key))field.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();if(key==='find')field.blur();else all[0].click()}
 }
 if(key==='hold'){
  let start=()=>{
   if(n.classList.contains('holding'))return
   n.classList.add('holding')
   later(()=>{n.classList.remove('holding');txt.textContent='Validé';later(()=>txt.textContent='Maintenir')},950)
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
  change(b,running?'pause':'play',key==='progress'?17:24,true)
  b.setAttribute('aria-label',running?'Pause':'Lecture');b.title=running?'Pause':'Lecture'
  if(running)timer=setInterval(fun,ms)
 }
 n.onclick=e=>{
  const b=e.target.closest('button'),i=all.indexOf(b)
  if(key==='add'||key==='send'){
   txt.textContent=key==='add'?'Ajouté':'Importé'
   change(n,'check',25)
   later(()=>{txt.textContent=key==='add'?'Ajouter':'Importer';change(n,key==='add'?'plus':'cloud-upload',25)})
  }
  if(key==='switch')n.setAttribute('aria-checked',n.getAttribute('aria-checked')!=='true')
  if(key==='weather'){
   val^=1;$('strong',n).textContent=val?'64°':'18°';$('small',n).textContent=val?'70° / 54°':'21° / 12°'
   tip(val?'Fahrenheit':'Celsius')
  }
  if(key==='bank'){
   val^=1;n.setAttribute('aria-pressed',!!val);n.setAttribute('aria-label',val?'Masquer le numéro fictif':'Afficher le numéro fictif')
   $$('.digits span',n).slice(0,3).forEach((el,j)=>{el.textContent=val?['1234','0000','0000'][j]:'••••'
    if(!reduce.matches)el.animate([{opacity:.15},{opacity:1}],{duration:200+j*45})})
  }
  if(key==='star'){val^=1;change(n,'star',38,!!val);n.setAttribute('aria-pressed',!!val)}
  if(key==='info')txt.textContent=(val^=1)?'Glisse le verre en vue large':'Une astuce ?'
  if(key==='meter'){
   const v=(parseInt(bold.textContent)+10)%101
   bold.textContent=v+' %';$('.activity circle:last-child',n).setAttribute('stroke-dashoffset',100-v)
  }
  if(key==='msg'){txt.textContent=(val^=1)?'Avec plaisir !':'Partant pour une balade ?';$('small',n).firstChild.textContent=val?'14:36 ':'14:35 '}
  if(key==='stat'){$('strong',n).textContent=(val^=1)?'8 215':'12 480';$('small',n).textContent=val?'Hier':'7 jours';$('path:last-of-type',n.lastElementChild).setAttribute('transform',val?'translate(216,0) scale(-1,1)':'')}
  if(key==='ticket'){val^=1;bold.textContent=val?'Vol GL 128':'Siège 12A';$('small',n).textContent=val?'Départ 12 h 40':'Porte F24'}
  if(key==='badge'){n.setAttribute('aria-pressed',!val);txt.textContent=(val^=1)?'Absent':'En ligne';$('i',n).style.background=val?'#ffc455':''}
  if(key==='folder'){val^=1;change(n,val?'folder-closed':'folder-open',38);$('small',n).textContent=val?'3 sous-dossiers':'24 fichiers'}
  if(key==='record'){val^=1;n.setAttribute('aria-pressed',!!val);change(n,val?'square':'mic',val?24:32,!!val);tip(val?'Simulation · micro désactivé':'Arrêt')}
  if(key==='pin'){val^=1;n.setAttribute('aria-pressed',!!val);txt.textContent=val?'À vélo · 1 min':'320 m · 4 min à pied';change(n,val?'bike':'map-pin',22)}
  if(i<0)return
  if(['nav','tabs','crumb'].includes(key)){
   point(i)
   if(key==='nav')all.forEach((el,j)=>change(el,symbols[j][0],23,j===i))
  }
  if(['quick','filter'].includes(key))b.setAttribute('aria-pressed',b.classList.toggle('pick'))
  if(key==='dock'){point(i);tip(b.title)}
  if(key==='find'){field.value=field.value?'':'Verre';field.oninput();field.focus()}
  if(key==='pass'){val^=1;field.type=val?'text':'password';change(b,val?'eye-off':'eye')}
  if(key==='profile'){b.textContent=(val^=1)?'Abonné':'Suivre';b.setAttribute('aria-pressed',!!val)}
  if(key==='score')all.forEach((el,j)=>{change(el,'star',25,j<=i);el.setAttribute('aria-pressed',j===i)})
  if(key==='counter'){const v=limit(+bold.textContent+(i===0?-1:1),0,99);bold.textContent=v;all[0].disabled=v===0;all[1].disabled=v===99}
  if(key==='mail'||key==='chat'){
   if(!field.value.trim()||!field.checkValidity())tip(key==='mail'?'Adresse invalide':'Écris un message')
   else{tip('Démo · aucun envoi');field.value=''}
  }
  if(key==='notif'){val^=1;$('small',n).textContent=val?'Message masqué':'On se retrouve à 18 h ?';change(b,val?'eye':'x',18);b.title=val?'Afficher le message':'Masquer le message';b.setAttribute('aria-label',b.title)}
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
   if(i>1)point(i)
   else{
    step+=i===0?-7:7
    calendar()
   }
  }
  if(key==='fab'){all[0].setAttribute('aria-expanded',n.classList.toggle('expanded'));if(i)tip(b.title)}
  if(key==='progress'){
   const prog=$('progress',n)
   if(prog.value===100)prog.value=0
   toggle(b,()=>{prog.value++;$('small',n).textContent=prog.value+' %';if(prog.value===100)toggle(b)},100)
  }
  if(key==='timer'){
   const display=()=>bold.textContent=[Math.floor(val/60),val%60].map(x=>String(x).padStart(2,'0')).join(':')
   if(val===0||i===1)val=300
   if(i===1){if(running)toggle(all[0]);display()}
   else toggle(b,()=>{val--;display();if(!val)toggle(b)})
  }
  if(key==='calc'){
   val=limit([val-1,val+1,val*2,0][i],-999999,999999)
   $('output',n).textContent=val
  }
 }
}
