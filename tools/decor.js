// Décors vectoriels locaux dessinés lors du chargement. Aucune ressource externe.
function makeBackdrop(id){
 const cvs=document.createElement('canvas'),W=1280,H=800,R=2
 cvs.width=W*R;cvs.height=H*R
 const c=cvs.getContext('2d',{willReadFrequently:true})
 c.scale(R,R)
 const gradient=(g,colors)=>{colors.forEach((s,j)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(j/(colors.length-1),s));return g}
 const linear=(colors,x=0,y=0,X=0,Y=H)=>gradient(c.createLinearGradient(x,y,X,Y),colors)
 const fill=(v)=>{c.fillStyle=v;c.fillRect(0,0,W,H)}
 function light(x,y,r,col){
  fill(gradient(c.createRadialGradient(x,y,0,x,y,r),[col,col.slice(0,7)+'00']))
 }
 function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 let seed=id*7+2027
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function fold(x,y,a,sx,sy,colors,fluting=0){
  c.save()
  c.translate(x,y);c.rotate(a);c.scale(sx,sy)
  const base=(u)=>.0000007*u*u*u+58*Math.sin(u/254)+.00013*u*u
  const path=(d)=>{
   c.beginPath()
   for(let i=-1350;i<=1350;i+=4)c.lineTo(i,base(i)+d)
  }
  const lines=1024
  const off=document.createElement('canvas')
  off.width=1;off.height=lines
  const ctx=off.getContext('2d');ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,0,lines),colors);ctx.fillRect(0,0,1,lines)
  const col=ctx.getImageData(0,0,1,lines).data
  const layer=c.getImageData(0,0,W*R,H*R),buf=layer.data
  const cosa=Math.cos(a),sina=Math.sin(a)
  const profile=Array.from({length:4000},(_,i)=>base(i-2000))
  for(let py=0,k=0;py<H*R;py++)for(let px=0;px<W*R;px++,k+=4){
   const u=((px/R-x)*cosa+(py/R-y)*sina)/sx
   const v=((py/R-y)*cosa-(px/R-x)*sina)/sy
   const l=Math.floor(u),p=l+2000
   const height=profile[p]+(profile[p+1]-profile[p])*(u-l)
   const idx=(v-height)*lines/518
   if(!(idx>=-2&&idx<lines))continue
   const j=Math.max(0,Math.floor(idx))*4
   const alpha=col[j+3]/255*Math.min(1,(idx+2)/2)
   buf[k]=buf[k]*(1-alpha)+col[j]*alpha
   buf[k+1]=buf[k+1]*(1-alpha)+col[j+1]*alpha
   buf[k+2]=buf[k+2]*(1-alpha)+col[j+2]*alpha
  }
  c.putImageData(layer,0,0)
  for(let k=1;k<=fluting;k++){
   path(k*9)
   c.strokeStyle=`rgba(190,245,255,${.33*(1-k/(fluting+2))})`;c.lineWidth=1.6;c.stroke()
  }
  c.restore()
 }
 if(id===0){
  fill(linear(['#010523','#070876','#282ddc','#071585','#000524'],130,10,1060,730))
  light(800,280,620,'#0873ff')
  fold(704,340,2.38,1.12,.8,[[0,'#defaff'],[.011,'#6fdcff'],[.045,'#178bff'],[.25,'#0133dc'],[.5,'#080352'],[1,'#130f5a00']],8)
  fold(635,442,-.73,1.1,.88,[[0,'#f1ffff'],[.01,'#7beeff'],[.055,'#38aaff'],[.17,'#005bff'],[.31,'#151db7'],[.6,'#001572'],[.8,'#0230e0'],[1,'#127bff00']],5)
  fold(760,634,-.92,1.38,.49,[[0,'#9bfbff'],[.025,'#00aaff'],[.12,'#005aff'],[.67,'#02084e'],[1,'#06084900']])
  light(315,577,400,'#46bcff56')
  light(1062,85,310,'#49e9ff59')
 }else if(id===1||id===6||id===8){
  const alpine=id===6,orange=id===8
  const sky=alpine?['#0b365e','#448ace','#9bcaff','#ffe3cc']:orange?['#991e3d','#eb4827','#ffab36','#feb155']:['#8e407e','#ff7369','#ffbe7e','#ffd691']
  fill(linear(sky,80,0,0,545))
  const sx=alpine?380:orange?640:890,sy=alpine?258:orange?320:214
  light(sx,sy,310,'#ffe3817d');circle(sx,sy,alpine?32:orange?62:42,'#fffada')
  const fills=alpine?['#cde9ff','#88abce','#6698b3','#3d6c95','#244f77','#173556','#0c2341']:orange?['#e27740','#cd4d22','#a43122','#7b2121','#4a0c1a','#34151a','#1d0c23']:['#e78a86','#c8617d','#a14873','#71325f','#52295b','#331b46','#1f122d']
  for(let j=0;j<7;j++){
   c.beginPath();c.moveTo(0,H)
   for(let x=0;x<=W;x+=2){
    let h=305+j*70+62*Math.sin(x/202+1.86*j)+19*Math.sin(x/57+j*1.71)+9*Math.sin(x/23+j)
    if(alpine)h-=180*Math.pow(Math.max(0,1-Math.abs(x-804)/290),1.2)
    if(orange)h=417+j*55+50*Math.cos(x/260+j*2)
    const detail=orange?0:3*Math.cos(x/7)+2*Math.sin(x/4+j)+rand()*(j>=4?5:1.6)
    c.lineTo(x,h+detail)
   }
   c.lineTo(W,H);c.closePath()
   c.fillStyle=linear([fills[j],fills[j+1]||'#100d21'],0,335+j*70,0,485+j*65);c.fill()
  }
  if(orange){
   c.fillStyle='#280c0b';circle(642,405,5,'#280c0b')
   c.fillRect(637,410,10,44)
  }
 }else if(id===2){
  fill(linear(['#00180f','#0f6b4d','#04170f'],0,0,1000,400))
  for(let i=0;i<34;i++){
   const h=i*39-240
   c.beginPath();c.moveTo(-100,h+385);c.bezierCurveTo(430,h+55,588,h+177,1360,h-466)
   c.bezierCurveTo(986,h-26,590,h+86,-100,h+450)
   c.fillStyle=linear(['#00201d','#037957','#65df95','#004634','#011e17'],340,h-116,685,h+263);c.fill()
   c.strokeStyle=i%4===0?'#99ffb399':'#02b39677';c.lineWidth=1.7;c.stroke()
  }
  fill(linear(['#03181399','#055d3100','#04181ca0'],530,0,820,745))
  light(954,183,456,'#75fb8742')
 }else if(id===9){
  fill(linear(['#243a69','#142044','#593e7c'],0,0,W,H))
  light(850,260,480,'#736afb')
  for(let j=0;j<30;j++){
   c.fillStyle=j%4?'#ffffff64':'#ffffffca'
   c.fillRect(40*j,0,j%4?1.8:3,H);c.fillRect(0,40*j,W,j%4?1.8:3)
  }
  c.fillStyle='#e7e9ff'
  c.font='800 216px Arial';c.textAlign='center';c.fillText('GlassLab',640,467)
 }else{
  const themes={
   3:['#42105b','#7629e1','#d297ff','#ffdbf5','#fe64b7','#8d2ddb','#410375'],
   4:['#001f34','#006d90','#25cccc','#d4fff0','#27eece','#007eb3','#002444'],
   5:['#12060a','#9f1003','#ff4e05','#fff295','#ff7500','#cd1207','#23040a'],
   7:['#600836','#df1c6b','#ff7883','#ffebbb','#ff7583','#d53072','#6d043a']
  }
  const [a,b,d,e,f,g,h]=themes[id]||themes[5]
  fill(linear([a,b,a,h],0,0,1100,650));light(820,325,590,d+'aa')
  fold(740,434,3.8,1.11,1.27,[[0,e],[.017,d],[.18,b],[.46,a],[1,h+'00']],2)
  fold(697,348,id===5?-.61:-1.04,1.21,.84,[[0,e],[.022,f],[.19,g],[.72,b],[1,a+'00']],id===4?20:2)
  fold(720,550,.34,1,.77,[[0,e],[.015,d],[.09,f],[.63,b],[.94,h],[1,a+'00']])
  if(id===5)light(130,420,790,'#140007a2')
 }
 return cvs.toDataURL('image/webp',.98)
}
