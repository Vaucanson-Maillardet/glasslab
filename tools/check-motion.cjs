const {chromium}=require('playwright-core'),assert=require('node:assert')
const link=f=>require('url').pathToFileURL(require('path').resolve(f)).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 const p=await b.newPage({offline:true,viewport:{width:1440,height:950}})
 const errors=[]
 p.on('pageerror',err=>{errors.push(err.stack)})
 p.setDefaultTimeout(5000)
 await p.goto(link(require('path').join(__dirname,'..','index.html')));await p.waitForSelector('.painted')
 for(const mode of ['no-preference','reduce']){
 await p.emulateMedia({reducedMotion:mode})
 await p.reload()
 await p.waitForTimeout(500)
 const out=await p.evaluate(async()=>{
  const results={}
  const pause=ms=>new Promise(r=>setTimeout(r,ms))
  const offset={nav:1,music:2,dock:1,menu:0,quick:2,calendar:1,pages:3,counter:1,timer:1,calc:1,filter:1,color:2,score:1,radio:1}
  for(let i=0;i<48;i++){
   const k=items[i][0],el=document.querySelector('.d-'+k),q=s=>el.querySelector(s)
   if(i%3===0){el.scrollIntoView({block:'center'});await pause(155)}
   const b=el.matches('button')?el:el.querySelectorAll('button')[offset[k]??0]
   const field=q('input')||q('select')
   if(['bright','sound','number','select'].includes(k)){
    field.value=k==='number'?'1234':k==='select'?'English':'23'
    field.dispatchEvent(new Event(k==='select'?'change':'input',{bubbles:true}))
   }else if(['task','check','radio'].includes(k)){
    el.querySelectorAll('input')[offset[k]??0].click()
   }else if(k==='hold')el.dispatchEvent(new PointerEvent('pointerdown'))
   else{
    if(k==='mail')field.value='hello@example.org'
    if(k==='chat')field.value='bonjour'
    b.click()
   }
   await pause(42)
   results[k]=el.getAnimations({subtree:true}).map(a=>a.effect.target.localName+' '+Object.keys(a.effect.getKeyframes()[0]).slice(4).join('/'))
   if(k==='hold')el.dispatchEvent(new PointerEvent('pointerup'))
  }
  return results
 })
 const animated=Object.keys(out).filter(k=>out[k].length)
 console.log(mode,animated.length,'exceptions',Object.keys(out).filter(k=>Boolean(out[k].length)===(mode==='reduce')))
 assert.equal(Object.keys(out).length,48);assert.equal(animated.length,mode==='reduce'?0:48)
 }
 await b.close();assert.deepEqual(errors,[])
})().catch(err=>{console.error(err);process.exit(1)})
