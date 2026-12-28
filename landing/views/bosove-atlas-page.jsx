"use client";
import {defaultWeight,WeightGuide} from "./ponderacion";
import AtlasView from "./atlas-view";
import {useState,useMemo,useEffect} from "react";
import {useTranslations} from "@/components/i18n/LocaleProvider";

import {engine,familiesRF} from "./ponderacion";
import terms from "./bosove/terms.json";
import entries from "./bosove/entries.json";
import actors from "./bosove/actors.json";
import facts from "./bosove/facts.json";
import episodes from "./bosove/episodes.json";
import eventList from "./bosove/events.json";
import cautions from "./bosove/cautions.json";
import extent from "./bosove/extent.json";
import payments from "./bosove/payments.json";
import roles from "./bosove/roles.json";
const eventMap=Object.fromEntries(eventList.map(row=>[row[0],row]));
function eventText(e,i){
 const [id,es,en,ns,g]=eventMap[e];
 return "E"+id+" · "+(i?en:es)+" · §"+ns.join(", §")+(ns.length>1?(g==="P"?(i?" (probable match)":" (correspondencia probable)"):(i?" (parallel accounts)":" (testimonios paralelos)")):"");
}
function eventInfo(e,n,i){
 const lines=payments[e]?.filter(row=>row[0]===Number(n)).map(row=>row[1+i])||[];
 return eventText(e,i)+(lines.length?(i?" · Consideration in the episode · ":" · Contraprestación del episodio · ")+lines.join(" / "):"");
}

const temporalGroups=[["context","Marco documental","Documentary context"],["sync","Sincronismo","Synchronism"],["record","Registro fechado","Dated record"],["parallel","Paralelo documental","Parallel record"],["fragment","Texto incompleto","Incomplete text"]];
const manuscriptSections=[],manuscriptUnits=["1","2","3","4","5"].map(id=>({id}));
const ranges={1:["1190 · cómputo pisano probable, 1189–1190","1190 · likely Pisan dating, 1189–1190"],15:["Antes de 1181 si se identifica a Albertu","Before 1181 if Albertu is correctly identified"]};
const raw={V:Object.fromEntries(terms.map(x=>[x[0],x])),D:[],R:[],N:{},T:{},H:[],U:{},tm:{},notes:{},classes:{},ct:{"Individual":"Individual","Institución":"Institution","Colectivo":"Collective","Otro referente":"Other referent"},Q:{E:["Expreso","Explicit"],I:["Inferencia fundamentada","Supported inference"],S:["En suspenso","Suspended"],P:["Probable","Probable"],D:["Controvertido","Disputed"],A:["Alegación","Allegation"]},M:{},times:{},X:{},blocked:[],episodes:{}};
const meta={rows:{},sub:{},labels:{conjugal:["Conyugalidad","Marriage"],parent:["Filiación y ascendencia","Parentage and descent"],collateral:["Parentesco colateral","Collateral kinship"],other:["Otros vínculos de parentesco","Other kinship ties"]},override:{},steps:{},aliases:{},hidden:[]};
const u={groups:[],groupRefs:[],notes48:{},documentary:{},evidence44:{list:["Lista de testigos","Witness list"],parallel:["Testimonios paralelos","Parallel accounts"],context:["Contexto procesal","Procedural context"]},types44:{wit:["Testimonio conjunto","Joint witnessing"],sale:["Compraventa","Sale"],suit:["Participación procesal","Participation in proceedings"]},events46:{},matches46:{},review47:[]};
const factsById=Object.fromEntries(facts.map(f=>[f[0],f]));const refs={},sectionMap=new Map(),versions={};
for(const [n,page,b,hand,k,l,r,y,group] of entries){
 const id=String(n),cat=temporalGroups.find(x=>x[0]===k);
 if(!sectionMap.has(b))sectionMap.set(b,[]);
 sectionMap.get(b).push(n);(versions[group]??=[]).push(id);
 raw.D.push([id,"f. "+page,b]);raw.H.push([id,k,b]);raw.U[id]=hand.split("");
 raw.tm[id]=[[1,2].map(i=>cat[i]+(l&&r?" · "+l+"–"+r:r?" · < "+r:"")+(y?(i===1?" · año mencionado ":" · year mentioned ")+y:"")+(ranges[n]?" · "+ranges[n][i-1]:""))];
 raw.tm[id].push(cautions[n]);raw.notes[id]=["§"+n,"F"+group];u.documentary[id]=[];
}
for(const [b,v] of sectionMap)manuscriptSections.push([b,b,({"Anónimo":"Anonymous","Sin asignar":"Unassigned"})[b]||b,v.length+" §"]);
for(const [k,v] of Object.entries(versions))if(v.length>1){

u.matches46[k]=[v,"probable","Compra común probable. La garantía de §12 y la dotación de §19 se distinguen.","Probably the same purchase. The guarantee in §12 and the endowment in §19 are distinct."];u.review47.push(k)
}
delete raw.ct["Otro referente"];
Object.assign(raw.ct,{"Referente sin individualizar":"Unidentified referent","Fórmula u oficio":"Formula or office","Referente institucional probable":"Probable institution"});
for(const [id,[name,c,aliases]] of Object.entries(actors)){
 raw.N[id]=[name,actors[id][3]];
 raw.classes[id]=c;refs[id]=[id,name,new Set(),0,[]];if(aliases.length)u.notes48[id]=[null,null,null,aliases];
}
function add(a,f){
 const e=f[1],p=refs[a];p[2].add(e);p[4].push(f);
 if(!u.documentary[e].includes(a))u.documentary[e].push(a);
}
for(const [id,n,a,i,b,cat,g,unit,family,event,effect] of facts){
 const e=String(n),key=terms[i][0];
 if(unit&&cat==="kin")meta.sub[id]=key.startsWith("cónyuge")?"conjugal":/^(padre|madre|hij[oa]|descendiente|abuelo|abuela|nieta|es nieto|progenitor|adopta)/u.test(key)?"parent":/^(herman|primo|sobrino|es sobrino|tío)/u.test(key)?"collateral":"other";
 if(unit){raw.R.push([id,e,key,a,b,g]);meta.rows[id]=[g,unit,family,event,cat,effect,""];raw.M[key]=cat;if(event)raw.episodes[id]=event}
 raw.times[id]=[raw.U[e].join("/"),family,["estado","vinculo"].includes(effect)||!b,effect==="eventual",g];

 raw.M[key]??=cat;
 const f=[b?"R":"A",e,key,b||factsById[id][11],g,id];add(a,f);if(b&&a!==b)add(b,f);
 const episode=factsById[id][12];(raw.X[id]??=[]).push([0,1].map(i=>eventInfo(episode,n,i)));
 if(extent[id])(raw.X[id]??=[]).push(extent[id]);
}

for(const [id,a,es,en,g] of roles){
 const e=String(factsById[id][1]);refs[a][2].add(e);if(!u.documentary[e].includes(a))u.documentary[e].push(a);
 raw.X[id].push([es+" · "+actors[a][0]+" · "+g,en+" · "+actors[a][3]+" · "+g])
}
episodes.forEach(([n,k,m,proof],i)=>{
 const e=String(n),key="i:"+k,id="group:"+i,ref="g"+i;
 raw.V[key]=u.types44[k];raw.M[key]="affiliation";
 u.groups.push([e,k,m,proof,m.flatMap((_,a)=>m.slice(a+1).map((_,b)=>[a,a+b+1])),i+1]);u.groupRefs.push(ref);
 if(k==="sale"&&[12,19].includes(n))u.events46[ref]=["purchase12","12",...u.types44[k]];
 for(const a of m)add(a,["R",e,key,String(i+1),proof==="list"?"E":"I",id]);
});
raw.P=Object.values(refs).map(([a,b,c,_,f])=>[a,b,[...c].sort((x,y)=>x-y).join(","),f.length,f]);
const labels={},readings50={},readings54={};
const unitLabel=(u,en)=>(en? "Bifolium ":"Bifolio ")+u.id;
const temporalGroup=h=>h?.[1]||"context";
const forwardDescent=new Set(["padre","madre","progenitor","adopta"]);
const reverseDescent=k=>["descendiente inmediato de","hijo","hija","hijas","descendiente","descendiente de"].includes(k);
const norm=(s)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sortDoc=(a,b)=>parseInt(a)-parseInt(b)||a.localeCompare(b);
export default function BosoveAtlasPage(){
 const [preview,setPreview]=useState(0);
 useEffect(()=>{const width=Number(new URLSearchParams(window.location.search).get("mobile"));if(window.self===window.top&&[320,360,390,412].includes(width))setPreview(width)},[]);
 return preview?<iframe title="Bosove" width={preview} height="844" style={{display:"block",maxWidth:"100%",margin:"auto",border:0}} src="/recursos/bosove-prosopografia?revision=128-3985"/>:<BosoveContent/>
}
function BosoveContent(){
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
 const filtered=people.filter(p=>(!referent||raw.classes[p[0]]===referent)&&(!q||norm(name(p[0])+" "+(readings50[p[0]]?.[1]||"")+" "+p[1]+" "+(u.notes48[p[0]]?.[3]||[]).join(" ")+" "+p[0]+" "+p[4].map(f=>f[5]).join(" ")+" "+(catalog?.notes48[p[0]]?.[3].join(" ")||"")).includes(norm(q)))&&
   ((kind||status)?p[4].some(([g,e,k,v,md,id])=>(!status||md===status)&&(via!=="indirect"||!personProof||groups44[Number(id.slice(6))]?.[3]===personProof)&&(!kind||g===kind)&&sectionEntries.has(e)&&(!entry||entry===e)&&(!via||(via==="indirect")===k.startsWith("i:"))&&(!family||(meta.rows[id]?.[4]||data?.M[k])===family)&&(!role||role===k||(role.startsWith("i:")&&k.startsWith("i:")&&k.slice(2).split("+").includes(role.slice(2))))&&(!term||term===v)):p[2].split(",").some(e=>sectionEntries.has(e)&&(!entry||entry===e))))
   .sort((a,b)=>a[1].localeCompare(b[1]));
 const current=byId.get(selected);const identity=current&&catalog?.notes48[current[0]];const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);
 const sectionRow=(id)=>manuscriptSections.find(s=>s[0]===byDoc.get(id)?.[2]);
 const sectionLabel=(id)=>sectionRow(id)?.[en?2:1]??t("Sección no identificada","Unidentified section");

 const contextLabel=id=>sectionLabel(id)+" · "+(raw.notes[id]||[]).join(", ");
 const chronLabel=id=>raw.tm[id].map(a=>a[en?1:0]).join(" / ");
 const materialLabel=(id)=>(data?.U[id]||[]).map(k=>manuscriptUnits.find(u=>u.id===k)).filter(Boolean).map(u=>unitLabel(u,en)).join(" / ");
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||((/^§\s*\d+(?:bis)?$/i.test(timeQuery.trim())||/^\d{1,3}$/.test(timeQuery.trim()))?d[0].toLowerCase()===timeQuery.trim().toLowerCase().replace(/^§\s*/,""):norm([d[0],d[1],sectionLabel(d[0]),cautions[d[0]]?.[en?1:0],chronLabel(d[0]),materialLabel(d[0]),contextLabel(d[0]),h?.[2]??""].join(" ")).includes(norm(timeQuery).trim().replace(/^§\s*/,""))))});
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
<p><b>{t("Vínculo","Tie")}</b> · {/^B40\.05(58|60|62|64)$/.test(id)?(id==="B40.0560"?t("Dos días, periodicidad mensual probable","Two days, monthly recurrence probable"):t("Dos días al mes","Two days per month")):pr?t("Prospectivo","Prospective"):t("Sin extender su vigencia fuera del relato","Duration beyond the account undetermined")}</p>

<p><b>{t("Registro","Record")}</b> · {t("1190 en el encabezamiento. Cómputo pisano probable.","1190 in the heading. Likely Pisan reckoning.")}</p>
<p><b>{t("Copia","Copy")}</b> · {t("Bifolio","Bifolium")} {h} · {t("Décadas de 1220 o 1230 como pronto, según Cau citado por Soddu. Datación discutida.","1220s or 1230s at the earliest according to Cau as cited by Soddu. Dating disputed.")}</p>
</details>};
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
   else if(["hermandad","cónyuge de","nepote de","hermano","hermana","hermanos de","hermanastra"].includes(k))return 0;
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
 const registerTitle=t("Bifolio","Bifolium"),registerValue=period,changeRegister=(v)=>{setPeriod(v);setNetEntry("")};

 const searchHint="Nikita, Marcusa, BO175",referentOptions=Object.entries(raw.ct).map(([k,v])=>[k,en?v:k]),modalityOptions=Object.entries(raw.Q).map(([k,v])=>[k,v[en?1:0]]);


const example=[t("Petru Gusaj y Barusone","Petru Gusaj and Barusone"),t("Tres entradas, §§12, 17 y 19. La viña de §17 constituye otra venta. §§12 y 19 probablemente documentan una misma compra de tierra.","Three entries, §§12, 17 and 19. The vineyard in §17 is a separate sale. Entries 12 and 19 probably record a single purchase of land."),"BO145"];
 const corpusName="Bosove",showTime=six;
 return <AtlasView model={{edges,cases:['1','3','12','15','18','19','22','40'],multipleCount:total44(scoped44.filter(g=>g[1].includes("+"))),section,scoped44,layers,historyCount,families,familyLabel,byId,activeNetwork,occ,catalog,matchesEntry,freq,pairKey,aff,groups44,layer,proof,sectionEdges,weights,directWeight,evidenceGrade,effect,gene,networkFamily,meta,kinshipStep,tab,scope,netEntry,data,strictMode,branch,collateral,query,norm,name,searchAlias,en,focusId,depth,projection,historical,weightMode,t,search,choose,cls,setClaim,err,people,docs,directTotal,componentCount,panel,setTab,lastMode,setTimeOnlySelected,setTimeGroup,setTimeQuery,setTimeEntry,setTimePage,btn,documentGroup,chooseSection,manuscriptSections,sectionEntries,unitFilter,unitLabel,manuscriptUnits,title,modes,setScale,setDirectWeight,setGrade,setEffect,setNetworkFamily,directCategories,setLayer,affiliationTypes,setBranch,setFreq,proofFilter,setProof,setWeightMode,setIncidence,setDocProjection,setNetEntry,source,setDepth,registerTitle,registerValue,changeRegister,phases,dating,setDating,temporalGroups,setStrictMode,example,clearNet,reset,selected,scale,descendantsOf,claim,describe,materialLabel,chronLabel,shownDoc,setDoc44,docList,docMembers,open44,total44,links36,entries36,chosen36,setEventEntry,layerLabel,reconciliation,proofName,q,setQ,setPage,searchHint,kind,setKind,setStatus,setVia,setPersonProof,setFamily,setTerm,setRole,categories,groupTitle,entry,setEntry,via,family,role,options,roleLabel,personProof,terms,term,referent,setReferent,referentOptions,status,modalityOptions,filtered,matches,page,setUnitFilter,sectionLabel,current,corpusName,sortDoc,renderFact,showTime}} slots={{
header:()=><>
<header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Bosove","Prosopographical Atlas of Servitude and Personal Bondage in Bosove")}</h1><p className="mt-2 text-xl italic">Condaghe de Bosove <span className="text-base">(Condaghe di Barisone II di Torres)</span></p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de las 40 entradas del Condaghe de Bosove. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the 40 entries of the Condaghe de Bosove. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
</>,
summary:()=>!data?null:<>


<p className="mb-4 text-xs">{t("R1.4 · 624 afirmaciones · 40 entradas · 233 expedientes, incluidos colectivos, instituciones y referentes anónimos.","R1.4 · 624 assertions · 40 entries · 233 dossiers including groups, institutions and unnamed referents.")}</p>
</>,
editorial:(copy,guideLinks)=>!data?null:<>
{tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Metodología","Methodology")}</h2>{guideLinks}

<div className="space-y-4 leading-7">
<p>{t("Cada afirmación refiere una lectura localizada. El expediente reúne menciones compatibles. Se distinguen personas, grupos e instituciones. Un nombre compartido por sí solo no basta para reunir dos expedientes. Los colectivos sin desglose se conservan como tales.","Each assertion records a reading tied to a passage. Dossiers group compatible mentions and distinguish people, groups and institutions. A shared name alone cannot establish identity. Unspecified collectives remain groups.")}</p>
<p>{t("Distingo lo expreso (E), lo probable (P) y la inferencia fundamentada (I). Un testimonio expreso de una reclamación acredita la reclamación. Su desenlace requiere evidencia propia. La red directa exige dos extremos identificables y un predicado. La red estricta exige además formulación expresa y excluye pretensiones y supuestos condicionales.","I distinguish explicit wording (E), probable readings (P) and supported inference (I). A documented claim establishes that a claim was made. Its outcome needs independent evidence. Direct ties require two identifiable endpoints and a predicate. Strict ties also require explicit wording and exclude claims and contingencies.")}</p>
<p>{t("En §3 se registran tres pedes en tres hijos. El reparto de uno por hijo se mantiene como interpretación y no se suma al total. En §18 Nikita es testigo y servu. La venta recae sobre la viña. En §40 la periodicidad mensual no autoriza convertir todos los derechos personales del registro en prestaciones laborales.","Entry 3 records three pedes in three children. One per child is an interpretation and adds nothing to the total. In §18 Nikita is both witness and servu. The vineyard is sold. The monthly interval in §40 cannot be extrapolated to interpret all rights in people as labour services.")}</p>
<p>{example[1]} {t("Conyugalidad se incluye en parentesco. La copresencia en una lista se estudia por afiliación y la coincidencia en una entrada mediante coocurrencia. Los grupos territoriales sirven para filtrar el registro. Los grupos documentales de la ponderación reúnen testimonios paralelos.","Marriage falls under kinship. Affiliation tracks shared lists and episodes, and co-occurrence tracks shared entries. Territorial groups filter the register. Documentary groups used for weighting bring together parallel accounts.")}</p>
<WeightGuide en={en}/></div>
</div></section>:<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Fuentes y datos","Sources and data")}</h2>{guideLinks}
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cómo citar el atlas","How to cite the atlas")}</h3>
<p id="atlas-citation" style={{overflowWrap:"anywhere"}} className="mt-3 leading-7">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Bosove","Prosopographical Atlas of Servitude and Personal Bondage in Bosove")}</em>. México Medieval · R1.4. <a className="text-primary underline" href="https://www.mexicomedieval.org/recursos/bosove-prosopografia">https://www.mexicomedieval.org/recursos/bosove-prosopografia</a></p>{copy}
<p className="mt-4">{t("Indique la entrada, el folio, el identificador de la afirmación y, para redes, el filtro y la medida elegidos.","Cite entry, folio, assertion identifier and, for networks, the filter and measure selected.")}</p>
<p className="mt-4">Archivio Capitolare di Pisa, Fondo Diplomatico, ff. 1r–10v. G. Meloni, A. Dessì Fulgheri, <em>Mondo rurale e Sardegna del XII secolo. Il condaghe di Barisone II di Torres</em>, Liguori, 1994, pp. 125–136, 141–181.</p>
<p className="mt-4">A. Soddu, <a className="underline" href="https://iris.unica.it/retrieve/af439936-1d95-40fe-ab15-055034a51cb7/56-88-PB.pdf">La fondazione e dotazione di Bosove</a>, p. 24, nn. 16–17, {t("tablas","tables")} 1–3. E. Cau (2000), pp. 385–386, n. 167, {t("citado por Soddu","cited by Soddu")}.</p>
</div></section>}
</>,
instructions:()=>!data?null:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas de certeza desigual. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir una entrada no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Elija Relaciones directas para consultar lo que el texto afirma de un actante respecto de otro. Elija Relaciones indirectas por afiliación para explorar la participación en episodios compartidos. La distancia gráfica no mide cercanía social.","Choose Direct ties for statements about one actor in relation to another. Choose Indirect ties through affiliation to explore participation in shared episodes. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
</>,
affiliation:()=>!data?null:<>
<details className="my-3 text-sm"><summary className="cursor-pointer font-semibold text-primary">{t("¿Cómo se evalúa la copresencia?","How is co-presence assessed?")}</summary>
<p>{example[1]} {t("El consentimiento de los hijos se registra en §19. Compartir una lista de testigos no demuestra parentesco.","The children’s consent is recorded in §19. A shared witness list does not establish kinship.")}</p></details>
</>,
timeline:(timelineScope,shortcuts)=>!data?null:<>
{tab==="timeline"&&<>
 <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>{shortcuts}
 <div className="mt-3 max-w-3xl space-y-3 text-base leading-7">

<p>{t("Un cuaderno de diez folios une 1 con 10, 2 con 9, 3 con 8, 4 con 7 y 5 con 6. Las 40 entradas son divisiones editoriales. El margen de 5v repite el inicio de §13. El texto se interrumpe en §40.","One quire of ten leaves pairs 1 with 10, 2 with 9, 3 with 8, 4 with 7 and 5 with 6. The 40 entries are editorial divisions. The margin of 5v repeats the start of §13. The text breaks off in §40.")}</p>
<p>{t("La edición de 1994 propone fines del XII o primer cuarto del XIII. Para la copia sigo provisionalmente a Cau a través de Soddu. El inventario de 1321 y la memoria de 1420 documentan la transmisión. Los paralelos de límites no prolongan la dependencia personal.","The 1994 edition proposes the late twelfth or first quarter of the thirteenth century. For the surviving copy I provisionally follow Cau through Soddu. The 1321 inventory and 1420 memorandum document transmission. Parallel boundary descriptions cannot establish continuing personal dependence.")}</p>
</div>
 {timelineScope}<div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar la tabla al expediente seleccionado","Limit the table to the selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-0 w-full sm:flex-1 text-sm">{t("Buscar entrada exacta (§) o contexto","Search exact entry (§) or context")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="§15, Albertu, 1190"/></label><label className="min-w-0 max-w-full text-sm">{t("Evidencia cronológica del acto o registro","Chronological evidence for act or record")}<select className={cls+" mt-1 block max-w-full min-w-0"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>

<BosoveTimeline visible={timeResults} en={en} selected={timeEntry} open={id=>{setTimeEntry(id);requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"}))}}/>
{activeTimeDoc&&<article id="atlas-pasaje" style={{scrollMarginTop:115}} className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><div className="my-3 text-sm break-words"><h4 className="font-bold">{t("Episodios y descripciones","Episodes and descriptions")}</h4>{eventList.filter(e=>e[3].includes(Number(timeEntry))).map(e=><p className="my-2" key={e[0]}>{eventInfo(e[0],timeEntry,en?1:0)}</p>)}</div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>} <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>{setTimeEntry(d[0]);requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"}))}}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 
</>,
context:()=>!data?null:!current?null:<>
</>,
dossier:()=>!data||!current?null:<>


{roles.filter(r=>r[1]===selected).map(([id,a,es,eng,g])=><p key={id+a} className="my-2 text-sm">{id} · {en?eng:es} · {qualifier(g)}</p>)}
{identity&&<details><summary>{t("Formas reunidas en el expediente","Forms grouped in this dossier")}</summary>{identity[3].join(" · ")}</details>}
 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{modes[1][1]} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Afirmaciones directas incluidas en la red","Direct assertions included in the network")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{edgeFamily(e)} · {edgeVerb(e)} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("La red directa no incluye afirmaciones para este expediente.","The direct network includes no assertions for this dossier.")}</p>}
</>,
claim:()=>!data?null:<>
{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p>{raw.X[claim]?.map((x,i)=><p key={i}>{x[en?1:0]}</p>)}<details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}
</>}}/>

}

function BosoveTimeline({visible,en,open,selected}){
 const [pick,setPick]=useState("");
 const t=(es,eng)=>en?eng:es;
 const list=[
 ["gift",t("Donación · §1","Gift · §1"),t("Antes de 1175 o en 1177","Before 1175 or in 1177"),[1],t("Soddu propone dos lecturas del mismo pasaje. Podría formalizar una donación anterior a 1175 o recoger el acto del 28 de mayo de 1177.","Soddu offers two readings of the passage. It may formalise a gift made before 1175 or record the act of 28 May 1177.")],
 ["office",t("Albertu · §15","Albertu · §15"),t("Antes de 1181, si se identifica","Before 1181 if identified"),[15],t("El límite depende de identificar al arzobispo. No se extiende a las demás adquisiciones de viñas.","This limit depends on the archbishop’s identity. It does not date the other vineyard acquisitions.")],
 ["record",t("Registro · f. 1r","Record · f. 1r"),t("1190 · posible estilo pisano","1190 · possible Pisan style"),[1],t("El encabezamiento da 1190. En estilo pisano corresponde al intervalo del 25 de marzo de 1189 al 24 de marzo de 1190. Las adquisiciones recordadas pueden ser anteriores.","The heading gives 1190. In Pisan style this runs from 25 March 1189 to 24 March 1190. The acquisitions recalled may be earlier.")],
 ["edition",t("Copia · edición de 1994","Copy · 1994 edition"),t("Fines del XII – primer cuarto del XIII","Late 12th – first quarter of 13th c."),null,t("La banda representa una propuesta paleográfica aproximada para el cuaderno entero. El inicio es esquemático.","The band represents an approximate palaeographical proposal for the whole quire. Its starting point is schematic.")],
 ["cau",t("Copia · Cau vía Soddu","Copy · Cau via Soddu"),t("Décadas de 1220 o 1230 en adelante","1220s or 1230s onwards"),null,t("Datación preferida provisionalmente para el mismo testimonio. El extremo derecho queda abierto. Los cinco bifolios forman un solo cuaderno.","Provisional preferred dating of the same witness. The right end is open. All five bifolia form one quire.")],
 ["trans",t("Memoria de límites · 1420","Boundary record · 1420"),"",[31,38,39,40],t("Los paralelos territoriales documentan la transmisión de la memoria de los límites. No demuestran que continuaran los derechos sobre las personas.","Territorial parallels document the transmission of boundary information. They do not establish continuing rights over people.")],
 ["other",t("Sin año propio del acto","No individual year for the act"),"",entries.map(d=>d[0]).filter(n=>n!==1&&n!==15),t("Estos actos se sitúan por contexto, por secuencias internas o por paralelos. El año del registro no sustituye una fecha individual.","These acts are contextualised through internal sequences or parallels. The register year cannot supply an individual date.")]
 ].map(([id,title,sub,ids,note])=>({id,title,sub,note,docs:visible.filter(([n])=>!ids||ids.includes(+n))}));
 const chosen=list.find(r=>r.id===pick&&r.docs.length);
 const x=y=>280+(y-1160)*6.45;
 return <section className="my-6 border-y border-primary/20 py-4">
 <h3 className="text-lg font-bold text-primary">{t("Línea de tiempo · horizontes documentales","Timeline · documentary horizons")}</h3>
 <p className="my-2 text-sm">{t("Seleccione una banda para abrir sus entradas. Las dos últimas filas proponen fechas alternativas para una misma copia.","Select a band to open its entries. The last two rows give alternative dates for the same copy.")}</p>
 <div className="overflow-x-auto" tabIndex={0}><svg viewBox="0 0 900 300" className="w-full min-w-[720px]" role="group" aria-label={t("Fechas e intervalos de Bosove","Bosove dates and intervals")}>
 <defs><pattern id="bosove-hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 L6 0" stroke="#80628d" strokeWidth="2"/></pattern></defs>
 {[1160,1170,1180,1190,1200,1210,1220,1230,1240,1250].map(y=><g key={y}><line x1={x(y)} x2={x(y)} y1={26} y2={296} stroke="#c6bdc4" strokeDasharray="3 4"/><text x={x(y)} y={17} fontSize={12} textAnchor="middle" fill="#59475c">{y}</text></g>)}
 {list.slice(0,5).map(({id,title,sub,docs},i)=>{
 const action=()=>docs.length&&setPick(id),end=x(i===0?1175:1181);
 return <g key={id} transform={"translate(0 "+(53+54*i)+")"} role="button" aria-label={title+" · "+sub+" · "+docs.length} aria-pressed={chosen?.id===id} aria-disabled={!docs.length} tabIndex={docs.length?0:-1} onClick={action} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();action()}}} style={{cursor:docs.length?"pointer":"default",opacity:docs.length?1:.35}}>
 <rect x={1} y={-24} width={898} height={49} rx={5} fill={chosen?.id===id?"#f1e8ef":"transparent"}/>
 <text x={8} y={-3} fontSize={15} fontWeight="bold" fill="#390f36">{title}</text><text x={8} y={15} fontSize={13} fill="#59475c">{sub}</text>
 {i<2&&<g fill="#390f36"><path d={"M"+end+" 0 H280 m10 -7 l-10 7 10 7"} fill="none" stroke="#390f36" strokeWidth={3}/><circle cx={end} cy={0} r={5} fill="white" stroke="#390f36" strokeWidth={2}/>{!i&&<circle cx={x(1177)} cy={0} r={5}/>}<text x={end+30} y={5} fontSize={13}>{i===0?t("o 1177","or 1177"):"< 1181"}</text></g>}
 {i===2&&<><rect x={x(1189)} y={-10} width={x(1190)-x(1189)} height={20} fill="#bd801c"/><text x={x(1190)+10} y={5} fontSize={13}>1189–1190</text></>}
 {i===3&&<rect x={x(1180)} y={-8} width={x(1225)-x(1180)} height={16} rx={4} fill="url(#bosove-hatch)" stroke="#80628d"/>}
 {i===4&&<><rect x={x(1220)} y={-8} width={x(1240)-x(1220)} height={16} rx={4} fill="#23695f"/><path d={"M"+x(1240)+" 0 H872 m-9 -7 l9 7 -9 7"} stroke="#23695f" strokeWidth={3} fill="none"/></>}
 </g>})}</svg></div>
 <p className="my-2 text-xs">{t("Las flechas indican límites abiertos. La trama representa una datación aproximada. La banda dorada sitúa el registro, no cada acto.","Arrows indicate open limits. Hatching indicates approximate dating. Gold marks the record, not the date of each act.")}</p>
 <div className="flex flex-wrap gap-2 mt-3">{list.map(r=><button type="button" key={r.id} disabled={!r.docs.length} aria-pressed={chosen===r} className={"min-h-11 rounded border px-3 py-2 text-sm disabled:opacity-40 "+(chosen===r?"bg-primary text-white":"text-primary")} onClick={()=>setPick(r.id)}>{r.title} ({r.docs.length})</button>)}</div>
 <div aria-live="polite">{chosen&&<div className="my-4 border-l-2 border-primary pl-3 text-sm"><strong>{chosen.title} · {chosen.sub}</strong><p className="mt-1">{chosen.note}</p><div className="flex flex-wrap gap-2 mt-2">{chosen.docs.map(([n])=><button type="button" className={"min-h-11 min-w-11 rounded border px-2 "+(selected===n?"bg-primary text-white":"text-primary underline")} key={n} onClick={()=>open(n)}>§{n}</button>)}</div></div>}</div>
 <p className="mt-4 text-sm">{t("Transmisión posterior · 1321, inventario. 1420, memoria de límites. Se muestran fuera de la escala medieval del cuaderno.","Later transmission · 1321, inventory. 1420, boundary record. Both lie outside the scale used for the quire.")}</p>
 </section>
}
