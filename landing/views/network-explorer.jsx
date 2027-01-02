import revision22 from "./Redes22.json"
const paths22={silki:"SI",bonarcado:"BO",trullas:"TR",bosove:"BS","carte-volgari":"CV","cds-fadda-piras":"CDS",salvennor:"SA",servidumbre:"I"}
function model22(m,consolidated,path){
 const scope=consolidated?"I":paths22[path.split("/").pop().split("-prosopografia")[0]]
 if(!scope)return m
 const docs={},anchors=new Map(),labels=new Map(),keys=new Map(),seen=new Set(m.people.map(p=>p[0])),people=m.people.slice(),omissions=new Set(),extra20=m.extra20.slice()
 const full=scope==="I"
 for(const [p,entries] of Object.entries(revision22.docs)){
  if(!full&&scope!==p)continue
  for(const [local,rows] of Object.entries(entries)){
   const e=p+":"+local,k=full?e:local,ids=[]
   for(const [id,w,ref] of rows){
    const a=full?id:w||id.slice(p.length+1)
    keys.set(e+"|"+id,a)
    if(revision22.names[id])labels.set(a,revision22.names[id])
    if(!seen.has(a)){seen.add(a);people.push([a])}
    anchors.set(k+"|"+a,p+":"+ref)
    ids.push(a)
   }
   docs[k]=ids
  }
 }
 for(const [id,e,a,b,la,lb] of revision22.omit){
  const p=e.split(":")[0]
  if(!full&&scope!==p)continue
  const local=full?e:e.slice(p.length+1)
  omissions.add(local+"|"+(full?id:id.slice(p.length+1)))
  // A dedication and a grant can share both endpoints in the same entry.
  if(id==="BO:B7.109.2576"||id==="CV:CV-F00295")continue
  const u=full?a:la,v=full?b:lb
  omissions.add(local+"|"+u+"|"+v)
  if(!full)omissions.add(local+"|"+v+"|"+u)
 }
 for(const [id,entry,x,y,es,en,grade,ref] of revision22.extra){
  const code=entry.split(":")[0]
  if(!full&&scope!==code)continue
  const endpoint=id=>keys.get(entry+"|"+id)||(full?id:id.slice(code.length+1))
  const a=endpoint(x),b=endpoint(y)
  if(!a||!b)continue
  const k=full?entry:entry.slice(entry.indexOf(":")+1),e=m.sectionEntries.has(k)?k:Number(k)
  if(!m.sectionEntries.has(e))continue
  extra20.push({id,e,a,b,cat:entry.startsWith("CDS:")?"diplomacy":"office",review:{id,es,en,grade,refs:[ref],excerpt:revision22.refs[ref]}})
 }
 const original=new Set(m.people.map(p=>p[0]))
 return {...m,extra20,people,original,anchors,omissions,catalog:{...m.catalog,documentary:docs},name:k=>labels.get(k)||(original.has(k)?m.name(k):k),searchAlias:k=>original.has(k)?m.searchAlias?.(k):""}
}
import revision20 from "./revision20.json"
import reserved from "./reserva19.json"
const excluded=new Set(reserved)
export const social=id=>!excluded.has(id)
export function counts19(edges){
 const parent=new Map()
 function find(x){if(!parent.has(x))parent.set(x,x);while(parent.get(x)!==x){parent.set(x,parent.get(parent.get(x)));x=parent.get(x)}return x}
 let n=0
 for(const [,,,a,b] of edges)if(social(a)&&social(b)){n++;parent.set(find(a),find(b))}
 return [n,new Set([...parent.keys()].map(find)).size]
}
import {useMemo,useState,useRef,useEffect} from "react"

const palette=["#186c62","#965821","#714888","#385c92","#9a424b","#487128","#5d536d"]
const fold=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
export function reviewModel(m,consolidated){
 const ids=new Set(m.people.map(p=>p[0])),groups44=[...m.groups44],extra20=[],index=new Map()
 for(const r of revision20){
  const a=consolidated?r.a:r.la,b=consolidated?r.b:r.lb,raw=consolidated?r.e:r.e.split(":")[1],e=m.sectionEntries.has(raw)?raw:Number(raw)
  if(!m.sectionEntries.has(e)||!ids.has(a)||!ids.has(b))continue
  if(!r.group){extra20.push({a,b,e,review:r,id:r.id,cat:r.cat});continue}
  if(!index.has(r.group)){
   const g=[e,r.cat,[],"R20",[],r.id,[],[]]
   groups44.push(g);index.set(r.group,g)
  }
  const g=index.get(r.group)
  for(const id of [a,b])if(!g[2].includes(id))g[2].push(id)
  g[4].push([g[2].indexOf(a),g[2].indexOf(b)]);g[7].push(r)
 }
 return {...m,groups44,extra20}
}
const member=(map,k,v)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(v)}
function build(m,mode,root,depth,flags,dim,entry,episode,neighbours,kindFilter=""){
 const {meta,weights,groups44,catalog,sectionEntries,sectionEdges}=m
 const all=[], hubs=new Map(),adj=new Map()
 const add=r=>{all.push(r);member(adj,r.a,r);member(adj,r.b,r)}
 const allowed=e=>sectionEntries.has(e)&&(!entry||String(e)===entry)
 for(const edge of sectionEdges){
  const [id,e,k,a,b,g]=edge,row=meta.rows[id],cat=row?.[4]||m.data.M?.[k]||"other"
  if(m.omissions?.has(e+"|"+id)||m.omissions?.has(e+"|"+a+"|"+b))continue
  if(!allowed(e)||dim&&dim!==cat)continue
  const strict=(meta.strict?.[id]??true)&&(row?.[0]??g)==="E"&&!["alegación","negado","eventual","cancelado","anulacion","revocado"].includes(row?.[5])
  if(!flags[0]||!social(a)||!social(b)||!social(weights.node(a))||!social(weights.node(b)))continue
  add({id,e,a:weights.node(a),b:weights.node(b),edge,cat,strict})
 }
 if(flags[0])for(const r of m.extra20||[])if(allowed(r.e)&&(!dim||r.cat===dim))add(r)
 function hub(b,e,ids,extra){
  if(!m.anchors)ids=ids.filter(social);if(new Set(ids).size<2)return;hubs.set(b,{e,...extra})
  for(const a of new Set(ids))add({a,b,e,id:JSON.stringify([b,a]),cat:extra.cat,hub:true,extra})
 }
 if(flags[2])groups44.forEach(([e,kind,ids,proof,pairs,num,sources],i)=>{
  if(!allowed(e)||kindFilter&&!kind.split("+").includes(kindFilter))return
  pairs.forEach(([x,y],j)=>{
   const a=ids[x],b=ids[y]
   if(a===b||!social(a)||!social(b))return
   add({a,b,e,review:proof==="R20"?groups44[i][7][j]:null,id:"pair/"+i+"/"+j,cat:"group",indirect:true,extra:{cat:"group",kind,proof,num,i,sources,ref:catalog?.groupRefs?.[i]}})
  })
 })
 if(flags[3])for(const [e,ids] of Object.entries(catalog?.documentary||{})){
  const key=sectionEntries.has(e)?e:Number(e)
  if(allowed(key))hub("~doc"+e,key,ids,{cat:"document"})
 }
 if(mode===2)return {rows:all,nodes:[...adj.keys()],hubs}
 if(mode===1){
  const group=groups44[episode],members=new Set(group?.[2]||[])
  const rows=all.filter(r=>r.e===group?.[0]&&members.has(r.a)&&(r.indirect?r.extra.i===episode:r.hub||members.has(r.b)))
  return {rows,nodes:[...new Set([...rows.flatMap(r=>[r.a,r.b])])],hubs}
 }
 const dist=new Map(root&&adj.has(root)?[[root,0]]:[])
 for(const [id,d] of dist)if(d<depth)for(const r of adj.get(id)||[]){
  const next=id===r.a?r.b:r.a
  if(!dist.has(next))dist.set(next,d+1)
 }
 const rows=all.filter(r=>dist.has(r.a)&&dist.has(r.b)&&(neighbours||dist.get(r.a)!==dist.get(r.b)||r.a===r.b))
 return {rows,nodes:[...dist.keys()],hubs,dist}
}

// Keep disconnected components in separate regions. Position is not a distance measure.
function components(nodes,rows){
 const adj=new Map(nodes.map(k=>[k,[]]))
 for(const {a,b} of rows){adj.get(a).push(b);adj.get(b).push(a)}
 const seen=new Set(),groups=[]
 for(const k of nodes.slice().sort((a,b)=>adj.get(b).length-adj.get(a).length)){
  if(seen.has(k))continue
  const ids=[k];seen.add(k)
  for(const id of ids)for(const other of adj.get(id))if(!seen.has(other)){ids.push(other);seen.add(other)}
  groups.push(ids)
 }
 return groups.sort((a,b)=>b.length-a.length)
}
function pack(pos,nodes,rows){
 const groups=components(nodes,rows),adj=new Map(nodes.map(k=>[k,[]]))
 for(const {a,b} of rows){adj.get(a).push(b);adj.get(b).push(a)}
 function partition(items,x,y,w,h,place){
  if(!items.length)return
  if(items.length===1){place(items[0],x,y,w,h);return}
  const total=items.reduce((s,a)=>s+a.length,0)
  let cut=1,used=items[0].length
  while(cut<items.length-1&&used+items[cut].length/2<total/2)used+=items[cut++].length
  const f=used/total,dx=w>=h?w*f:0,dy=w<h?h*f:0
  partition(items.slice(0,cut),x,y,dx||w,dy||h,place)
  partition(items.slice(cut),x+dx,y+dy,w-dx,h-dy,place)
 }
 function place(ids,x,y,w,h){
  const cx=x+w/2,cy=y+h/2
  if(ids.length<13){
   ids.forEach((id,i)=>{
    const a=2*Math.PI*(i-1)/Math.max(1,ids.length-1)
    pos.set(id,ids.length===2?[cx+(i-.5)*w*.49,cy+(i-.5)*h*.45]:i?[cx+.36*w*Math.cos(a),cy+.36*h*Math.sin(a)]:[cx,cy])
   });return
  }
  // Place the breadth-first branches contiguously, then relax towards actual neighbours.
  const allowed=new Set(ids),seed=ids[0],parts=new Map([[seed,[seed]]]),owner=new Map([[seed,seed]])
  for(const id of ids)for(const b of adj.get(id))if(allowed.has(b)&&!owner.has(b)){
   const k=id===seed?b:owner.get(id)
   owner.set(b,k);member(parts,k,b)
  }
  const clusters=[...parts.values()].sort((a,b)=>b.length-a.length)
  partition(clusters,x+.04*w,y+.04*h,w*.92,h*.92,(arr,X,Y,W,H)=>{
   arr.forEach((id,i)=>{
    const a=i*2.399963,r=.47*Math.sqrt(i/arr.length)
    pos.set(id,[X+W*(.5+r*Math.cos(a)),Y+H*(.5+r*Math.sin(a))])
   })
  })
  pos.set(seed,[cx,cy])
  const anchors=new Map(ids.map(k=>[k,pos.get(k)]))
  for(let step=0;step<5;step++)for(const id of ids){
   if(id===seed)continue
   const base=anchors.get(id),ns=adj.get(id)
   let u=0,v=0
   for(const k of ns){let q=pos.get(k);u+=q[0];v+=q[1]}
   const rate=ns.length===1?.12:.47
   pos.set(id,[base[0]*(1-rate)+rate*u/ns.length,base[1]*(1-rate)+rate*v/ns.length])
  }
 }
 partition(groups,14,19,692,452,place)
}

function layout(nodes,rows,root){
 const pos=new Map(),degree=new Map(),pairs=new Map()
 for(const r of rows){
  for(const id of [r.a,r.b])degree.set(id,(degree.get(id)||0)+1)
  member(pairs,JSON.stringify([r.a,r.b].sort()),r)
 }
 const order=nodes.slice().sort((a,b)=>(degree.get(b)||0)-(degree.get(a)||0))
 const center=root||order[0],rest=order.filter(n=>n!==center)
 pos.set(center,[360,245])
 rest.forEach((id,i)=>{
  const small=nodes.length<=11,a=small?Math.PI*2*i/rest.length-Math.PI/2:i*2.39996323
  const r=small?1:Math.sqrt((i+1)/rest.length)
  pos.set(id,[360+Math.cos(a)*r*(small?247:334),245+Math.sin(a)*r*203])
 })
 if(!root&&nodes.length>11)pack(pos,nodes,rows)
 const curves=[]
 for(const list of pairs.values())list.forEach((r,i)=>{
  const [x,y]=pos.get(r.a),[u,v]=pos.get(r.b),l=Math.hypot(u-x,v-y)||1
  const shift=(i-(list.length-1)/2)*(nodes.length<=3&&rows.length<=5?248:Math.min(nodes.length<6?128:34,280/list.length))*(r.a<r.b?1:-1)
  const cx=(x+u)/2+(v-y)/l*shift,cy=(y+v)/2-(u-x)/l*shift
  curves.push({r,x,y,u,v,cx,cy,lx:(x+2*cx+u)/4,ly:(y+2*cy+v)/4})
 })
 return {pos,curves,center}
}
function Plot({graph,root,label,color,verb,select,open,chosen,t}){
 const viewport=useRef(null),canvas=useRef(null),[zoom,Z]=useState(1),[hover,H]=useState("")
 const {nodes,rows,hubs}=graph,dense=nodes.length>110||rows.length>420,small=nodes.length<=8
 const {pos,curves}=useMemo(()=>layout(nodes,rows,root),[graph,root])
 const size=dense?Math.min(5,zoom):zoom
 useEffect(()=>{
  const el=canvas.current;if(!el||!dense)return
  const c=el.getContext("2d");c.setTransform(size,0,0,size,0,0);c.clearRect(0,0,720,490)
  for(const {r,x,y,cx,cy,u,v} of curves){
   c.setLineDash(r.indirect?[4,3]:r.hub?[2,3]:[]);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,u,v);c.strokeStyle=color(r);c.lineWidth=nodes.length>2500?.38:.65;c.globalAlpha=.38;c.stroke()
  }
  c.globalAlpha=1
  for(const [k,[x,y]] of pos){
   c.fillStyle=k===root?"#481d40":hubs.has(k)?"#967441":"#19685d"
   c.beginPath();c.arc(x,y,k===root?7:nodes.length>5000?.72:nodes.length>900?1.25:2.3,0,7);c.fill()
  }
 },[dense,curves,pos,size,root,hubs,color,nodes.length])
 function hit(e,click){
  const rect=e.currentTarget.getBoundingClientRect(),x=720*(e.clientX-rect.left)/rect.width,y=490*(e.clientY-rect.top)/rect.height
  let best=10/zoom,id
  for(const [k,[u,v]] of pos){const d=Math.hypot(u-x,v-y);if(d<best){id=k;best=d}}
  if(id){if(click)open(id);else H(label(id));return}
  let link;best=6/zoom
  for(const a of curves){
   const dx=a.u-a.x,dy=a.v-a.y,p=((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy)
   if(p<0||p>1)continue
   const d=Math.hypot(x-((1-p)**2*a.x+2*(1-p)*p*a.cx+p*p*a.u),y-((1-p)**2*a.y+2*(1-p)*p*a.cy+p*p*a.v))
   if(d<best){link=a.r;best=d}
  }
  if(click&&link)select(link);else if(!click)H(link?verb(link):"")
 }
 const key=fn=>e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fn()}}
 return <div ref={viewport} className="bg-white overflow-auto p-1">
 <div className="flex flex-wrap gap-2 items-center my-2 text-xs"><button className="underline" onClick={()=>document.fullscreenElement?document.exitFullscreen():viewport.current?.requestFullscreen?.().catch(()=>{})}>{t("Pantalla completa","Full screen")}</button><button onClick={()=>Z(Math.max(1,zoom/2))}>−</button><button onClick={()=>Z(1)}>{zoom}×</button><button onClick={()=>Z(Math.min(16,zoom*2))}>+</button><span>{dense?hover:t("Pulsa un nodo o un vínculo","Select a node or tie")}</span></div>
 <div className="overflow-auto max-h-[84vh] rounded-xl border border-outline-variant/40" style={{background:"#faf9f4"}}>
 <div style={{position:"relative",width:zoom*100+"%",minWidth:zoom*340,aspectRatio:"720 / 490"}}>
 {dense&&<canvas ref={canvas} width={720*size} height={490*size} style={{width:"100%",height:"100%",cursor:"pointer"}} onClick={e=>hit(e,true)} onMouseMove={e=>hit(e,false)}/>}
 <svg viewBox="0 0 720 490" style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:dense?"none":"auto"}} textAnchor="middle" aria-label={t("Grafo de relaciones","Relationship graph")}>
 {curves.map(({r,x,y,u,v,cx,cy,lx,ly})=>{
  const active=r===chosen
  if(dense&&!active)return null
  const title=label(r.a)+" · "+verb(r)+" · "+label(r.b),d=r.a===r.b?"M"+x+" "+y+"c-100 -100 100 -100 0 0":"M"+x+" "+y+"Q"+cx+" "+cy+" "+u+" "+v
  return <g key={r.id} role="button" tabIndex={dense?-1:0} aria-label={title} className="cursor-pointer" onKeyDown={key(()=>select(r))} onClick={()=>select(r)}>
   <title>{title}</title><path d={d} stroke={color(r)} strokeWidth={active?4:small?2:1} strokeDasharray={r.hub?"4 5":r.indirect?"10 4":""} fill="none"/><path d={d} stroke="transparent" strokeWidth={12} fill="none"/>
   {((nodes.length<=3&&rows.length<=5&&r.a!==r.b&&lx>60&&lx<660&&ly>20&&ly<470))&&<g transform={"translate("+lx+" "+ly+")"}><rect x="-57" y="-14" width="114" height="28" rx="7" fill={active?color(r):"#fff"} stroke={color(r)}/><text y="5" fontSize="14" fill={active?"white":color(r)}>{short(verb(r),15)}</text></g>}
  </g>
 })}
 {nodes.map(id=>{
  const active=id===root,lit=chosen&&(chosen.a===id||chosen.b===id)
  if(dense&&!active&&!lit)return null
  const [x,y]=pos.get(id),n=label(id)
  return <g role="button" key={id} transform={"translate("+x+" "+y+")"} tabIndex={dense?-1:0} aria-label={n} className="cursor-pointer" onClick={()=>open(id)} onKeyDown={key(()=>open(id))}>
   <title>{n}</title>
   {small?<><rect x="-100" y="-25" width="200" height="50" rx={hubs.has(id)?6:24} fill={active?"#481d40":"#fff"} stroke={hubs.has(id)?"#997240":"#186c62"} strokeWidth="2"/><text fill={active?"white":"#302532"} fontSize="15">{splitName(n).map((l,i,a)=><tspan key={i} x="0" y={a.length===1?5:i*18-4}>{l}</tspan>)}</text></>:<><circle r={active?10:lit?7:5} stroke="white" fill={active?"#481d40":hubs.has(id)?"#997240":"#186c62"}/>{(active||lit||nodes.length<=20||zoom>=4)&&<text y="-13" x={Math.max(85,Math.min(635,x))-x} stroke="#faf9f4" strokeWidth="4" paintOrder="stroke" fontSize={dense?10:13} fill="#351730">{short(n,24)}</text>}</>}
  </g>
 })}
 </svg></div></div></div>
}
function short(s,n){return s.length>n?s.slice(0,n-1)+"…":s}
function splitName(n){if(n.length<=23)return [n];let i=n.lastIndexOf(" ",23);if(i<8)i=22;return [n.slice(0,i),short(n.slice(i).trim(),23)]}

export default function NetworkExplorer({model:m,advanced,consolidated=false}){
 const [range,setRange]=useState(null)
 const [path,pathSet]=useState(""),[local22,setLocal22]=useState("")
 useEffect(()=>pathSet(window.location.pathname.replace(/\/$/,"")),[])
 m=useMemo(()=>model22(reviewModel(m,consolidated),consolidated,path),[path,m,consolidated,m.people,m.sectionEntries,m.groups44])
 const {t,en,data,meta,byId,sectionEdges,sectionEntries,groups44,catalog,weights,btn,cls,panel}=m
 const [mode,M]=useState(0),[depth,D]=useState(1),[dim,F]=useState(""),[entry,E]=useState(""),[flags,L]=useState([true,false,true,true]),[near,N]=useState(false),[query,Q]=useState(""),[filter,R]=useState(""),[page,P]=useState(0),[picked,S]=useState(""),[episode,G]=useState(-1),[history,B]=useState([])
 const lang=en?1:0,proof=useRef(null)
 const [kindFilter,setKind]=useState("")
 const active=useMemo(()=>build(m,2,"",1,flags,dim,entry,-1,true,kindFilter),[flags,dim,entry,kindFilter,sectionEdges,sectionEntries,groups44,catalog,meta,weights])
 const eligible=useMemo(()=>new Set(active.nodes.filter(x=>!active.hubs.has(x))),[active])
 const home=local22||m.selected||m.current?.[0]
 const root=home&&eligible.has(home)?home:home&&eligible.has(weights.node(home))?weights.node(home):eligible.values().next().value||""
 const kinds=[...new Set(groups44.filter(g=>sectionEntries.has(g[0])).flatMap(g=>g[1].split("+")))]
 const groups=useMemo(()=>groups44.map((g,i)=>[i,g]).filter(([,g])=>sectionEntries.has(g[0])&&(!entry||String(g[0])===entry)&&(!kindFilter||g[1].split("+").includes(kindFilter))&&g[4].some(([x,y])=>social(g[2][x])&&social(g[2][y]))),[groups44,sectionEntries,entry,kindFilter])
 const gi=groups.find(([i])=>i===episode)?.[0]??groups.find(([,g])=>g[2].includes(root))?.[0]??groups[0]?.[0]??-1
 useEffect(()=>{setRange(null);C("");E("");setKind("");G(-1);P(0);S("")},[m.documentGroup,m.unitFilter])
 const whole=useMemo(()=>mode===2?active:build(m,mode,root,depth,flags,dim,entry,gi,near,kindFilter),[active,mode,root,depth,flags,dim,entry,gi,near,sectionEdges,sectionEntries,groups44,catalog,meta,weights])
 const [component,C]=useState("")
 const islands=useMemo(()=>mode===2?components(whole.nodes,whole.rows):[],[whole,mode])
 const graph=useMemo(()=>{const ids=component!==""&&islands[Number(component)];if(!ids)return whole;const keys=new Set(ids);return {...whole,nodes:ids,rows:whole.rows.filter(r=>keys.has(r.a))}},[component,islands,whole])
 const {nodes,rows,hubs}=graph
 const layer=k=>({wit:t("Testimonio conjunto","Joint witnessing"),court:t("Participación procesal","Court proceedings"),goods:t("Relaciones económicas","Economic ties"),act:t("Participación en un acto","Participation in an act"),assembly:t("Asistencia conjunta","Joint attendance")})[k]||m.layerLabel(k)
 const groupTitle=g=>"§ "+g[0]+" · "+layer(g[1])+" · "+g[5]
 const label=k=>{const hub=hubs.get(k);return String(hub?(hub.cat==="group"?groupTitle(groups44[hub.i]):"§ "+hub.e):m.name(k)||k)}
 const category=k=>k==="group"?t("Indirectas","Indirect ties"):k==="document"?t("Mención en","Mentioned in"):k==="office"?t("Cargo","Office"):k==="diplomacy"?t("Diplomacia","Diplomacy"):m.familyLabel(k)||k
 const verb=r=>r.review?r.review[en?"en":"es"]:String(r.indirect?m.layerLabel(r.extra.kind):r.hub?category(r.cat):meta.override?.[r.id]?.[lang]||data.V?.[r.edge[2]]?.[lang]||category(r.cat))
 const coactors=useMemo(()=>{const others=new Set()
  if(mode===0&&flags[3])for(const r of rows)if(r.hub&&r.a===root)for(const id of catalog.documentary[r.e]||[])if(id!==root)others.add(id)
  return others.size
 },[mode,flags,rows,root,catalog])
 const cats=Array.from(new Set(rows.map(r=>r.cat)))
 const color=r=>r.cat==="group"?"#657692":r.cat==="document"?"#82684b":palette[cats.indexOf(r.cat)%palette.length]
 const directory=useMemo(()=>{
  const cmp=new Intl.Collator(en?"en":"es",{sensitivity:"base",numeric:true,ignorePunctuation:true})
  return m.people.filter(p=>eligible.has(p[0])).map(([id])=>{
   const text=String(m.name(id)||id)
   return {id,text,search:fold([text,id,m.searchAlias?.(id)].join(" "))}
  }).sort((a,b)=>cmp.compare(a.text,b.text)||cmp.compare(a.id,b.id))
 },[eligible,m.people,sectionEntries,sectionEdges,entry,en,m.documentGroup,m.unitFilter,weights])
 const options=useMemo(()=>{const q=fold(query.trim());return directory.filter(x=>!q||x.search.includes(q)).map(x=>x.id)},[directory,query])
 // Bound the native select size. Search still spans every eligible actor.
 const size22=options.length>4000?400:Math.max(1,options.length)
 const page22=Math.min(Math.max(0,Math.ceil(options.length/size22)-1),range??Math.max(0,Math.floor(options.indexOf(root)/size22)))
 const visible22=options.slice(page22*size22,(page22+1)*size22)
 const optionElements=visible22.map(k=><option key={k} value={k}>{label(k)} · {k}</option>)
 const ranges22=Array.from({length:Math.ceil(options.length/size22)},(_,i)=>{
  const start=i*size22,end=Math.min(options.length,start+size22)-1
  return <option key={i} value={i}>{start+1}–{end+1} · {short(label(options[start]),16)} / {short(label(options[end]),16)}</option>
 })
 const list=useMemo(()=>!filter?rows:rows.filter(r=>fold([label(r.a),label(r.b),verb(r),category(r.cat),r.e,r.id,r.review?.id,...(r.review?.refs||[])].join(" ")).includes(fold(filter))),[rows,filter,en])
 const chosen=list.find(r=>r.id===picked)||list[0]
 const pages=Math.ceil(list.length/30),p=Math.max(0,Math.min(page,pages-1))
 function select(r){S(r.id);const index=list.indexOf(r);if(index<0)R("");P(Math.floor((index<0?rows.indexOf(r):index)/30));if(window.innerWidth<1280)requestAnimationFrame(()=>proof.current?.scrollIntoView({block:"start"}))}
 function clear(){setRange(null);C("");P(0);S("");R("")}
 function choose22(k){setRange(null);if(m.original&&!m.original.has(k)){setLocal22(k)}else{setLocal22("");m.choose(k)}}
 function open(k){
  clear();Q("")
  if(hubs.has(k)){
   const h=hubs.get(k)
   if(h.cat==="group"){G(h.i);M(1)}else{E(String(h.e));M(2)}
  }else{if(k!==root&&root)B(h=>[...h,root]);choose22(k);M(0)}
 }
 const modes=[t("Egocéntricas","Ego networks"),t("Grupos y acontecimientos","Groups and events"),t("Generales","Whole networks")]
 const checks=[t("Directas","Direct ties"),null,t("Indirectas","Indirect ties"),t("Coocurrencia documental","Document co-occurrence")]
 const act=(on=false)=>btn+(on?" !bg-primary !text-on-primary":"")
 const a=chosen?.edge,h=chosen?.extra
 const refs=h?.sources?.length?h.sources:h?.ref==null?[]:[h.ref].flat(2).filter(x=>typeof x==="string"||typeof x==="number")
 const support=!chosen?.review&&(chosen?.hub||chosen?.indirect)?[...new Set([...(byId.get(chosen.a)?.[4]||[]),...(byId.get(chosen.b)?.[4]||[])])].filter(f=>String(f[1])===String(chosen.e)&&(h.cat==="document"||chosen.indirect&&!String(f[5]).startsWith("group:")&&/testig|witnes/i.test(String(data.V?.[f[2]]?.[0]))||refs.includes(f[5])||!chosen.indirect&&f[5]==="group:"+h.i)):[]
 const detail=id=>Array.from(new Set((data.X?.[id]||[]).map(v=>typeof v==="string"?v:v?.[lang]).filter(v=>typeof v==="string"))).map(v=><p key={v}>{v}</p>)
 return <div data-ego="" data-edition="R22" className="mb-5">
 <div className="flex flex-wrap gap-2 items-center mb-4"><h2 className={m.title}>{t("Redes","Networks")}</h2>{modes.map((v,i)=><button key={i} className={act(mode===i)} aria-pressed={mode===i} onClick={()=>{M(i);clear();if(i===1)L(x=>x.map((b,j)=>j===2||b))}}>{v}</button>)}
 <button className={btn} onClick={()=>{if(consolidated)m.chooseSection("");M(0);F("");setKind("");D(1);E("");L([true,false,true,true]);Q("");N(false);clear()}}>{t("Restablecer filtros","Reset filters")}</button>
 <button className={btn} onClick={advanced}>{t("Análisis avanzado","Advanced analysis")}</button></div>
 <p className="text-sm mb-3">{t("R22 · Coocurrencia por entrada. Las cifras de cabecera y el análisis avanzado corresponden a la base anterior. Adiciones directas R22 en esta selección","R22 · Co-occurrence by entry. Header totals and advanced analysis refer to the previous edition. R22 direct additions in this selection")} · {active.rows.filter(r=>r.review?.id.startsWith("R22-")).length} <button className={btn} onClick={()=>{M(2);clear();R("R22-")}}>{t("Ver adiciones en la lista","Show additions in the list")}</button></p>
 {mode===0&&home&&home!==root&&weights.node(home)!==root&&<p role="status" className="mb-2">{m.name(home)} · {t("Fuera de la selección actual. Se muestra el primer resultado disponible.","Outside the current selection. Showing the first available result.")}</p>}
 <div className="grid gap-4 grid-cols-1 lg:grid-cols-[235px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_320px]">
 <div className={panel+" min-w-0 text-sm space-y-4"}>
 {mode===0&&<>
 <label className="block">{t("Buscar actante o variante","Find an actor or variant")}<input type="search" className={cls+" w-full mt-1"} value={query} onChange={e=>{Q(e.target.value);setRange(null)}}/></label>
 {ranges22.length>1&&<label className="block">{t("Tramo alfabético","Alphabetical range")} · {options.length}<select className={cls+" w-full mt-1"} value={page22} onChange={e=>setRange(Number(e.target.value))}>{ranges22}</select><small>{t("La búsqueda abarca todos los tramos.","Search covers all ranges.")}</small></label>}
 <label className="block">{t("Actante central","Focal actor")} · {options.length}<select className={cls+" w-full mt-1"} value={visible22.includes(root)?root:""} onChange={e=>open(e.target.value)}>
 <option disabled value="">{t("Selecciona","Select")}</option>
 {optionElements}</select></label>
 {!options.length&&<p role="status">{t("Sin coincidencias en este ámbito.","No matches in this scope.")}</p>}
 {root&&(!m.original||m.original.has(root))&&<button className={btn} onClick={()=>{m.choose(root);m.setTab("people")}}>{t("Ver ficha","View dossier")}</button>}
 {!!history.length&&<button className={btn} onClick={()=>{choose22(history.at(-1));B(history.slice(0,-1));clear();Q("")}}>{t("Anterior","Previous")}</button>}
 <div><p>{t("Distancia máxima","Maximum distance")}</p><div className="flex gap-1 flex-wrap mt-1">{[1,2,3,4,5].map(n=><button className={act(n===depth)} aria-pressed={depth===n} key={n} onClick={()=>{D(n);clear()}}>{n}</button>)}</div></div>
 <label className="flex gap-2 items-center"><input type="checkbox" style={{width:22,height:22,flexShrink:0,accentColor:"#481d40"}} checked={near} onChange={()=>{N(!near);clear()}}/>{t("Vínculos entre nodos del mismo grado","Ties between nodes at the same distance")}</label>
 <p className="text-xs">{t("Cada línea cuenta como un paso. Un vínculo indirecto corresponde a una pareja documentada en un episodio. La coocurrencia requiere dos pasos a través de la entrada. Compartir texto no prueba presencia física.","Each line counts as one step. An indirect tie represents a documented pair in an episode. Documentary co-occurrence takes two steps via the entry. Shared mention does not prove physical presence.")}</p></>}
 {consolidated&&<label className="block">{t("Fuente","Source")}<select data-network-source="" className={cls+" mt-1 w-full"} value={m.documentGroup} onChange={e=>{m.chooseSection(e.target.value);E("");G(-1);clear()}}><option value="">{t("Todas las fuentes","All sources")}</option>{m.manuscriptSections.map(x=><option key={x[0]} value={x[0]}>{x[en?2:1]} · {x[3]}</option>)}</select><small>{sectionEntries.size} {t("entradas","entries")}</small>{m.unitFilter&&<button className={btn} onClick={()=>m.chooseSection("")}>{t("Quitar filtro documental","Clear documentary filter")}</button>}</label>}
 <label className="block">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full"} value={entry} onChange={e=>{E(e.target.value);G(-1);clear()}}><option value="">{t("Todas","All")}</option>{m.docs.filter(d=>sectionEntries.has(d[0])).map(d=><option key={d[0]} value={d[0]}>{m.source(d[0])}</option>)}</select></label>
 {mode===1&&<label className="block">{t("Grupo documental","Documentary group")}<select className={cls+" w-full"} value={gi} onChange={e=>{G(+e.target.value);clear()}}>{groups.map(([i,g])=><option key={i} value={i}>{groupTitle(g)}</option>)}</select></label>}
 {mode===2&&islands.length>1&&<label className="block">{t("Componente","Component")}<select className={cls+" mt-1 w-full"} value={component} onChange={e=>{clear();C(e.target.value)}}><option value="">{t("Mapa completo","Full map")} · {islands.length}</option>{islands.map((ids,i)=><option key={i} value={i}>{i+1} · {label(ids[0])} · {ids.length} {t("nodos","nodes")}</option>)}</select></label>}
 <fieldset className="space-y-2"><legend className="font-semibold mb-2">{t("Capas","Layers")}</legend>{checks.map((v,i)=>v&&<label className="flex gap-3 py-2 items-center text-base cursor-pointer" key={i}><input type="checkbox" style={{width:22,height:22,flexShrink:0,accentColor:"#481d40"}} checked={flags[i]} onChange={()=>{L(flags.map((b,j)=>i===j?!b:b));clear()}}/>{v}</label>)}</fieldset>
 {flags[2]&&<label className="block">{t("Tipo de relación indirecta","Type of indirect tie")}<select value={kindFilter} className={cls+" w-full mt-1"} onChange={e=>{setKind(e.target.value);G(-1);clear()}}><option value="">{t("Todas","All")}</option>{kinds.map(k=><option value={k} key={k}>{layer(k)}</option>)}</select></label>}
 <label className="block">{t("Dimensión directa","Direct dimension")}<select className={cls+" mt-1 w-full"} value={dim} onChange={e=>{F(e.target.value);clear()}}><option value="">{t("Todas","All")}</option>{m.directCategories.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 </div>
 <div className={panel+" min-w-0 text-sm"}>
 <h3 className="font-headline text-xl text-primary break-words">{mode===0&&root?label(root):mode===1&&gi>=0?groupTitle(groups44[gi]):consolidated&&m.documentGroup?m.manuscriptSections.find(x=>x[0]===m.documentGroup)?.[en?2:1]:modes[mode]}</h3>
 <p role="status">{nodes.length-hubsCount(nodes,hubs)} {t("actantes","actors")} · {rows.filter(r=>!r.hub&&!r.indirect).length} {t("relaciones directas","direct ties")} · {rows.filter(r=>r.indirect).length} {t("relaciones indirectas","indirect ties")} · {rows.filter(r=>r.hub).length} {t("menciones documentales","document mentions")}</p>
 {mode===0&&coactors>0&&<p className="my-2 text-sm">{t("Otros actantes en las mismas entradas","Other actors in the same entries")} · {coactors} {depth===1&&<button className={btn} onClick={()=>{D(2);clear()}}>{t("Mostrar a dos pasos","Show at two steps")}</button>}</p>}
 {mode===0&&root&&m.searchAlias?.(root)&&<details className="break-words"><summary>{t("Variantes y referencias de búsqueda","Variants and search references")}</summary>{m.searchAlias(root)}</details>}
 {nodes.length>110&&<p className="text-xs mt-2">{t("Red densa. Amplía el gráfico o busca en la tabla completa.","Dense network. Zoom in or search the complete table.")}</p>}
 {rows.length?<Plot {...{graph,label,color,verb,select,open,chosen,t}} root={mode===0?root:""}/>:<p className="my-6">{t("Sin vínculos con estos filtros. Prueba otra capa o entrada.","No ties match these filters. Try another layer or entry.")}</p>}
 <div className="flex gap-3 flex-wrap text-xs my-3">{cats.map(cat=><span key={cat}><b style={{color:color({cat})}}>● </b>{category(cat)}</span>)}</div>
 <p className="text-xs">{t("El trazo discontinuo indica relaciones indirectas o copresencia. Compartir un grupo o una entrada no acredita trato personal. Los actos y las referencias devocionales se conservan en los expedientes.","Dashed lines indicate indirect ties or co-occurrence. Sharing a group or entry does not establish personal contact. Transactions and devotional references remain in dossiers.")}</p>
 <label className="block my-3">{t("Buscar en los vínculos","Search ties")} · {list.length}<input className={cls+" w-full"} type="search" value={filter} onChange={e=>{R(e.target.value);P(0);S("")}}/></label>
 {pages>1&&<div className="flex items-center gap-3"><button className={btn} disabled={!p} onClick={()=>P(p-1)}>←</button>{p+1} / {pages}<button className={btn} disabled={p+1>=pages} onClick={()=>P(p+1)}>→</button></div>}
 <div className="overflow-auto max-h-80">{list.slice(p*30,p*30+30).map(r=><button key={r.id} className={"block w-full border-b text-left py-3 px-2 break-words "+(chosen===r?"bg-primary/10":"")} onClick={()=>select(r)}>{label(r.a)} · <b>{verb(r)}</b> · {label(r.b)} · §{r.e}</button>)}</div>
 </div>
 <div ref={proof} style={{scrollMarginTop:110,overflowWrap:"anywhere"}} className={panel+" min-w-0 space-y-3 text-sm lg:col-span-2 xl:col-span-1"}>
 <h3 className="font-headline text-xl text-primary">{t("Evidencia del vínculo","Evidence for this tie")}</h3>
 {chosen&&<><button className="text-primary underline" onClick={()=>open(chosen.a)}>{label(chosen.a)}</button><p className="font-bold">{verb(chosen)}</p><button className="text-primary underline" onClick={()=>open(chosen.b)}>{label(chosen.b)}</button>
 <p>§{m.source(chosen.e)}</p>
 {chosen.review&&<div className="text-sm space-y-2 break-words"><p>{chosen.review.id} · {chosen.indirect?layer(h.kind):category(chosen.cat)}</p><p>{t("Calificación de la lectura","Reading status")} · {chosen.review.grade.split(" / ").map(g=>({E:t("expresa","explicit"),proyecto:t("proyecto","proposal"),promesa:t("promesa","promise"),condicional:t("condicional","conditional"),D:t("alegación en litigio","claim in litigation"),I:t("interpretación de los papeles","interpretation of roles"),afirma:t("afirmación","assertion"),expreso:t("expreso","explicit"),"lectura local":t("lectura local","local reading"),"referencia contextual":t("referencia contextual","contextual reference"),relato:t("relato","narrative")})[g]||g).join(" / ")}</p>{chosen.indirect&&<p>{t("El episodio compartido no acredita trato personal.","A shared episode does not establish personal contact.")}</p>}{chosen.review.excerpt&&<blockquote>{chosen.review.excerpt}</blockquote>}<p>{chosen.review.refs.join(" · ")}</p>{chosen.review.refs.map(id=><div key={id}>{detail(id)}{detail(id.slice(id.indexOf(":")+1))}</div>)}</div>}
 {chosen.indirect&&!chosen.review&&<p>{t("Participación compartida en el episodio","Shared participation in episode")} {h.num} · {m.proofName(h.proof)}. {t("No presupone trato personal.","Personal contact is not implied.")}</p>}
 {chosen.hub&&<div className="space-y-2"><p>{t("Mención en la misma entrada. No acredita trato personal.","Mention in the same entry. This does not establish personal contact.")}</p><p>{m.anchors?.get(chosen.e+"|"+chosen.a)}</p><details open><summary>{t("Otras menciones","Other mentions")} · {(catalog.documentary[chosen.e]||[]).length-1}</summary><ul className="max-h-64 overflow-auto">{(catalog.documentary[chosen.e]||[]).filter(i=>i!==chosen.a).map(i=><li key={i}><button className="underline" onClick={()=>open(i)}>{label(i)}</button> <small>{m.anchors?.get(chosen.e+"|"+i)}</small></li>)}</ul></details></div>}
 {a&&<><p>{chosen.strict?t("Directa expresa","Explicit direct tie"):t("Directa calificada","Qualified direct tie")}</p><p>{m.describe({edge:a,e:a[1],a:chosen.a,b:chosen.b})}</p><p>{data.Q?.[a[5]]?.[lang]||a[5]} · {a[0]}</p>{detail(a[0])}{m.showTime?.(a[0],a[1])}</>}
 {h&&!chosen.review&&<>{refs.map(id=><div key={id}>{id}{detail(id)}</div>)}{support.map((f,i)=><div key={i}>{String(f[5]).startsWith("group:")?m.layerLabel(f[2].slice(2)):m.renderFact(f)} · {f[5]}{detail(f[5])}</div>)}</>}
 </>}
 </div></div></div>
}
function hubsCount(ids,hubs){return ids.filter(id=>hubs.has(id)).length}
