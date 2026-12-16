// Optional artwork build. Run with Node and sharp from the repository root.
const fs=require('node:fs'),sharp=require('sharp')
const dir='skills/glasslab/assets/'
let seed=421
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const times=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('')
const color=(name,...colors)=>`<linearGradient id="${name}" x2="0" y2="1">${times(colors.length,i=>`<stop offset="${i/(colors.length-1)}" stop-color="${colors[i]}"/>`)}</linearGradient>`
const path=(d,fill)=>`<path d="${d}" fill="${fill}"/>`
const circle=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`
const svg=(d,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1600" viewBox="0 0 800 500"><defs>${d}</defs>${b}</svg>`
const land=(points,base,c)=>path('M0 '+base+'L'+points+'L800 500H0Z',c)
const ridge=(y,k,amp,c)=>land(times(201,i=>[4*i,Math.round(y+Math.sin(k+i*.061)*amp+Math.sin(2*k+i*.163)*amp*.18+random()*5)].join(',')+' '),y,c)
const spec=(x,y,r,fill)=>path(`M${x} ${y-r}q0 ${r} ${r*.66} ${r}q${-r*.66} 0 ${-r*.66} ${r}q0 ${-r} ${-r*.66} ${-r}q${r*.66} 0 ${r*.66} ${-r}`,fill)
const dots=(count,height)=>times(count,()=>circle(random()*800,random()*height,random()**3*1.6+.38,'#fcf9ff',.26+random()*.72))
const horizon=svg(color('s','#523e94','#ff877a','#ffd88e')+color('w','#b25b78','#503d78','#131b4a'),
 path('M0 0H800V500H0Z','url(#s)')+circle(565,131,117,'#ffb798',.18)+circle(565,131,80,'#ffd9a8',.22)+circle(565,131,47,'#fff3c9')+
 times(35,i=>`<rect fill="#ffddbb" opacity=".28" rx="3" x="${random()*830-90}" y="${73+random()*119}" width="${12+random()*100}" height="${random()*3}"/>`)+
 land('0 210 60 193 140 190 205 171 300 88 312 92 324 85 343 88 402 149 460 176 605 197 650 166 759 164 800 125',211,'#ac637f')+
 path('M248 135l52-47 12 4 12-7 19 3 48 51-38-25 7 19-28-24-9 13-7-13-41 38 14-28z','#ffcfbc')+
 ridge(217,4,34,'#704778')+ridge(246,1,39,'#433062')+path('M0 268H800V500H0Z','url(#w)')+
 times(210,i=>{let h=random(),x=random()*800;return `<rect rx="1" x="${x}" y="${270+h*228}" width="${random()*50+3}" height="${.6+random()*2}" fill="${Math.abs(x-545)<30+65*h?'#ffcd97':'#fd9e99'}" opacity="${(.2+.7*random())*(1-h)}"/>`})+
 path('M0 231l88 26 24 29 85 13-197 10zM800 180l-84 50-42 64-54 9 180 13z','#272051')+
 path('M0 371l50 6 46 22 17 26 97 25 66 50H0zM800 357l-61 39-41 28-84 17-44 59h230z','#141535')+
 times(9,i=>{let x=74+i*6,y=253-i*14;return path(`M${x-4} 274l4 ${y-274} 5 ${274-y}z`,'#231b45')})+
 '<path d="M142 112q9-2 14 6 2-8 14-9M175 88q7-1 10 5 4-6 10-6" fill="none" stroke="#503760" stroke-width="2.8" stroke-linecap="round"/>')
const heavens=svg(color('sky','#070f32','#392166','#aa487b','#fc9a72')+'<radialGradient id="a"><stop stop-color="#39bded" stop-opacity=".85"/><stop offset="1" stop-color="#5371ff" stop-opacity="0"/></radialGradient>',
 path('M0 0H800V500H0Z','url(#sky)')+'<ellipse cx="145" cy="210" rx="430" ry="298" fill="url(#a)"/>'+dots(340,420)+
 times(19,()=>spec(random()*800,random()*348,random()*6+2,'#eeefef'))+
 '<path d="M579 59a47 47 0 1 0 55 68 55 55 0 0 1-55-68" fill="#ffedc8"/>'+
 ridge(399,.6,43,'#542c63')+ridge(440,3.8,53,'#211d4d')+ridge(460,4.7,30,'#0c1033')+
 times(90,i=>{let x=random()*800,y=440+31*Math.sin(4.7+x*.015);return path(`M${x} ${y+26}l5 ${-random()*64-16} 6 ${random()*15+74}z`,'#0c1033')}))
const vinyl=svg(color('s','#243456','#126e77','#28b087')+'<radialGradient id="r"><stop stop-color="#020510"/><stop offset=".47" stop-color="#0e162a"/><stop offset=".85" stop-color="#101829"/><stop offset="1" stop-color="#060814"/></radialGradient>',
 path('M0 0H800V500H0Z','url(#s)')+circle(582,330,348,'#02131c',.32)+circle(582,319,346,'url(#r)')+
 times(88,i=>`<circle cx="582" cy="319" r="${111+i*2.6}" fill="none" stroke="#9bd1e7" stroke-width=".92" opacity="${.1+random()*.18}"/>`)+
 times(64,i=>`<path transform="rotate(${i-32} 582 319)" d="M582 319L309 109A343 343 0 0 1 313 103L582 319L855 529A343 343 0 0 1 851 535Z" fill="#68e5ff" opacity="${.235*Math.exp(-((i-32)**2)/116)}"/>`)+
 circle(582,319,103,'#ff8b57')+circle(582,319,94,'#ffcf80')+circle(582,319,78,'#dd5249')+circle(582,319,16,'#bd3c49')+circle(582,319,9,'#06101c')+
 times(14,i=>`<path d="M${46+i*10} 302v${random()*100+16}" stroke="#88efce" stroke-width="3" opacity=".53" stroke-linecap="round"/>`))
const contours=svg(color('c','#013832','#005451','#143153'),path('M0 0H800V500H0Z','url(#c)')+
 times(78,i=>`<path d="M${-460+i*17} -10 c350 96 -152 242 174 348 s229 200 65 290" stroke="${i%7===0?'#ffe499':'#84ffe5'}" stroke-width="${i%7===0?2.4:1.3}" opacity="${.33+.21*Math.sin(i*.26)}" fill="none"/>`)+
 times(5,i=>`<circle cx="626" cy="114" r="${15+16*i}" fill="none" stroke="#ffdb83" opacity=".7"/>`)+circle(626,114,4,'#ffeaba'))
;(async()=>{
 for(const [name,w] of [['backgrounds',2560],['thumbnails',960]]){
  const filename=dir+name+'.json'
  const a=JSON.parse(fs.readFileSync(filename))
  for(const [i,s] of [horizon,heavens,vinyl,contours].entries()){
   const buf=await sharp(Buffer.from(s)).resize(w).webp({quality:94}).toBuffer()
   a[11+i]='data:image/webp;base64,'+buf.toString('base64')
  }
  fs.writeFileSync(filename,JSON.stringify(a))
 }
})()
