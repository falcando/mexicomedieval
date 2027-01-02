"use client";
import {useMemo,useEffect,useState} from "react";
import {defaultWeight,integralWeightLabel,weightLevels,weightInfo} from "./ponderacion";
import Link from "next/link";
import NetworkExplorer,{counts19,social} from "./network-explorer";
export default function AtlasView({model,slots}){
 const [explore,setExplore]=useState(true)
 useEffect(()=>{if(model.tab==="stats")setExplore(false)},[model.tab])
 const {edges,multipleCount,cases,section,scoped44,layers,historyCount,families,familyLabel,byId,activeNetwork,occ,catalog,matchesEntry,freq,pairKey,aff,groups44,layer,proof,sectionEdges,weights,directWeight,evidenceGrade,effect,gene,networkFamily,meta,kinshipStep,tab,scope,netEntry,data,strictMode,branch,collateral,query,norm,name,searchAlias,en,focusId,depth,projection,historical,weightMode,t,search,choose,cls,setClaim,err,people,docs,directTotal,componentCount,panel,setTab,lastMode,setTimeOnlySelected,setTimeGroup,setTimeQuery,setTimeEntry,setTimePage,btn,documentGroup,chooseSection,manuscriptSections,sectionEntries,unitFilter,unitLabel,manuscriptUnits,title,modes,setScale,setDirectWeight,setGrade,setEffect,setNetworkFamily,directCategories,setLayer,affiliationTypes,setBranch,setFreq,proofFilter,setProof,setWeightMode,setIncidence,setDocProjection,setNetEntry,source,setDepth,registerTitle,registerValue,changeRegister,phases,dating,setDating,temporalGroups,setStrictMode,example,clearNet,reset,selected,scale,descendantsOf,claim,describe,materialLabel,chronLabel,shownDoc,setDoc44,docList,docMembers,open44,total44,links36,entries36,chosen36,setEventEntry,layerLabel,reconciliation,proofName,q,setQ,setPage,searchHint,kind,setKind,setStatus,setVia,setPersonProof,setFamily,setTerm,setRole,categories,groupTitle,entry,setEntry,via,family,role,options,roleLabel,personProof,terms,term,referent,setReferent,referentOptions,status,modalityOptions,filtered,matches,page,setUnitFilter,sectionLabel,current,corpusName,sortDoc,renderFact,showTime}=model;
 const totals19=useMemo(()=>counts19(edges),[edges])
 const isSide=r=>meta.sub[r.edge?.[0]]==="collateral"||collateral(r)
 const [domainKey,subKey=""]=networkFamily.split(":")
 const subOptions=!domainKey?[]:Object.entries(meta.labels).filter(([key])=>edges.some(e=>meta.rows[e[0]]?.[4]===domainKey&&meta.sub[e[0]]===key)).map(([key,label])=>[key,label[en?1:0]])
 const integral=!aff&&!occ&&directWeight===defaultWeight;
 const networkRows=useMemo(()=>{
  const rows=[];
  const add=(a,b,e,hub="",step=0,edge,kind,proof,ref)=>{
   if(a!==b&&social(a)&&social(b)&&byId.has(a)&&byId.has(b))rows.push({a,b,e,hub,step,edge,kind,proof,ref});
  };
  if(!activeNetwork)return rows;
  if(occ){
   for(const [e,ids] of Object.entries(catalog?.documentary||{})){
    if(!matchesEntry(e))continue;
    const unique=[...new Set(ids)];
    unique.forEach((a,i)=>unique.slice(i+1).forEach(b=>add(a,b,e,"§"+e)));
   }
   if(freq>1){
    const counts=new Map();
    for(const {a,b} of rows){const k=pairKey(a,b);counts.set(k,(counts.get(k)||0)+1)}
    return rows.filter(({a,b})=>counts.get(pairKey(a,b))>=freq);
   }
  }else if(aff){
   for(const [i,[e,k,ids,v,pairs,num]] of groups44.entries()){
    if(!matchesEntry(e)||(layer&&!k.split("+").includes(layer))||(proof&&v!==proof))continue;
    for(const [x,y] of pairs)add(ids[x],ids[y],e,"§"+e+" · "+num,0,undefined,k,v,catalog?.groupRefs[i]);
   }
  }else { for(const edge of sectionEdges){
   if(!weights.accepts(edge,defaultWeight,evidenceGrade,effect))continue;
   const [,e,k]=edge,a=weights.node(edge[3]),b=weights.node(edge[4]);
   if(!matchesEntry(e))continue;
   if(!gene&&domainKey&&meta.rows[edge[0]]?.[4]!==domainKey)continue;
   if(!gene&&subKey&&meta.sub[edge[0]]!==subKey)continue;
   if(gene&&meta.rows[edge[0]]?.[4]!=="kin")continue;
   if(!gene){add(a,b,e,"",0,edge);continue}

   const step=Object.prototype.hasOwnProperty.call(meta.steps||{},edge[0])?meta.steps[edge[0]]:kinshipStep(k);
   if(step!=null)add(step<0?b:a,step<0?a:b,e,"",Math.abs(step),edge);
  }
  }
  return rows;
 },[weights,evidenceGrade,effect,tab,scope,netEntry,byId,catalog,groups44,layer,proof,freq,sectionEdges,networkFamily,data]);
 const eligiblePool=useMemo(()=>strictMode&&!aff&&!occ?networkRows.filter(({edge})=>{
   const row=edge&&meta.rows[edge[0]];
   return (meta.strict?.[edge?.[0]]??true)&&row?.[0]==="E"&&!["alegación","negado","eventual","cancelado","anulacion","revocado"].includes(row[5])
 }):networkRows,[strictMode,aff,occ,networkRows,meta]);
 const pool=useMemo(()=>!aff&&!occ&&directWeight==="event"?eligiblePool.filter(({edge})=>edge&&weights.accepts(edge,"event","","")):eligiblePool,[aff,occ,directWeight,eligiblePool,weights]);
 const adj=useMemo(()=>{
  const index=new Map();
  function indexRow(id,row){if(!index.has(id))index.set(id,[]);index.get(id).push(row)}
  for(const r of pool){
   if(gene&&branch&&(branch==="side")!==isSide(r))continue;
   if(!gene||branch!=="up")indexRow(r.a,r);
   if(!gene||branch!=="down")indexRow(r.b,r);
  }
  return index;
 },[pool,gene,branch]);
 const candidates=useMemo(()=>[...adj.keys()].filter(a=>!query||norm(name(a)+" "+a+" "+searchAlias(a)).includes(norm(query))).sort((a,b)=>name(a).localeCompare(name(b),en?"en":"es")||a.localeCompare(b)),[adj,query,en,data]);
 const levels=new Map(),hops=new Map();
 if(adj.has(focusId)){levels.set(focusId,0);hops.set(focusId,0)}
 for(const [a,n] of hops){
  if(n>=depth)continue;
  for(const r of adj.get(a)||[]){
   const b=r.a===a?r.b:r.a;
   if(!hops.has(b)){hops.set(b,n+1);levels.set(b,levels.get(a)+(r.a===a?r.step:-r.step))}
  }
 }
 const visible=new Set([...hops.keys()].slice(0,90)),bip=(aff||occ)&&!projection;
 const links=pool.filter(r=>visible.has(r.a)&&visible.has(r.b)&&(!gene||!branch||(branch==="side")===isSide(r)));
 const hubs=[...new Set(links.map(r=>r.hub))].filter(Boolean);
 const segments=new Map();
 const segment=(a,b,r)=>{
  const key=pairKey(a,b);
  if(!segments.has(key))segments.set(key,{a,b,items:[]});
  segments.get(key).items.push(r);
 };
 for(const r of links){if(bip){segment(r.a,r.hub,r);segment(r.b,r.hub,r)}else segment(r.a,r.b,r)}
 const bands=new Map();
 for(const id of [...visible,...(bip?hubs:[])]){
  const band=gene?levels.get(id):bip?(id===focusId?0:visible.has(id)?2:1):hops.get(id);
  bands.set(band,[...(bands.get(band)||[]),id]);
 }
 const order=[...bands.keys()].sort((a,b)=>a-b);
 const longest=Math.max(1,...[...bands.values()].map(g=>g.length));
 const projected=aff&&!bip;
 const eventCount=projected?new Set(links.map(r=>historical(r.ref,weightMode))).size:0;
 const ring=[...visible],half=Math.ceil(ring.length/2);
 const W=projected?Math.max(630,460+half*34):gene?Math.max(620,longest*188):Math.max(590,order.length*215);
 const Ht=projected?Math.max(340,half*62+52):gene?Math.max(220,order.length*105):Math.max(255,longest*57);
 const point=(id)=>{
  if(projected){
   const index=ring.indexOf(id),left=index<half,count=left?half:ring.length-half;
   const rank=left?(index+Math.floor(count/2))%count:index-half;
   const dy=(2*rank+1)/count-1;
   return {x:W/2+(left?-1:1)*(W/2-160)*Math.sqrt(1-dy*dy),y:Ht/2+dy*(Ht/2-10)};
  }
  const i=order.findIndex(k=>bands.get(k).includes(id)),row=bands.get(order[i]);
  const j=row.indexOf(id),f=(j+.5)/row.length,g=(i+.5)/order.length;
  return {x:W*(gene?f:g),y:Ht*(gene?g:f)};
 };
 const labelNode=(id)=>visible.has(id)?name(id):aff?id.replace(" · ",t(" · episodio "," · episode ")):id;
 const pick=(id)=>{search("");choose(id)};
 const selectNet=(key,label,value,update,opts,all=t("Todas","All"))=><label className="min-w-0 text-sm">{label}<select data-net={key} className={cls+" mt-1 w-full min-w-0"} value={value} onChange={e=>{update(e.target.value);setClaim("")}}>{all&&<option value="">{all}</option>}{opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>;
 const lineWidth=(n)=>1.5+2.1*Math.log2(Math.max(n,1));
 const unitOfWeight=occ?t("entradas compartidas","shared entries"):aff?(weightMode==="document"?t("episodios documentales","documentary episodes"):t("acontecimientos compartidos","shared events")):integral?integralWeightLabel[en?1:0]:weights.unit(directWeight);
 const weightOf=(items)=>aff||occ?new Set(items.map(r=>projected?historical(r.ref,weightMode):r.hub)).size:integral?null:weights.count(items,directWeight);
 const inBranch=r=>!gene||!branch||(branch==="side")===isSide(r);
 const allScopedRows=eligiblePool.filter(inBranch);
 // All six measures use the same admissible evidence, even when event weighting hides a pair.
 // Do not calculate a seventh measure or add the six totals.
 const selectedDirectRows=!aff&&!occ&&segments.has(claim)?allScopedRows.filter(r=>pairKey(r.a,r.b)===claim):null;
 const unlinkedEventRows=items=>items.filter(({edge})=>edge&&!meta.rows[edge[0]]?.[3]);
 const measures=(items,scopeName)=><div className="my-2 grid gap-3 sm:grid-cols-3" data-integral-measures="" aria-label={scopeName}>
  {weightLevels.map(([es,eng,keys])=><div key={es} className="min-w-0 rounded border border-outline-variant/40 p-3"><h4 className="font-semibold text-primary text-xs mb-2">{en?eng:es}</h4><dl className="space-y-2">{keys.map(k=><div key={k} className="flex flex-wrap items-baseline justify-between gap-x-2" data-measure={k}><dt className="text-sm">{weights.unit(k)}</dt><dd className="font-bold tabular-nums" data-measure-value="">{weights.count(items,k)}</dd></div>)}</dl></div>)}
  {unlinkedEventRows(items).length>0&&<p className="sm:col-span-3 text-xs">{weights.count(unlinkedEventRows(items),"source")} {t("afirmaciones sin acontecimiento identificado; no cuentan como eventos. Esto no demuestra que ningún acontecimiento ocurriera.","assertions have no identified event and do not count as events. This does not establish that no event occurred.")}</p>}
 </div>;
 const selectedEvidence=selectedDirectRows||(segments.get(claim)?.items||links.filter(r=>r.hub===claim));
 const tabs=[["people",t("Personas y expedientes","People and dossiers")],["network",t("Redes","Networks")],["timeline",t("Cronología y composición","Chronology and composition")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")],["method",t("Metodología","Methodology")],["sources",t("Fuentes y datos","Sources and data")]];
 const [copied,setCopied]=useState(false)
 const inventory=new Map()
 if(tab==="stats") for(const p of people) for(const [,e,k,,m,id] of p[4]){
 if(!sectionEntries.has(e)||!id||!m||m==="derived"||k.startsWith("i:"))continue
 if(!inventory.has(m))inventory.set(m,new Set())
 inventory.get(m).add(id)
 }
 useEffect(()=>{setCopied(false)
 const el=document.querySelector("main[data-atlas] nav")
 if(el&&el.getBoundingClientRect().top<0)el.scrollIntoView({block:"start",behavior:"instant"})
 },[tab,en])
 const jump=()=>requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"}))
 const timelineScope=tab==="timeline"&&<> <div className="mt-6 border-t border-outline-variant/30 pt-4"><h3 className="font-headline text-xl font-bold text-primary">{unitFilter?unitLabel(manuscriptUnits.find(u=>u.id===unitFilter),en):section?manuscriptSections.find(s=>s[0]===section)?.[en?2:1]:t("Todas las entradas","All entries")}</h3><p className="my-3 text-sm leading-6">{(model.documentarySeries?t("Los totales corresponden a la serie documental. Los filtros inferiores acotan la línea de tiempo.","Totals refer to the documentary series. The filters below narrow the timeline."):t("Los totales y los accesos siguientes corresponden a la sección del manuscrito o a la unidad manuscrita. Los filtros de la tabla inferior se aplican solo a esa tabla.","The totals and links below refer to the manuscript section or manuscript unit. The filters beneath them apply only to the table."))}</p><p className="mt-2 text-sm">{sectionEntries.size} {t("entradas del grupo o unidad","entries in the group or unit")} · {people.filter(p=>p[2].split(",").some(id=>sectionEntries.has(id))).length} {t("expedientes vinculados a entradas","dossiers linked to entries")} · {sectionEdges.length} {t("afirmaciones directas en red","direct assertions in networks")}</p><div className="mt-3 flex flex-wrap gap-2">{[["people",t("Expedientes","Dossiers")],["network",t("Redes","Networks")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]].map(([id,l])=><button key={id} className={btn} onClick={()=>{reset();clearNet();setTab(id);setNetworkFamily("")}}>{l}</button>)}</div></div></>
 const shortcuts=tab==="timeline"&&<div className="my-4 flex flex-wrap items-center gap-2"><strong>{t("Explorar casos","Explore cases")}</strong>{cases.map(id=><button key={id} className={btn} onClick={()=>{chooseSection("");setTimeEntry(id);setTimeQuery("§"+id);jump()}}>§{id}</button>)}</div>
 const copy=<button className={btn+" mt-3"} data-copy="" onClick={async()=>{const el=document.getElementById("atlas-citation");try{await navigator.clipboard.writeText(el.innerText);setCopied(true)}catch{const r=document.createRange();r.selectNodeContents(el);window.getSelection().removeAllRanges();window.getSelection().addRange(r)}}}>{copied?t("Referencia copiada","Citation copied"):t("Copiar referencia","Copy citation")}</button>
 const guideLinks=<div className="my-4 flex flex-wrap gap-2">{tabs.filter(([k])=>k===(tab==="method"?"sources":"method")).map(([k,l])=><button className={btn} key={k} onClick={()=>setTab(k)}>{l}</button>)}</div>
 return <main data-atlas="common-v1" data-edition={model.release||"16.1"} data-view={tab} className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <style>{`
 main[data-atlas] [data-atlas-controls] :is(input:not([type=checkbox]),select){width:100%;min-width:0;height:44px}
 main[data-atlas] [data-atlas-controls] label{min-width:0}
 main[data-atlas] [data-atlas-controls] select{text-overflow:ellipsis}
 main[data-atlas] :is(aside,section,nav){scroll-margin-top:96px}

 @media(max-width:1100px){
 body:has(main[data-atlas]) nav.sticky>div>div:has(>details){display:flex}
 body:has(main[data-atlas]) nav.sticky>div>div:not(:has(>details)){display:none}
 body:has(main[data-atlas]) nav.sticky details>div{max-height:calc(100dvh - 85px);overflow:auto}
 body:has(main[data-atlas]) nav.sticky details :is(button,a){min-height:44px;min-width:44px}
 }
 @media(max-width:480px){
 body:has(main[data-atlas]) nav.sticky>div>a{font-size:18px;letter-spacing:0}
 body:has(main[data-atlas]) nav.sticky>div{padding-inline:8px}
 }
 @media(max-width:1024px),(pointer:coarse){
 main[data-atlas]{overflow-wrap:anywhere}
 main[data-atlas] :is(button,summary,select,input:not([type=checkbox])){min-height:44px;max-width:100%;touch-action:manipulation}
 main[data-atlas] button{min-width:44px;white-space:normal}
 main[data-atlas] :is(select,input:not([type=checkbox])){font-size:16px;text-overflow:ellipsis}
 main[data-atlas] label{min-width:0;max-width:100%}
 main[data-atlas] input[type=checkbox]{min-width:22px;height:22px}
 main[data-atlas] table{overflow-wrap:normal}
 main[data-atlas] td{overflow-wrap:break-word}
 main[data-atlas] :is(.overflow-auto,.overflow-x-auto){overscroll-behavior-x:contain}
 main[data-atlas] [data-net=graph]{touch-action:pan-x pan-y pinch-zoom}
 main[data-atlas] [data-net=graph] [data-node=actor] circle{stroke-width:3}
 main[data-atlas] nav button{flex:1 1 135px}
 }
 `}</style>
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 {slots.header()}
 {!data?<p className="my-8" role="status">{err?t("No se pudo cargar el atlas. Vuelva a cargar la página.","Unable to load the atlas. Please reload the page."):t("Cargando prosopografía…","Loading prosopography…")}</p>:<>
 <p className="mt-5 text-sm font-semibold">{t("Conjunto del atlas · cifras sin filtros","Entire atlas · unfiltered totals")}</p><div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[[people.length,t("Expedientes y referencias","Dossiers and references")],[docs.length,t("Entradas","Entries")],[totals19[0],t("Afirmaciones directas en red","Direct assertions in networks")],[totals19[1],t("Componentes de la red directa","Direct network components")]].map(([n,l])=><div key={String(l)} className={panel}><strong className="font-headline text-3xl text-primary">{Number(n).toLocaleString(en?"en-GB":"es-MX")}</strong><p className="text-sm">{l}</p></div>)}</div>

 {slots.summary()}
 <details className="mb-4 text-sm"><summary className="cursor-pointer font-semibold text-primary">{(model.documentarySeries?t("Cómo se cuentan los vínculos · ","How ties are counted · ")+(model.release||"R1.14"):t("Cómo se cuentan los vínculos · v16.1","How ties are counted · v16.1"))}</summary>
 <p className="my-2">{t("La vista integral muestra seis medidas por separado. Una entrada puede contener varias afirmaciones. Las versiones paralelas pueden documentar un mismo vínculo. La multiplexidad cuenta categorías diferentes por pareja. Las subcategorías de parentesco no suman otra categoría.","The integrated view shows six separate measures. An entry may contain several assertions. Parallel accounts may document the same tie. Multiplexity counts distinct categories per pair. Kinship subcategories do not add another category.")}</p>
 <p>{t("La red amplia incluye interpretaciones calificadas. La red estricta se limita a afirmaciones expresas y excluye alegaciones, negaciones, condiciones futuras, cancelaciones y revocaciones. La inclusión de un testimonio no certifica su eficacia histórica.","The broader graph includes qualified interpretations. The strict graph uses explicit assertions and excludes claims, denials, future conditions, cancellations and revocations. Including a statement does not establish its historical effect.")}</p>
 </details>
 <nav style={{scrollMarginTop:115}} className="mb-5 flex flex-wrap gap-2" aria-label={t("Herramientas","Tools")}>{tabs.map(([id,l])=><button key={id} data-atlas-tab={id} type="button" onClick={()=>{if(id==="network")setExplore(true);setTab(id);if(id!=="method"&&id!=="sources")setClaim("");if(id==="timeline"){setTimeOnlySelected(false);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}} aria-pressed={(id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)} className={btn+((id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)?" !bg-primary !text-on-primary":"")}>{l}</button>)}</nav>
 {tab==="method"||tab==="sources"?slots.editorial(copy,guideLinks):<>
 {slots.instructions()}
 <div className="mb-5 flex flex-wrap items-center gap-3"><label className="min-w-0 max-w-full text-sm font-medium">{(model.documentarySeries?t("Serie documental","Documentary series"):t("Sección del manuscrito","Manuscript section"))} <select className={cls+" w-full sm:w-80"} value={documentGroup} onChange={e=>chooseSection(e.target.value)}><option value="">{t("Todas las secciones","All sections")}</option>{manuscriptSections.map(s=><option key={s[0]} value={s[0]}>{s[en?2:1]} · {s[3]}</option>)}</select></label><span className="text-xs text-on-surface-variant">{sectionEntries.size} {t("entradas en el ámbito seleccionado","entries in the selected scope")}</span>
 {unitFilter&&<button type="button" className={btn} data-unit-scope="" onClick={()=>chooseSection("")}>{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter),en)} · {t("Quitar filtro documental","Clear documentary filter")}</button>}</div>
 {tab==="network"&&explore?<NetworkExplorer model={model} advanced={()=>setExplore(false)}/>:<div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]"><section className={panel}>
 {activeNetwork&&!occ&&<button className={btn} onClick={()=>{setExplore(true);setTab("network")}}>{t("Volver al explorador de redes","Back to network explorer")}</button>}
 {activeNetwork&&<>
 <h2 className={title}>{occ?modes[3][1]:t("Redes","Networks")}</h2>
 {occ&&<button className={btn+" mt-3"} onClick={()=>setTab("documents")}>{t("Volver a documentos","Back to documents")}</button>}
 <div data-atlas-controls="" className="my-4 grid gap-3 sm:grid-cols-2">
 {!occ&&selectNet("mode",t("Tipo de relación","Relationship type"),gene?"network":tab,k=>{setTab(k);search("");setScale(1)},modes.slice(0,2),"")}
 {!aff&&!occ&&<>
 <label className="min-w-0 text-sm">{t("Medición y ponderación de los vínculos","Measurement and weighting of ties")}<select data-net="directWeight" aria-describedby="weight-explanation" className={cls+" mt-1 w-full min-w-0"} value={directWeight} onChange={e=>setDirectWeight(e.target.value)}><option value={defaultWeight}>{integralWeightLabel[en?1:0]}</option>{weightLevels.map(([es,eng,keys])=><optgroup key={es} label={en?eng:es}>{keys.map(k=><option key={k} value={k}>{weights.unit(k)}</option>)}</optgroup>)}</select></label>
 {selectNet("grade",t("Fundamento de la afirmación","Evidential basis"),evidenceGrade,setGrade,weights.grades)}
 {selectNet("effect",t("Eficacia jurídica documentada","Documented legal effect"),effect,setEffect,weights.effects)}
 </>}
 {(gene||tab==="network")&&selectNet("category",t("Categoría de relación directa","Direct relationship category"),gene?"kin":domainKey,v=>{setNetworkFamily(v);if(gene&&v!=="kin")setTab("network")},directCategories)}
 {tab==="network"&&subOptions.length>0&&selectNet("subcategory",t("Subcategoría de la relación","Relationship subcategory"),subKey,k=>setNetworkFamily(k?domainKey+":"+k:domainKey),subOptions)}
 {(gene||(tab==="network"&&domainKey==="kin"))&&selectNet("kinView",t("Vista de parentesco","Kinship view"),tab,v=>{setNetworkFamily("kin");setTab(v);setScale(1)},[["network",t("Red de parentesco","Kinship network")],["genealogy",t("Genealogía por generaciones","Genealogy by generation")]],"")}
 {aff&&selectNet("type",t("Tipo de afiliación","Affiliation type"),layer,setLayer,affiliationTypes,t("Todos","All"))}
 {gene&&selectNet("branch",t("Rama genealógica","Genealogical branch"),branch,setBranch,[["up",t("Ascendientes","Ancestors")],["down",t("Descendientes","Descendants")],["side",t("Colaterales explícitos","Explicit collateral kin")]])}
 {occ&&selectNet("frequency",t("Entradas compartidas como mínimo","Minimum shared entries"),String(freq),s=>setFreq(+s),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {aff&&proofFilter(proof,setProof)}
 {projected&&selectNet("weight",t("Cómo contar los vínculos","How to count ties"),weightMode,setWeightMode,[["history",t("Acontecimientos · coincidencias altas y probables","Events · high-confidence and probable matches")],["strict",t("Acontecimientos · solo coincidencias de alta confianza","Events · high-confidence matches only")],["document",t("Episodios documentales · cada registro por separado","Documentary episodes · count each record separately")]],"")}
 {(aff||occ)&&selectNet("view",t("Visualización","View"),projection?"pairs":"two",v=>aff?setIncidence(v==="two"):setDocProjection(v==="pairs"),aff?[["pairs",t("Red no dirigida entre actantes","Undirected actor network")],["two",t("Vista bipartita · actantes y episodios","Bipartite view · actors and episodes")]]:[["two",t("Actantes y entradas","Actors and entries")],["pairs",t("Proyección entre actantes","Actor projection")]],"")}
 <label className="text-sm min-w-0">{t("Buscar actante","Find an actor")}<input data-net="find" className={cls+" mt-1 w-full"} value={query} onChange={e=>search(e.target.value)}/></label>
 {selectNet("actor",t("Actante central","Focal actor")+" ("+candidates.length+")",focusId,pick,(focusId&&!candidates.includes(focusId)?[focusId,...candidates]:candidates).map(a=>[a,name(a)+(name(a).endsWith("§"+byId.get(a)?.[2])?"":" · §"+byId.get(a)?.[2])]),t("Seleccionar expediente","Select dossier"))}
 {selectNet("entry",t("Entrada","Entry"),netEntry,setNetEntry,docs.filter(d=>scope.has(d[0])).map(d=>[d[0],source(d[0])]))}
 {selectNet("depth",gene?t("Pasos de parentesco","Kinship steps"):t("Grados de separación","Degrees of separation"),String(depth),v=>setDepth(+v),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {selectNet("register",registerTitle,registerValue,changeRegister,phases,t("Todos","All"))}
 {selectNet("time",t("Evidencia cronológica del acto o registro","Chronological evidence for act or record"),dating,v=>{setDating(v);setNetEntry("")},temporalGroups.map(g=>[g[0],g[en?2:1]]))}
 {!occ&&!aff&&<><label className="text-sm self-end flex items-center gap-2 py-2 min-h-11"><input type="checkbox" data-net="strict" checked={strictMode} onChange={e=>{setClaim("");setStrictMode(e.target.checked)}}/> {t("Solo red estricta","Strict network only")}</label>
<div className="sm:col-span-2 text-sm leading-6 border-l-2 border-primary pl-3" data-weight-help="">
{strictMode&&<p>{t("La red estricta conserva las formulaciones expresas y excluye alegaciones, negaciones, previsiones, cancelaciones, anulaciones y revocaciones. Una petición sigue siendo una petición.","The strict network retains explicit assertions and excludes allegations, denials, contingencies, cancellations, annulments and revocations. A request remains a request.")}</p>}
<p id="weight-explanation" aria-live="polite" aria-atomic="true">{integral?<><strong>{integralWeightLabel[en?1:0]}</strong> · {t("Explore todos los vínculos admisibles de la selección. Las líneas tienen grosor uniforme; consulte por separado las seis medidas o seleccione una para ponderar el grafo.","Explore all eligible ties in the selection. Lines have uniform width; inspect the six measures separately or choose one to weight the graph.")}</>:<><span className="block text-xs font-semibold text-primary">{weightLevels.find(g=>g[2].includes(directWeight))?.[en?1:0]} · {weights.unit(directWeight)}</span><strong>{weightInfo[directWeight][1][en?1:0]}</strong> {weightInfo[directWeight][2][en?1:0]} {t("El grosor de la línea no mide la intensidad social.","Line width does not measure social intensity.")}</>}</p>
<details><summary className="cursor-pointer text-primary underline">{example[0]}</summary>
<p>{example[1]}</p>
<button type="button" data-example="pair" className={btn} onClick={()=>{clearNet();reset();chooseSection("");choose(example[2]);setTab("network")}}>{t("Ver ejemplo sin filtros","View unfiltered example")}</button></details></div></>}
 </div>
 <button className={btn} onClick={()=>{clearNet();chooseSection("");setStrictMode(false)}}>{t("Quitar filtros","Clear filters")}</button>
 
 <p className="my-3 text-sm">{occ?t("Coincidir en una entrada no demuestra contacto ni copresencia. Cada par cuenta una vez por entrada.","Sharing an entry does not establish contact or co-presence. Each pair counts once per entry."):aff&&projection?(weightMode==="document"?t("Cada episodio documental cuenta una vez por pareja, aunque el acto se repita en otra entrada.","Each documentary episode counts once per pair, even if another entry repeats the act."):t("El grosor cuenta acontecimientos compartidos. Las versiones paralelas del mismo acto cuentan una vez según el criterio elegido. Seleccione una línea para comparar las fuentes. La afiliación por sí sola no demuestra copresencia física.","Line width counts shared events. Parallel accounts of the same act count once under the selected criterion. Select a line to compare sources. Affiliation alone does not establish physical co-presence.")):aff?t("Cada línea conecta a un actante con un episodio. Al proyectar la red se conservan solo las parejas respaldadas por sus papeles. La copresencia se evalúa por separado.","Each line connects an actor to an episode. The projection retains only pairs supported by their roles. Co-presence is assessed separately."):gene?t("Esta vista ordena por generación las filiaciones, los vínculos entre abuelos y nietos, entre hermanos y entre tíos y sobrinos que se pueden situar. Para consultar la afinidad o los grados inciertos, vuelva a la red de parentesco.","This view arranges identifiable parent–child, grandparent–grandchild, sibling and aunt or uncle relationships by generation. Return to the kinship network for affinity or uncertain degrees of kinship."):t("Seleccione un vínculo para consultar su dirección, formulación y fuente.","Select a tie to see its direction, wording and source.")}</p>
 {!aff&&!occ&&<div className="mb-3 rounded border border-outline-variant/40 p-3 text-sm" data-net="direct-count" aria-live="polite">
 <strong>{integral?t("Medidas del ámbito filtrado","Measures of the filtered scope"):weights.unit(directWeight)+" · "+weightOf(pool.filter(inBranch))}</strong>
 <p>{t("Total de unidades distintas del ámbito filtrado antes de centrar la red. Pulse una línea para ver sus testimonios.","Distinct units in the filtered scope before centring the network. Select a line to inspect its evidence.")}</p>
 {integral&&measures(allScopedRows,t("Medidas del ámbito filtrado","Measures of the filtered scope"))}
 {directWeight==="family"&&<p>{t("Las entradas sin paralelo conocido cuentan provisionalmente por separado. La independencia no está demostrada.","Entries without a known parallel count separately on a provisional basis. Independence is not established.")}</p>}
 {directWeight==="event"&&<p>{t("Se muestran solo los vínculos con episodio identificado. La genealogía puede quedar vacía.","Only ties with an identified episode are shown. The genealogy may be empty.")}</p>}
 </div>}
 {focusId&&<h3 className="text-lg font-bold text-primary">{name(focusId)}</h3>}
 {!visible.size?<p role="status" className="my-4">{selected?t("Este actante no tiene vínculos con la selección actual. Su expediente sigue seleccionado.","This actor has no links in the current selection. The dossier remains selected."):t("Elija un actante para explorar su red.","Select an actor to explore their network.")}</p>:<>
<div className="my-3 flex flex-wrap items-center gap-2 text-sm"><span data-net="summary">{visible.size} / {hops.size} {t("expedientes visibles","visible dossiers")}{projected&&<> · {segments.size} {t("vínculos no dirigidos","undirected ties")}{weightMode!=="document"&&<> · {eventCount} {eventCount===1?t("acontecimiento","event"):t("acontecimientos","events")}</>} · {hubs.length} {hubs.length===1?t("episodio registrado","recorded episode"):t("episodios registrados","recorded episodes")}</>}{!projected&&<> · {!aff&&!occ&&directWeight==="unique"&&<>{weightOf(links)} {t("vínculos ponderados","weighted ties")} · </>}{links.length} {occ?t("registros de pareja por entrada","pair–entry records"):aff?t("pares por episodio","pair–episode records"):t("afirmaciones","assertions")}</>}</span>
<button className={btn} aria-label={t("Alejar","Zoom out")} onClick={()=>setScale(x=>Math.max(.001,x/1.25))}>−</button><button className={btn} aria-label={t("Acercar","Zoom in")} onClick={()=>setScale(x=>Math.min(5,x*1.25))}>+</button><button className={btn} onClick={e=>{const frame=e.currentTarget.closest("section")?.querySelector("[data-net=graph]")?.parentElement;if(frame)setScale(Math.min(1,540/Ht*Math.max(1,W/frame.clientWidth)))}}>{t("Ajustar","Fit")}</button><button className={btn} onClick={()=>setScale(1)}>{t("Escala inicial","Reset zoom")}</button></div>
 {hops.size>visible.size&&<p>{t("El gráfico y su tabla se limitan a 90 expedientes. Los recuentos de Estadísticas abarcan el grupo o la unidad elegidos.","The graph and its table show up to 90 dossiers. Statistics covers the selected group or unit.")}</p>}
 <div className="max-h-[550px] overflow-auto border border-outline-variant/40" key={[tab,selected,projection,depth,W,Ht,scale].join(":")} ref={el=>{if(el&&el.dataset.ready!=="1"){el.dataset.ready="1";if(!visible.has(focusId))return;const p=point(focusId);const factor=(el.querySelector("svg")?.getBoundingClientRect().width||W*scale)/W;el.scrollTop=p.y*factor-el.clientHeight/2;el.scrollLeft=p.x*factor-el.clientWidth/2}}}>
 <svg data-net="graph" preserveAspectRatio="xMidYMid meet" aria-label={modes.find(m=>m[0]===tab)?.[1]} width={W*scale} height={Ht*scale} style={{width:scale*100+"%",maxWidth:W*scale+"px",height:"auto"}} viewBox={"0 0 "+W+" "+Ht}>
 {[...segments].map(([k,{a,b,items}])=>{
  const p=point(a),z=point(b),weight=weightOf(items);
  const path="M"+p.x+","+p.y+(projected?" L"+z.x+","+z.y:p.y===z.y&&gene?" q"+(z.x-p.x)/2+",-88 "+(z.x-p.x)+",0":p.x===z.x&&!gene?" q-185,"+(z.y-p.y)/2+" 0,"+(z.y-p.y):" L"+z.x+","+z.y);
  const descendants=new Set(items.flatMap(({edge})=>edge?descendantsOf(edge):[]));
  const parent=descendants.size===1;
  const child=parent?[...descendants][0]:"";
  const side=child===b ? .66 : .34;
  return <g key={k} data-weight={integral?undefined:weight} data-pair={k} role="button" tabIndex={0} aria-label={labelNode(a)+" / "+labelNode(b)+(integral?"":" · "+weight)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setClaim(k)}}} className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-primary" onClick={()=>setClaim(k)}><title>{labelNode(a)+" / "+labelNode(b)+(integral?"":" · "+weight)}</title><path d={path} stroke="transparent" vectorEffect="non-scaling-stroke" strokeWidth={18} fill="none"/><path d={path} stroke={claim===k?"#bd4a1a":occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={integral?1.5:lineWidth(weight)} opacity={claim===k?1:projected?(segments.has(claim) ? 0.24 : visible.size>16 ? .35 : .66):.62} strokeDasharray={occ||items.some(r=>r.edge&&meta.sub[r.edge[0]]==="spouse")?"5 4":undefined} fill="none"/>{parent&&(gene||p.x!==z.x)&&<circle cx={p.x+(z.x-p.x)*side} cy={p.y+(z.y-p.y)*side} r="4" fill="#65365c"/>}</g>
 })}
 {[...visible,...(bip?hubs:[])].map(id=>{
  const {x,y}=point(id),actor=visible.has(id),label=labelNode(id),action=()=>actor?pick(id):setClaim(id);
  return <g key={id} data-node={actor?"actor":"hub"} transform={"translate("+x+" "+y+")"} role="button" aria-label={label} tabIndex={0} className="cursor-pointer" onClick={action} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();action()}}}><title>{label}</title>
  {projected?<><circle r={id===focusId?10:7} fill={id===focusId?"#390f36":"#23695f"} stroke="white" strokeWidth="2"/>
  <g transform={"translate("+(x<W/2?-15:15)+" 0)"} textAnchor={x<W/2?"end":"start"} fill="#390f36">
  <text y="-2" fontSize="13" fontWeight={id===focusId?700:500}>{label.length>19?label.slice(0,18)+"…":label}</text>
  <text y="13" fontSize="11">§{byId.get(id)?.[2].split(",")[0]}</text></g></>:<>
  <rect x="-82" y="-18" width="164" height="36" rx={actor?18:3} fill={id===focusId?"#390f36":actor?"#fff":occ?"#e3ebf6":"#d8ede7"} stroke="#65495e"/>
  <text textAnchor="middle" y={actor?-2:4} fontSize="12" fill={id===focusId?"white":"#31122e"}>{label.length>23?label.slice(0,21)+"…":label}</text>{actor&&<text textAnchor="middle" y="11" fontSize="10" fill={id===focusId?"white":"#65495e"}>§{byId.get(id)?.[2].split(",")[0]}</text>}</>}</g>
 })}
 </svg></div>
 {!bip&&<div className="my-3 flex flex-wrap items-center gap-3 text-xs" data-net="legend">{integral?<span className="inline-flex items-center gap-2"><svg width="33" height="12" aria-hidden="true"><path d="M0 6H33" stroke="#65365c" strokeWidth="1.5"/></svg>{t("Grosor uniforme · sin ponderación cuantitativa","Uniform line width · no quantitative weighting")}</span>:<><span>{t("Grosor según el número de ","Line width by number of ")}{unitOfWeight}</span>
 {[1,2,3,5].map(n=><span key={n} className="inline-flex items-center gap-1"><svg width="33" height="12" aria-hidden="true"><path d="M0 6H33" stroke={occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(n)} strokeDasharray={occ?"5 4":undefined}/></svg>{n}</span>)}</>}</div>}
 {!aff&&!occ&&<p className="mt-2 text-xs">{t("El punto, cuando aparece, señala al descendiente. El trazo discontinuo señala una referencia conyugal. Consulte su fundamento y su eficacia antes de interpretar el vínculo.","A dot, where shown, marks the descendant. A dashed line indicates a conjugal reference. Check the evidence and legal effect before interpreting the tie.")}</p>}
 <p className="mt-2 text-xs">{t("Pulse un nombre para centrar la red. Pulse una línea para ver la evidencia.","Select a name to centre the network or a line to inspect the evidence.")}</p>
{claim&&<div className="my-3 max-h-96 overflow-auto bg-primary/5 p-3 text-sm" aria-live="polite">{!bip&&segments.has(claim)&&<p className="font-bold">{integral?t("Vínculo seleccionado","Selected tie"):t("Peso","Weight")+" · "+weightOf(segments.get(claim).items)}{projected&&<> · {t("Episodios documentales","Documentary episodes")} · {new Set(segments.get(claim).items.map(r=>r.hub)).size}</>}</p>}{selectedDirectRows&&<><p>{labelNode(segments.get(claim).a)} / {labelNode(segments.get(claim).b)}</p>{measures(selectedDirectRows,t("Medidas del vínculo seleccionado","Measures of the selected tie"))}<p className="mb-2 text-xs">{t("Medidas de las afirmaciones admisibles de la pareja bajo los filtros vigentes, independientemente de la ponderación elegida.","Measures of eligible statements for the pair under the current filters, regardless of the selected weighting.")}</p></>}{!aff&&!occ&&!segments.has(claim)&&<p>{t("El vínculo seleccionado no está visible con la medida o ámbito actual. Puede volver a la vista integral.","The selected tie is not visible with the current measure or scope. Return to the integrated view.")}</p>}{selectedEvidence.map((r,i)=><p key={i} className="mb-2">{describe(r)} · {source(r.e)} · {materialLabel(r.e)} {chronLabel(r.e)}</p>)}</div>}
 <details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{occ?t("Tabla de coincidencias","Co-occurrence table"):t("Tabla de vínculos visibles","Visible ties table")}</summary>
 {links.map((r,i)=><button key={i} className="block border-b py-2 text-left text-primary" onClick={()=>setClaim(bip?r.hub:pairKey(r.a,r.b))}>{describe(r)} · {source(r.e)}</button>)}</details>
 </>}
 </>}
 {tab==="occurrence"&&<details className="mt-5 border-t pt-4"><summary className="cursor-pointer font-bold">{t("Consultar referentes por entrada","Browse references by entry")}</summary>
 <h2 className={title}>{t("Referentes de la entrada","Referents in the entry")}</h2><p className="my-3 text-sm leading-6">{t("El mínimo de entradas compartidas se aplica a las parejas del gráfico. Aquí se conservan todos los referentes de la entrada elegida.","The minimum number of shared entries applies to pairs in the graph. This list retains all referents in the selected entry.")}</p>
 <p className="my-4 text-sm">{t("Estos referentes figuran en una misma entrada, incluso cuando pertenecen a generaciones o actuaciones distintas. Esta lista se consulta aparte y no genera vínculos en la red.","These references occur in one entry and may belong to different generations or events. This list is separate and creates no network ties.")}</p>
 <label>{t("Entrada con varios referentes","Entry with multiple referents")}<select className={cls+" mt-1 w-full"} disabled={!shownDoc} value={shownDoc} onChange={e=>setDoc44(e.target.value)}>{docList.map(([e])=><option key={e} value={e}>{source(e)}</option>)}</select></label>
 <p className="my-4 text-sm">{docMembers.length} {t("referentes en la selección","referents in the selection")}</p>
 <div className="flex flex-wrap gap-2">{docMembers.map(a=><button key={a} className={btn} onClick={()=>open44(a)}>{name(a)}</button>)}</div>
</details>}
 {tab==="affiliation"&&<section className="mt-5 border-t pt-4">


 {slots.affiliation()}
<details className="my-4"><summary className="cursor-pointer font-bold">{t("Consultar grupos por episodio","Browse groups by episode")}</summary><div className="my-4">

 <p className="sm:col-span-2 text-sm font-bold" aria-live="polite">{total44(links36)} {t("registros de pareja por episodio en","pair–episode records across")} {entries36.length} {t("entradas","entries")}</p>
 <label>{t("Entrada","Entry")}<select className={cls+" mt-1 w-full"} value={chosen36||""} disabled={!chosen36} onChange={e=>setEventEntry(e.target.value)}>{entries36.map(e=><option key={e} value={e}>{source(e)}</option>)}</select></label></div>
 {!chosen36&&<p>{t("Sin grupos para esta selección.","No groups match this selection.")}</p>}
 {links36.filter(([e])=>e===chosen36).map((group,i)=>{const [e,k,members,v,pairs,num]=group;return <article key={e+"."+i} className="border-t py-4"><h3 className="font-bold">§{e} · {t("Episodio","Episode")} {num} · {layerLabel(k)}</h3><p>{reconciliation(catalog.groupRefs[groups44.indexOf(group)]).slice(3)}</p>
 <p className="my-2 text-sm">{proofName(v)} · {pairs.length} {pairs.length===1?t("par","pair"):t("pares","pairs")}</p>
 <div className="flex flex-wrap gap-2">{pairs.length===members.length*(members.length-1)/2?members.map(a=><button type="button" key={a} className={btn} onClick={()=>open44(a)}>{name(a)}</button>):pairs.map(([a,b])=><div key={a+"."+b} className="flex items-center gap-2 text-sm"><button className={btn} onClick={()=>open44(members[a])}>{name(members[a])}</button>·<button className={btn} onClick={()=>open44(members[b])}>{name(members[b])}</button></div>)}</div></article>})}
</details></section>}
 {tab==="people"&&<><h2 className={title}>{t("Buscar personas y expedientes","Search people and dossiers")}</h2><p className="my-3 text-sm leading-6">{t("Los filtros seleccionan expedientes. Las columnas de la tabla resumen la ficha completa. El número de registros incluye atributos, papeles y relaciones. Una mención puede tener expediente aunque no se le haya atribuido ningún factoide.","Filters select dossiers. The table columns summarise the full dossier. Record totals include attributes, roles and relationships. A mention may have a dossier even if no factoid has been assigned to it.")}</p>
 <p className="mt-3 text-sm">{t("Ser testigo es un atributo de la persona en un acto. Para encontrar a quienes atestiguaron juntos, elija Factoides relacionales, Relaciones indirectas por afiliación y Testimonio conjunto. Para consultar parentesco, intercambios u otros vínculos expresados en la fuente, elija Relaciones directas.","Acting as a witness is an attribute of a person in a particular event. To find people who witnessed an act together, select Relational factoids, Indirect ties through affiliation and Co-witnessing. For kinship, exchanges and other ties stated in the source, select Direct ties.")}</p><div className="mt-4 grid gap-2 sm:grid-cols-2"><label className="text-sm">{t("Nombre o referencia","Name or reference")}<input className={cls+" mt-1 w-full min-w-0"} value={q} onChange={e=>{setQ(e.target.value);setPage(0)}} placeholder={searchHint}/></label><label className="text-sm">{t("Clase de factoide","Factoid class")}<select className={cls+" mt-1 w-full min-w-0"} value={kind} onChange={e=>{setKind(e.target.value);setStatus("");setVia("");setPersonProof("");setFamily("");setTerm("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option>{categories.map(g=><option key={g} value={g}>{groupTitle(g)}</option>)}</select></label><label className="text-sm">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full min-w-0"} value={entry} onChange={e=>{setEntry(e.target.value);setPage(0)}}><option value="">{t("Todas las entradas","All entries")}</option>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><option key={d[0]} value={d[0]}>{d[0]} · {d[1]}</option>)}</select></label>{kind==="R"&&<label className="text-sm">{t("Tipo de relación","Relationship type")}<select className={cls+" mt-1 w-full"} value={via} onChange={e=>{setVia(e.target.value);setStatus("");setPersonProof("");setFamily("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option><option value="direct">{modes[0][1]}</option><option value="indirect">{modes[1][1]}</option></select></label>}{kind==="R"&&via==="direct"&&<label className="text-sm">{t("Categoría de relación directa","Direct relationship category")}<select className={cls+" mt-1 w-full"} value={family} onChange={e=>{setFamily(e.target.value);setRole("");setPage(0)}}><option value="">{t("Todas las categorías","All categories")}</option>{directCategories.map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></label>}{(kind==="A"||(kind==="R"&&via==="indirect"))&&<label className="text-sm">{kind==="A"?t("Atributo","Attribute"):t("Tipo de afiliación","Affiliation type")}<select className={cls+" mt-1 w-full min-w-0"} value={role} onChange={e=>{setRole(e.target.value);setTerm("");setPage(0)}}><option value="">{t("Todos","All")}</option>{(kind==="R"?affiliationTypes.map(([k])=>"i:"+k):options(kind)).filter(p=>!family||edges.some(e=>e[2]===p&&meta.rows[e[0]]?.[4]===family)||data.M[p]===family).map(x=><option key={x} value={x}>{roleLabel(x)}</option>)}</select></label>}{kind==="R"&&via==="indirect"&&proofFilter(personProof,v=>{setPersonProof(v);setPage(0)})}{kind==="A"&&role&&!role.startsWith("a:")&&terms.some(Boolean)&&<label className="text-sm">{t("Término o valor","Term or value")}<select className={cls+" mt-1 w-full min-w-0"} value={term} onChange={e=>{setTerm(e.target.value);setPage(0)}}><option value="">{t("Todos","All")}</option>{terms.map(x=><option key={x} value={x}>{data.T[x]?.[en?1:0]||x}</option>)}</select></label>}</div><div className="my-3 grid gap-3 sm:grid-cols-2">
 {selectNet("referent",t("Clase de referente","Referent type"),referent,k=>{setReferent(k);setPage(0)},referentOptions)}
 {via!=="indirect"&&selectNet("modality",t("Modalidad","Modality"),status,k=>{setStatus(k);setPage(0)},modalityOptions)}
 </div><div className="my-4 flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{filtered.length} {filtered.length===1?t("resultado","result"):t("resultados","results")}</span><button className={btn} onClick={()=>{reset();chooseSection("")}}>{t("Restablecer","Reset")}</button></div>{!filtered.length&&<p role="status" className="py-3">{t("Sin coincidencias. Cambie los filtros o restablezca la búsqueda.","No matches. Change the filters or reset your search.")}</p>}<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b"><tr><th className="p-2">{t("Nombre o referencia","Name or reference")}</th><th className="p-2">{t("Entradas de la ficha","Dossier entries")}</th><th className="p-2">{t("Registros de la ficha","Dossier records")}</th></tr></thead><tbody>{matches.map(p=><tr key={p[0]} className={"border-b border-outline-variant/20 "+(selected===p[0]?"bg-primary/10":"")}><td className="p-2"><button className="text-left font-medium text-primary underline underline-offset-2" onClick={()=>{choose(p[0]);if(window.innerWidth<1280)setTimeout(()=>document.querySelector("main[data-atlas] aside")?.scrollIntoView({block:"start"}),40)}}>{name(p[0])}</button></td><td className="p-2">{p[2]}</td><td className="p-2">{p[3]}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!page} onClick={()=>setPage(x=>x-1)}>←</button><span>{filtered.length?page+1:0} / {Math.ceil(filtered.length/30)}</span><button className={btn} disabled={(page+1)*30>=filtered.length} onClick={()=>setPage(x=>x+1)}>→</button></div></>}
 {tab==="timeline"&&slots.timeline(timelineScope,shortcuts)}
 {tab==="documents"&&<><h2 className={title}>{t("Referencias documentales","Documentary references")}</h2><p className="my-3 text-sm leading-6">{t("Cada fila localiza una entrada en la edición y su fase de escritura. Seleccione su número para ver la cronología y acceder a los expedientes. La coocurrencia requiere al menos dos referentes distintos en la misma entrada, incluso si intervinieron en episodios diferentes.","Each row locates an entry in the edition and its writing phase. Select its number to see its chronology and open the dossiers. Co-occurrence requires at least two distinct referents in one entry, even if they took part in different episodes.")}</p><button className={btn+" mt-3"} data-net="co" onClick={()=>{clearNet();setDocProjection(false);setTab("occurrence")}}>{modes[3][1]}</button><div className="mt-4 max-h-[650px] overflow-auto"><table className="w-full text-left text-sm"><thead className="sticky top-0 bg-surface"><tr>{[t("Entrada","Entry"),t("Referencia","Reference"),t("Contexto de escritura","Writing context")].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead><tbody>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><tr key={d[0]} className="border-b"><td className="p-2"><button className="text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setTimeOnlySelected(false);setTimeEntry(d[0]);jump();setTimeQuery(model.documentarySeries?"§"+d[0]:"");setTimeGroup("");setTimePage(0)}}>{d[0]}</button></td><td className="p-2">{d[1]}</td><td className="p-2">{materialLabel(d[0])||sectionLabel(d[0])}</td></tr>)}</tbody></table></div></>}
 {tab==="stats"&&<><h2 className={title}>{t("Relaciones indirectas por afiliación","Indirect ties through affiliation")}</h2><p className="mt-3 text-sm">{t("Se cuentan parejas dentro de cada episodio o acontecimiento del ámbito seleccionado. Una pareja puede figurar en varias categorías y cuenta una vez en el total de esa unidad. Los botones abren la red correspondiente. El gráfico muestra el entorno del actante elegido.","Pairs are counted within each episode or event in the selected scope. A pair may fall into several categories and counts once in the total for that unit. The buttons open the corresponding network. The graph shows the selected actor’s neighbourhood.")}</p><details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{t("Concordancia de entradas paralelas","Concordance of parallel entries")}</summary><p className="mt-2">{t("La concordancia identifica actos o pasajes comunes. Solo las parejas documentadas en la misma actuación pueden cambiar de peso. Cuando la equivalencia queda abierta, los episodios se cuentan por separado. Las lecturas en reserva de los expedientes quedan excluidas.","The concordance identifies shared acts or passages. Only pairs recorded in the same activity can change weight. Episodes are counted separately where their equivalence is unresolved. Dossier readings held in reserve are excluded.")}</p>{Object.entries(catalog?.matches46||{}).filter(([,m])=>m[0].some(e=>sectionEntries.has(e))).map(([id,[entries,grade,es,eng]])=><p key={id} className="my-2 border-t pt-2"><strong>§§{entries.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</strong> · {en?eng:es}</p>)}</details><p className="my-3 font-bold">{t("Pares por acontecimiento · coincidencias altas y probables","Pair–event records · high-confidence and probable matches")} · {historyCount()} · {t("Solo coincidencias de alta confianza","High-confidence matches only")} · {historyCount("","strict")}</p><p>{total44(scoped44)} {t("pares por episodio","pair–episode records")} · {multipleCount} {t("con varias afiliaciones","with multiple affiliations")} · {scoped44.reduce((n,g)=>n+g[4].length*g[1].split("+").length,0)} {t("al sumar las categorías","when summed across categories")}</p><div className="my-5 grid gap-3 sm:grid-cols-2">{Object.entries(layers).map(([k,v])=>{const sets=groups44.filter(([e,l])=>sectionEntries.has(e)&&l.split("+").includes(k));return <button key={k} className={btn} onClick={()=>{clearNet();setLayer(k);setProof("");setEventEntry("");setTab("affiliation")}}>{v} · {historyCount(k)} {t("pares por acontecimiento (altas y probables)","pair–event records (high-confidence and probable)")} · {total44(sets)} {t("pares por episodio","pair–episode records")}</button>})}</div><h3 className="font-bold">{t("Evidencia de copresencia","Evidence of co-presence")} · {total44(scoped44)} {t("pares por episodio","pair–episode records")}</h3><div className="my-4 flex flex-wrap gap-2">{Object.keys(catalog?.evidence44||{}).map(k=><button key={k} className={btn} onClick={()=>{clearNet();setProof(k);setLayer("");setEventEntry("");setTab("affiliation")}}>{proofName(k)} · {total44(scoped44.filter(g=>g[3]===k))}</button>)}</div><h2 className={title}>{t("Relaciones directas por categoría","Direct ties by category")}</h2><p className="mt-2 font-semibold" data-direct-total="">{sectionEdges.length} {t("afirmaciones directas en red","direct assertions in networks")}</p><p className="mt-3 text-sm text-on-surface-variant">{t("Recuento de relaciones directas entre referentes de la selección, incluidas lecturas contextuales y alegaciones, no de vínculos únicos ni de personas. Se conservan los términos sardos cuando su equivalencia moderna no es inequívoca; las uniones no implican necesariamente matrimonio.","Count of selected direct relationships between referents, including contextual readings and claims, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}</p><p className="my-3 text-sm">{t("Cada afirmación se cuenta una vez en su categoría principal. Selecciona una categoría para explorar su red.","Each assertion counts once in its main category. Select a category to explore its network.")}</p>
 {families.map(k=>{const n=sectionEdges.filter(e=>social(e[3])&&social(e[4])&&meta.rows[e[0]]?.[4]===k).length;return <button type="button" disabled={!n} key={k} className="block w-full border-b py-3 text-left text-primary hover:bg-primary/5 disabled:opacity-60" onClick={()=>{clearNet();setNetworkFamily(k);setClaim("");setTab("network")}}><span className="flex items-baseline justify-between gap-4 text-sm"><span>{familyLabel(k)}</span><span className="shrink-0 tabular-nums">{n}</span></span><span className="mt-1 block h-3 bg-primary/10"><span className="block h-full bg-primary" style={{width:n/Math.max(1,sectionEdges.length)*100+"%"}}/></span></button>})}<details data-inventory="" className="mt-5 text-sm"><summary className="cursor-pointer font-bold">{t("Inventario de afirmaciones","Assertion inventory")}</summary>
<p className="my-3">{t("Cada modalidad cuenta una sola vez cada identificador de afirmación de las fichas del ámbito seleccionado. Se excluyen las afiliaciones derivadas. Pulse una modalidad para ver los expedientes correspondientes.","Each modality counts distinct assertion identifiers in dossiers within the selected scope. Derived affiliations are excluded. Select a modality to open the relevant dossiers.")}</p>
<div className="grid gap-2 sm:grid-cols-2">{modalityOptions.map(([k,l])=>inventory.get(k)?.size?<button className={btn+" break-words"} key={k} onClick={()=>{reset();setStatus(k);setTab("people")}}>{l} · {inventory.get(k).size}</button>:null)}</div></details></>}
 </section><aside style={{scrollMarginTop:96}} className={panel}>{current&&<button className={btn+" mb-2 xl:hidden"} onClick={()=>document.querySelector("main[data-atlas] nav")?.scrollIntoView({block:"center"})}>{t("Volver a las herramientas","Back to tools")}</button>}<h2 className={title}>{t("Ficha prosopográfica","Prosopographic dossier")}</h2>{current?<><p data-dossier-scope="" className="mt-2 text-xs">{t("Ficha completa","Full dossier")}{tab==="people"&&!filtered.includes(current)&&t(" · fuera de los resultados actuales"," · outside the current results")}</p><p className="mt-3 font-headline text-xl text-primary">{name(current[0])}</p>
{tab==="people"&&<button type="button" className={btn+" my-3"} onClick={()=>{setExplore(true);choose(current[0]);setTab("network");requestAnimationFrame(()=>document.querySelector("main[data-atlas] nav")?.scrollIntoView())}}>{t("Explorar red egocéntrica","Explore ego network")}</button>}
{slots.context()}
{(()=>{
 const groups=new Map()
 for(const key of catalog?.review47||[]){
   const [ee,grade,es,eng]=catalog.matches46[key]
   if(!ee.some(e=>current[2].split(",").includes(e)))continue
   const id=JSON.stringify([ee,grade])
   if(!groups.has(id))groups.set(id,{ee,grade,notes:new Set()})
   groups.get(id).notes.add(en?eng:es)
 }
 return Array.from(groups,([key,{ee,grade,notes}])=><details key={key} className="my-3 text-sm leading-relaxed"><summary className="cursor-pointer font-bold">{t("Entradas paralelas","Parallel entries")} · §§{ee.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</summary>{Array.from(notes,n=><p key={n} className="pt-2">{n}</p>)}</details>)
})()}<details className="mb-3 text-xs"><summary>{t("Referencia para citar la ficha","Dossier citation reference")}</summary>{corpusName} · {name(current[0])} · {current[0]} · §{current[2].split(",").join(", §")}</details>
 {categories.map(g=>{
  const facts=current[4].filter(f=>f[0]===g).sort((a,b)=>sortDoc(a[1],b[1]));
  const grouped=new Map();
  for(const f of facts){const key=JSON.stringify([renderFact(f),data.X[f[5]]]);const list=grouped.get(key)||[];list.push(f);grouped.set(key,list)}
  return facts.length?<div className="my-4 text-sm" key={g}><h3 className="font-bold">{groupTitle(g)}</h3>
  {Array.from(grouped.values()).map(([f,...rest])=><div key={f[5]} data-fact={[f,...rest].map(x=>x[5]).join(" ")} className="py-1">
   <p>{renderFact(f)}{rest.length>0&&<span className="ml-1 text-xs">({1+rest.length} {t("registros","records")})</span>}</p>
   {data.X[f[5]]&&<details className="my-1 pl-2 border-l"><summary className="cursor-pointer text-primary">{f[2].startsWith("i:")?t("Soportes del grupo de afiliación","Evidence for the affiliation group"):t("Precisiones del pasaje","Passage details")}</summary>
    {Array.from(new Set(data.X[f[5]].map(v=>v[en?1:0]))).map(x=><p key={x}>{x}</p>)}</details>}
  {showTime?.(f[5],f[1])}</div>)}</div>:null})}
{slots.dossier()}</>:<p className="mt-3 text-sm">{t("Seleccione un expediente para consultar su ficha.","Select a dossier to view its contents.")}</p>}
{slots.claim()}</aside></div>}</>}</>}
</main>
}
