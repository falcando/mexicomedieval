"use client";
import {defaultWeight,WeightGuide} from "./ponderacion";
import AtlasView from "./atlas-view";
import {useState,useMemo,useEffect} from "react";
import {engine,familiesRF} from "./ponderacion";

import {useTranslations} from "@/components/i18n/LocaleProvider";
import model from "./carte-volgari/public.json";
const {terms,entries,actors,facts,episodes}=model;
const temporalGroups=[["range","Intervalo","Interval"],["date","Fecha de año y mes o día","Year and month or day"],["approx","Aproximación","Approximation"]];
const manuscriptSections=[["n","Cartas numeradas","Numbered charters",21],["s","Suplementos","Supplements",8]], manuscriptUnits=entries.map(d=>({id:d.id})),unitLabel=(u,en)=>"§"+u.id;
const cautions={},D=Object.fromEntries(entries.map(d=>[d.id,d]));
const raw={V:Object.fromEntries(terms.map(x=>[x[0],x])),D:[],R:[],N:{},T:{},H:[],U:{},tm:{},notes:{},classes:{},ct:{"Individual":"Individual","Institución":"Institution","Colectivo":"Collective","Otro referente":"Other referent"},Q:{E:["Expreso","Explicit"],I:["Inferencia fundamentada","Supported inference"],S:["En suspenso","Suspended"],P:["Probable","Probable"],D:["Controvertido","Disputed"],A:["Alegación","Allegation"]},M:{},times:{},X:{},blocked:[],episodes:{}};
const meta={rows:{},sub:{},labels:{conjugal:["Conyugalidad","Marriage"],parent:["Filiación y ascendencia","Parentage and descent"],collateral:["Parentesco colateral","Collateral kinship"],other:["Otros vínculos de parentesco","Other kinship ties"]},override:{},steps:{},aliases:{},hidden:[]};
const u={groups:[],groupRefs:[],notes48:{},documentary:{},evidence44:{list:["Lista de testigos","Witness list"],parallel:["Testimonios paralelos","Parallel accounts"],context:["Contexto procesal","Procedural context"]},types44:{wit:["Testimonio conjunto","Joint witnessing"],sale:["Compraventa","Sale"],suit:["Participación procesal","Participation in proceedings"]},events46:{},matches46:{},review47:[]};
const factsById=Object.fromEntries(facts.map(f=>[f[0],f]));const refs={},sectionMap=new Map(),versions={};

raw.ct={individual:"Individual","institución":"Institution",colectivo:"Collective","oficio genérico":"Generic office","anónimo o funcional":"Anonymous or functional"};
raw.Q={E:["Expreso","Explicit"],P:["Probable","Probable"],I:["Inferencia","Inference"]};
raw.V=Object.fromEntries(terms.map(([k,...v])=>[k,v]));
u.types44.logu=["Testigos de logu","Logu witnesses"];meta.strict={};
for(const {id,pages,section,dating,date,note} of entries){
raw.D.push([id,pages,section]);raw.H.push([id,dating,section]);raw.U[id]=[id];raw.tm[id]=[[date,date],note];cautions[id]=note;raw.notes[id]=["§"+id,pages];u.documentary[id]=[]}
for(const [id,[name,c,aliases]] of Object.entries(actors)){
 raw.N[id]=[name,actors[id][3]];
 raw.classes[id]=c;refs[id]=[id,name,new Set(),0,[]];if(aliases.length)u.notes48[id]=[null,null,null,aliases];
}
function add(a,f){
 const e=f[1],p=refs[a];p[2].add(e);p[4].push(f);
 if(!u.documentary[e].includes(a))u.documentary[e].push(a);
}

for(const [id,e,a,key,b,cat,g,unit,family,event,effect,detail,loc,sub,strict,time,ep,plane] of facts){
if(sub)meta.sub[id]=sub;meta.strict[id]=!!strict;
 if(unit){raw.R.push([id,e,key,a,b,g]);meta.rows[id]=[g,unit,family,event,cat,effect,""];raw.M[key]=cat;if(event)raw.episodes[id]=event}

raw.M[key]??=cat;raw.times[id]=model.times[time];
if(detail&&!b)raw.T[detail]=raw.N[detail]=[detail,model.texts[detail]||detail];const f=[b?"R":"A",e,key,b||detail,g,id];add(a,f);if(b&&a!==b)add(b,f);
raw.X[id]=[["Localizador · "+loc+" · "+ep,"Locator · "+loc+" · "+ep]];
if(a===b&&key==="alma")raw.X[id].push(["Disponente y beneficiario espiritual de la misma disposición.","Grantor and spiritual beneficiary of the same disposition."]);if(detail&&b)raw.X[id].push([detail,model.texts[detail]||detail]);
}
episodes.forEach(([n,k,m,proof],i)=>{
 const e=String(n),key="i:"+k,id="group:"+i,ref="g"+i;
 raw.V[key]=u.types44[k];raw.M[key]="affiliation";
 u.groups.push([e,k,m,proof,m.flatMap((_,a)=>m.slice(a+1).map((_,b)=>[a,a+b+1])),i+1]);u.groupRefs.push(ref);

raw.X[id]=episodes[i][4].map(x=>[x,x]);
 for(const a of m)add(a,["R",e,key,String(i+1),proof==="list"?"E":"I",id]);
});
raw.P=Object.values(refs).map(([a,b,c,_,f])=>[a,b,[...c].sort((x,y)=>x-y).join(","),f.length,f]);
const labels={},readings50={},readings54={};
for(const [es,en] of Object.entries({"condición servil probable":"probable unfree status","ambas compras":"both purchases","ambas donaciones":"both gifts","don y acuerdo":"gift and agreement"}))raw.N[es]=[es,en];const temporalGroup=h=>h?.[1]||"context";

const forwardDescent=new Set(["abuela","abuelo","anc"]),reverseDescent=k=>["hijo","hijastro","neta"].includes(k);
const norm=(s)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sortDoc=(a,b)=>entries.findIndex(d=>d.id===a)-entries.findIndex(d=>d.id===b);
export default function CarteAtlasPage(){const {locale}=useTranslations();const en=locale==="en";const t=(es,eng)=>en?eng:es;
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
 const materialLabel=id=>cautions[id]?.[en?1:0]||"";
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||((/^§\s*(?:\d+|[A-H])$/i.test(timeQuery.trim())||/^\d{1,3}$/.test(timeQuery.trim()))?d[0].toLowerCase()===timeQuery.trim().toLowerCase().replace(/^§\s*/,""):norm([d[0],d[1],sectionLabel(d[0]),cautions[d[0]]?.[en?1:0],chronLabel(d[0]),materialLabel(d[0]),contextLabel(d[0]),h?.[2]??""].join(" ")).includes(norm(timeQuery).trim().replace(/^§\s*/,""))))});
 const activeTimeDoc=byDoc.get(timeEntry);
 const browseTimeEntry=(id)=>{setUnitFilter("");reset();setSection(byDoc.get(id)?.[2]??"");setSelected("");setEntry(id);setTab("people");setClaim("");};
 const chooseSection=(s)=>{setNetEntry("");setUnitFilter("");setSection(s);setNetworkFamily("");setPage(0);setEntry("");setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("");setTimeOnlySelected(false);setClaim("");};





 const componentCount=useMemo(()=>{const adj=new Map();for(const rawEdge of raw.R.filter(e=>!raw.blocked.includes(e[0])&&!meta.hidden.includes(e[0]))){const e=rawEdge.map((x,i)=>i===3||i===4?weights.node(x):x);adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop())||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id)=>{setSelected(id);setClaim("");};const reset=()=>{setStatus("");setReferent("");setQ("");setTerm("");setRole("");setEntry("");setKind("");setVia("");setPersonProof("");setFamily("");setPage(0);};
 const edgeFamily=(e)=>[familyLabel(meta.rows[e[0]]?.[4]||data?.M[e[2]]||""),meta.labels[meta.sub[e[0]]]?.[en?1:0]].filter(Boolean).join(" · ");
 const edgeVerb=(e)=>meta.override[e[0]]?.[en?1:0]||relationLabel(e[2]);
 const relationText=(e)=>edgeFamily(e)+" · "+name(e[3])+" · "+edgeVerb(e)+" · "+name(e[4]);
 const cls="max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5";


const six=(id,e)=>raw.times[id]?<details className="my-2 text-xs"><summary>{t("Seis temporalidades","Six temporal dimensions")} · {id}</summary>
{[...raw.times[id][en?1:0],cautions[e][en?1:0]].map((v,i)=><p key={i}><b>{t(["Acto","Mención","Condición","Titularidad","Registro","Transmisión"],["Act","Mention","Status","Title","Record","Transmission"])[i]}</b> · {v||t("Sin datación autónoma","No independent date")}</p>)}</details>:null;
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
   if(["abuelo","abuela"].includes(k))return 2;if(k==="neta")return -2;if(k==="tio")return 1;if(["cony","cunado","herm"].includes(k))return 0;
   else if(reverseDescent(k))return -1;
   else if(["nieta","es nieto de"].includes(k))return -2;
   else if(["hermandad","cónyuge de","nepote de","hermano","hermana","hermanos de","hermanastra"].includes(k))return 0;
 };
 const collateral=(r)=>!r.step||["tio"].includes(r.edge?.[2]||"");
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
 const registerTitle=t("Instrumento","Instrument"),registerValue=period,changeRegister=(v)=>{setPeriod(v);setNetEntry("")};

 const searchHint="Aleni, Mariani, CV-F00001",referentOptions=Object.entries(raw.ct).map(([k,v])=>[k,en?v:k]),modalityOptions=Object.entries(raw.Q).map(([k,v])=>[k,v[en?1:0]]);



const example=[t("La viña de Pisadu","The Pisadu vineyard"),t("§14. Tres vendedores participan en una sola venta por 25 sollus. Los tres vínculos remiten al mismo pago.","§14. Three sellers take part in one sale for 25 sollus. All three ties refer to the same payment."),model.example];
const documentarySeries=true;const corpusName="Carte volgari",showTime=six;
 return <AtlasView model={{documentarySeries,edges,cases:['1','A','4','13','14','16','17','18','21'],multipleCount:total44(scoped44.filter(g=>g[1].includes("+"))),section,scoped44,layers,historyCount,families,familyLabel,byId,activeNetwork,occ,catalog,matchesEntry,freq,pairKey,aff,groups44,layer,proof,sectionEdges,weights,directWeight,evidenceGrade,effect,gene,networkFamily,meta,kinshipStep,tab,scope,netEntry,data,strictMode,branch,collateral,query,norm,name,searchAlias,en,focusId,depth,projection,historical,weightMode,t,search,choose,cls,setClaim,err,people,docs,directTotal,componentCount,panel,setTab,lastMode,setTimeOnlySelected,setTimeGroup,setTimeQuery,setTimeEntry,setTimePage,btn,documentGroup,chooseSection,manuscriptSections,sectionEntries,unitFilter,unitLabel,manuscriptUnits,title,modes,setScale,setDirectWeight,setGrade,setEffect,setNetworkFamily,directCategories,setLayer,affiliationTypes,setBranch,setFreq,proofFilter,setProof,setWeightMode,setIncidence,setDocProjection,setNetEntry,source,setDepth,registerTitle,registerValue,changeRegister,phases,dating,setDating,temporalGroups,setStrictMode,example,clearNet,reset,selected,scale,descendantsOf,claim,describe,materialLabel,chronLabel,shownDoc,setDoc44,docList,docMembers,open44,total44,links36,entries36,chosen36,setEventEntry,layerLabel,reconciliation,proofName,q,setQ,setPage,searchHint,kind,setKind,setStatus,setVia,setPersonProof,setFamily,setTerm,setRole,categories,groupTitle,entry,setEntry,via,family,role,options,roleLabel,personProof,terms,term,referent,setReferent,referentOptions,status,modalityOptions,filtered,matches,page,setUnitFilter,sectionLabel,current,corpusName,sortDoc,renderFact,showTime}} slots={{

header:()=><>
<header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en las Carte volgari de Cálari","Prosopographical Atlas of Servitude and Personal Bondage in the Carte volgari of Cálari")}</h1><p className="mt-2 text-xl italic">Carte volgari · Cálari · 1066–1226</p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de las 21 cartas y los ocho suplementos de las Carte volgari de Cálari. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the 21 charters and eight supplements of the Carte volgari of Cálari. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
</>,
summary:()=> <p className="mb-4 text-sm">{t("2.414 afirmaciones. Se incluyen testigos, autoridades, instituciones y colectivos. La presencia en el atlas no implica condición servil.","2,414 assertions. Witnesses, authorities, institutions and groups are included. Inclusion does not imply unfree status.")}</p>,
editorial:(copy,guideLinks)=>!data?null:<>
{tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Metodología","Methodology")}</h2>{guideLinks}

<div className="space-y-4 leading-7">
<p>{t("Cada afirmación refiere una lectura localizada. El expediente reúne menciones compatibles. Se distinguen personas, grupos e instituciones. Un nombre compartido por sí solo no basta para reunir dos expedientes. Los colectivos sin desglose se conservan como tales.","Each assertion records a reading tied to a passage. Dossiers group compatible mentions and distinguish people, groups and institutions. A shared name alone cannot establish identity. Unspecified collectives remain groups.")}</p>
<p>{t("Distingo lo expreso (E), lo probable (P) y la inferencia fundamentada (I). Un testimonio expreso de una reclamación acredita la reclamación. Su desenlace requiere evidencia propia. La red directa exige dos extremos identificables y un predicado. La red estricta exige además formulación expresa y excluye pretensiones y supuestos condicionales.","I distinguish explicit wording (E), probable readings (P) and supported inference (I). A documented claim establishes that a claim was made. Its outcome needs independent evidence. Direct ties require two identifiable endpoints and a predicate. Strict ties also require explicit wording and exclude claims and contingencies.")}</p>
<p>{t("En G la exención se extiende a quienes en el futuro sirvan a la casa. La cláusula no determina su condición personal. En XVII el estatuto de Mariani es expreso al reclamarse las tierras y probable en las ventas anteriores. La red estricta también excluye el relato hagiográfico de XI.","In G the exemption extends to those who will serve the house. The clause leaves their personal status unspecified. In XVII Mariani’s status is explicit at the time of the claim and probable at the earlier sales. The strict network also excludes the hagiographical narrative in XI.")}</p>
<p>{t("En XIII y XIV el paralelo de Funtana de Figu es probable. G y H comparten el grupo de Sebollu y conservan actos distintos. Los acontecimientos identificados son reconstrucciones. Contar una disposición no acredita su cumplimiento.","The Funtana de Figu parallel in XIII and XIV is probable. G and H share the Sebollu group while retaining distinct acts. Identified events are reconstructions. Counting a provision does not establish compliance.")}</p>
<p>{example[1]} {t("Conyugalidad se incluye en parentesco. La copresencia en una lista se estudia por afiliación y la coincidencia en una entrada mediante coocurrencia. Las series diplomáticas sirven para filtrar el registro. Los grupos documentales de la ponderación reúnen testimonios paralelos.","Marriage falls under kinship. Affiliation tracks shared lists and episodes, and co-occurrence tracks shared entries. Documentary series filter the register. Documentary groups used for weighting bring together parallel accounts.")}</p>
<WeightGuide en={en}/></div>
</div></section>:<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Fuentes y datos","Sources and data")}</h2>{guideLinks}
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cómo citar el atlas","How to cite the atlas")}</h3>
<p id="atlas-citation" style={{overflowWrap:"anywhere"}} className="mt-3 leading-7">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en las Carte volgari de Cálari","Prosopographical Atlas of Servitude and Personal Bondage in the Carte volgari of Cálari")}</em>. México Medieval · R1.14. <a className="text-primary underline" href="https://www.mexicomedieval.org/recursos/carte-volgari-prosopografia">https://www.mexicomedieval.org/recursos/carte-volgari-prosopografia</a></p>{copy}
<p className="mt-4">{t("Indique la entrada, la página y el renglón, el identificador de la afirmación y, para redes, el filtro y la medida elegidos.","Cite entry, page, line, assertion identifier and, for networks, the filter and measure selected.")}</p>
<p className="mt-4">Metcalfe, Fernández Aceves &amp; Virdis, <i>Vernacular Documents of Medieval Sardinia</i> (Brill, 2026). <a className="underline" href="https://doi.org/10.1163/9789004750951">DOI 10.1163/9789004750951</a></p><p className="mt-4">{t("1–21 y suplementos A–H. Los localizadores corresponden a las páginas y renglones de la edición de trabajo. Las fechas de los traslados se consignan por separado.","1–21 and supplements A–H. Locators correspond to working edition pages and lines. Dates of later copies are given separately.")}</p>
</div></section>}
</>,
instructions:()=>!data?null:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas de certeza desigual. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir una entrada no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Elija Relaciones directas para consultar lo que el texto afirma de un actante respecto de otro. Elija Relaciones indirectas por afiliación para explorar la participación en episodios compartidos. La distancia gráfica no mide cercanía social.","Choose Direct ties for statements about one actor in relation to another. Choose Indirect ties through affiliation to explore participation in shared episodes. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
</>,
affiliation:()=>!data?null:<>
<details className="my-3 text-sm"><summary className="cursor-pointer font-semibold text-primary">{t("¿Cómo se evalúa la copresencia?","How is co-presence assessed?")}</summary>
<p>{example[1]} {t("Una lista de testigos permite identificar una comparecencia conjunta. No demuestra por sí misma trato personal.","A witness list identifies joint attendance. It does not establish personal interaction on its own.")}</p></details>
</>,
timeline:(timelineScope,shortcuts)=><> <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>{shortcuts}
<p className="my-4 text-sm">{t("Las fechas sitúan los instrumentos. Los antecedentes referidos en ellos pueden ser mucho más antiguos. G y H se normalizan a 1211 y 1225 por el cómputo pisano. Las fechas de copia figuran en cada fila. A y B son fragmentos en grafía griega. Los cartularios, traslados y originales sellados no forman una única secuencia de cuadernos.","Dates locate the instruments. Earlier acts may long predate their recording. Pisan dates in G and H are normalised to 1211 and 1225. Open a row for copy dates. A and B are fragments in Greek script. Cartularies, copies and sealed originals do not constitute a single sequence of quires.")}</p>
 {timelineScope}<div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar la tabla al expediente seleccionado","Limit the table to the selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-0 w-full sm:flex-1 text-sm">{t("Buscar entrada exacta (§) o contexto","Search exact entry (§) or context")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="§A, 1215"/></label><label className="min-w-0 max-w-full text-sm">{t("Evidencia cronológica del acto o registro","Chronological evidence for act or record")}<select className={cls+" mt-1 block max-w-full min-w-0"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>

<div style={{marginTop:20}}>{timeResults.length} {t("entradas","entries")}</div>

<div className="mt-4 rounded border border-outline-variant/40 p-3">
<h3 className="font-headline text-lg font-bold text-primary">{t("Línea de tiempo · instrumentos","Timeline · instruments")}</h3>
<p className="my-2 text-sm">{t("Seleccione una fila. La barra indica el intervalo de datación, no la duración del acto. El círculo hueco indica una aproximación.","Select a row. Bars show dating intervals, not durations. Hollow circles mark approximate dates.")}</p>
{!timeResults.length&&<p role="status">{t("Sin entradas para estos filtros.","No entries match these filters.")}</p>}
{timeResults.length>0&&<div style={{display:"grid",gridTemplateColumns:"34px minmax(0,1fr) 95px",gap:6}}><b>§</b><div className="flex justify-between text-xs"><span>1066</span><span>1146</span><span>1226</span></div><b className="text-xs">{t("Fecha","Date")}</b></div>}
{timeResults.map(([id])=>{const d=D[id],a=5+(d.lo-1066)*2.4,b=5+(d.hi-1066)*2.4;return <div key={id}><button className="cvrow w-full items-center border-t border-outline-variant/30 py-2 text-left text-xs hover:bg-primary/10" style={{display:"grid",gridTemplateColumns:"34px minmax(0,1fr) 95px",gap:6,background:timeEntry===id?"#f8eadf":undefined}} aria-expanded={timeEntry===id} onClick={()=>setTimeEntry(timeEntry===id?"":id)}><b>{id}</b><svg aria-hidden="true" viewBox="0 0 394 18" preserveAspectRatio="none" width="100%" height="18"><path d="M5 9H389" stroke="#ddd3c4" strokeWidth="3"/>{[5,197,389].map(x=><path key={x} d={"M"+x+" 0v18"} stroke="#c6bdc4"/>)}<line x1={a} x2={b} y1="9" y2="9" stroke="#401339" strokeWidth="7"/><circle cx={a} cy="9" r="4" fill={d.dating==="approx"?"white":"#401339"} stroke="#401339" strokeWidth="2"/></svg><span>{d.date}</span></button>{timeEntry===id&&<article className={panel}><p>{d.pages} · {d.note[en?1:0]}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(id)}>{t("Ver expedientes","View dossiers")}</button></article>}</div>})}</div></>,
context:()=>null,dossier:()=> <>
{model.rights.some(r=>r[0]===selected)&&<details className="my-3 text-sm"><summary className="font-bold text-primary">{t("Derechos sobre personas","Rights over persons")}</summary><p>{t("Las personas de un mismo lote pueden compartir una disposición. La expresión de una parte no autoriza a suplir servicios.","Persons in a single lot may share one disposition. A share need not denote services.")}</p>{model.rights.filter(r=>r[0]===selected).map(([a,i,e,l,x,v,g,loc])=><p key={i}>{i} · {l} · {x[en?1:0]} · {qualifier(g)} · {loc}</p>)}</details>}

 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{modes[1][1]} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Afirmaciones directas incluidas en la red","Direct assertions included in the network")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{edgeFamily(e)} · {edgeVerb(e)} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("La red directa no incluye afirmaciones para este expediente.","The direct network includes no assertions for this dossier.")}</p>}
</>,
claim:()=>!data?null:<>
{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p>{raw.X[claim]?.map((x,i)=><p key={i}>{x[en?1:0]}</p>)}<details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}
</>}}/>

}
