"use client";
import {useState} from "react";
import entries from "./salvennor/entries.json";

export default function SalvennorTimeline({visible,en,open}) {
 const t=(es,eng)=>en?eng:es;
 const [active,setActive]=useState("");
 const inView=new Set(visible.map(d=>String(d[0])));
 const groups=new Map();
 for(const [n,,section,,kind,l,r,year] of entries){
  if(!inView.has(String(n)))continue;
  const key=year?"y"+year:n===320?"alt":l&&r?l+"–"+r:r?"<"+r:"na";
  if(!groups.has(key))groups.set(key,{key,lo:year||l||r||(n===320?1238:9999),members:[],bars:year?[[year,year]]:n===320?[[1238,1250],[1260,1279]]:l&&r?[[l,r]]:r?[[r,r]]:[],name:year?String(year):key==="alt"?t("Dos hipótesis","Two hypotheses"):key==="na"?t("Sin intervalo","No interval"):r&&!l?"< "+r:key});
  groups.get(key).members.push([n,section,kind]);
 }
 const rows=[...groups.values()].sort((a,b)=>a.lo-b.lo||a.key.localeCompare(b.key));
 const x=y=>100*(y-1100)/180;
 const chosen=groups.get(active);
 const ticks=[1100,1160,1220,1280];
 return <section className="my-6 min-w-0 border-y border-primary/20 py-4" aria-label={t("Línea de tiempo","Timeline")}>
 <h3 className="font-headline text-xl font-bold text-primary">{t("Línea de tiempo · horizontes documentales","Timeline · documentary horizons")}</h3>
 <p className="my-2 max-w-3xl text-sm">{t("Cada fila agrupa las entradas visibles que comparten un marco cronológico. Pulse una franja para consultar sus entradas. La anchura representa años, no número de actos ni duración de una condición personal.","Each row groups the visible entries sharing a chronological framework. Select a band to inspect its entries. Width represents years, not counts of acts or duration of personal status.")}</p>
 <p className="mb-3 text-xs">{t("Morado · intervalos de referencia. Ocre · memoria fechada. Flecha · límite superior hipotético. Dos franjas separadas · hipótesis alternativas de §320.","Purple · reference intervals. Ochre · dated record. Arrow · tentative upper limit. Separate bars · alternative hypotheses for §320.")}</p>
 {rows.length>0&&<div style={{marginLeft:85,marginRight:32}} className="flex justify-between text-xs tabular-nums">{ticks.map(y=><span key={y}>{y}</span>)}</div>}
 {rows.map(({key,name,bars,members})=><div key={key}>
 <button type="button" aria-expanded={active===key} onClick={()=>setActive(active===key?"":key)} className={"w-full border-b border-primary/10 text-left text-xs hover:bg-primary/5 "+(active===key?"bg-primary/10 font-bold":"")} style={{display:"grid",gridTemplateColumns:"84px minmax(0,1fr) 33px",alignItems:"center",minHeight:44}}>
 <span>{name}</span><span style={{position:"relative",margin:"0 10px",height:30,display:"block"}}>
 {ticks.map(y=><span key={y} style={{position:"absolute",left:x(y)+"%",top:0,bottom:0,borderLeft:"1px solid #d6cdcd"}}/>)}
 {bars.map(([a,b])=><span key={a} style={{position:"absolute",top:9,left:x(a)+"%",width:x(b)-x(a)+"%",minWidth:5,borderRadius:4,height:12,background:key.startsWith("y")?"#986213":"#52224e"}}>{key.startsWith("<")&&<span style={{position:"absolute",right:4,top:-4,fontSize:18}}>←</span>}</span>)}
 {!bars.length&&<span className="absolute top-1 bg-white px-1">{t("Sin escala","Off scale")}</span>}</span><span className="text-right tabular-nums">{members.length}</span></button>
 {active===key&&chosen&&<div className="my-2 border-l-2 border-primary pl-2 text-sm">
 {key==="alt"&&<p>1238–1250 / c. 1260–1279</p>}
 {key==="na"&&<p>{t("Incluye paralelos sin intervalo propio y las dataciones discutidas de Mannu. Para §§25–34 se ha propuesto 1070–1080 o comienzos del XII. Solo §25 contiene el sincronismo de la serie.","Includes parallels without independent dates and the disputed Mannu series. Proposals for §§25–34 include 1070–1080 and the early twelfth century. Only §25 contains the synchronism used for this series.")}</p>}
 {key==="y1221"&&<p>{t("Apertura de la memoria de Ticju. Las adquisiciones pueden ser anteriores o posteriores.","Opening of Ticju’s record. Acquisitions may predate or postdate it.")}</p>}
 {key==="y1193"&&<p>{t("Memoria de Ugón y concesión. No fecha los pagos anuales.","Ugón’s record and grant. Annual payments remain undated.")}</p>}
 <div className="flex flex-wrap gap-1">{members.map(([n,s])=><button key={n} type="button" className="min-h-10 rounded border px-2 text-primary underline" onClick={()=>open(String(n))}>§{n} · {en?({"Anónimo":"Anonymous","Sin asignar":"Unassigned"}[s]||s):s}</button>)}</div></div>}</div>)}
 <div className="mt-4 rounded border border-primary/20 p-3 text-sm"><strong>{t("Transmisión castellana · escala independiente","Castilian transmission · separate scale")}</strong><p>{t("Fines del XVI o comienzos del XVII. Se ha propuesto el contexto del litigio de 1599. A y B son manos de la transmisión castellana. Cambian en §76, línea 6, y §282, línea 52. Estas fechas no se trasladan a los actos medievales.","Late sixteenth or early seventeenth century. The lawsuit of 1599 is a proposed context. A and B are hands of the Castilian transmission, changing at §76, line 6, and §282, line 52. These dates do not date medieval acts.")}</p></div>
 </section>;
}
