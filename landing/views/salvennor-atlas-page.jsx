"use client";
import SalvennorTimeline from "./SalvennorTimeline";
import {defaultWeight,WeightGuide} from "./ponderacion";
import AtlasView from "./atlas-view";
import {useState,useMemo,useEffect} from "react";
import {useTranslations} from "@/components/i18n/LocaleProvider";
import Link from "next/link";
import {engine,familiesRF} from "./ponderacion";
import terms from "./salvennor/terms.json";
import entries from "./salvennor/entries.json";
import actors from "./salvennor/actors.json";
import facts from "./salvennor/facts.json";
import episodes from "./salvennor/episodes.json";
import eventList from "./salvennor/events.json";
import cautions from "./salvennor/cautions.json";
import extent from "./salvennor/extent.json";
import payments from "./salvennor/payments.json";
const eventMap=Object.fromEntries(eventList.map(row=>[row[0],row]));
function eventText(e,i){
 const [id,es,en,ns,g]=eventMap[e];
 return "E"+id+" · "+(i?en:es)+" · §"+ns.join(", §")+(ns.length>1?(g==="P"?(i?" (probable match)":" (correspondencia probable)"):(i?" (parallel accounts)":" (testimonios paralelos)")):"");
}
function eventInfo(e,n,i){
 const lines=payments[e]?.filter(row=>row[0]===Number(n)).map(row=>row[1])||[];
 return eventText(e,i)+(lines.length?(i?" · Consideration in the Castilian text · ":" · Contraprestación en el texto castellano · ")+lines.join(" / "):"");
}
const sara=["Identificación probable en ocho entradas. Solo §§227, 228 y 240 lo llaman siervo de la iglesia. Desconocemos su condición al vender (§§64 y 103) y al consentir la donación de Marcusa de Vare (§91). La esposa de §64 queda sin identificar.","Probable identification across eight entries. Only §§227, 228 and 240 call him a servant of the church. His status when selling (§§64 and 103) and when consenting to Marcusa de Vare’s gift (§91) is unknown. The wife in §64 remains unidentified."];
const temporalGroups=[["context","Marco documental","Documentary context"],["limit","Sincronismo","Synchronism"],["date","Memoria fechada","Dated record"],["parallel","Paralelo documental","Parallel record"],["debate","Datación discutida","Disputed dating"],["relative","Cronología relativa","Relative chronology"],["hyp","Propuesta de datación","Proposed date"]];
const ranges={64:["Venta sin año propio, hacia 1120–1140 como orientación","Undated sale, tentatively c. 1120–1140"],91:["Donación de Marcusa, hacia 1120–1140 como orientación","Gift by Marcusa, tentatively c. 1120–1140"],103:["Compra en la serie de Bernardo, primera mitad del XII","Purchase in Bernardo’s series, first half of the twelfth century"],165:["Pleito posterior a la donación de §164","Dispute following the gift in §164"],227:["Pleito hacia 1134–1139 por Pedro de Canetu. Los antecedentes son anteriores","Hearing c. 1134–1139 on the evidence of Pedro de Canetu. Earlier events precede it"],228:["Posterior a §227. Nueva demanda de Benedito","After §227. A further claim by Benedito"],240:["Tras la delimitación de Gunari, probablemente antes de §241 si hubo un único mandato de Coque Mandiga","After Gunari’s survey, probably before §241 if Coque Mandiga served a single term"],241:["Hacia 1140 como hipótesis por Galfredi de Ploague y Trullas §150. El auto de Pedro de Gunale es anterior","Tentatively c. 1140 on the evidence of Galfredi of Ploague and Trullas §150. Pedro de Gunale’s deed is earlier"],321:["Siglo XIII probable. No se conserva el fallo","Probably thirteenth century. No surviving ruling"]};
const manuscriptSections=[],manuscriptUnits=[{id:"A"},{id:"B"}];
const raw={V:Object.fromEntries(terms.map(x=>[x[0],x])),D:[],R:[],N:{},T:{},H:[],U:{},tm:{},notes:{},classes:{},ct:{"Individual":"Individual","Institución":"Institution","Colectivo":"Collective","Otro referente":"Other referent"},Q:{E:["Expreso","Explicit"],I:["Inferencia fundamentada","Supported inference"],S:["En suspenso","Suspended"],P:["Probable","Probable"],D:["Controvertido","Disputed"],A:["Alegación","Allegation"]},M:{},times:{},X:{},blocked:[],episodes:{}};
const meta={rows:{},sub:{},labels:{conjugal:["Conyugalidad","Marriage"],parent:["Filiación y ascendencia","Parentage and descent"],collateral:["Parentesco colateral","Collateral kinship"],other:["Otros vínculos de parentesco","Other kinship ties"]},override:{},steps:{},aliases:{},hidden:[]};
const u={groups:[],groupRefs:[],notes48:{},documentary:{},evidence44:{list:["Lista de testigos","Witness list"],parallel:["Testimonios paralelos","Parallel accounts"],context:["Contexto procesal","Procedural context"]},types44:{wit:["Testimonio conjunto","Joint witnessing"],sale:["Compraventa","Sale"],suit:["Participación procesal","Participation in proceedings"]},events46:{},matches46:{},review47:[]};
const factsById=Object.fromEntries(facts.map(f=>[f[0],f]));const refs={},sectionMap=new Map(),versions={};
for(const [n,page,b,hand,k,l,r,y,group] of entries){
 const id=String(n),cat=temporalGroups.find(x=>x[0]===k);
 if(!sectionMap.has(b))sectionMap.set(b,[]);
 sectionMap.get(b).push(n);(versions[group]??=[]).push(id);
 raw.D.push([id,"MM · p. "+page,b]);raw.H.push([id,k,b]);raw.U[id]=hand.split("");
 raw.tm[id]=[[1,2].map(i=>cat[i]+(l&&r?" · "+l+"–"+r:r?" · < "+r:"")+(y?(i===1?" · año mencionado ":" · year mentioned ")+y:"")+(ranges[n]?" · "+ranges[n][i-1]:""))];
 raw.notes[id]=["MM §"+n,"F"+group];u.documentary[id]=[];
}
for(const [b,v] of sectionMap)manuscriptSections.push([b,b,({"Anónimo":"Anonymous","Sin asignar":"Unassigned"})[b]||b,v.length+" §"]);
for(const [k,v] of Object.entries(versions))if(v.length>1){
 u.matches46[k]=[v,["19","188"].includes(k)?"alta":"probable",k==="19"?"Una compra, dos testimonios.":"Agrupación documental sin presuponer identidad de todos los actos.",k==="19"?"One purchase, two accounts.":"Documentary grouping without assuming that all acts coincide."];u.review47.push(k)
}
for(const [id,[name,c,aliases]] of Object.entries(actors)){
 raw.N[id]=[name,name.replace(/^Hijo anónimo de Jorge Preda \(§170, probable\)$/,"Unnamed son of Jorge Preda (§170, probable)").replace(/^Dos hijos de Justa$/,"Two children of Justa").replace(/^Legado pontificio/,"Papal legate").replace(/^Villa sin identificar/,"Unidentified village").replace(/^Mujer de /,"Wife of ").replace(/^Hijos de /,"Children of ").replace(/^Hijo de /,"Son of ").replace(/^Hija de /,"Daughter of ").replace(/^Hermanos de /,"Siblings of ").replace(/^Madre de /,"Mother of ").replace(/^Padre de /,"Father of ").replace(/^Siervos de /,"Servants of ").replace(/^Amo de /,"Master of ").replace(/^Hombres de /i,"Men of ").replace(/^Iglesia sin identificar/,"Unidentified church")];
 raw.classes[id]=c;refs[id]=[id,name,new Set(),0,[]];if(aliases.length)u.notes48[id]=[null,null,null,aliases];
}
function add(a,f){
 const e=f[1],p=refs[a];p[2].add(e);p[4].push(f);
 if(!u.documentary[e].includes(a))u.documentary[e].push(a);
}
for(const [id,n,a,i,b,cat,g,unit,family,event,effect] of facts){
 const e=String(n),key=terms[i][0];
 if(unit&&cat==="kin")meta.sub[id]=key.startsWith("cónyuge")?"conjugal":/^(padre|madre|hij[oa]|abuelo|abuela|nieta|es nieto|progenitor|adopta)/u.test(key)?"parent":/^(herman|primo|sobrino|es sobrino|tío)/u.test(key)?"collateral":"other";
 if(unit){raw.R.push([id,e,key,a,b,g]);meta.rows[id]=[g,unit,family,event,cat,effect,""];raw.M[key]=cat;if(event)raw.episodes[id]=event}
 raw.times[id]=[raw.U[e].join("/"),family,["estado","vinculo"].includes(effect)||!b,effect==="eventual",g];
 const f=[b?"R":"A",e,key,b,g,id];add(a,f);if(b&&a!==b)add(b,f);
 if(a==="S0931"||b==="S0931")raw.X[id]=[sara];
 if(id.startsWith("SAL-C001")){raw.X[id]=[["Compra reconstruida a partir de §§19 y 294","Purchase reconstructed from §§19 and 294"]];for(const p of [a,b]){refs[p][2].add("294");if(!u.documentary[294].includes(p))u.documentary[294].push(p)}}
 if(event)(raw.X[id]??=[]).push([0,1].map(i=>eventInfo(event,n,i)));
 if(["S41.2133","S41.9401","S44.1505","S44.8018","S170.1141","S170.3317","S227.3424","S227.2293"].includes(id))(raw.X[id]??=[]).push(cautions[n]);
 if(extent[id])(raw.X[id]??=[]).push(extent[id]);
}
episodes.forEach(([n,k,m,proof],i)=>{
 const e=String(n),key="i:"+k,id="group:"+i,ref="g"+i;
 raw.V[key]=u.types44[k];raw.M[key]="affiliation";
 u.groups.push([e,k,m,proof,m.flatMap((_,a)=>m.slice(a+1).map((_,b)=>[a,a+b+1])),i+1]);u.groupRefs.push(ref);
 if([315,318].includes(n)&&k==="wit")u.events46[ref]=["oruspe299","315",...u.types44[k]];if([19,294].includes(n))u.events46[ref]=["c1"+k,"19",...u.types44[k]];
 for(const a of m)add(a,["R",e,key,String(i+1),proof==="list"?"E":"I",id]);
});
raw.P=Object.values(refs).map(([a,b,c,_,f])=>[a,b,[...c].sort((x,y)=>x-y).join(","),f.length,f]);
const labels={},readings50={},readings54={};
const unitLabel=(u,en)=>(en?"Hand ":"Mano ")+u.id;
const temporalGroup=h=>h?.[1]||"context";
const forwardDescent=new Set(["padre","madre","progenitor","adopta"]);
const reverseDescent=k=>["hijo","hija","hijas","descendiente","descendiente de"].includes(k);

function Guide({en,bon}){
 const t=(a,b)=>en?b:a
 return <section data-method="direct-weight" className="mt-5 border-t border-outline-variant/50 pt-4 leading-7">
 <h3 className="font-headline text-lg font-bold text-primary">{t("Qué mide una línea de la red","What a network line measures")}</h3>
 <p className="mt-3">{t("Cada línea reúne dos actantes. Primero se filtran los testimonios por ámbito documental, cronología y calificación. Después se cuentan las unidades distintas dentro de la pareja. Al pulsar la línea se pueden leer todos los respaldos seleccionados. El total anterior a la elección del actante cuenta las unidades distintas del conjunto filtrado. Un acontecimiento con varios participantes puede sostener varias líneas.","Each line joins two actors. Documentary scope, chronology and evidential filters apply before distinct units are counted for each pair. Select a line to inspect all matching statements. The total before choosing an actor counts distinct units across the filtered selection. One event can support several lines.")}</p>
 <WeightGuide en={en}/>
 <p>{t("Un testimonio expreso recoge lo que afirma el texto. Una inferencia se apoya en el contexto. Probable señala una lectura preferente. En suspenso indica que falta fundamento para incorporar el vínculo a la red directa. Controvertido identifica versiones en disputa. La falta de fundamento suficiente se indica aparte. La calificación procede de dictámenes y de una clasificación asistida de las modalidades documentales. La marca de eficacia es independiente y su ausencia no acredita ejecución. Una cuota sobre una persona y una prestación de trabajo se registran por separado.","Explicit records what the text states. An inference rests on context. Probable indicates a preferred reading. Suspended means there is insufficient support to include the tie in the direct network. Disputed flags conflicting accounts. Insufficient grounds are marked separately. Grades derive from historical assessments and assisted classification of documentary wording. Effect is flagged separately. An unflagged statement does not prove performance. Shares in a person and labour obligations are recorded separately.")}</p>
 <h4 className="mt-4 font-bold">{t("Eficacia jurídica y alcance de la prueba","Legal effect and scope of evidence")}</h4>
 <p>{t("El filtro distingue lo pedido o alegado, la tramitación, el consentimiento, el fallo y la disposición o ejecución que el relato atribuye a las partes. Una orden de restituir no prueba la entrega. Una obligación futura puede haberse pactado sin que conste su cumplimiento. La cancelación de un testimonio y la revocación del negocio se codifican por separado. El parentesco y los estados descritos no constituyen actos por sí solos.","The filter distinguishes requests and claims, procedural steps, consent, rulings and reported dispositions or performance. A restitution order does not establish delivery. A future obligation may be agreed without evidence of performance. Cancellation of a record and revocation of a transaction are coded separately. Kinship and reported status are not events in themselves.")}</p>
 <p className="mt-3">{t("Los cuatro atlas usan las mismas dimensiones. Referencia contextual conserva relaciones de registro o referencia entre actantes que no permiten atribuir un encuentro. Solo aparecen en el selector categorías con testimonios disponibles. Las formulaciones locales se conservan en las fichas.","All four atlases use the same dimensions. Contextual reference retains links in record-making or narrative that do not establish an encounter. The selector lists only categories represented in the available evidence. Dossiers retain local wording.")}</p>
 <p className="mt-3">{t("La fecha del soporte o de la copia no se transfiere automáticamente al acto. La afiliación indirecta conserva sus ponderaciones por episodio y la coocurrencia sus entradas compartidas. Los identificadores R, F y E son locales a cada versión.","A date assigned to a quire or copy does not automatically date the act. Indirect affiliation retains its episode weights and co-occurrence its shared entries. R, F and E identifiers are local to each release.")}</p>
 </section>
}
const norm=(s)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sortDoc=(a,b)=>parseInt(a)-parseInt(b)||a.localeCompare(b);
export default function SalvennorAtlasPage(){
 const [preview,setPreview]=useState(0);
 useEffect(()=>{const width=Number(new URLSearchParams(window.location.search).get("mobile"));if(window.self===window.top&&[320,360,390,412].includes(width))setPreview(width)},[]);
 return preview?<iframe title="Salvennor" width={preview} height="844" style={{display:"block",maxWidth:"100%",margin:"auto",border:0}} src="/recursos/salvennor-prosopografia?revision=128-3985"/>:<SalvennorContent/>
}
function SalvennorContent(){
 const {locale}=useTranslations();const en=locale==="en";const t=(es,eng)=>en?eng:es;
 const weights=useMemo(()=>{const w=engine(meta,en);return w},[en]);
 const relationLabel=(p)=>(data?.V[p]??labels[p])?.[en?1:0]??t("Relación pendiente de clasificación","Relation awaiting classification");
 const groupTitle=(g)=>g==="A"?t("Factoides atribucionales","Attributional factoids"):t("Factoides relacionales","Relational factoids");
 const qualifier=(m)=>data?.Q[m]?.[en?1:0]??(m==="adopted54"?t("Lectura adoptada","Adopted reading"):m==="claim"?t("Alegación","Claim"):m==="context"?t("Lectura contextual","Contextual reading"):m==="reading"?t("Según el registro","As recorded"):labels[m]?.[en?1:0]||"");
 const [via,setVia]=useState("");
 const [family,setFamily]=useState(""),[networkFamily,setNetworkFamily]=useState("");
 const [manuscriptOrder,setManuscriptOrder]=useState("current"),[unitFilter,setUnitFilter]=useState("");
 const [data,setData]=useState(null),[err,setErr]=useState(""),[tab,setTab]=useState("people"),[q,setQ]=useState(""),[role,setRole]=useState(""),[entry,setEntry]=useState(""),[kind,setKind]=useState(""),[page,setPage]=useState(0),[selected,setSelected]=useState(""),[claim,setClaim]=useState(""),[depth,setDepth]=useState(1),[scale,setScale]=useState(1),[timeGroup,setTimeGroup]=useState(""),[timeQuery,setTimeQuery]=useState(""),[timeOnlySelected,setTimeOnlySelected]=useState(false),[timeEntry,setTimeEntry]=useState(""),[timePage,setTimePage]=useState(0),[section,setSection]=useState("");
 const [groups44,setGroups44]=useState([]);
 const [layer,setLayer]=useState(""),[eventEntry,setEventEntry]=useState("");
 const [catalog,setCatalog]=useState(null);
 const [proof,setProof]=useState(""),[personProof,setPersonProof]=useState(""),[doc44,setDoc44]=useState("");
 const layerLabel=(code)=>code.split("+").map(k=>layers[k]).join(" · ");
 const layers=Object.fromEntries(Object.entries(catalog?.types44||{}).map(([k,v])=>[k,v[en?1:0]]));
 const proofName=(k)=>catalog?.evidence44[k]?.[en?1:0]||"";
 const linked=(id,a)=>{
  const [,,members,,pairs]=groups44[Number(id.slice(6))];
  const idx=members.indexOf(a);
  return pairs.filter(([x,y])=>x===idx||y===idx).map(([x,y])=>members[x===idx?y:x]);
 };

 const [strictMode,setStrictMode]=useState(false);
 useEffect(()=>{setData({...raw,F:familiesRF});setGroups44(u.groups);setCatalog(u)},[]);
 const people=useMemo(()=>data?.P||[],[data]);const edges=useMemo(()=>{const excluded=new Set([...(data?.blocked||[]),...(meta.hidden||[])]);return (data?.R||[]).filter(r=>!excluded.has(r[0]))},[data]);
 const edgeIndex=useMemo(()=>new Map(data?.R.map(r=>[r[0],r])),[data]);const docs=useMemo(()=>[...(data?.D||[])].sort((a,b)=>sortDoc(a[0],b[0])),[data]);
 const families=Object.keys(data?.F||{});
 const familyLabel=(key)=>key==="affiliation"?t("Relaciones indirectas por afiliación","Indirect ties through affiliation"):data?.F[key]?.[en?1:0]||"";
 
 const byId=useMemo(()=>new Map(people.map(p=>[p[0],p])),[people]);const byDoc=useMemo(()=>new Map(docs.map(d=>[d[0],d])),[docs]);const byTime=useMemo(()=>new Map((data?.H||[]).map(h=>[h[0],h])),[data]);
 const roleLabel=(x)=>data?.V[x]?.[en?1:0]||relationLabel(x);
 const categories=["A","R"];
 const options=(g)=>Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]===g).map(f=>f[2])))).sort((a,b)=>roleLabel(a).localeCompare(roleLabel(b),en?"en":"es"));
 const [term,setTerm]=useState("");
 
 const terms=Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]==="A"&&f[2]===role).map(f=>f[3])))).sort();
 const sectionEntries=useMemo(()=>new Set(docs.filter(d=>(!section||d[2]===section)&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))).map(d=>d[0])),[data,docs,section,unitFilter]);
 const [directWeight,setDirectWeight]=useState(String(defaultWeight)); const sectionEdges=useMemo(()=>edges.filter(e=>sectionEntries.has(e[1])),[edges,sectionEntries]);
 const [evidenceGrade,setGrade]=useState(""),[effect,setEffect]=useState("");

 const name=id=>data?.N[id]?.[en?1:0]||id;
 const [status,setStatus]=useState(""),[referent,setReferent]=useState("");
 const filtered=people.filter(p=>(!referent||raw.classes[p[0]]===referent)&&(!q||norm(name(p[0])+" "+(readings50[p[0]]?.[1]||"")+" "+p[1]+" "+p[0]+" "+p[4].map(f=>f[5]).join(" ")+" "+(catalog?.notes48[p[0]]?.[3].join(" ")||"")).includes(norm(q)))&&
   ((kind||status)?p[4].some(([g,e,k,v,md,id])=>(!status||md===status)&&(via!=="indirect"||!personProof||groups44[Number(id.slice(6))]?.[3]===personProof)&&(!kind||g===kind)&&sectionEntries.has(e)&&(!entry||entry===e)&&(!via||(via==="indirect")===k.startsWith("i:"))&&(!family||(meta.rows[id]?.[4]||data?.M[k])===family)&&(!role||role===k||(role.startsWith("i:")&&k.startsWith("i:")&&k.slice(2).split("+").includes(role.slice(2))))&&(!term||term===v)):p[2].split(",").some(e=>sectionEntries.has(e)&&(!entry||entry===e))))
   .sort((a,b)=>a[1].localeCompare(b[1]));
 const current=byId.get(selected);const identity=current&&catalog?.notes48[current[0]];const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);
 const sectionRow=(id)=>manuscriptSections.find(s=>s[0]===byDoc.get(id)?.[2]);
 const sectionLabel=(id)=>sectionRow(id)?.[en?2:1]??t("Sección no identificada","Unidentified section");

 const contextLabel=id=>sectionLabel(id)+" · "+(raw.notes[id]||[]).join(", ");
 const chronLabel=id=>raw.tm[id].map(a=>a[en?1:0]).join(" / ");
 const materialLabel=(id)=>(data?.U[id]||[]).map(k=>manuscriptUnits.find(u=>u.id===k)).filter(Boolean).map(u=>unitLabel(u,en)).join(" / ");
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||((/^§\s*\d+(?:bis)?$/i.test(timeQuery.trim())||/^\d{1,3}$/.test(timeQuery.trim()))?d[0].toLowerCase()===timeQuery.trim().toLowerCase().replace(/^§\s*/,""):norm([d[0],d[1],sectionLabel(d[0]),chronLabel(d[0]),materialLabel(d[0]),contextLabel(d[0]),h?.[2]??""].join(" ")).includes(norm(timeQuery).trim().replace(/^§\s*/,""))))});
 const activeTimeDoc=byDoc.get(timeEntry);
 const browseTimeEntry=(id)=>{setUnitFilter("");reset();setSection(byDoc.get(id)?.[2]??"");setEntry(id);setTab("people");setClaim("");};
 const chooseSection=(s)=>{setNetEntry("");setUnitFilter("");setSection(s);setNetworkFamily("");setPage(0);setEntry("");setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("");setTimeOnlySelected(false);setClaim("");};





 const componentCount=useMemo(()=>{const adj=new Map();for(const rawEdge of raw.R.filter(e=>!raw.blocked.includes(e[0])&&!meta.hidden.includes(e[0]))){const e=rawEdge.map((x,i)=>i===3||i===4?weights.node(x):x);adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop())||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id)=>{setSelected(id);setClaim("");};const reset=()=>{setStatus("");setReferent("");setQ("");setTerm("");setRole("");setEntry("");setKind("");setVia("");setPersonProof("");setFamily("");setPage(0);};
 const edgeFamily=(e)=>[familyLabel(meta.rows[e[0]]?.[4]||data?.M[e[2]]||""),meta.labels[meta.sub[e[0]]]?.[en?1:0]].filter(Boolean).join(" · ");
 const edgeVerb=(e)=>meta.override[e[0]]?.[en?1:0]||relationLabel(e[2]);
 const relationText=(e)=>edgeFamily(e)+" · "+name(e[3])+" · "+edgeVerb(e)+" · "+name(e[4]);
 const cls="max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5";

 const six=(id,e)=>{const row=raw.times[id];if(!row)return null;const [h,iv,st,pr,m]=row;
return <details className="my-2 text-xs"><summary>{t("Seis temporalidades","Six temporal dimensions")} · {id}</summary>
<p><b>{t("Marco del acto o del registro","Act or record context")}</b> · {chronLabel(e)}</p>
<p><b>{t("Mención","Mention")}</b> · §{source(e)} · {qualifier(m)}</p>
<p><b>{t("Condición u oficio","Status or office")}</b> · {st?t("Atribución situada en el pasaje","Attribution tied to this passage"):t("Sin datación autónoma","No independent date")}</p>
<p><b>{t("Vínculo","Tie")}</b> · {pr?t("Prospectivo","Prospective"):t("Sin extender su vigencia fuera del relato","Duration beyond the account undetermined")}</p>
<p><b>{t("Copia","Copy")}</b> · {t("Mano","Hand")} {h}</p>
<p><b>{t("Traducción castellana","Castilian translation")}</b> · {t("Fines del XVI o comienzos del XVII. Sin fecha individual.","Late sixteenth or early seventeenth century. No individual date.")}</p></details>};
 const renderFact=([g,e,k,v,m,id])=>{
  const ref="§"+e+" · "+t("Episodio ","Episode ")+v;
  if(k.startsWith("i:")){
   const others=linked(id,selected).map(name);
   return ref+" · "+familyLabel("affiliation")+" · "+roleLabel(k)+" · "+proofName(groups44[Number(id.slice(6))][3])+" · "+others.join(", ")+reconciliation(catalog.groupRefs[Number(id.slice(6))]);
  }

  const edge=edgeIndex.get(id);if(!edge&&g==="R")return "§"+e+" · "+t("Fuera de la red directa","Outside the direct network")+" · "+name(factsById[id][2])+" · "+roleLabel(k)+" · "+name(v)+" · "+qualifier(m)+" · "+id;
  return "§"+e+" · "+(edge?((data.blocked.includes(id)||meta.hidden.includes(id))?t("Contexto · ","Context · "):t("Directa · ","Direct · "))+relationText(edge)+" · "+weights.detail(edge):roleLabel(k)+" · "+(v?name(v)+" · ":"")+qualifier(m)+" · "+id);
 };
 const source=(id)=>{const d=byDoc.get(id);return d?d[0]+" · "+d[1]:id};
 const proofFilter=(value,change)=><label className="text-sm">{t("Evidencia de copresencia","Evidence of co-presence")}<select className={cls+" mt-1 w-full"} value={value} onChange={e=>change(e.target.value)}><option value="">{t("Todas","All")}</option>{Object.keys(catalog?.evidence44||{}).map(k=><option key={k} value={k}>{proofName(k)}</option>)}</select></label>;
 const modes=[["network",t("Relaciones directas","Direct ties")],["affiliation",t("Relaciones indirectas por afiliación","Indirect ties through affiliation")],["genealogy",t("Genealogías","Genealogies")],["occurrence",t("Coocurrencia documental","Documentary co-occurrence")]];
 const activeNetwork=modes.some(([id])=>id===tab),gene=tab==="genealogy",aff=tab==="affiliation",occ=tab==="occurrence";
 const focusId=aff||occ?selected:weights.node(selected);
 const [weightMode,setWeightMode]=useState("history");
 const [lastMode,remember]=useState("network"),[netEntry,setNetEntry]=useState(""),[period,setPeriod]=useState(""),[dating,setDating]=useState(""),[branch,setBranch]=useState(""),[freq,setFreq]=useState(1),[showIncidence,setIncidence]=useState(false),[docProjection,setDocProjection]=useState(false),[query,search]=useState("");
 const projection=aff?!showIncidence:docProjection;
 useEffect(()=>{if(activeNetwork&&!occ)remember(tab)},[activeNetwork,tab,occ]);
 const clearNet=()=>{setStrictMode(false);setDirectWeight(defaultWeight);setGrade("");setEffect("");setWeightMode("history");setNetEntry("");setPeriod("");setDating("");setBranch("");setFreq(1);setProof("");setLayer("");setNetworkFamily("");setClaim("");search("");setScale(1);setDepth(1)};

 const phases=manuscriptUnits.map(u=>[u.id,unitLabel(u,en)]);
 const scope=useMemo(()=>new Set([...sectionEntries].filter(e=>(!dating||temporalGroup(byTime.get(e))===dating)&&(!period||raw.U[e].includes(period)))),[sectionEntries,period,dating,byTime]);
 const matchesEntry=(e)=>scope.has(e)&&(!netEntry||e===netEntry);
 const reconciliation=(ref)=>{
  const event=catalog?.events46[ref];if(!event||!catalog)return "";
  const [entries,grade,es,eng]=catalog.matches46[event[1]];
  return " · "+event[en?3:2]+" · §§"+entries.join(", ")+" ("+(grade==="alta"?t("confianza alta","high confidence"):t("probable","probable"))+") · "+(en?eng:es);
 };
 const historical=(ref,mode)=>{
  const event=catalog?.events46[ref];
  return event&&mode!=="document"&&(mode!=="strict"||catalog?.matches46[event[1]][1]==="alta")?event[0]:String(ref);
 };
 
 const pairKey=(a,b)=>JSON.stringify(a<b?[a,b]:[b,a]);
 const kinshipStep=(k)=>{
   if(forwardDescent.has(k)||k==="tío de")return 1;
   else if(reverseDescent(k))return -1;
   else if(["nieta","es nieto de"].includes(k))return -2;
   else if(["hermano","hermana","hermanos de","hermanastra"].includes(k))return 0;
 };
 const collateral=(r)=>!r.step||["tío de"].includes(r.edge?.[2]||"");
 const describe=(r)=>r.edge?relationText(r.edge)+" · "+weights.detail(r.edge)+(data?.episodes[r.edge[0]]?" · "+t("Episodio ","Episode ")+data.episodes[r.edge[0]]:"")+" · "+("§"+r.e):aff?name(r.a)+" / "+name(r.b)+" · "+layerLabel(r.kind)+" · "+proofName(r.proof)+" · "+r.hub+reconciliation(r.ref):name(r.a)+" / "+name(r.b);
 const scoped44=groups44.filter(([e,,, ,pairs])=>pairs.length>0&&sectionEntries.has(e));
 const links36=scoped44.filter(([e,l,,v])=>matchesEntry(e)&&(!layer||l.split("+").includes(layer))&&(!proof||v===proof)).sort((a,b)=>sortDoc(a[0],b[0])||Number(a[5])-Number(b[5]));
 const total44=(xs)=>xs.reduce((n,g)=>n+g[4].length,0);
 const docList=docs.filter(([e])=>matchesEntry(e)&&(catalog?.documentary[e]?.length||0)>1);
 const shownDoc=docList.find(([e])=>e===doc44)?.[0]||docList[0]?.[0]||"";
 const docMembers=catalog?.documentary[shownDoc]||[];
 const open44=(a)=>{reset();choose(a);setTab("people")};
 const entries36=Array.from(new Set(links36.map(x=>x[0])));
 const chosen36=entries36.includes(eventEntry)?eventEntry:entries36[0];
 const historyCount=(layerCode="",mode="history")=>{
  const unique=new Set();
  groups44.forEach(([e,c,ids,,ps],i)=>{
   if(!sectionEntries.has(e)||(layerCode&&!c.split("+").includes(layerCode)))return;
   const h=historical(catalog.groupRefs[i],mode);
   for(const [a,b] of ps)unique.add(h+"|"+pairKey(ids[a],ids[b]));
  });
  return unique.size;
 };





 const directCategories=families.filter(k=>edges.some(e=>meta.rows[e[0]]?.[4]===k)).map(k=>[k,familyLabel(k)]);
 const affiliationTypes=Object.entries(layers);
 const matches=filtered.slice(page*30,page*30+30);
 const documentGroup=section;
 const directTotal=edges.length;
 const searchAlias=(a)=>u.notes48[a]?.[3].join(" ")||"";
 const descendantsOf=(edge)=>forwardDescent.has(edge[2])?[weights.node(edge[4])]:reverseDescent(edge[2])?[weights.node(edge[3])]:[];
 const registerTitle=t("Mano y fase de escritura","Hand and writing phase"),registerValue=period,changeRegister=(v)=>{setPeriod(v);setNetEntry("")};

 const searchHint="Saraquín, Marcusa, S0931",referentOptions=Object.entries(raw.ct).map(([k,v])=>[k,en?v:k]),modalityOptions=Object.entries(raw.Q).map(([k,v])=>[k,v[en?1:0]]);

 const example=[t("Saraquín y San Miguel","Saraquín and San Miguel"),t("Las ventas de §§64 y 103 cuentan como dos afirmaciones en dos entradas y un vínculo de venta reconstruido. Los juramentos y la dependencia añaden otras categorías. La identidad es probable.","The sales in §§64 and 103 count as two assertions in two entries and one reconstructed sale tie. Oaths and dependency add further categories. Identity is probable.")];
 const corpusName="Salvennor",showTime=six;
 return <AtlasView model={{edges,cases:['64','91','103','227','228','240','241'],multipleCount:total44(scoped44.filter(g=>g[1].includes("+"))),section,scoped44,layers,historyCount,families,familyLabel,byId,activeNetwork,occ,catalog,matchesEntry,freq,pairKey,aff,groups44,layer,proof,sectionEdges,weights,directWeight,evidenceGrade,effect,gene,networkFamily,meta,kinshipStep,tab,scope,netEntry,data,strictMode,branch,collateral,query,norm,name,searchAlias,en,focusId,depth,projection,historical,weightMode,t,search,choose,cls,setClaim,err,people,docs,directTotal,componentCount,panel,setTab,lastMode,setTimeOnlySelected,setTimeGroup,setTimeQuery,setTimeEntry,setTimePage,btn,documentGroup,chooseSection,manuscriptSections,sectionEntries,unitFilter,unitLabel,manuscriptUnits,title,modes,setScale,setDirectWeight,setGrade,setEffect,setNetworkFamily,directCategories,setLayer,affiliationTypes,setBranch,setFreq,proofFilter,setProof,setWeightMode,setIncidence,setDocProjection,setNetEntry,source,setDepth,registerTitle,registerValue,changeRegister,phases,dating,setDating,temporalGroups,setStrictMode,example,clearNet,reset,selected,scale,descendantsOf,claim,describe,materialLabel,chronLabel,shownDoc,setDoc44,docList,docMembers,open44,total44,links36,entries36,chosen36,setEventEntry,layerLabel,reconciliation,proofName,q,setQ,setPage,searchHint,kind,setKind,setStatus,setVia,setPersonProof,setFamily,setTerm,setRole,categories,groupTitle,entry,setEntry,via,family,role,options,roleLabel,personProof,terms,term,referent,setReferent,referentOptions,status,modalityOptions,filtered,matches,page,setUnitFilter,sectionLabel,current,corpusName,sortDoc,renderFact,showTime}} slots={{
header:()=><>
<header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Salvennor","Prosopographical Atlas of Servitude and Personal Bondage in Salvennor")}</h1><p className="mt-2 text-xl italic">Condaghe de Sanctu Michal de Salvennor <span className="text-base">(Condaghe di San Michele di Salvennor)</span></p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de las 321 entradas del Condaghe de Sanctu Michal de Salvennor. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the 321 entries of the Condaghe de Sanctu Michal de Salvennor. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
</>,
summary:()=>!data?null:<>

<p className="mb-4 text-xs">{t("R1.28 · 474 acontecimientos · 321 entradas · 1.765 expedientes con evidencia. Incluye personas, colectivos e instituciones.","R1.28 · 474 events · 321 entries · 1,765 dossiers with evidence. Includes individuals, groups and institutions.")}</p>
</>,
editorial:(copy,guideLinks)=>!data?null:<>
{tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Metodología","Methodology")}</h2>{guideLinks}
<Guide en={en} bon={false}/>

<p className="my-3">{t("Partimos de la versión castellana y de los testimonios sardos conservados. La elección de esclavo o siervo pertenece también a la historia de la traducción. Mantenemos las palabras documentadas sin atribuir automáticamente una categoría jurídica moderna.","We use the Castilian version and surviving Sardinian witnesses. The choice between esclavo and siervo also forms part of the history of translation. Source terms do not automatically determine a modern legal category.")}</p>
<p className="my-3">{sara[en?1:0]}</p>
<p>{t("En §170 los dos días sobre un hijo anónimo se cuentan una sola vez. Su filiación se atribuye probablemente a Jorge Preda. En §227 se distinguen la reclamación judicial de Gunari y el interés patrimonial inferido. Este último no demuestra copropiedad.","In §170 the two days in an unnamed son are counted once. Jorge Preda is probably his father. In §227 Gunari’s claim in court and his inferred property interest are distinguished. The latter does not establish co-ownership.")}</p>
<p>{t("De los 474 acontecimientos, 433 tienen representación en la red directa antes de aplicar filtros. En Cronología, abra una entrada para ver sus acontecimientos. E identifica una actuación narrada, incluso si es anterior al negocio principal. En §39 los hermanos venden juntos y reciben cosas distintas. En §§145 y 176 probablemente se repite la compra a Gunari, mientras que el don de Dorgotori se registra aparte. El recuento de red exige un vínculo directo asociado. Una pretensión cuenta como parte del pleito y no acredita la transferencia. Las jornadas mantienen la frecuencia que expresa el texto.","Of 474 events, 433 are represented in the direct network before filtering. In Chronology, open an entry to see its events. E identifies a reported act, including earlier transactions. In §39 the brothers sell jointly but receive different goods. The sale by Gunari probably recurs in §§145 and 176. Dorgotori’s gift is separate. Network counts require an associated direct tie. A claim forms part of the lawsuit and does not establish a transfer. Days retain the frequency given in the text.")}</p>
<p>{t("La copresencia reúne testigos de la misma lista, incluso cuando también tienen un título. En §§23 y 24 la lista se recupera por remisión. Testificar en etapas distintas de un pleito no crea por sí solo una relación directa.","Co-presence groups witnesses on the same list, including title holders. In §§23 and 24 the list is recovered by cross-reference. Testifying at different stages of a dispute does not establish a direct tie.")}</p>
<p>{t("La red directa reúne 1.716 testimonios de 1.607 unidades. R agrupa por referentes ordenados y predicado dentro de una categoría. F identifica el grupo documental. E se reserva a episodios individualizados. Una mención sin E queda fuera de esa ponderación. El filtro estricto califica el enunciado, sin convertir en segura la identidad del expediente.","The direct network contains 1,716 attestations of 1,607 units. R groups ordered referents and predicate within a category. F marks a documentary group. E is reserved for identified episodes. Mentions without E are excluded from that measure. The strict filter qualifies statements without making dossier identity certain.")}</p>
<p className="my-3"><Link className="underline" href="/recursos/ontologia-relacional-factoids">{t("Ontología relacional","Relational ontology")}</Link></p>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se identifican las personas","How individuals are identified")}</summary>
<p className="mt-3 text-base leading-7">{t("Una mención es la aparición de alguien en un pasaje. Un expediente reúne las menciones que se han podido atribuir a un mismo referente. La identificación se plantea cada vez que cabe preguntarse si dos menciones corresponden a la misma persona, incluso dentro de una sola entrada.","A mention is a reference to someone in a passage. A dossier brings together the mentions that can be assigned to a single referent. Identification becomes an issue whenever two mentions might refer to the same individual, even within a single entry.")}</p>
<ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se comparan las formas del nombre. Se examinan grafías, abreviaturas, patronímicos, sobrenombres y nombres de lugar. Se comprueba si una diferencia puede deberse a la escritura o a la forma de designar a alguien en cada contexto. La coincidencia del nombre sirve para localizar candidatos. Por sí sola deja abierta la posibilidad de homonimia.","Compare the forms of the name. Spellings, abbreviations, patronymics, bynames and place names are examined. Differences may arise from scribal practice or from the way someone is described in a particular context. A matching name identifies candidates. On its own it leaves open the possibility of namesakes.")}</li>
<li className="pl-1">{t("Se reconstruye el entorno inmediato de cada mención por separado. Se confrontan filiación, hermanos, cónyuge, casa de adscripción, cargo, lugar, bienes y participantes en la actuación. Importa cuánto distingue cada indicio a esa persona de otras que podrían llevar el mismo nombre. Compartir una filiación precisa suele ser más informativo que figurar repetidamente entre los testigos de una misma iglesia.","Reconstruct the immediate context of each mention separately. Parentage, siblings, spouse, religious house, office, locality, property and the other participants are compared. The value of each clue depends on how well it distinguishes the individual from possible namesakes. A specific statement of parentage usually tells us more than repeated appearances among the witnesses of the same church.")}</li>
<li className="pl-1">{t("Se comprueba la compatibilidad cronológica e institucional. Cuando se conoce la sucesión de jueces, abadesas o priores, se contrasta con los cargos y las actuaciones atribuidos a cada candidato. Antes de descartar una identidad por la distancia entre dos fechas se comprueba si ambas corresponden a actuaciones de la persona o si una fecha pertenece a la copia del relato.","Check chronological and institutional compatibility. Where the succession of rulers, abbesses or priors is known, it is compared with the offices and actions attributed to each candidate. Before a gap between dates can rule out an identification, we need to establish whether both dates concern the individual’s actions or whether one dates the copying of an account.")}</li>
<li className="pl-1">{t("Se buscan indicios en contra. Dos nombres iguales pueden ocupar lugares distintos en una partición. El “yo” de un relato puede designar a alguien distinto en el siguiente. También se comprueba si los indicios aparentemente coincidentes proceden de copias de un solo testimonio. La repetición de una noticia no aporta por sí misma una confirmación independiente.","Look for contrary evidence. Two identical names may occupy distinct positions in a division of property. The speaker behind the first-person pronoun may change from one account to the next. Apparently convergent clues may also derive from copies of a single record. Repetition alone supplies no independent corroboration.")}</li>
<li className="pl-1">{t("Se decide qué menciones reunir y cuáles conservar por separado. Antes de extender una identificación a otras entradas se revisan sus consecuencias para la genealogía, la sucesión en el cargo y la atribución de bienes y derechos. Cuando subsisten dos candidatos plausibles se mantiene abierta la atribución. Mantener separadas dos referencias tampoco demuestra que hubiera dos personas distintas.","Decide which mentions to group and which to keep apart. Before extending an identification to other entries, its implications for family relationships, succession to office and the attribution of property and rights are reviewed. Where two plausible candidates remain, the attribution is left open. Keeping two references separate as a precaution does not establish that they denote different people.")}</li>
</ol></details>
<details className="mt-5 border-t border-outline-variant/50 pt-4" data-ties-guide="">
<summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Los dos tipos de relación en el atlas","The two types of tie in the atlas")}</summary>
<p className="mt-3 text-base leading-7">{t("¿Qué permite vincular a dos personas? En Redes y en los factoides relacionales de Personas y expedientes, la distinción depende de dónde procede el vínculo. El texto puede expresar una relación entre ambas o puede documentar la participación de cada una en un mismo episodio. En este segundo caso, el atlas establece la asociación al comparar sus respectivas intervenciones.","What warrants linking two individuals? In Networks and in the relational factoids under People and dossiers, the distinction turns on the evidence for the tie. The text may describe a relationship between two people or record each person’s participation in the same episode. In the latter case, the atlas derives the association by comparing their respective roles.")}</p>
<h3 className="mt-6 font-headline text-lg font-bold text-primary">1. {modes[0][1]}</h3>
<p className="mt-3 font-semibold">{t("Categoría de relación directa","Direct relationship category")}</p>
<ul data-direct-categories="" className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{directCategories.map(([id,label])=><li key={id}>{label}</li>)}</ul>
<p className="mt-3 leading-7">{t("Dentro de Parentesco, la genealogía por generaciones ofrece otra forma de explorar las relaciones familiares registradas.","Within Kinship, the genealogy by generation offers another way of exploring the recorded family relationships.")}</p>
<h3 className="mt-6 font-headline text-lg font-bold text-primary">2. {modes[1][1]}</h3>
<p className="mt-2 leading-7">{t("La afiliación vincula a cada actante con el episodio en el que intervino. Por ejemplo, figurar como testigo es un atributo de una persona en un acto. Si dos personas atestiguaron ese mismo acto, el atlas las vincula por testimonio conjunto. Lo que comparten es la actuación como testigos. Para afirmar que se conocían o que estuvieron físicamente juntas habría que examinar otras indicaciones del pasaje.","Affiliation connects each actor to the episode in which they took part. For instance, acting as a witness is an attribute of an individual on a particular occasion. If two people witnessed the same act, the atlas links them through co-witnessing. What they share is their role as witnesses. Establishing acquaintance or physical co-presence would require further evidence from the passage.")}</p>
<p className="mt-3 font-semibold">{t("Tipo de afiliación","Affiliation type")}</p>
<ul data-affiliation-types="" className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{affiliationTypes.map(([id,label])=><li key={id}>{label}</li>)}</ul>

<p>{t("La proyección de una lista de testigos indica una afiliación común. La coocurrencia solo exige compartir entrada.","Projecting a witness list shows shared affiliation. Co-occurrence requires only a shared entry.")}</p>
</details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Alcance y límites de la consulta","Scope and limits of the evidence")}</summary>
<p className="mt-3 text-base leading-7">{t("Las casas religiosas conservaron noticias que podían servirles para administrar sus bienes y defender sus derechos. Un pleito puede hacernos visibles varias generaciones de una familia, mientras que de otras personas solo conocemos una actuación aislada. La frecuencia con que aparece alguien depende en parte de las circunstancias que llevaron a registrar y conservar esos actos.","Religious houses kept records that could help them administer property and defend their rights. A dispute may bring several generations of a family into view, while other individuals appear only once. The frequency with which someone appears depends in part on the circumstances that led to an act being recorded and the account preserved.")}</p>
<p className="mt-3 text-base leading-7">{t("Por ello el número de expedientes no equivale al de habitantes ni al de personas de condición servil. Para interpretar la posición de alguien en una red conviene abrir los testimonios que sostienen sus vínculos, distinguir la reiteración de un cargo de la diversidad de relaciones y contrastar el resultado con los expedientes que permanecen abiertos.","Dossier totals cannot serve as population figures or as counts of people of servile status. To interpret someone’s position in a network, examine the records underlying their ties, distinguish repeated appearances in one office from a variety of relationships and compare the result with unresolved identifications.")}</p>
</details>
</div></section>:<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Fuentes y datos","Sources and data")}</h2>{guideLinks}
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cómo citar el atlas","How to cite the atlas")}</h3>
<p id="atlas-citation" style={{overflowWrap:"anywhere"}} className="mt-3 leading-7">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Salvennor","Prosopographical Atlas of Servitude and Personal Bondage in Salvennor")}</em>. México Medieval · R1.28. <a className="text-primary underline" href="https://www.mexicomedieval.org/recursos/salvennor-prosopografia">https://www.mexicomedieval.org/recursos/salvennor-prosopografia</a></p>{copy}<p className="mt-3 text-base leading-7">{t("Para citar una ficha, copie su referencia de citación e indique la entrada (§) y la página. Para un vínculo directo, precise qué se afirma, acerca de quién y con qué reservas. Para una afiliación, identifique el episodio y el papel que comparten los participantes. Al citar un recuento, indique la fecha de consulta, la pestaña, el ámbito, los filtros y la unidad de cómputo. En una red especifique además el actante central, la profundidad y el criterio de recuento utilizado.","To cite a dossier, copy its citation reference and give the entry (§) and page. For a direct tie, specify the statement, whom it concerns and any qualifications. For an affiliation, give the episode and the participants’ shared role. When citing a count, state the access date, tab, scope, filters and counting unit. For a network, also give the focal actor, depth and counting criterion used.")}</p><h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Texto, traducción y estudios del manuscrito","Text, translation and manuscript studies")}</h3><p className="mt-3 leading-7">

Paolo Maninchedda &amp; Antonello Murtas (eds.), <em>Il condaghe di San Michele di Salvennor</em>, CUEC, 2003. ISBN 88-8467-142-6.</p>
<p className="my-3">{t("MM remite a la página inicial de cada entrada. El índice remite a §220 para Seraquín Querellu, pero el pasaje está en §240. En §241, línea 24, el aparato registra la variante Kerellu de Di Tucci.","MM gives the opening page of each entry. The index points to §220 for Seraquín Querellu, but the passage is in §240. At §241, line 24, the apparatus records Di Tucci’s variant Kerellu.")}</p>
<p>Paolo Merci, <em>Il condaghe di San Nicola di Trullas</em>, §§150, 182. Massimiliano Vidili, <a className="underline" href="https://www.filologiasarda.eu/files/documenti/pubblicazioni_pdf/bss1/03vidili.pdf#page=18">La cronotassi documentata degli arcivescovi di Torres dal 1065 al 1298</a>, pp. 90–92.</p>
</div></section>}
</>,
instructions:()=>!data?null:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas de certeza desigual. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir una entrada no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Elija Relaciones directas para consultar lo que el texto afirma de un actante respecto de otro. Elija Relaciones indirectas por afiliación para explorar la participación en episodios compartidos. La distancia gráfica no mide cercanía social.","Choose Direct ties for statements about one actor in relation to another. Choose Indirect ties through affiliation to explore participation in shared episodes. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
</>,
affiliation:()=>!data?null:<>
<details className="my-3 text-sm"><summary className="cursor-pointer font-semibold text-primary">{t("¿Cómo se evalúa la copresencia?","How is co-presence assessed?")}</summary>

<p>{t("En §§315 y 318 se reconstruye una sola donación probable de Muscu en Oruspe. Se conservan las dos listas y un único acontecimiento. El don de siervos evocado en §320 se cuenta aparte.","Entries 315 and 318 probably record a single gift by Muscu at Oruspe. Both lists are retained under one event. The gift of servants recalled in §320 is counted separately.")}</p>
<p>{t("En §§19 y 294 se conserva una compra en dos testimonios. Se distinguen el grupo de la compraventa y la lista de testigos. Compartir episodio no implica parentesco ni una acción recíproca.","Entries 19 and 294 record one purchase twice. The sale group and the witness list remain distinct. A shared episode does not imply kinship or reciprocal action.")}</p></details>
</>,
timeline:(timelineScope,shortcuts)=>!data?null:<>
{tab==="timeline"&&<>
 <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>{shortcuts}
 <div className="mt-3 max-w-3xl space-y-3 text-base leading-7">

<p>{t("El orden de las entradas combina registros de distintos abades. Las manos A y B corresponden a la transmisión castellana de época moderna. En §76 cambia la mano en la línea 6 y en §282 en la 52. Una ventana de registro no fecha por sí sola un negocio medieval.","The sequence combines registers of different abbots. Hands A and B belong to the early modern Castilian transmission. Changes occur at line 6 in §76 and line 52 in §282. A recording window does not itself date a medieval transaction.")}</p>
<p>{t("El año 1221 de §1 corresponde a la apertura de la memoria. En la serie de Bernardo se conservan títulos previos. En la de Plácido, §241 se sitúa tentativamente hacia 1140 por Galfredi de Ploague, mientras que §242 puede alcanzar finales de los años sesenta o principios de los setenta del siglo XII.","The year 1221 in §1 marks the opening of the record. Bernardo’s series includes earlier titles. In Plácido’s series, Galfredi of Ploague suggests a tentative date around 1140 for §241, whereas §242 may belong to the late 1160s or early 1170s.")}</p>
</div>
 {timelineScope}<div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar la tabla al expediente seleccionado","Limit the table to the selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-0 w-full sm:flex-1 text-sm">{t("Buscar entrada exacta (§) o contexto","Search exact entry (§) or context")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="§227, Bernardo, 1139"/></label><label className="min-w-0 max-w-full text-sm">{t("Evidencia cronológica del acto o registro","Chronological evidence for act or record")}<select className={cls+" mt-1 block max-w-full min-w-0"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>
 <SalvennorTimeline visible={timeResults} en={en} open={id=>{setTimeEntry(id);requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"}))}}/>
 {activeTimeDoc&&<article id="atlas-pasaje" style={{scrollMarginTop:115}} className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><div className="my-3 text-sm break-words"><h4 className="font-bold">{t("Acontecimientos identificados","Identified events")}</h4>{cautions[timeEntry]&&<p className="my-3 border-l-2 border-primary pl-3">{cautions[timeEntry][en?1:0]}</p>}{eventList.filter(e=>e[3].includes(Number(timeEntry))).map(e=><p className="my-2" key={e[0]}>{eventInfo(e[0],timeEntry,en?1:0)}</p>)}{Number(timeEntry)===21&&t("El prólogo describe matrimonios en conjunto.","The prologue discusses marriages collectively.")}{Number(timeEntry)===277&&t("Falta el inicio del pasaje. El acto queda sin identificar.","The opening is missing. The act remains unidentified.")}</div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>}
 <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>{setTimeEntry(d[0]);requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"}))}}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 
</>,
context:()=>!data?null:!current?null:<>
</>,
dossier:()=>!data||!current?null:<>

{selected==="S0931"&&<p className="my-3 border-l-2 border-primary pl-3">{sara[en?1:0]}</p>}
{identity&&<details><summary>{t("Formas reunidas en el expediente","Forms grouped in this dossier")}</summary>{identity[3].join(" · ")}</details>}
 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{modes[1][1]} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Afirmaciones directas incluidas en la red","Direct assertions included in the network")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{edgeFamily(e)} · {edgeVerb(e)} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("La red directa no incluye afirmaciones para este expediente.","The direct network includes no assertions for this dossier.")}</p>}
</>,
claim:()=>!data?null:<>
{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}
</>}}/>

}
