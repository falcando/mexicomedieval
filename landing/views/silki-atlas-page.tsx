"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "@/components/i18n/LocaleProvider";
type P=[string,string,string,number,string];
type R=[string,string,string,string,string,string,string];
type D=[string,string,string];
type H=[string,string,string|null];
type Data={P:P[];R:R[];D:D[];H:H[];version:string;scope:string};
const labels: Record<string, [string, string]> = {
  "parentOf": [
    "Filiación (progenitor a descendiente)",
    "Parentage (parent to child)"
  ],
  "siblingOf": [
    "Hermanos o hermanas",
    "Siblings"
  ],
  "unionAsIndexed": [
    "Unión de pareja documentada",
    "Documented partnership"
  ],
  "uncleOf": [
    "Tío de",
    "Uncle of"
  ],
  "lordOf": [
    "Señor de",
    "Lord of"
  ],
  "relSoninlawof": [
    "Yerno de",
    "Son-in-law of"
  ],
  "relHasnepote": [
    "Parentesco con sobrino o nieto (nepote)",
    "Nephew or grandson kinship (nepote)"
  ],
  "relHasnecta": [
    "Parentesco con sobrina o nieta (necta)",
    "Niece or granddaughter kinship (necta)"
  ],
  "coParents": [
    "Progenitores de descendencia común",
    "Co-parents"
  ],
  "relHasnepotes": [
    "Parentesco con sobrinos o nietos (nepotes)",
    "Nephews or grandsons kinship (nepotes)"
  ],
  "relAuntof": [
    "Tía de",
    "Aunt of"
  ],
  "relTookchargeof": [
    "Se hace cargo de",
    "Takes charge of"
  ],
  "relOpposes": [
    "Contraparte en litigio",
    "Opposing party in litigation"
  ],
  "relHasnetta": [
    "Parentesco con sobrina o nieta (netta)",
    "Niece or granddaughter kinship (netta)"
  ],
  "relAffinityconnatu": [
    "Parentesco por afinidad (connatu)",
    "Kinship by affinity (connatu)"
  ],
  "relGrandfatherof": [
    "Abuelo de",
    "Grandfather of"
  ],
  "relRecordswith": [
    "Registro documental conjunto",
    "Joint documentary recording"
  ],
  "relFostered": [
    "Crianza de un menor (nutricare)",
    "Fostering of a child (nutricare)"
  ],
  "relFratile": [
    "Primo o pariente (fratile)",
    "Cousin or kinsman (fratile)"
  ],
  "negotiatedUnion": [
    "Unión de pareja negociada",
    "Negotiated partnership"
  ],
  "reportedSexualUnion": [
    "Relación sexual referida",
    "Reported sexual relationship"
  ],
  "relRecordspurchasefrom": [
    "Registra una compra a",
    "Records a purchase from"
  ],
  "relLadyof": [
    "Señora de",
    "Lady of"
  ],
  "relKills": [
    "Da muerte a",
    "Kills"
  ]
};
// Stable source keys are distinct from user-facing labels.
const unionPredicates = new Set(["unionAsIndexed", "negotiatedUnion", "reportedSexualUnion"]);
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sortDoc=(a:string,b:string)=>parseInt(a)-parseInt(b)||a.localeCompare(b);
export default function SilkiAtlasPage(){
 const {locale}=useTranslations();const en=locale==="en";const t=(es:string,eng:string)=>en?eng:es;
 const relationLabel=(p:string)=>labels[p]?.[en?1:0]??t("Relación pendiente de clasificación","Relation awaiting classification");
 const [data,setData]=useState<Data|null>(null),[err,setErr]=useState(""),[tab,setTab]=useState("people"),[q,setQ]=useState(""),[role,setRole]=useState(""),[entry,setEntry]=useState(""),[kind,setKind]=useState(""),[page,setPage]=useState(0),[selected,setSelected]=useState(""),[claim,setClaim]=useState(""),[depth,setDepth]=useState(2),[pred,setPred]=useState(""),[scale,setScale]=useState(1);
 useEffect(()=>{fetch("/atlas/silki/r13/consultation.json").then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(setData).catch(e=>setErr(String(e)))},[]);
 const people=useMemo(()=>data?.P||[],[data]);const edges=useMemo(()=>data?.R||[],[data]);const docs=useMemo(()=>[...(data?.D||[])].sort((a,b)=>sortDoc(a[0],b[0])),[data]);
 const byId=useMemo(()=>new Map(people.map(p=>[p[0],p])),[people]);const byDoc=useMemo(()=>new Map(docs.map(d=>[d[0],d])),[docs]);const byTime=useMemo(()=>new Map((data?.H||[]).map(h=>[h[0],h])),[data]);
 const roles=useMemo(()=>Array.from(new Set(people.flatMap(p=>p[4].split(",").filter(Boolean)))).sort(),[people]);const preds=useMemo(()=>Array.from(new Set(edges.map(e=>e[2]))).sort(),[edges]);
 const relationOptions = preds.map(p => ({ value: p, label: relationLabel(p) })).sort((a,b)=>a.label.localeCompare(b.label,en?"en-GB":"es",{sensitivity:"base"}));
 const filtered=useMemo(()=>people.filter(p=>(!q||norm(p[1]+" "+p[0]).includes(norm(q)))&&(!role||p[4].split(",").includes(role))&&(!entry||p[2].split(",").includes(entry))&&(!kind||p[0].startsWith(kind))).sort((a,b)=>a[1].localeCompare(b[1])),[people,q,role,entry,kind]);
 const current=byId.get(selected);const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);
 const graph=useMemo(()=>{if(!selected)return{nodes:[] as string[],links:[] as R[],total:0};const pool=edges.filter(e=>(tab==="genealogy"?e[2]==="parentOf":!pred||e[2]===pred));const seen=new Set([selected]);let frontier=[selected];for(let i=0;i<depth;i++){const next:string[]=[];for(const e of pool){if(frontier.includes(e[3])&&!seen.has(e[4])){seen.add(e[4]);next.push(e[4])}if(frontier.includes(e[4])&&!seen.has(e[3])){seen.add(e[3]);next.push(e[3])}}frontier=next;}const nodes=Array.from(seen).slice(0,90);return{nodes,links:pool.filter(e=>nodes.includes(e[3])&&nodes.includes(e[4])),total:seen.size}},[selected,edges,pred,depth,tab]);
 const componentCount=useMemo(()=>{const adj=new Map<string,string[]>();for(const e of edges){adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set<string>();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop()!)||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id:string)=>{setSelected(id);setClaim("");};const reset=()=>{setQ("");setRole("");setEntry("");setKind("");setPage(0);};const name=(id:string)=>byId.get(id)?.[1]||id;
 const relationText=(e:R)=>name(e[3])+" · "+relationLabel(e[2])+" · "+name(e[4]);
 const cls="rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="border border-outline-variant/30 bg-white p-4 sm:p-5";
 const source=(id:string)=>{const d=byDoc.get(id);return d?d[0]+" · "+d[1]:id};
 const tabs=[["people",t("Personas y expedientes","People and dossiers")],["network",t("Redes","Networks")],["genealogy",t("Genealogías","Genealogies")],["timeline",t("Cronología","Chronology")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]];
 const levels=new Map<string,number>([[selected,0]]);if(tab==="genealogy"){for(let j=0;j<depth+1;j++){for(const e of graph.links){if(levels.has(e[3])&&!levels.has(e[4]))levels.set(e[4],levels.get(e[3])!+1);if(levels.has(e[4])&&!levels.has(e[3]))levels.set(e[3],levels.get(e[4])!-1)}}}
 const groups=new Map<number,string[]>();for(const id of graph.nodes){const l=levels.get(id)||0;groups.set(l,[...(groups.get(l)||[]),id])}
 const min=Math.min(0,...groups.keys()),max=Math.max(0,...groups.keys());const W=Math.max(900,tab==="genealogy"?Math.max(1,...Array.from(groups.values()).map(a=>a.length))*160:Math.min(1500,graph.nodes.length*35));const Ht=tab==="genealogy"?Math.max(480,(max-min+1)*145):Math.max(540,graph.nodes.length*12);
 const pos=(id:string)=>{if(tab==="genealogy"){const l=levels.get(id)||0,a=groups.get(l)||[id];return[(a.indexOf(id)+1)*W/(a.length+1),65+(l-min)*145]}if(id===selected)return[W/2,Ht/2];const i=graph.nodes.filter(x=>x!==selected).indexOf(id),n=Math.max(1,graph.nodes.length-1);const angle=2*Math.PI*i/n;return[W/2+Math.cos(angle)*(W/2-95),Ht/2+Math.sin(angle)*(Ht/2-55)]};
 const matches=filtered.slice(page*30,page*30+30);
 return <main className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 <header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Base de investigación · Cerdeña medieval","Research database · Medieval Sardinia")}</p><h1 className="mt-3 font-headline text-4xl font-bold text-primary">{t("Silki: atlas prosopográfico relacional","Silki: a relational prosopographic atlas")}</h1><p className="mt-2 text-xl italic">Condaghe di San Pietro di Silki</p><p className="mt-3 text-sm">Hervin Fernández Aceves · R13 · 2026</p><p className="mt-4 max-w-4xl">{t("Explore los expedientes, parentescos, relaciones y referencias documentales. La consulta pública incluye un índice de todos los expedientes y una selección de afirmaciones textuales positivas; no distribuye la base maestra, las transcripciones, las hipótesis alternativas ni el aparato de investigación.","Explore dossiers, kinship, relationships and documentary references. Public consultation includes an index of all dossiers and a selection of affirmative textual assertions; the master database, transcriptions, alternative hypotheses and research apparatus are not distributed.")}</p></header>
 {!data?<p className="my-8" role="status">{err?t("No se pudo cargar el atlas: ","Unable to load the atlas: ")+err:t("Cargando prosopografía…","Loading prosopography…")}</p>:<>
 <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[[people.length,t("Expedientes de trabajo","Working dossiers")],[docs.length,t("Entradas documentales","Documentary entries")],[edges.length,t("Relaciones consultables","Browsable relations")],[componentCount,t("Componentes con vínculos","Linked components")]].map(([n,l])=><div key={String(l)} className={panel}><strong className="font-headline text-3xl text-primary">{Number(n).toLocaleString(en?"en-GB":"es-MX")}</strong><p className="text-sm">{l}</p></div>)}</div>
 <p className="mb-4 text-xs text-on-surface-variant">{t("Expedientes no equivale a personas únicas. El corpus incluye colectivos y referencias contextuales; la red pública no representa todas las afirmaciones de R13.","Dossiers do not equal unique persons. The corpus includes collectives and contextual references; the public network does not represent all R13 assertions.")}</p>
 <nav className="mb-5 flex flex-wrap gap-2" aria-label={t("Herramientas","Tools")}>{tabs.map(([id,l])=><button key={id} type="button" onClick={()=>{setTab(id);setClaim("")}} aria-pressed={tab===id} className={btn+(tab===id?" !bg-primary !text-on-primary":"")}>{l}</button>)}</nav>
 <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]"><section className={panel}>
 {tab==="people"&&<><h2 className={title}>{t("Buscar personas y expedientes","Search people and dossiers")}</h2><div className="mt-4 grid gap-2 sm:grid-cols-2"><label className="text-sm">{t("Nombre o clave","Name or key")}<input className={cls+" mt-1 w-full"} value={q} onChange={e=>{setQ(e.target.value);setPage(0)}} placeholder="Maria, Susanna, SP-442.12"/></label><label className="text-sm">{t("Papel documentado","Documentary role")}<select className={cls+" mt-1 w-full"} value={role} onChange={e=>{setRole(e.target.value);setPage(0)}}><option value="">{t("Todos","All")}</option>{roles.map(x=><option key={x}>{x}</option>)}</select></label><label className="text-sm">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full"} value={entry} onChange={e=>{setEntry(e.target.value);setPage(0)}}><option value="">{t("Todas las entradas","All entries")}</option>{docs.map(d=><option key={d[0]} value={d[0]}>{d[0]} · {d[1]}</option>)}</select></label><label className="text-sm">{t("Serie de claves","Key series")}<select className={cls+" mt-1 w-full"} value={kind} onChange={e=>{setKind(e.target.value);setPage(0)}}><option value="">{t("Todas","All")}</option>{["SP-","SX-","SC-","R-","SK"].map(x=><option key={x} value={x}>{x}</option>)}</select></label></div><div className="my-4 flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{filtered.length} {t("resultados","results")}</span><button className={btn} onClick={reset}>{t("Restablecer","Reset")}</button></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b"><tr><th className="p-2">{t("Nombre o referencia","Name or reference")}</th><th className="p-2">{t("Clave","Key")}</th><th className="p-2">{t("Entradas","Entries")}</th><th className="p-2">{t("Posiciones","Positions")}</th></tr></thead><tbody>{matches.map(p=><tr key={p[0]} className={"border-b border-outline-variant/20 "+(selected===p[0]?"bg-primary/10":"")}><td className="p-2"><button className="text-left font-medium text-primary underline underline-offset-2" onClick={()=>choose(p[0])}>{p[1]}</button></td><td className="p-2 text-xs">{p[0]}</td><td className="p-2">{p[2]}</td><td className="p-2">{p[3]}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!page} onClick={()=>setPage(x=>x-1)}>←</button><span>{page+1} / {Math.max(1,Math.ceil(filtered.length/30))}</span><button className={btn} disabled={(page+1)*30>=filtered.length} onClick={()=>setPage(x=>x+1)}>→</button></div></>}
 {(tab==="network"||tab==="genealogy")&&<><h2 className={title}>{tab==="genealogy"?t("Genealogía por filiaciones","Genealogy by parentage"):t("Red relacional","Relational network")}</h2><label className="mt-4 block text-sm">{t("Expediente central","Central dossier")}<select className={cls+" mt-1 w-full"} value={selected} onChange={e=>choose(e.target.value)}><option value="">{t("Seleccione un expediente","Select a dossier")}</option>{people.map(p=><option key={p[0]} value={p[0]}>{p[1]} · {p[0]}</option>)}</select></label><div className="my-3 flex flex-wrap items-center gap-2"><label className="text-sm">{t("Grados","Degrees")} <select className={cls} value={depth} onChange={e=>setDepth(+e.target.value)}>{[1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label>{tab==="network"&&<label className="text-sm">{t("Tipo de relación","Relation type")} <select className={cls} value={pred} onChange={e=>setPred(e.target.value)}><option value="">{t("Todas las relaciones","All relations")}</option>{relationOptions.map(opt=><option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></label>}<button className={btn} onClick={()=>setScale(x=>Math.max(.6,x-.2))}>−</button><button className={btn} onClick={()=>setScale(x=>Math.min(2,x+.2))}>+</button><button className={btn} onClick={()=>setScale(1)}>{t("Ajustar","Fit")}</button></div>{selected?<><p className="text-sm">{graph.nodes.length} / {graph.total} {t("expedientes","dossiers")} · {graph.links.length} {t("vínculos","links")}</p><div className="mt-3 overflow-auto border border-outline-variant/40 bg-surface-container-lowest"><svg role="group" aria-label={t("Grafo interactivo","Interactive graph")} viewBox={"0 0 "+W+" "+Ht} style={{width:scale*100+"%",minWidth:600*scale}}><defs><marker id="silki-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#785d87"/></marker></defs>{graph.links.map(e=>{const [x,y]=pos(e[3]),[a,b]=pos(e[4]);return <g key={e[0]}><line x1={x} y1={y} x2={a} y2={b} stroke={claim===e[0]?"#9a7439":"#9987a5"} strokeWidth={claim===e[0]?4:2} strokeDasharray={unionPredicates.has(e[2])?"6 4":undefined}/><line x1={x} y1={y} x2={a} y2={b} stroke="transparent" strokeWidth={15} role="button" tabIndex={0} aria-label={relationText(e)} onClick={()=>setClaim(e[0])} onKeyDown={k=>{if(k.key==="Enter"||k.key===" ")setClaim(e[0])}}><title>{relationText(e)} · {source(e[1])}</title></line>{e[2]==="parentOf"&&<circle cx={x+(a-x)*.72} cy={y+(b-y)*.72} r={3} fill="#785d87"/>}</g>})}{graph.nodes.map(id=>{const [x,y]=pos(id);const n=name(id);return <g key={id} role="button" tabIndex={0} aria-label={n+" "+id} onClick={()=>choose(id)} onKeyDown={k=>{if(k.key==="Enter"||k.key===" ")choose(id)}} className="cursor-pointer"><rect x={x-68} y={y-21} width={136} height={42} rx={5} fill={id===selected?"#f1e4c5":"white"} stroke={id===selected?"#9a7439":"#785d87"} strokeWidth={id===selected?2.5:1.2}/><text x={x} y={y-3} textAnchor="middle" fontSize={11} fill="#37243f">{n.length>23?n.slice(0,21)+"…":n}</text><text x={x} y={y+13} textAnchor="middle" fontSize={9} fill="#625469">{id}</text><title>{n}</title></g>})}</svg></div><p className="mt-2 text-xs">{t("Punto en la línea: lado del descendiente. Trazo discontinuo: unión. Las líneas no significan convivencia ni contemporaneidad.","Dot on line: descendant side. Dashed line: union. Lines do not imply co-residence or contemporaneity.")}</p><details className="mt-4"><summary>{t("Tabla de relaciones visibles","Visible relations table")}</summary>{graph.links.map(e=><button key={e[0]} onClick={()=>setClaim(e[0])} className="block border-b py-2 text-left text-sm text-primary">{relationText(e)} · {e[1]}</button>)}</details></>:<p className="mt-4">{t("Seleccione una persona para explorar su entorno.","Select a dossier to explore its connections.")}</p>}</>}
 {tab==="timeline"&&<><h2 className={title}>{t("Trayectoria documental","Documentary trajectory")}</h2><p className="my-3 text-sm">{t("Orden de entradas, no cronología de actos. No se inventan fechas para documentos sin datación.","Entry order, not chronology of acts. No dates are invented for undated documents.")}</p>{current?<div>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="border-l-2 border-primary/40 pl-4 py-3"><strong>{source(id)}</strong><p className="text-sm">{byTime.get(id)?.[2]||t("Sin año establecido","No established year")} · {byTime.get(id)?.[1]}</p><button className="text-sm text-primary underline" onClick={()=>{setEntry(id);setTab("people");setPage(0)}}>{t("Consultar expedientes de la entrada","Browse entry dossiers")}</button></div>)}</div>:<p>{t("Seleccione un expediente en el catálogo de personas.","Select a dossier in the people catalogue.")}</p>}</>}
 {tab==="documents"&&<><h2 className={title}>{t("Referencias documentales","Documentary references")}</h2><div className="mt-4 max-h-[650px] overflow-auto"><table className="w-full text-left text-sm"><tbody>{docs.map(d=><tr key={d[0]} className="border-b"><td className="p-2"><button className="text-primary underline" onClick={()=>{reset();setEntry(d[0]);setTab("people")}}>{d[0]}</button></td><td className="p-2">{d[1]}</td><td className="p-2">{d[2]}</td></tr>)}</tbody></table></div></>}
 {tab==="stats"&&<><h2 className={title}>{t("Afirmaciones relacionales por tipo","Relational assertions by type")}</h2><p className="mt-3 text-sm text-on-surface-variant">{t("Recuento de afirmaciones textuales positivas, no de vínculos únicos ni de personas. Se conservan los términos sardos cuando su equivalencia moderna no es inequívoca; las uniones no implican necesariamente matrimonio.","Count of affirmative textual assertions, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}</p>{preds.map(p=>[p,edges.filter(e=>e[2]===p).length] as const).sort((a,b)=>b[1]-a[1]).map(([p,n])=><div key={p} className="mt-4"><div className="flex items-baseline justify-between gap-4 text-sm"><span>{relationLabel(p)}</span><span className="shrink-0 tabular-nums font-medium">{n}</span></div><div className="mt-1 h-3 bg-primary/10"><div className="h-full bg-primary" style={{width:n/Math.max(1,edges.length)*100+"%"}}/></div></div>)}</>}
 </section><aside className={panel}><h2 className={title}>{t("Ficha prosopográfica","Prosopographic dossier")}</h2>{current?<><p className="mt-3 font-headline text-xl text-primary">{current[1]}</p><p className="text-xs">{current[0]} · {current[3]} {t("posiciones","positions")}</p><p className="my-3 text-sm">{current[4]}</p><div className="flex flex-wrap gap-2">{[["network",t("Red","Network")],["genealogy",t("Genealogía","Genealogy")],["timeline",t("Trayectoria","Trajectory")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);setPred("")}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").map(id=><p key={id} className="mt-2 text-sm">{source(id)}</p>)}<h3 className="mt-5 font-bold">{t("Relaciones consultables","Browsable relations")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{relationText(e)} · {source(e[1])}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("Sin vínculo en la selección pública. No implica aislamiento histórico.","No link in the public selection. This does not imply historical isolation.")}</p>}</>:<p className="mt-3 text-sm">{t("Seleccione un resultado para consultar su ficha, red, genealogía o trayectoria.","Select a result to inspect its dossier, network, genealogy or trajectory.")}</p>}{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="text-xs">{e[0]}</p><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{e[5]==="Textual reading"?t("Lectura textual","Textual reading"):t("Clasificación no reconocida","Unrecognised classification")} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[2]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}</aside></div></>}
 <section className="mt-8 grid gap-4 md:grid-cols-2"><article className={panel}><h2 className={title}>{t("Método y acceso","Method and access")}</h2><p className="mt-3 text-sm">{t("R13 conserva 3.193 expedientes, 4.078 posiciones y 1.149 afirmaciones binarias. La consulta web emplea una proyección de campos seleccionados y 783 afirmaciones positivas clasificadas como lecturas textuales. Las alternativas, alegaciones y demás lecturas no se publican aquí. Los campos consultables son recuperables técnicamente por tratarse de una web estática.","R13 preserves 3,193 dossiers, 4,078 positions and 1,149 binary assertions. This website uses selected fields and 783 affirmative assertions classified as textual readings. Alternatives, allegations and other readings are not published here. Browsable fields are technically retrievable because this is a static site.")}</p></article><article className={panel}><h2 className={title}>{t("Citación y procedencia","Citation and provenance")}</h2><p className="mt-3 text-sm">Fernández Aceves, Hervin (2026). <em>Silki: atlas prosopográfico relacional.</em> R13. México Medieval.</p><p className="mt-3 text-sm">{t("Edición de referencia:","Source edition:")} <a className="text-primary underline" href="https://doi.org/10.1163/9789004750951_004">Vernacular Documents of Medieval Sardinia</a>. {t("DOI del atlas pendiente de asignación.","Atlas DOI not yet assigned.")}</p></article></section></main>
}
