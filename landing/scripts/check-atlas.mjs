// Check the static export by default, or its public production pages with --live.
import {createServer} from 'node:http'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {resolve,extname} from 'node:path'
import {tmpdir} from 'node:os'
import {spawn} from 'node:child_process'
import {setTimeout as wait} from 'node:timers/promises'
import assert from 'node:assert/strict'
const root=resolve('out'),dir=mkdtempSync(tmpdir()+'/atlas-')
const web=createServer((req,res)=>{
 const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname)
 try{
  if(!p.startsWith(root+'/'))throw Error()
  const data=readFileSync(p)
  res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2'})[extname(p)]||'application/octet-stream'})
  res.end(data)
 }catch{res.writeHead(404);res.end()}
})
await new Promise(done=>web.listen(0,'127.0.0.1',done))
const origin=process.argv.includes("--live")?"https://www.mexicomedieval.org":'http://127.0.0.1:'+web.address().port
const chrome=spawn('google-chrome',['--headless','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--user-data-dir='+dir,'--remote-debugging-port=0','about:blank'],{stdio:'ignore'})
let ws
try{
 let port
 for(let i=0;i<100&&!port;i++){await wait(100);try{port=readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0]}catch{}}
 assert.ok(port,'Unable to start Chrome')
 const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl)
 await new Promise(done=>ws.onopen=done)
 let id=0
 const tasks=new Map(),errors=[]
 ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(tasks.has(m.id)){tasks.get(m.id)(m);tasks.delete(m.id)}}
 const call=(method,params={})=>new Promise((ok,fail)=>{tasks.set(++id,m=>m.error?fail(Error(m.error.message)):ok(m.result));ws.send(JSON.stringify({method,params,id}))})
 const run=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description);return r.result.value}
 await call('Runtime.enable')
 const baseline=new Map()
 for(const [site,counts] of Object.entries({silki:[2792,430,408,2643,512,12],bonarcado:[3015,216,198,2802,328,12],trullas:[962,257,252,942,193,9]})){
 for(const width of [1440,390])for(const lang of ['es','en']){
  console.log('Atlas check',site,width,lang)
  await call('Emulation.setDeviceMetricsOverride',{width,height:880,deviceScaleFactor:1,mobile:width<500})
  await call('Emulation.setTouchEmulationEnabled',{enabled:width<500})
  await call('Network.setCookie',{name:'mm_locale',value:lang,url:origin})
  if(origin.startsWith('https:'))await call('Network.setCookie',{name:'mm_locale',value:lang,url:'https://mexicomedieval.org'})
  await call('Page.navigate',{url:origin+'/recursos/'+site+'-prosopografia'+(origin.startsWith('https:')?'?edition=16.1':'.html')})
  await wait(650)
  let ready=false
  for(let i=0;i<100&&!ready;i++){await wait(100);ready=await run('document.querySelector("[data-atlas-tab=network]")?.textContent===' + JSON.stringify(lang==='en'?'Networks':'Redes'))}
  if(!ready)throw Error(JSON.stringify(errors)+await run('document.body.innerText.slice(0,500)'))
  await run('document.querySelector("main[data-edition]") !== null').then(ok=>assert.ok(ok,'v16.1'))
  const res=await run('('+exercise.toString()+')()')
  console.log("Atlas result",JSON.stringify(res))
  assert.deepEqual(res.measures,counts)
  assert.equal(res.views.length,7)
  assert.ok(res.views.every(v=>v[1]<=2),'horizontal overflow')
  const key=width+lang
  if(baseline.has(key))assert.deepEqual([res.controls,res.style],baseline.get(key))
  else baseline.set(key,[res.controls,res.style])
  assert.deepEqual(errors,[])
 }}
 console.log('ATLAS PASS 12 configurations, 84 views')
}finally{ws?.close();chrome.kill();web.close();await wait(300);rmSync(dir,{recursive:true,force:true,maxRetries:4})}
async function exercise(){
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
 const after=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))
 const pick=async(k,value)=>{const el=$('[data-net="'+k+'"]');el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));await after();if($('[data-net="'+k+'"]')?.value!==value)throw Error('Control '+k+' '+value)}
 const style=[],views=[],buttons=$$('[data-atlas-tab]').map(x=>x.dataset.atlasTab)
 await document.fonts.ready
 for(const name of buttons){
  $('[data-atlas-tab="'+name+'"]').click();await after()
  if(!$('main[data-view="'+name+'"]'))throw Error(name)
  views.push([name,document.documentElement.scrollWidth-innerWidth])
  const main=$("main[data-edition]"),nav=main.querySelector("nav"),button=nav.querySelector("button")
  style.push([main.clientWidth,nav.clientWidth,getComputedStyle(button).fontSize,getComputedStyle(button).backgroundColor])
  if(name==="people"){
   const actor=main.querySelector("tbody button")
   actor.click();await after()
   if(!main.querySelector("aside"))throw Error("Dossier")
  }
  if(name==="network"){
   style.push($$("[data-atlas-controls] select").map(x=>[x.offsetLeft,x.offsetWidth,x.offsetHeight,getComputedStyle(x).fontSize]))
  }
 }
 $('[data-atlas-tab=network]').click();await after()
 const controls=$$('[data-atlas-controls] [data-net]').map(x=>x.dataset.net)
 const measures=$$('[data-measure-value]').slice(0,6).map(x=>Number(x.textContent))
 for(const option of $$('[data-net=directWeight] option'))await pick('directWeight',option.value)
 await pick('directWeight','integral')
 const first=location.pathname.includes('silki')?'SP-380.4':location.pathname.includes('bonarcado')?'B69-3e182b1ea':'T211.r2.5'
 await pick('actor',first)
 if(!$('[data-net=graph] [data-pair]'))throw Error('No graph')
 $('[data-net=graph] [data-pair]').dispatchEvent(new MouseEvent('click',{bubbles:true}));await after()
 $('[data-net=strict]').click();await after()
 await pick('category','kin')
 await pick('kinView','genealogy')
 if(!$('[data-net=branch]'))throw Error('Genealogy')
 await pick('mode','affiliation')
 if(!$('[data-net=type]'))throw Error('Affiliation')
 $('[data-atlas-tab=documents]').click();await after()
 $('[data-net=co]').click();await after()
 if(!$('[data-net=frequency]'))throw Error('Co-occurrence')
 return {views,measures,controls,style}
}
