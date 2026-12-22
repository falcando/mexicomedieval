"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "@/components/i18n/LocaleProvider";
type Fact=["A"|"R"|"P",string,string,string,string,string];
type P=[string,string,string,number,Fact[]];
type R=[string,string,string,string,string,string,string];
type D=[string,string,string];
type H=[string,string,number|null];
type Pair55=[string,string];
type Data={review:Record<string,Pair55>;episodes:Record<string,string>; blocked:string[]; Q:Record<string,Pair55>; X:Record<string,Pair55[]>; T:Record<string,Pair55>; N:Record<string,Pair55>; Z:Record<string,[string,string,string,Pair55,Pair55,Pair55[]][]>;F:Record<string,[string,string]>;M:Record<string,string>;L:[string,string];V:Record<string,[string,string]>;U:Record<string,string[]>;P:P[];R:R[];D:D[];H:H[];version:string;scope:string};
type Update44 = {
 identity48:Record<string,string>;notes48:Record<string,[string,string,string,string[]]>; review47:string[]; labels47:Record<string,string>; redirect47:Record<string,string>; omit47:string[];
 matches46:Record<string,[string[],string,string,string]>;
 events46:Record<number,[string,string,string,string]>;

 roles:Data["V"]; situations:[string,number,string,string,string,string,string,string][]; groupRefs:number[];
 remove:string[]; add:[string,string,string,string,string][];
 names:Record<string,string>; terms:Data["V"]; families:Data["M"];
 attributes:[string,string][]; groups:[string,string,string[],string,[number,number][],string][];
 documentary:Record<string,string[]>; types44:Data["V"];evidence44:Data["V"];
};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sortDoc=(a:string,b:string)=>parseInt(a)-parseInt(b)||a.localeCompare(b);
type Raw={
 version:string;time:Record<string,string[]>;actors:Record<string,string>;en:Record<string,string>;alias:Record<string,string[]>;types:Record<string,string>;loc:Record<string,number[]>;
 facts:string[][];pairs:[string,string,string,string,string,string,number,string[]][]
};
const temporalGroups=[["dated","Fecha del acto","Date of act"],["context","Horizonte del fascículo","Quire context"],["limits","Fecha discutida o relativa","Disputed or relative date"],["unknown","Sin fecha independiente","No independent date"]];
const temporalGroup=(h:H|undefined)=>h?.[1]||"unknown";
const manuscriptUnits="1–8 9–12 13–20 21–28 29–36 37–44 45–52 53–60 61–68 69–70 71–77 78–85 86–91".split(" ").map(id=>({id,register:id}));
const unitLabel=(u:{id:string},en:boolean)=>(en?"Quire ":"Cuaderno ")+u.id;
const manuscriptSections=manuscriptUnits.map(u=>[u.id,unitLabel(u,false),unitLabel(u,true),"ff. "+u.id]);
const reverseDescent=(k:string)=>/^(child of|child by sworn testimony|offspring of|children of|designated as fiios of|appears in the opening as son of|born to|is one of the daughters of the union of)$/.test(k.split("~")[1]);
const lateral=(k:string)=>/^(sibling|brother of|sister |maternal sibling)/.test(k.split("~")[1]);
const avuncular=(k:string)=>/^(aunt |uncle of)/.test(k.split("~")[1]);
const grand=(k:string)=>k.includes("~maternal grandchildren of~");
const familyNames:Data["F"]={"kin": ["Parentesco", "Kinship"], "mar": ["Relaciones conyugales y sexuales", "Conjugal and sexual relations"], "care": ["Cuidado, crianza y protección", "Care, fostering and protection"], "dep": ["Dependencia y sujeción personal", "Dependency and personal subjection"], "eco": ["Economía y patrimonio", "Economic and property relations"], "pol": ["Política e instituciones", "Political and institutional relations"], "jud": ["Justicia y procedimiento", "Judicial and procedural relations"], "rel": ["Religión y espiritualidad", "Religious and spiritual relations"], "conf": ["Conflicto, coerción y violencia", "Conflict, coercion and violence"], "meet": ["Encuentro personal", "Personal encounter"], "attr": ["Atribuciones vinculadas", "Related attributes"]};
const layerNames:Data["V"]={"W": ["Testimonio conjunto", "Co-witnessing"], "J": ["Participación judicial conjunta", "Joint participation in judicial proceedings"], "E": ["Participación económica conjunta", "Joint participation in economic transactions"], "O": ["Juramento conjunto", "Joint oath-taking"], "A": ["Participación conjunta en asambleas", "Joint participation in assemblies"], "X": ["Otros acontecimientos compartidos", "Other shared events"]};
const proofNames:Data["V"]={"0": ["Presencia física indeterminada", "Physical presence uncertain"], "1": ["Presencia inferida por el contexto", "Joint presence inferred from context"], "2": ["Presencia conjunta explícita", "Explicit joint presence"]};
const modesB:Data["Q"]={"intención": ["Intención", "Intention"], "edición": ["Lectura editorial", "Editorial reading"], "afirma": ["Afirmación", "Assertion"], "alega": ["Alegación", "Claim"], "niega": ["Negación", "Denial"], "condición": ["Condición", "Condition"], "reserva": ["Lectura abierta", "Open reading"], "orden": ["Orden", "Order"], "anulado": ["Anulación", "Annulment"]};
const typesB:Data["V"]={"person": ["Persona", "Person"], "group": ["Colectivo", "Group"], "institution": ["Institución", "Institution"], "voice": ["Voz documental", "Documentary voice"], "open": ["Referente sin clasificar", "Unclassified referent"]};
async function loadArchive(){
 const read=async(k:string)=>{const response=await fetch("/atlas/bonarcado/r16/"+k+".json");if(!response.ok)throw Error(k);return response.json()};
 const d=await read("atlas");
 await Promise.all(["facts","pairs","actors","loc","types"].map(async key=>{
 const parts=await Promise.all(Array.from({length:d[key]},(_,i)=>read(key+i)));
 d[key]=Array.isArray(parts[0])?parts.flat():Object.assign({},...parts)
 }));
 return adapt(d);
}
const gloss:Record<string,string>={"II de la reclamación de Maria Lassu": "Two people claimed by Maria Lassu", "agentes sin nombre": "Unnamed agents", "beneficiario": "Beneficiary", "confirmante": "Confirming party", "contraparte": "Other party", "descendiente sin nombre de §156.12": "Unnamed descendant in §156.12", "deslinde inicial incompleto": "Incomplete opening boundary description", "donante incierto": "Uncertain donor", "donante indeterminado": "Unidentified donor", "donantes": "Donors", "ellos": "They", "enumeración de §5": "List in §5", "fragmento": "Fragment", "fórmula": "Formula", "hermano de Iorgi sin nombre en §201": "Iorgi’s unnamed brother in §201", "informantes anónimos": "Unnamed informants", "infractor": "Offender", "inventario de 8v": "Inventory on 8v", "ipse (solicitante)": "ipse (petitioner)", "iudice sucesor": "Succeeding iudice", "liberos de la enumeración": "liberos in the list", "libertados · Miili Picinnu": "Freed persons · Miili Picinnu", "otro señor": "Another lord", "partidores": "Parties dividing", "procuradore y cualquier persona": "procuradore and any person", "progenitores": "Parents", "quien aprueba el don": "Whoever approves the gift", "quien censura el don": "Whoever censures the gift", "saldo incierto": "Uncertain balance", "segundo progenitor": "Second parent", "sujeto de aviat mortu": "Subject of aviat mortu", "terceros": "Third parties", "testigos del condake": "Witnesses of the condake", "testimonios": "Statements", "vendedores": "Sellers", "voz documental": "Documentary voice", "voz en primera persona": "First-person voice", "voz final": "Closing voice", "voz plural de restitución": "Plural voice of restitution", "voz receptora implícita": "Implicit receiving voice"};
function adapt(raw:Raw){
 const d:Data={P:[],R:[],D:[],H:[],version:raw.version,scope:"Bonarcado",review:{},episodes:{},blocked:[],Q:modesB,X:{},T:{},N:{},Z:{},F:familyNames,M:{},L:["",""],V:{},U:{}};
 const u:Update44={identity48:{},notes48:{},review47:[],labels47:{},redirect47:{},omit47:[],matches46:{},events46:{},roles:{},situations:[],groupRefs:[],remove:[],add:[],names:{},terms:{},families:{},attributes:[],groups:[],documentary:{},types44:layerNames,evidence44:proofNames};
 const records:Record<string,Fact[]>={},entries:Record<string,Set<string>>={},doc:Record<string,Set<string>>={};
 for(const [id,s] of Object.entries(raw.actors)){
  records[id]=[];entries[id]=new Set();d.N[id]=[s,raw.en[id]||gloss[s]||s.replace("(canje)","(exchange)").replace("(litigante)","(litigant)")];
 }
 for(const [e,[folio,es,,place]] of Object.entries(raw.time)){
  const units=Array.from(new Set(place.match(/\d+–\d+/g)||[]));
  if(!units.length)throw Error(e);
  d.U[e]=units;d.D.push([e,folio,units[0]]);doc[e]=new Set();
  d.H.push([e,!es?"unknown":es.startsWith("Contexto")?"context":!["17","36"].includes(e)&&/^\d{4}(?:-|$| ·)/.test(es)?"dated":"limits",Number(es.slice(0,4))||null]);
 }
 for(const [id,e,ep,a,p,eng,b,v,w,cite,m,family] of raw.facts){
  const key=family+"~"+eng+"~"+p,val=v?JSON.stringify([v,w]):"";
  d.V[key]=[p,eng];d.M[key]=family;d.episodes[id]=ep.split(".")[1];if(val)d.T[val]=[v,w];
  const locator=id+" · §"+e+" · "+raw.time[e][0]+" · 07 ["+raw.loc[id].join(", ")+"]"+(cite?" · "+cite:"");
  d.X[id]=[[locator,locator]];
  if(b){d.R.push([id,e,key,a,b,m,val]);if(m!=="afirma")d.blocked.push(id)}
  for(const who of new Set([a,b].filter(Boolean))){
   records[who].push([b?"R":"A",e,key,val,m,id]);entries[who].add(e);doc[e].add(who);
   if(m==="reserva")(d.Z[who]??=[]).push([e,a,b,[p,eng],[v,w],d.X[id]]);
  }
 }
 for(const e of Object.keys(doc))u.documentary[e]=[...doc[e]];
 const indices=new Map<string,number>(),episodes:string[][]=[],supports=new Map<string,Set<string>>();
 const parallel=new Map<string,Set<string>>(),strict=new Map<string,Set<string>>();
 for(const [a,b,ep,s,h,k,grade,ids] of raw.pairs){
  const key=ep+"/"+k+"/"+grade,e=ep.slice(1).split(".")[0];
  if(!indices.has(key)){
   const i=u.groups.length;indices.set(key,i);u.groupRefs.push(i);episodes.push([ep,s,h]);supports.set(key,new Set());
   u.groups.push([e,k,[],String(grade),[],ep.split(".")[1]]);
  }
  const [, ,members,,pairs]=u.groups[indices.get(key)!];
  for(const who of [a,b])if(!members.includes(who))members.push(who);
  pairs.push([members.indexOf(a),members.indexOf(b)]);
  for(const id of ids)supports.get(key)!.add(id);
  for(const [map,code] of [[parallel,h],[strict,s]] as const){if(!map.has(code))map.set(code,new Set());map.get(code)!.add(ep)}
 }
 for(const [key,i] of indices){
  const [e,k,members,, ,num]=u.groups[i],id="group:"+i,role="i:"+k;
  d.V[role]=layerNames[k];d.M[role]="affiliation";
  const evidence=[...supports.get(key)!].join(", ");d.X[id]=[[evidence,evidence]];
  for(const a of members)records[a].push(["R",e,role,num,"",id]);
 }
 for(const [grade,group] of [["alta",strict],["probable",parallel]] as const)for(const [key,set] of group){
  if(set.size<2)continue;
  const list=[...set].sort(),es=list.map(x=>x.slice(1).split(".")[0]);
  if(grade==="probable"&&[...strict.values()].some(v=>v.size===list.length&&list.every(x=>v.has(x))))continue;
  u.matches46[grade+key]=[Array.from(new Set(es)),grade,"Episodios agrupados en R16 · "+list.join(", "),"Episodes grouped in R16 · "+list.join(", ")];
  u.review47.push(grade+key);
 }
 for(const [a,fs] of Object.entries(records)){
  const ee=[...entries[a]].sort(sortDoc);d.P.push([a,raw.actors[a],ee.join(","),fs.length,fs]);
  const names=raw.alias[a]||[],type=typesB[raw.types[a]]||typesB.open;
  if(names.length||ee.length>1)u.notes48[a]=[type[0]+(names.length?" · "+names.join(" / "):"")+" · §§"+ee.join(", "),type[1]+(names.length?" · "+names.join(" / "):"")+" · §§"+ee.join(", "),"contextual",names];
 }
 if(d.P.length!==3286||d.R.length!==3985||d.blocked.length!==794||raw.facts.length!==8259||raw.pairs.length!==4416||d.D.length!==222)throw Error("Bonarcado R16");
 return {d,u,raw,episodes};
}
export default function BonarcadoAtlasPage(){
 const {locale}=useTranslations();const en=locale==="en";const t=(es:string,eng:string)=>en?eng:es;
 const relationLabel=(p:string)=>(data?.V[p])?.[en?1:0]??t("Relación pendiente de clasificación","Relation awaiting classification");
 const groupTitle=(g:string)=>g==="A"?t("Factoides atribucionales","Attributional factoids"):t("Factoides relacionales","Relational factoids");
 const qualifier=(m:string)=>data?.Q[m]?.[en?1:0]||"";
 const [via,setVia]=useState("");
 const [family,setFamily]=useState(""),[networkFamily,setNetworkFamily]=useState("");
 const [manuscriptOrder,setManuscriptOrder]=useState<"current"|"reconstructed">("current"),[unitFilter,setUnitFilter]=useState("");
 const [data,setData]=useState<Data|null>(null),[err,setErr]=useState(""),[tab,setTab]=useState("people"),[q,setQ]=useState(""),[role,setRole]=useState(""),[entry,setEntry]=useState(""),[kind,setKind]=useState(""),[page,setPage]=useState(0),[selected,setSelected]=useState(""),[claim,setClaim]=useState(""),[depth,setDepth]=useState(1),[scale,setScale]=useState(1),[timeGroup,setTimeGroup]=useState(""),[timeQuery,setTimeQuery]=useState(""),[timeOnlySelected,setTimeOnlySelected]=useState(false),[timeEntry,setTimeEntry]=useState(""),[timePage,setTimePage]=useState(0),[section,setSection]=useState("");
 const [groups44,setGroups44]=useState<Update44["groups"]>([]);
 const [layer,setLayer]=useState(""),[eventEntry,setEventEntry]=useState("");
 const [catalog,setCatalog]=useState<Update44|null>(null);
 const [proof,setProof]=useState(""),[personProof,setPersonProof]=useState(""),[doc44,setDoc44]=useState("");
 const layerLabel=(code:string)=>code.split("+").map(k=>layers[k]).join(" · ");
 const layers=Object.fromEntries(Object.entries(catalog?.types44||{}).map(([k,v])=>[k,v[en?1:0]]));
 const proofName=(k:string)=>catalog?.evidence44[k]?.[en?1:0]||"";
 const linked=(id:string,a:string)=>{
  const [,,members,,pairs]=groups44[Number(id.slice(6))];
  const idx=members.indexOf(a);
  return pairs.filter(([x,y])=>x===idx||y===idx).map(([x,y])=>members[x===idx?y:x]);
 };

 const [archive,setArchive]=useState<ReturnType<typeof adapt>|null>(null);
 useEffect(()=>{let active=true;loadArchive().then(a=>{
  if(active){setArchive(a);setData(a.d);setCatalog(a.u);setGroups44(a.u.groups)}
 }).catch(e=>{if(active)setErr(String(e))});return ()=>{active=false}},[]);
 const raw=archive?.raw;
 const clock=(id:string)=>raw?.time[id]||[];
 const typeName=(id:string)=>typesB[raw?.types[id]||"open"]?.[en?1:0]||"";
 const people=useMemo(()=>data?.P||[],[data]);const edges=useMemo(()=>{const excluded=new Set(data?.blocked);return (data?.R||[]).filter(r=>!excluded.has(r[0]))},[data]);
 const edgeIndex=useMemo(()=>new Map(data?.R.map(r=>[r[0],r])),[data]);const docs=useMemo(()=>[...(data?.D||[])].sort((a,b)=>sortDoc(a[0],b[0])),[data]);
 const families=Object.keys(data?.F||{});
 const familyLabel=(key:string)=>key==="affiliation"?t("Relaciones indirectas por afiliación","Indirect ties through affiliation"):data?.F[key]?.[en?1:0]||"";
 const domain=(key:string)=>familyLabel(data?.M[key]||"");
 const byId=useMemo(()=>new Map(people.map(p=>[p[0],p])),[people]);const byDoc=useMemo(()=>new Map(docs.map(d=>[d[0],d])),[docs]);const byTime=useMemo(()=>new Map((data?.H||[]).map(h=>[h[0],h])),[data]);
 const roleLabel=(x:string)=>data?.V[x]?.[en?1:0]||relationLabel(x);
 const categories=["A","R"];
 const options=(g:string)=>Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]===g).map(f=>f[2])))).sort((a,b)=>roleLabel(a).localeCompare(roleLabel(b),en?"en":"es"));
 const [term,setTerm]=useState("");
 
 const terms=Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]==="A"&&f[2]===role).map(f=>f[3]).filter(Boolean)))).sort((a,b)=>(data?.T[a]?.[en?1:0]||a).localeCompare(data?.T[b]?.[en?1:0]||b));
 const sectionEntries=useMemo(()=>new Set(docs.filter(d=>(!section||data?.U[d[0]]?.includes(section))&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))).map(d=>d[0])),[data,docs,section,unitFilter]);
 const sectionEdges=useMemo(()=>edges.filter(e=>sectionEntries.has(e[1])),[edges,sectionEntries]);

 const name=(id:string)=>data?.N[id]?.[en?1:0]||byId.get(id)?.[1]||id;
 const [status,setStatus]=useState(""),[referent,setReferent]=useState("");
 const needle=norm(q.trim());
 const exactEntry=needle.match(/^§\s*(\d+(?:bis)?)$/)?.[1];
 const exactId=/^b\d+\.\d+(?:bis)?\.\d+$/i.test(needle);
 const matchesFact=([g,e,k,v,m,id]:Fact)=>{
  if(!sectionEntries.has(e)||(entry&&entry!==e)||(exactEntry&&exactEntry!==e.toLowerCase()))return false;
  if((kind&&kind!==g)||(status&&status!==m)||(term&&term!==v))return false;
  const indirect=k.startsWith("i:");
  if(via&&((via==="indirect")!==indirect||g!=="R"))return false;
  if(family&&data?.M[k]!==family)return false;
  if(role&&role!==k&&!(indirect&&role.startsWith("i:")&&k.slice(2).split("+").includes(role.slice(2))))return false;
  if(personProof&&(!indirect||groups44[Number(id.slice(6))]?.[3]!==personProof))return false;
  return true;
 };
 const filtered=useMemo(()=>people.filter(p=>{
  if(referent&&raw?.types[p[0]]!==referent)return false;
  const named=!needle||!!exactEntry||(!exactId&&norm([name(p[0]),p[1],p[0],...(raw?.alias[p[0]]||[])].join(" ")).includes(needle));
  return p[4].some(f=>matchesFact(f)&&(named||(exactId?norm(f[5])===needle:
    norm([f[5],"§"+f[1],...(data?.V[f[2]]||[]),...(data?.T[f[3]]||[]),...(data?.X[f[5]]?.[0]||[])].join(" ")).includes(needle))));
 })
   .sort((a,b)=>name(a[0]).localeCompare(name(b[0]),en?"en":"es")),[people,raw,data,groups44,sectionEntries,entry,needle,kind,status,term,via,family,role,personProof,referent,en]);
 const current=byId.get(selected);const identity=current&&catalog?.notes48[current[0]];const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);

 const chronLabel=(id:string)=>clock(id)[en?2:1]||t("Sin fecha independiente","No independent date");
 const contextLabel=(id:string)=>clock(id)[en?4:3]||"";
 const materialLabel=(id:string)=>(data?.U[id]||[]).map(k=>(en?"Quire ":"Cuaderno ")+k).join(" / ");
 const sectionLabel=materialLabel;
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||(/^§\s*\d+(?:bis)?$/i.test(timeQuery.trim())?d[0].toLowerCase()===timeQuery.trim().toLowerCase().replace(/^§\s*/,""):norm([d[0],d[1],sectionLabel(d[0]),chronLabel(d[0]),materialLabel(d[0]),contextLabel(d[0]),h?.[2]??""].join(" ")).includes(norm(timeQuery).trim().replace(/^§\s*/,""))))});
 const activeTimeDoc=byDoc.get(timeEntry);
 const browseTimeEntry=(id:string)=>{chooseSection(byDoc.get(id)?.[2]??"");reset();setEntry(id);setTab("people");setClaim("");};
 const chooseSection=(s:string)=>{setNetEntry("");setUnitFilter("");setSection(s);setPage(0);setEntry("");setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("");setTimeOnlySelected(false);setClaim("");};





 const componentCount=useMemo(()=>{const adj=new Map<string,string[]>();for(const e of edges){adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set<string>();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop()!)||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id:string)=>{setSelected(id);setClaim("");if(timeOnlySelected){setTimeEntry("");setTimePage(0)}};const reset=()=>{setQ("");setStatus("");setReferent("");setTerm("");setRole("");setEntry("");setKind("");setVia("");setPersonProof("");setFamily("");setPage(0);};
 const relationText=(e:R)=>domain(e[2])+" · "+name(e[3])+" · "+relationLabel(e[2])+" · "+name(e[4])+(e[6]?" · "+data?.T[e[6]]?.[en?1:0]:"");
 const cls="max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5";
 const assessment=(id:string)=>data?.review[id]?.[en?1:0]||"";
 const renderFact=([g,e,k,v,m,id]:Fact)=>{
  const num=v;
  const ref="§"+e+" · "+t("Episodio ","Episode ")+num;
  const note=(assessment(id)?" · "+assessment(id):qualifier(m)?" ("+qualifier(m)+")":"")+(data?.blocked.includes(id)?t(" · Solo en ficha, fuera de la red directa"," · dossier only, excluded from the direct network"):"");
  if(k.startsWith("i:")){
   const others=linked(id,selected).map(name);
   return ref+" · "+familyLabel("affiliation")+" · "+roleLabel(k)+" · "+proofName(groups44[Number(id.slice(6))][3])+" · "+others.join(", ")+reconciliation(catalog!.groupRefs[Number(id.slice(6))]);
  }
  const edge=g==="R"?edgeIndex.get(id):undefined;
  return (data?.episodes[id]?"§"+e+" · "+t("Episodio ","Episode ")+data.episodes[id]:"§"+e)+" · "+(edge?(m==="afirma"?t("Directa · ","Direct · "):"")+relationText(edge):roleLabel(k)+(v?" · "+(data?.T[v]?.[en?1:0]||v):""))+note;
 };
 const source=(id:string)=>{const d=byDoc.get(id);return d?d[0]+" · "+d[1]:id};
 const proofFilter=(value:string,change:(v:string)=>void)=><label className="text-sm">{t("Evidencia de copresencia","Evidence of co-presence")}<select className={cls+" mt-1 w-full"} value={value} onChange={e=>change(e.target.value)}><option value="">{t("Todas","All")}</option>{Object.keys(catalog?.evidence44||{}).map(k=><option key={k} value={k}>{proofName(k)}</option>)}</select></label>;
 const modes=[["network",t("Relaciones directas","Direct ties")],["affiliation",t("Relaciones indirectas por afiliación","Indirect ties through affiliation")],["genealogy",t("Genealogías","Genealogies")],["occurrence",t("Coocurrencia documental","Documentary co-occurrence")]];
 const activeNetwork=modes.some(([id])=>id===tab),gene=tab==="genealogy",aff=tab==="affiliation",occ=tab==="occurrence";
 const [weightMode,setWeightMode]=useState("history");
 const [lastMode,remember]=useState("network"),[netEntry,setNetEntry]=useState(""),[dating,setDating]=useState(""),[branch,setBranch]=useState(""),[freq,setFreq]=useState(1),[showIncidence,setIncidence]=useState(false),[docProjection,setDocProjection]=useState(false),[query,search]=useState("");
 const projection=aff?!showIncidence:docProjection;
 useEffect(()=>{if(activeNetwork&&!occ)remember(tab)},[activeNetwork,tab,occ]);
 const clearNet=()=>{setWeightMode("history");setNetEntry("");setDating("");setBranch("");setFreq(1);setProof("");setLayer("");setNetworkFamily("");setClaim("");search("");setScale(1);setDepth(1)};

 const phases=manuscriptUnits.map(u=>[u.id,unitLabel(u,en)]);
 const scope=useMemo(()=>new Set([...sectionEntries].filter(e=>(!dating||temporalGroup(byTime.get(e))===dating))),[sectionEntries,dating,byTime]);
 const matchesEntry=(e:string)=>scope.has(e)&&(!netEntry||e===netEntry);

 const reconciliation=(ref:number)=>{const x=archive?.episodes[ref];return x?" · "+t("Documento","Document")+" "+x[0]+" · "+t("Estricto","Strict")+" "+x[1]+" · "+t("Histórico","Historical")+" "+x[2]:""};
 const historical=(ref:number,mode:string)=>archive?.episodes[ref]?.[mode==="document"?0:mode==="strict"?1:2]||String(ref);
 type LinkRow={ref?:number;a:string;b:string;e:string;hub:string;step:number;edge?:R;kind?:string;proof?:string};
 const pairKey=(a:string,b:string)=>JSON.stringify(a<b?[a,b]:[b,a]);
 const pool=useMemo(()=>{
  const rows:LinkRow[]=[];
  const add=(a:string,b:string,e:string,hub="",step=0,edge?:R,kind?:string,proof?:string,ref?:number)=>{
   if(a!==b&&byId.has(a)&&byId.has(b))rows.push({a,b,e,hub,step,edge,kind,proof,ref});
  };
  if(!activeNetwork)return rows;
  if(occ){
   for(const [e,ids] of Object.entries(catalog?.documentary||{})){
    if(!matchesEntry(e))continue;
    const unique=[...new Set(ids)];
    unique.forEach((a,i)=>unique.slice(i+1).forEach(b=>add(a,b,e,"§"+e)));
   }
   if(freq>1){
    const counts=new Map<string,number>();
    for(const {a,b} of rows){const k=pairKey(a,b);counts.set(k,(counts.get(k)||0)+1)}
    return rows.filter(({a,b})=>counts.get(pairKey(a,b))!>=freq);
   }
  }else if(aff){
   for(const [i,[e,k,ids,v,pairs,num]] of groups44.entries()){
    if(!matchesEntry(e)||(layer&&!k.split("+").includes(layer))||(proof&&v!==proof))continue;
    for(const [x,y] of pairs)add(ids[x],ids[y],e,"§"+e+" · "+num,0,undefined,k,v,catalog?.groupRefs[i]);
   }
  }else for(const edge of sectionEdges){
   const [,e,k,a,b]=edge;
   if(!matchesEntry(e))continue;
   if(!gene){if(!networkFamily||data?.M[k]===networkFamily)add(a,b,e,"",0,edge);continue}

   if(reverseDescent(k))add(b,a,e,"",1,edge);
   else if(grand(k))add(b,a,e,"",2,edge);
   else if(lateral(k))add(a,b,e,"",0,edge);
   else if(avuncular(k))add(a,b,e,"",1,edge);
  }
  return rows;
 },[tab,scope,netEntry,byId,catalog,groups44,layer,proof,freq,sectionEdges,networkFamily,data]);

 const collateral=(r:LinkRow)=>!r.step||avuncular(r.edge?.[2]||"");
 const adj=useMemo(()=>{
  const index=new Map<string,LinkRow[]>();
  function indexRow(id:string,row:LinkRow){if(!index.has(id))index.set(id,[]);index.get(id)!.push(row)}
  for(const r of pool){
   if(gene&&branch&&(branch==="side")!==collateral(r))continue;
   if(!gene||branch!=="up")indexRow(r.a,r);
   if(!gene||branch!=="down")indexRow(r.b,r);
  }
  return index;
 },[pool,gene,branch]);
 const candidates=useMemo(()=>[...adj.keys()].filter(a=>!query||norm(name(a)+" "+byId.get(a)?.[1]+" "+a+" "+(raw?.alias[a]?.join(" ")||"")).includes(norm(query))).sort((a,b)=>name(a).localeCompare(name(b),en?"en":"es")||a.localeCompare(b)),[adj,query,en]);
 const levels=new Map<string,number>(),hops=new Map<string,number>();
 if(adj.has(selected)){levels.set(selected,0);hops.set(selected,0)}
 for(const [a,n] of hops){
  if(n>=depth)continue;
  for(const r of adj.get(a)||[]){
   const b=r.a===a?r.b:r.a;
   if(!hops.has(b)){hops.set(b,n+1);levels.set(b,levels.get(a)!+(r.a===a?r.step:-r.step))}
  }
 }
 const visible=new Set([...hops.keys()].slice(0,90)),bip=(aff||occ)&&!projection;
 const links=pool.filter(r=>visible.has(r.a)&&visible.has(r.b)&&(!gene||!branch||(branch==="side")===collateral(r)));
 const hubs=[...new Set(links.map(r=>r.hub))].filter(Boolean);
 const segments=new Map<string,{a:string;b:string;items:LinkRow[]}>();
 const segment=(a:string,b:string,r:LinkRow)=>{
  const key=pairKey(a,b);
  if(!segments.has(key))segments.set(key,{a,b,items:[]});
  segments.get(key)!.items.push(r);
 };
 for(const r of links){if(bip){segment(r.a,r.hub,r);segment(r.b,r.hub,r)}else segment(r.a,r.b,r)}
 const bands=new Map<number,string[]>();
 for(const id of [...visible,...(bip?hubs:[])]){
  const band=gene?levels.get(id)!:bip?(id===selected?0:visible.has(id)?2:1):hops.get(id)!;
  bands.set(band,[...(bands.get(band)||[]),id]);
 }
 const order=[...bands.keys()].sort((a,b)=>a-b);
 const longest=Math.max(1,...[...bands.values()].map(g=>g.length));
 const projected=aff&&!bip;
 const eventCount=projected?new Set(links.map(r=>historical(r.ref!,weightMode))).size:0;
 const ring=[...visible],half=Math.ceil(ring.length/2);
 const W=projected?Math.max(630,460+half*34):gene?Math.max(620,longest*188):Math.max(590,order.length*215);
 const Ht=projected?Math.max(340,half*62+52):gene?Math.max(220,order.length*105):Math.max(255,longest*57);
 const point=(id:string)=>{
  if(projected){
   const index=ring.indexOf(id),left=index<half,count=left?half:ring.length-half;
   const rank=left?(index+Math.floor(count/2))%count:index-half;
   const dy=(2*rank+1)/count-1;
   return {x:W/2+(left?-1:1)*(W/2-160)*Math.sqrt(1-dy*dy),y:Ht/2+dy*(Ht/2-10)};
  }
  const i=order.findIndex(k=>bands.get(k)!.includes(id)),row=bands.get(order[i])!;
  const j=row.indexOf(id),f=(j+.5)/row.length,g=(i+.5)/order.length;
  return {x:W*(gene?f:g),y:Ht*(gene?g:f)};
 };
 const describe=(r:LinkRow)=>r.edge?relationText(r.edge)+(data?.episodes[r.edge[0]]?" · "+t("Episodio ","Episode ")+data.episodes[r.edge[0]]:"")+" · "+(assessment(r.edge[0])||qualifier(r.edge[5])):aff?name(r.a)+" / "+name(r.b)+" · "+layerLabel(r.kind!)+" · "+proofName(r.proof!)+" · "+r.hub+reconciliation(r.ref!)+" · "+(raw?.pairs.find(p=>p[0]===r.a&&p[1]===r.b&&p[2]===archive?.episodes[r.ref!]?.[0]&&p[5]===r.kind)?.[7].join(", ")||""):name(r.a)+" / "+name(r.b);
 const labelNode=(id:string)=>visible.has(id)?name(id):aff?id.replace(" · ",t(" · episodio "," · episode ")):id;
 const pick=(id:string)=>{search("");choose(id)};
 const selectNet=(key:string,label:string,value:string,update:(v:string)=>void,opts:string[][],all=t("Todas","All"))=><label className="min-w-0 text-sm">{label}<select data-net={key} className={cls+" mt-1 w-full min-w-0"} value={value} onChange={e=>{update(e.target.value);setClaim("")}}>{all&&<option value="">{all}</option>}{opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>;
 const scoped44=groups44.filter(([e])=>sectionEntries.has(e));
 const links36=scoped44.filter(([e,l,,v])=>matchesEntry(e)&&(!layer||l.split("+").includes(layer))&&(!proof||v===proof)).sort((a,b)=>sortDoc(a[0],b[0])||Number(a[5])-Number(b[5]));
 const counts=(xs:Update44["groups"])=>{
 const count=new Map<string,number>();
 for(const [e,,ids,,pairs,n] of xs)for(const [a,b] of pairs){const key=e+"."+n+pairKey(ids[a],ids[b]);count.set(key,(count.get(key)||0)+1)}
 return count
 };
 const total44=(xs:Update44["groups"])=>counts(xs).size;
 const docList=docs.filter(([e])=>matchesEntry(e)&&(catalog?.documentary[e]?.length||0)>1);
 const shownDoc=docList.find(([e])=>e===doc44)?.[0]||docList[0]?.[0]||"";
 const docMembers=catalog?.documentary[shownDoc]||[];
 const open44=(a:string)=>{reset();choose(a);setTab("people")};
 const entries36=Array.from(new Set(links36.map(x=>x[0])));
 const chosen36=entries36.includes(eventEntry)?eventEntry:entries36[0];
 const lineWidth=(n:number)=>1.5+2.1*Math.log2(Math.max(n,1));
 const unitOfWeight=occ?t("entradas compartidas","shared entries"):aff?(weightMode==="document"?t("episodios documentales","documentary episodes"):t("acontecimientos compartidos","shared events")):t("aserciones entre ambos actantes","assertions between the two actors");
 const weightOf=(items:LinkRow[])=>new Set(items.map(r=>projected?historical(r.ref!,weightMode):r.hub||r.edge?.[0])).size;
 const historyCount=(layerCode="",mode="history")=>{
  const unique=new Set<string>();
  groups44.forEach(([e,c,ids,,ps],i)=>{
   if(!sectionEntries.has(e)||(layerCode&&!c.split("+").includes(layerCode)))return;
   const h=historical(catalog!.groupRefs[i],mode);
   for(const [a,b] of ps)unique.add(h+"|"+pairKey(ids[a],ids[b]));
  });
  return unique.size;
 };
 const tabs=[["people",t("Personas y expedientes","People and dossiers")],["network",t("Redes","Networks")],["timeline",t("Cronología y composición","Chronology and composition")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")],["method",t("Metodología","Methodology")],["sources",t("Fuentes y datos","Sources and data")]];




 const directCategories=families.filter(k=>edges.some(e=>data?.M[e[2]]===k)).map(k=>[k,familyLabel(k)]);
 const affiliationTypes=Object.entries(layers);
 const matches=filtered.slice(page*30,page*30+30);
 return <main data-bonarcado="" className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <style>{`
 @media(max-width:1100px){
 body:has(main[data-bonarcado]) nav.sticky>div>div:has(>details){display:flex}
 body:has(main[data-bonarcado]) nav.sticky>div>div:not(:has(>details)){display:none}
 body:has(main[data-bonarcado]) nav.sticky details>div{max-height:calc(100dvh - 85px);overflow:auto}
 body:has(main[data-bonarcado]) nav.sticky details :is(button,a){min-height:44px;min-width:44px}
 }
 @media(max-width:480px){
 body:has(main[data-bonarcado]) nav.sticky>div>a{font-size:18px;letter-spacing:0}
 body:has(main[data-bonarcado]) nav.sticky>div{padding-inline:8px}
 }
 @media(max-width:1024px),(pointer:coarse){
 main[data-bonarcado]{overflow-wrap:anywhere}
 main[data-bonarcado] :is(button,summary,select,input:not([type=checkbox])){min-height:44px;max-width:100%;touch-action:manipulation}
 main[data-bonarcado] button{min-width:44px;white-space:normal}
 main[data-bonarcado] :is(select,input:not([type=checkbox])){font-size:16px;text-overflow:ellipsis}
 main[data-bonarcado] label{min-width:0;max-width:100%}
 main[data-bonarcado] input[type=checkbox]{min-width:22px;height:22px}
 main[data-bonarcado] table{overflow-wrap:normal}
 main[data-bonarcado] td{overflow-wrap:break-word}
 main[data-bonarcado] :is(.overflow-auto,.overflow-x-auto){overscroll-behavior-x:contain}
 main[data-bonarcado] [data-net=graph]{touch-action:pan-x pan-y pinch-zoom}
 main[data-bonarcado] [data-net=graph] [data-node=actor] circle{stroke-width:3}
 main[data-bonarcado] nav button{flex:1 1 135px}
 }
 `}</style>
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 <header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Bonarcado","Prosopographical Atlas of Servitude and Personal Bondage in Bonarcado")}</h1><p className="mt-2 text-xl italic">Condaghe di Santa Maria di Bonarcado</p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los asientos del Condaghe di Santa Maria di Bonarcado. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the entries of the Condaghe di Santa Maria di Bonarcado. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
 {!data?<p className="my-8" role="status">{err?t("No se pudo cargar el atlas. Vuelva a cargar la página.","Unable to load the atlas. Please reload the page."):t("Cargando prosopografía…","Loading prosopography…")}</p>:<>
 <p className="mt-5 text-sm font-semibold">{t("Conjunto del atlas · cifras sin filtros","Entire atlas · unfiltered totals")}</p><div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[[people.length,t("Expedientes y referencias","Dossiers and references")],[docs.length,t("Entradas documentales","Documentary entries")],[edges.length,t("Aserciones directas en red","Direct assertions in networks")],[componentCount,t("Componentes de la red directa","Direct network components")]].map(([n,l])=><div key={String(l)} className={panel}><strong className="font-headline text-3xl text-primary">{Number(n).toLocaleString(en?"en-GB":"es-MX")}</strong><p className="text-sm">{l}</p></div>)}</div>

 <p className="mb-4 text-xs text-on-surface-variant">{t("R16 reúne 8.259 aserciones, entre ellas 388 reservas. Los expedientes incluyen colectivos, voces e instituciones. La red directa solo representa relaciones afirmadas en el texto.","R16 contains 8,259 assertions including 388 open readings. Dossiers include groups, voices and institutions. The direct network represents only relationships asserted in the text.")}</p>
 <nav className="mb-5 flex flex-wrap gap-2" aria-label={t("Herramientas","Tools")}>{tabs.map(([id,l])=><button key={id} type="button" onClick={()=>{setTab(id==="network"?lastMode:id);if(id!=="method"&&id!=="sources")setClaim("");if(id==="timeline"){setTimeOnlySelected(false);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}} aria-pressed={(id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)} className={btn+((id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)?" !bg-primary !text-on-primary":"")}>{l}</button>)}</nav>
 {tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Metodología","Methodology")}</h2>

<p className="mt-4 leading-7">{t("El condaghe conserva la memoria de los derechos y litigios del monasterio. La condición de una persona, su adscripción y su intervención en un reparto son preguntas distintas. En §86, por ejemplo, es posible reconstruir el destino de los dos lotes aunque siga en discusión quién solicitó a los varones.","The condaghe records the monastery’s rights and disputes. Personal status, institutional affiliation and participation in a division require separate consideration. In §86 the destination of each share can be established even though the identity of the person who requested the men remains disputed.")}</p>
<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("De la lectura del asiento al registro de una relación","From reading an entry to recording a relationship")}</summary>
<p className="mt-3 text-base leading-7">{en ? <>John Bradley and Harold Short’s factoid-based prosopography takes as its unit of analysis a statement that can be located in a source. A <i>factoid</i> records what the source attributes to someone. The relational model developed by Hervin Fernández Aceves and formalised in the <i>Relational Factoid Prosopography Ontology</i> (RFPO) distinguishes the participants, the tie the text asserts between them and the circumstances in which it does so.</> : <>La prosopografía basada en factoides de John Bradley y Harold Short toma como unidad de análisis una afirmación que puede localizarse en una fuente. Un <i>factoide</i> conserva lo que el testimonio atribuye a alguien. El modelo relacional desarrollado por Hervin Fernández Aceves y formalizado en la <i>Relational Factoid Prosopography Ontology</i> (RFPO) distingue los participantes, el vínculo que el texto establece entre ellos y las circunstancias en que lo hace.</>}</p>
<p className="my-3 text-sm leading-6">{t("En Personas y expedientes, los factoides atribucionales reúnen tanto las designaciones y cualidades atribuidas a un referente como sus papeles en episodios concretos. Los relacionales recogen vínculos directos o asociaciones por afiliación. El total de registros de una ficha incluye ambos grupos. Sumar las fichas repetiría los vínculos consultables desde más de un expediente.","In People and dossiers, attributional factoids include both the designations and attributes assigned to a referent and their roles in particular episodes. Relational factoids cover direct ties and associations through affiliation. A dossier’s record total includes both groups. Summing dossier totals would count ties available from several dossiers more than once.")}</p><ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se delimita el episodio. Un asiento, es decir, una entrada del registro, puede narrar una donación anterior, el litigio al que dio lugar y el fallo. Se separan las actuaciones y se identifica, en lo posible, quién relata cada una y de quién procede cada declaración.","Delimit the episode. An entry may recount an earlier gift, the dispute it occasioned and the ensuing judgement. The actions are distinguished and, where possible, the narrator of each and the speaker responsible for each statement are identified.")}</li>
<li className="pl-1">{t("Se individualizan las menciones. Se conserva la forma del nombre y se distingue a una persona de un colectivo, una institución o una voz anónima. El término <i>actante</i> comprende a todos estos referentes. Un cargo sin nombre puede quedar documentado aunque ignoremos quién lo desempeñaba.","Distinguish the references. The recorded form of the name is retained. Individuals, groups, institutions and unnamed speakers are distinguished. The term <i>actor</i> covers all these referents. An office may be attested even when its holder cannot be identified.")}</li>
<li className="pl-1">{t("Se registra qué se atribuye a cada participante. Figurar como testigo es un atributo ligado a una actuación. Declarar acerca de la filiación de otra persona permite registrar, además, quién declaró y sobre quién. En las transferencias se precisa, cuando consta, qué bien, servicio o fracción de un derecho estaba en juego.","Record what the source attributes to each participant. Appearing as a witness is an attribute tied to an action. Testifying about someone’s parentage also allows us to record who gave evidence and whom it concerned. In transfers, the property, service or share of a right at issue is specified where the wording permits.")}</li>
<li className="pl-1">{t("Se cotejan la formulación sarda, la traducción y los pasajes paralelos. Se distingue entre lo afirmado, lo alegado, lo negado y lo anulado. Al revisar el resultado se vuelve al pasaje para comprobar si se ha omitido algún participante, invertido la dirección del vínculo o atribuido a toda una familia lo que se decía de uno de sus miembros.","Compare the Sardinian wording, the translation and parallel passages. Assertions, allegations, denials and annulments are distinguished. Returning to the passage makes it possible to check for missing participants, reversed relationships and statements about one family member inadvertently extended to the whole family.")}</li>
</ol><p className="mt-4"><Link href="/recursos/ontologia-relacional-factoids" className="text-primary underline underline-offset-4">{t("Consultar la ontología de factoides relacionales (RFPO)","Explore the Relational Factoid Prosopography Ontology (RFPO)")}</Link></p></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se identifican las personas","How individuals are identified")}</summary>
<p className="mt-3 text-base leading-7">{t("Una mención es la aparición de alguien en un pasaje. Un expediente reúne las menciones que se han podido atribuir a un mismo referente. La identificación se plantea cada vez que cabe preguntarse si dos menciones corresponden a la misma persona, incluso dentro de un solo asiento.","A mention is a reference to someone in a passage. A dossier brings together the mentions that can be assigned to a single referent. Identification becomes an issue whenever two mentions might refer to the same individual, even within a single entry.")}</p>
<ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se comparan las formas del nombre. Se examinan grafías, abreviaturas, patronímicos, sobrenombres y nombres de lugar. Se comprueba si una diferencia puede deberse a la escritura o a la forma de designar a alguien en cada contexto. La coincidencia del nombre sirve para localizar candidatos. Por sí sola deja abierta la posibilidad de homonimia.","Compare the forms of the name. Spellings, abbreviations, patronymics, bynames and place names are examined. Differences may arise from scribal practice or from the way someone is described in a particular context. A matching name identifies candidates. On its own it leaves open the possibility of namesakes.")}</li>
<li className="pl-1">{t("Se reconstruye el entorno inmediato de cada mención por separado. Se confrontan filiación, hermanos, cónyuge, casa de adscripción, cargo, lugar, bienes y participantes en la actuación. Importa cuánto distingue cada indicio a esa persona de otras que podrían llevar el mismo nombre. Compartir una filiación precisa suele ser más informativo que figurar repetidamente entre los testigos de una misma iglesia.","Reconstruct the immediate context of each mention separately. Parentage, siblings, spouse, religious house, office, locality, property and the other participants are compared. The value of each clue depends on how well it distinguishes the individual from possible namesakes. A specific statement of parentage usually tells us more than repeated appearances among the witnesses of the same church.")}</li>
<li className="pl-1">{t("Se comprueba la compatibilidad cronológica e institucional. Cuando se conoce la sucesión de jueces, abadesas o priores, se contrasta con los cargos y las actuaciones atribuidos a cada candidato. Antes de descartar una identidad por la distancia entre dos fechas se comprueba si ambas corresponden a actuaciones de la persona o si una fecha pertenece a la copia del relato.","Check chronological and institutional compatibility. Where the succession of rulers, abbesses or priors is known, it is compared with the offices and actions attributed to each candidate. Before a gap between dates can rule out an identification, we need to establish whether both dates concern the individual’s actions or whether one dates the copying of an account.")}</li>
<li className="pl-1">{t("Se buscan indicios en contra. Dos nombres iguales pueden ocupar lugares distintos en una partición. El “yo” de un relato puede designar a alguien distinto en el siguiente. También se comprueba si los indicios aparentemente coincidentes proceden de copias de un solo testimonio. La repetición de una noticia no aporta por sí misma una confirmación independiente.","Look for contrary evidence. Two identical names may occupy distinct positions in a division of property. The speaker behind the first-person pronoun may change from one account to the next. Apparently convergent clues may also derive from copies of a single record. Repetition alone supplies no independent corroboration.")}</li>
<li className="pl-1">{t("Se decide qué menciones reunir y cuáles conservar por separado. Antes de extender una identificación a otros asientos se revisan sus consecuencias para la genealogía, la sucesión en el cargo y la atribución de bienes y derechos. Cuando subsisten dos candidatos plausibles se mantiene abierta la atribución. Mantener separadas dos referencias tampoco demuestra que hubiera dos personas distintas.","Decide which mentions to group and which to keep apart. Before extending an identification to other entries, its implications for family relationships, succession to office and the attribution of property and rights are reviewed. Where two plausible candidates remain, the attribution is left open. Keeping two references separate as a precaution does not establish that they denote different people.")}</li>
</ol></details>

{[
[t("Qué significa el grado de certeza","What the degree of certainty means"),t("Los identificadores reúnen menciones según R16. Una variante compartida permite comparar expedientes. Ni la coincidencia nominal ni la repetición de una lista acreditan por sí solas la identidad. Las reservas figuran en la ficha con sus identificadores.","Identifiers group mentions according to R16. A shared variant enables comparison. Neither matching names nor repeated lists suffice to establish identity. Open readings retain their identifiers in the dossier.")],
[t("Cómo se datan las actuaciones","How actions are dated"),t("Distinguimos la fecha expresada en el asiento del horizonte atribuido al fascículo. En §32 el miércoles indicado discrepa del sábado que resulta al interpretar la fecha como 25 de octubre de 1242 en el calendario juliano. Conservamos la lectura sin enmendar el día.","We distinguish the date given in the entry from the time span assigned to the quire. In §32 the stated Wednesday conflicts with the Saturday obtained by reading the date as 25 October 1242 in the Julian calendar. We retain the reading without emending the day.")],
[t("Cómo se formó el manuscrito","How the manuscript took shape"),t("La foliación sitúa los folios 69–70 antes de 71. Su posición material después del folio 85 permite comparar los órdenes. Una entrada puede ocupar dos cuadernos y se recupera en ambos filtros.","Foliation puts folios 69–70 before 71. Their physical position after folio 85 allows comparison of the two sequences. An entry can span two quires and can be found under both.")],
[modes[0][1],t("De 3.985 aserciones relacionales, 3.191 afirmativas alimentan la red. Las otras 794 se conservan en las fichas como alegaciones, órdenes, condiciones, negaciones, intenciones, observaciones editoriales o reservas. Una relación afirmada describe lo que sostiene el documento. Las genealogías solo ordenan vínculos con una posición generacional reconocible.","Of 3,985 relational assertions, 3,191 affirmative statements supply the network. The other 794 remain in dossiers as claims, orders, conditions, denials, intentions, editorial observations or open readings. An assertion records what the document maintains. Genealogies arrange only ties with an identifiable generational position.")],
[modes[1][1],t("La afiliación une a quienes intervienen en un episodio según sus papeles. Se distinguen los testimonios, las actuaciones judiciales, las económicas, los juramentos, las asambleas y otros acontecimientos. La presencia física se califica por separado. El peso documental cuenta episodios. El estricto reúne coincidencias de alta confianza y el histórico incorpora las probables.","Affiliation links participants according to their roles in an episode. Layers distinguish witnessing, judicial and economic activity, oaths, assemblies and other events. Physical presence is assessed separately. Documentary weights count episodes. Strict weights merge high-confidence matches and historical weights also include probable ones.")],
[t("Alcance y límites de la consulta","Scope and limits of the evidence"),t("Una misma entrada puede reunir actuaciones de generaciones distintas. La coocurrencia no prueba contacto. El §36, de tradición espuria, permanece como referencia documental sin aportar vínculos. Los recuentos de expedientes incluyen instituciones y grupos, y los pares pueden repetirse entre capas.","An entry may describe actions by different generations. Co-occurrence does not prove contact. The spurious §36 remains a documentary reference without contributing ties. Dossier totals include institutions and groups, and pairs can recur across layers.")]].map(([label,info])=><details className="mt-5 border-t border-outline-variant/50 pt-4" key={label}><summary className="cursor-pointer font-bold">{label}</summary><p className="mt-3 leading-7">{info}</p></details>)}
</div></section>:tab==="sources"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Fuentes y datos","Sources and data")}</h2>
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cómo citar el atlas","How to cite the atlas")}</h3>
<p className="mt-3 leading-7">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Bonarcado","Prosopographical Atlas of Servitude and Personal Bondage in Bonarcado")}</em>. México Medieval. <a className="break-words text-primary underline" href="https://www.mexicomedieval.org/recursos/bonarcado-prosopografia">https://www.mexicomedieval.org/recursos/bonarcado-prosopografia</a></p>

<p className="mt-3">R16 · 2026 · <a className="underline" href="https://github.com/falcando/relational-factoid-ontology">Relational Factoid Ontology</a></p>
<h3 className="mt-6 font-headline text-xl">{t("Fuentes y ediciones","Sources and editions")}</h3>
<p className="mt-3">Alex Metcalfe, Hervin Fernández Aceves &amp; Maurizio Virdis, <a className="underline" href="https://doi.org/10.1163/9789004750951"><i>Vernacular Documents of Medieval Sardinia</i></a> (Brill, 2026).</p>
<p className="mt-3">Maurizio Virdis, ed., <i>Il Condaghe di Santa Maria di Bonarcado</i> (CUEC, 2002 · Ilisso, 2003).</p>
<p className="mt-4">{t("El localizador 07 indica la posición de la cita en la transcripción sarda del proyecto. El primer carácter se cuenta desde cero y el límite final se excluye. La versión pública ofrece referencias y extractos breves.","The 07 locator gives the position of the passage in the project’s Sardinian transcription. Offsets start at zero and exclude the end position. The public version contains references and short excerpts.")}</p></div></section>:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas en reserva. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir un asiento no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Elija Relaciones directas para consultar lo que el texto afirma de un actante respecto de otro. Elija Relaciones indirectas por afiliación para explorar la participación en episodios compartidos. La distancia gráfica no mide cercanía social.","Choose Direct ties for statements about one actor in relation to another. Choose Indirect ties through affiliation to explore participation in shared episodes. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
 <div className="mb-5 flex flex-wrap items-center gap-3"><label className="min-w-0 max-w-full text-sm font-medium">{t("Grupo documental","Documentary group")} <select className={cls} value={section||unitFilter} onChange={e=>chooseSection(e.target.value)}><option value="">{t("Todas las secciones","All sections")}</option>{manuscriptSections.map(s=><option key={s[0]} value={s[0]}>{s[en?2:1]} · {s[3]}</option>)}</select></label><span className="text-xs text-on-surface-variant">{sectionEntries.size} {t("entradas en el ámbito seleccionado","entries in the selected scope")}</span>
 {unitFilter&&<button type="button" className={btn} data-unit-scope="" onClick={()=>chooseSection("")}>{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)} · {t("Quitar filtro de cuaderno u hoja","Clear quire or leaf filter")}</button>}</div>
 <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]"><section className={panel}>
 {activeNetwork&&<>
 <h2 className={title}>{occ?modes[3][1]:t("Redes","Networks")}</h2>
 {occ&&<button className={btn+" mt-3"} onClick={()=>setTab("documents")}>{t("Volver a documentos","Back to documents")}</button>}
 <div className="my-4 grid gap-3 sm:grid-cols-2">
 {!occ&&selectNet("mode",t("Tipo de relación","Relationship type"),gene?"network":tab,k=>{setTab(k);search("");setScale(1)},modes.slice(0,2),"")}
 {(gene||tab==="network")&&selectNet("category",t("Categoría de relación directa","Direct relationship category"),gene?"kin":networkFamily,v=>{setNetworkFamily(v);if(gene&&v!=="kin")setTab("network")},directCategories)}
 {(gene||(tab==="network"&&networkFamily==="kin"))&&selectNet("kinView",t("Vista de parentesco","Kinship view"),tab,v=>{setNetworkFamily("kin");setTab(v);setScale(1)},[["network",t("Red de parentesco","Kinship network")],["genealogy",t("Genealogía por generaciones","Genealogy by generation")]],"")}
 {aff&&selectNet("type",t("Tipo de afiliación","Affiliation type"),layer,setLayer,affiliationTypes,t("Todos","All"))}
 {gene&&selectNet("branch",t("Rama genealógica","Genealogical branch"),branch,setBranch,[["up",t("Ascendientes","Ancestors")],["down",t("Descendientes","Descendants")],["side",t("Colaterales explícitos","Explicit collateral kin")]])}
 {occ&&selectNet("frequency",t("Entradas compartidas como mínimo","Minimum shared entries"),String(freq),s=>setFreq(+s),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {aff&&proofFilter(proof,setProof)}
 {projected&&selectNet("weight",t("Cómo contar los vínculos","How to count ties"),weightMode,setWeightMode,[["history",t("Acontecimientos · coincidencias altas y probables","Events · high-confidence and probable matches")],["strict",t("Acontecimientos · solo coincidencias de alta confianza","Events · high-confidence matches only")],["document",t("Episodios documentales · cada registro por separado","Documentary episodes · count each record separately")]],"")}
 {(aff||occ)&&selectNet("view",t("Visualización","View"),projection?"pairs":"two",v=>aff?setIncidence(v==="two"):setDocProjection(v==="pairs"),aff?[["pairs",t("Red no dirigida entre actantes","Undirected actor network")],["two",t("Vista bipartita · actantes y episodios","Bipartite view · actors and episodes")]]:[["two",t("Actantes y entradas","Actors and entries")],["pairs",t("Proyección entre actantes","Actor projection")]],"")}
 <label className="text-sm">{t("Buscar actante","Find an actor")}<input data-net="find" className={cls+" mt-1 w-full"} value={query} onChange={e=>search(e.target.value)}/></label>
 {selectNet("actor",t("Actante central","Focal actor")+" ("+candidates.length+")",selected,pick,(selected&&!candidates.includes(selected)?[selected,...candidates]:candidates).map(a=>[a,name(a)+" · §"+byId.get(a)?.[2]]),t("Seleccionar expediente","Select dossier"))}
 {selectNet("entry",t("Entrada","Entry"),netEntry,setNetEntry,docs.filter(d=>scope.has(d[0])).map(d=>[d[0],source(d[0])]))}
 {selectNet("depth",gene?t("Pasos de parentesco","Kinship steps"):t("Grados de separación","Degrees of separation"),String(depth),v=>setDepth(+v),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {selectNet("register",t("Cuaderno y contexto de escritura","Quire and writing context"),unitFilter||section,v=>chooseSection(v),phases,t("Todos","All"))}
 {selectNet("time",t("Evidencia cronológica del acto o registro","Chronological evidence for act or record"),dating,v=>{setDating(v);setNetEntry("")},temporalGroups.map(g=>[g[0],g[en?2:1]]))}
 </div>
 <button className={btn} onClick={()=>{clearNet();chooseSection("")}}>{t("Quitar filtros","Clear filters")}</button>
 
 <p className="my-3 text-sm">{occ?t("Coincidir en una entrada no demuestra contacto ni copresencia. Cada par cuenta una vez por entrada.","Sharing an entry does not establish contact or co-presence. Each pair counts once per entry."):aff&&projection?(weightMode==="document"?t("Cada episodio documental cuenta una vez por pareja, aunque el acto se repita en otra entrada.","Each documentary episode counts once per pair, even if another entry repeats the act."):t("El grosor cuenta acontecimientos compartidos. Las versiones paralelas del mismo acto cuentan una vez según el criterio elegido. Seleccione una línea para comparar las fuentes. La afiliación por sí sola no demuestra copresencia física.","Line width counts shared events. Parallel accounts of the same act count once under the selected criterion. Select a line to compare sources. Affiliation alone does not establish physical co-presence.")):aff?t("Cada línea conecta a un actante con un episodio. Al proyectar la red se conservan solo las parejas respaldadas por sus papeles. La copresencia se evalúa por separado.","Each line connects an actor to an episode. The projection retains only pairs supported by their roles. Co-presence is assessed separately."):gene?t("Esta vista ordena por generación las filiaciones, los vínculos entre abuelos y nietos, entre hermanos y entre tíos y sobrinos que se pueden situar. Para consultar la afinidad o los grados inciertos, vuelva a la red de parentesco.","This view arranges identifiable parent–child, grandparent–grandchild, sibling and aunt or uncle relationships by generation. Return to the kinship network for affinity or uncertain degrees of kinship."):t("Seleccione un vínculo para consultar su dirección, formulación y fuente.","Select a tie to see its direction, wording and source.")}</p>
 {selected&&<h3 className="text-lg font-bold text-primary">{name(selected)}</h3>}
 {!visible.size?<p role="status" className="my-4">{selected?t("Este actante no tiene vínculos con la selección actual. Su expediente sigue seleccionado.","This actor has no links in the current selection. The dossier remains selected."):t("Elija un actante para explorar su red.","Select an actor to explore their network.")}</p>:<>
 <div className="my-3 flex flex-wrap items-center gap-2 text-sm"><span data-net="summary">{visible.size} / {hops.size} {t("expedientes visibles","visible dossiers")}{projected&&<> · {segments.size} {t("vínculos no dirigidos","undirected ties")}{weightMode!=="document"&&<> · {eventCount} {eventCount===1?t("acontecimiento","event"):t("acontecimientos","events")}</>} · {hubs.length} {hubs.length===1?t("episodio registrado","recorded episode"):t("episodios registrados","recorded episodes")}</>}{!projected&&<> · {links.length} {occ?t("registros de pareja por entrada","pair–entry records"):aff?t("pares por episodio","pair–episode records"):t("aserciones","assertions")}</>}</span>
 <button className={btn} aria-label={t("Alejar","Zoom out")} onClick={()=>setScale(x=>Math.max(.001,x/1.25))}>−</button><button className={btn} aria-label={t("Acercar","Zoom in")} onClick={()=>setScale(x=>Math.min(2,x*1.25))}>+</button><button className={btn} onClick={e=>{const frame=e.currentTarget.closest("section")?.querySelector("[data-net=graph]")?.parentElement;if(frame)setScale(Math.min(1,(frame.clientWidth-1)/W,540/Ht))}}>{t("Ajustar","Fit")}</button><button className={btn} onClick={()=>setScale(1)}>{t("Escala inicial","Reset zoom")}</button></div>
 {hops.size>visible.size&&<p>{t("El gráfico y su tabla se limitan a 90 expedientes. Los recuentos de Estadísticas abarcan el grupo o la unidad elegidos.","The graph and its table show up to 90 dossiers. Statistics covers the selected group or unit.")}</p>}
 <div className="max-h-[550px] overflow-auto border border-outline-variant/40" key={[tab,selected,projection,depth,W,Ht,scale].join(":")} ref={el=>{if(el&&el.dataset.ready!=="1"){el.dataset.ready="1";const p=point(selected);const factor=(el.querySelector("svg")?.getBoundingClientRect().width||W*scale)/W;el.scrollTop=p.y*factor-el.clientHeight/2;el.scrollLeft=p.x*factor-el.clientWidth/2}}}>
 <svg data-net="graph" aria-label={modes.find(m=>m[0]===tab)?.[1]} width={W*scale} height={Ht*scale} style={{maxWidth:"none"}} viewBox={"0 0 "+W+" "+Ht}>
 {[...segments].map(([k,{a,b,items}])=>{
  const p=point(a),z=point(b),weight=weightOf(items);
  const path="M"+p.x+","+p.y+(projected?" L"+z.x+","+z.y:p.y===z.y&&gene?" q"+(z.x-p.x)/2+",-88 "+(z.x-p.x)+",0":p.x===z.x&&!gene?" q-185,"+(z.y-p.y)/2+" 0,"+(z.y-p.y):" L"+z.x+","+z.y);
  const descendants=new Set(items.flatMap(({edge})=>edge&&(reverseDescent(edge[2])||grand(edge[2]))?[edge[3]]:[]));
  const parent=descendants.size===1;
  const child=parent?[...descendants][0]:"";
  const side=child===b ? .66 : .34;
  return <g key={k} data-weight={weight} data-pair={k} role="button" tabIndex={0} aria-label={labelNode(a)+" / "+labelNode(b)+" · "+weight} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setClaim(k)}}} className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-primary" onClick={()=>setClaim(k)}><title>{labelNode(a)+" / "+labelNode(b)+" · "+weight}</title><path d={path} stroke="transparent" strokeWidth={10} fill="none"/><path d={path} stroke={claim===k?"#bd4a1a":occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(weight)} opacity={claim===k?1:projected?(segments.has(claim) ? 0.24 : visible.size>16 ? .35 : .66):.62} strokeDasharray={occ||items.some(r=>r.edge&&data.M[r.edge[2]]==="mar")?"5 4":undefined} fill="none"/>{parent&&(gene||p.x!==z.x)&&<circle cx={p.x+(z.x-p.x)*side} cy={p.y+(z.y-p.y)*side} r="4" fill="#65365c"/>}</g>
 })}
 {[...visible,...(bip?hubs:[])].map(id=>{
  const {x,y}=point(id),actor=visible.has(id),label=labelNode(id),action=()=>actor?pick(id):setClaim(id);
  return <g key={id} data-node={actor?"actor":"hub"} transform={"translate("+x+" "+y+")"} role="button" aria-label={label} tabIndex={0} className="cursor-pointer" onClick={action} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();action()}}}><title>{label}</title>
  {projected?<><circle r={15} fill="transparent"/><circle r={id===selected?10:7} fill={id===selected?"#390f36":"#23695f"} stroke="white" strokeWidth="2"/>
  <g transform={"translate("+(x<W/2?-15:15)+" 0)"} textAnchor={x<W/2?"end":"start"} fill="#390f36">
  <text y="-2" fontSize="13" fontWeight={id===selected?700:500}>{label.length>19?label.slice(0,18)+"…":label}</text>
  <text y="13" fontSize="11">§{byId.get(id)?.[2].split(",")[0]}</text></g></>:<>
  <rect x="-82" y="-18" width="164" height="36" rx={actor?18:3} fill={id===selected?"#390f36":actor?"#fff":occ?"#e3ebf6":"#d8ede7"} stroke="#65495e"/>
  <text textAnchor="middle" y={actor?-2:4} fontSize="12" fill={id===selected?"white":"#31122e"}>{label.length>23?label.slice(0,21)+"…":label}</text>{actor&&<text textAnchor="middle" y="11" fontSize="10" fill={id===selected?"white":"#65495e"}>§{byId.get(id)?.[2].split(",")[0]}</text>}</>}</g>
 })}
 </svg></div>
 {!bip&&<div className="my-3 flex flex-wrap items-center gap-3 text-xs" data-net="legend"><span>{t("Grosor según el número de ","Line width by number of ")}{unitOfWeight}</span>
 {[1,2,3,5].map(n=><span key={n} className="inline-flex items-center gap-1"><svg width="33" height="12" aria-hidden="true"><path d="M0 6H33" stroke={occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(n)} strokeDasharray={occ?"5 4":undefined}/></svg>{n}</span>)}</div>}
 {!aff&&!occ&&<p className="mt-2 text-xs">{t("El punto, cuando aparece, señala al descendiente. El trazo discontinuo indica que al menos una aserción pertenece a Conyugalidad y sexualidad. Compruebe si se trata de una solicitud, un acuerdo, una alegación o una unión documentada.","A dot, where shown, marks the descendant. A dashed line indicates at least one assertion under Conjugal and sexual relations. Check whether it concerns a request, an agreement, a claim or a recorded union.")}</p>}
 <p className="mt-2 text-xs">{t("Pulse un nombre para centrar la red. Pulse una línea para ver la evidencia.","Select a name to centre the network or a line to inspect the evidence.")}</p>
 {claim&&<div className="my-3 max-h-64 overflow-auto bg-primary/5 p-3 text-sm" aria-live="polite">{!bip&&segments.has(claim)&&<p className="font-bold">{t("Peso","Weight")} · {weightOf(segments.get(claim)!.items)}{projected&&<> · {t("Episodios documentales","Documentary episodes")} · {new Set(segments.get(claim)!.items.map(r=>r.hub)).size}</>}</p>}{(segments.get(claim)?.items||links.filter(r=>r.hub===claim)).map((r,i)=><p key={i} className="mb-2">{describe(r)} · {source(r.e)} · {materialLabel(r.e)} {chronLabel(r.e)}</p>)}</div>}
 <details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{occ?t("Tabla de coincidencias","Co-occurrence table"):t("Tabla de vínculos visibles","Visible ties table")}</summary>
 {links.map((r,i)=><button key={i} className="block border-b py-2 text-left text-primary" onClick={()=>setClaim(bip?r.hub:pairKey(r.a,r.b))}>{describe(r)} · {source(r.e)}</button>)}</details>
 </>}
 </>}
 {tab==="occurrence"&&<details className="mt-5 border-t pt-4"><summary className="cursor-pointer font-bold">{t("Consultar referentes por entrada","Browse references by entry")}</summary>
 <h2 className={title}>{t("Referentes de la entrada","Referents in the entry")}</h2><p className="my-3 text-sm leading-6">{t("El mínimo de entradas compartidas se aplica a las parejas del gráfico. Aquí se conservan todos los referentes del asiento elegido.","The minimum number of shared entries applies to pairs in the graph. This list retains all referents in the selected entry.")}</p>
 <p className="my-4 text-sm">{t("Estos referentes figuran en una misma entrada, incluso cuando pertenecen a generaciones o actuaciones distintas. Esta lista se consulta aparte y no genera vínculos en la red.","These references occur in one entry and may belong to different generations or events. This list is separate and creates no network ties.")}</p>
 <label>{t("Entrada con varios referentes","Entry with multiple referents")}<select className={cls+" mt-1 w-full"} disabled={!shownDoc} value={shownDoc} onChange={e=>setDoc44(e.target.value)}>{docList.map(([e])=><option key={e} value={e}>{source(e)}</option>)}</select></label>
 <p className="my-4 text-sm">{docMembers.length} {t("referentes en la selección pública","referents in the public selection")}</p>
 <div className="flex flex-wrap gap-2">{docMembers.map(a=><button key={a} className={btn} onClick={()=>open44(a)}>{name(a)}</button>)}</div>
</details>}
 {tab==="affiliation"&&<section className="mt-5 border-t pt-4">


 <details className="my-3 text-sm"><summary className="cursor-pointer font-semibold text-primary">{t("¿Cómo se evalúa la copresencia?","How is co-presence assessed?")}</summary>

<p className="mt-2">{t("Explícita. El texto sitúa a ambos participantes juntos.","Explicit. The text places both participants together.")}</p>
<p className="mt-2">{t("Inferida. La actuación descrita permite proponer que coincidieron.","Inferred. The reported activity suggests that they were present together.")}</p>
 <p className="mt-2">{t("Incierta. Comparten una actuación, pero falta confirmar que estuvieron juntos. Una lista de testigos por sí sola no lo demuestra.","Uncertain. They share an event, but their physical presence together remains unconfirmed. A witness list alone does not establish it.")}</p></details>
<details className="my-4"><summary className="cursor-pointer font-bold">{t("Consultar grupos por episodio","Browse groups by episode")}</summary><div className="my-4">

 <p className="sm:col-span-2 text-sm font-bold" aria-live="polite">{total44(links36)} {t("registros de pareja por episodio en","pair–episode records across")} {entries36.length} {t("entradas","entries")}</p>
 <label>{t("Entrada","Entry")}<select className={cls+" mt-1 w-full"} value={chosen36||""} disabled={!chosen36} onChange={e=>setEventEntry(e.target.value)}>{entries36.map(e=><option key={e} value={e}>{source(e)}</option>)}</select></label></div>
 {!chosen36&&<p>{t("Sin grupos para esta selección.","No groups match this selection.")}</p>}
 {links36.filter(([e])=>e===chosen36).map((group,i)=>{const [e,k,members,v,pairs,num]=group;return <article key={e+"."+i} className="border-t py-4"><h3 className="font-bold">§{e} · {t("Episodio","Episode")} {num} · {layerLabel(k)}</h3><p>{reconciliation(catalog!.groupRefs[groups44.indexOf(group)]).slice(3)}</p>
 <p className="my-2 text-sm">{proofName(v)} · {pairs.length} {pairs.length===1?t("par","pair"):t("pares","pairs")}</p>
 <div className="flex flex-wrap gap-2">{pairs.length===members.length*(members.length-1)/2?members.map(a=><button type="button" key={a} className={btn} onClick={()=>open44(a)}>{name(a)}</button>):pairs.map(([a,b])=><div key={a+"."+b} className="flex items-center gap-2 text-sm"><button className={btn} onClick={()=>open44(members[a])}>{name(members[a])}</button>·<button className={btn} onClick={()=>open44(members[b])}>{name(members[b])}</button></div>)}</div></article>})}
</details></section>}
 {tab==="people"&&<><h2 className={title}>{t("Buscar personas y expedientes","Search people and dossiers")}</h2><p className="my-3 text-sm leading-6">{t("Los filtros seleccionan expedientes. Las columnas de la tabla resumen la ficha completa. El número de registros incluye atributos, papeles y relaciones. Una mención puede tener expediente aunque no se le haya atribuido ningún factoide.","Filters select dossiers. The table columns summarise the full dossier. Record totals include attributes, roles and relationships. A mention may have a dossier even if no factoid has been assigned to it.")}</p>


 <p className="mt-3 text-sm">{t("Ser testigo es un atributo de la persona en un acto. Para encontrar a quienes atestiguaron juntos, elija Factoides relacionales, Relaciones indirectas por afiliación y Testimonio conjunto. Para consultar parentesco, intercambios u otros vínculos expresados en la fuente, elija Relaciones directas.","Acting as a witness is an attribute of a person in a particular event. To find people who witnessed an act together, select Relational factoids, Indirect ties through affiliation and Co-witnessing. For kinship, exchanges and other ties stated in the source, select Direct ties.")}</p><div className="mt-4 grid gap-2 sm:grid-cols-2"><label className="text-sm">{t("Nombre, aserción o referencia","Name, assertion or reference")}<input className={cls+" mt-1 w-full min-w-0"} value={q} onChange={e=>{setQ(e.target.value);setPage(0)}} placeholder="Maria, Petru, §86, B16.86.90"/></label><label className="text-sm">{t("Clase de factoide","Factoid class")}<select className={cls+" mt-1 w-full min-w-0"} value={kind} onChange={e=>{setKind(e.target.value);setVia("");setPersonProof("");setFamily("");setTerm("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option>{categories.map(g=><option key={g} value={g}>{groupTitle(g)}</option>)}</select></label><label className="text-sm">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full min-w-0"} value={entry} onChange={e=>{setEntry(e.target.value);setPage(0)}}><option value="">{t("Todas las entradas","All entries")}</option>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><option key={d[0]} value={d[0]}>{d[0]} · {d[1]}</option>)}</select></label>{kind==="R"&&<label className="text-sm">{t("Tipo de relación","Relationship type")}<select className={cls+" mt-1 w-full"} value={via} onChange={e=>{setVia(e.target.value);setStatus("");setPersonProof("");setFamily("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option><option value="direct">{modes[0][1]}</option><option value="indirect">{modes[1][1]}</option></select></label>}{kind==="R"&&via==="direct"&&<label className="text-sm">{t("Categoría de relación directa","Direct relationship category")}<select className={cls+" mt-1 w-full"} value={family} onChange={e=>{setFamily(e.target.value);setRole("");setPage(0)}}><option value="">{t("Todas las categorías","All categories")}</option>{directCategories.map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></label>}{(kind==="A"||(kind==="R"&&via==="indirect"))&&<label className="text-sm">{kind==="A"?t("Atributo","Attribute"):t("Tipo de afiliación","Affiliation type")}<select className={cls+" mt-1 w-full min-w-0"} value={role} onChange={e=>{setRole(e.target.value);setTerm("");setPage(0)}}><option value="">{t("Todos","All")}</option>{(kind==="R"?affiliationTypes.map(([k])=>"i:"+k):options(kind)).filter(p=>!family||data.M[p]===family).map(x=><option key={x} value={x}>{roleLabel(x)}</option>)}</select></label>}{kind==="R"&&via==="indirect"&&proofFilter(personProof,v=>{setPersonProof(v);setPage(0)})}{kind==="A"&&role&&terms.some(Boolean)&&<label className="text-sm">{t("Término o valor","Term or value")}<select className={cls+" mt-1 w-full min-w-0"} value={term} onChange={e=>{setTerm(e.target.value);setPage(0)}}><option value="">{t("Todos","All")}</option>{terms.map(x=><option key={x} value={x}>{data.T[x]?.[en?1:0]||x}</option>)}</select></label>}</div><details className="mt-3 text-sm" open={!!status||!!referent}><summary className="cursor-pointer font-semibold text-primary">{t("Otros filtros de Bonarcado","Additional Bonarcado filters")}{status?" · "+modesB[status][en?1:0]:""}{referent?" · "+typesB[referent][en?1:0]:""}</summary><div className="mt-3 grid gap-3 sm:grid-cols-2">{selectNet("referent",t("Clase de referente","Referent type"),referent,k=>{setReferent(k);setPage(0)},Object.entries(typesB).map(([k,v])=>[k,v[en?1:0]]))}{via!=="indirect"&&selectNet("modality",t("Modalidad","Modality"),status,k=>{setStatus(k);setPage(0)},Object.entries(modesB).filter(([k])=>k!=="anulado").map(([k,v])=>[k,v[en?1:0]]))}</div></details><div className="my-4 flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{filtered.length} {filtered.length===1?t("resultado","result"):t("resultados","results")}</span><button className={btn} onClick={()=>{reset();chooseSection("")}}>{t("Restablecer","Reset")}</button></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b"><tr><th className="p-2">{t("Nombre, aserción o referencia","Name, assertion or reference")}</th><th className="p-2">{t("Entradas de la ficha","Dossier entries")}</th><th className="p-2">{t("Registros de la ficha","Dossier records")}</th></tr></thead><tbody>{matches.map(p=><tr key={p[0]} className={"border-b border-outline-variant/20 "+(selected===p[0]?"bg-primary/10":"")}><td className="p-2"><button className="text-left font-medium text-primary underline underline-offset-2" onClick={()=>{choose(p[0]);if(window.matchMedia("(max-width:1279px)").matches)requestAnimationFrame(()=>document.querySelector("main[data-bonarcado] aside")?.scrollIntoView({block:"start"}))}}>{name(p[0])}</button></td><td className="p-2">{p[2]}</td><td className="p-2">{p[3]}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!page} onClick={()=>setPage(x=>x-1)}>←</button><span>{page+1} / {Math.max(1,Math.ceil(filtered.length/30))}</span><button className={btn} disabled={(page+1)*30>=filtered.length} onClick={()=>setPage(x=>x+1)}>→</button></div></>}

 {tab==="timeline"&&<>
 <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>

<p className="my-3">{t("Los puntos indican años documentados y las franjas muestran intervalos del fascículo. Las fechas relativas, discutidas o sin límites precisos se conservan en la tabla.","Dots show recorded years and bands show quire intervals. Relative, disputed and open-ended dates remain in the table.")}</p>
<div className="overflow-x-auto"><svg viewBox="0 0 900 460" role="img" aria-label={t("Fechas e intervalos","Dates and intervals")} className="w-full min-w-[720px]">
{[1100,1125,1150,1175,1200,1225,1250,1275,1300].map(y=><g key={y}><line x1={265+(y-1100)*3} x2={265+(y-1100)*3} y1={25} y2={451} stroke="#e3dada"/><text x={250+(y-1100)*3} y={17} fontSize={12}>{y}</text></g>)}
{manuscriptUnits.map((u,i)=>{const row=docs.filter(d=>data.U[d[0]].includes(u.id));const y=47+32*i;
 return <g key={u.id}><text x="6" y={y} fontSize="13">{unitLabel(u,en)} · §§{row[0]?.[0]}–{row.at(-1)?.[0]}</text>
 {Array.from(new Set(row.map(d=>clock(d[0])[1]))).map(x=>{const match=x?.match(/(1[12]\d\d)–(1[12]\d\d)/);return match?<rect key={x} x={265+(+match[1]-1100)*3} y={y-11} width={(+match[2]-+match[1])*3} height="10" fill="#e1a735"><title>{match[0]}</title></rect>:null})}
 {row.filter(d=>temporalGroup(byTime.get(d[0]))==="dated").map(([e])=><circle key={e} cx={265+(Number(clock(e)[1].slice(0,4))-1100)*3} cy={y-6} r="5" fill="#521348"><title>§{e} · {chronLabel(e)}</title></circle>)}</g>})}</svg></div>
<h3 className="mt-5 font-headline text-xl">{t("Cuadernos y orden de lectura","Quires and reading order")}</h3>
<div className="my-3 flex flex-wrap gap-2">{(["current","reconstructed"] as const).map(k=><button key={k} className={btn} aria-pressed={manuscriptOrder===k} onClick={()=>setManuscriptOrder(k)}>{k==="current"?t("Foliación","Foliation"):t("Orden material","Physical order")}</button>)}</div>
<div className="flex gap-1 overflow-x-auto pb-2">{[...manuscriptUnits].sort((a,b)=>{const rank=(u:typeof a)=>manuscriptOrder==="reconstructed"&&u.id==="69–70"?85:parseInt(u.id);return rank(a)-rank(b)}).map(u=><button key={u.id} aria-pressed={unitFilter===u.id} title={unitLabel(u,en)} className={"shrink-0 rounded border p-2 text-sm "+(u.id===unitFilter?"bg-primary text-on-primary":"bg-primary/5")} onClick={()=>{chooseSection("");setUnitFilter(u.id===unitFilter?"":u.id);setTimeQuery("");setTimeGroup("");setTimeOnlySelected(false)}}>{u.id}</button>)}</div>
<p className="mt-2 text-sm">{t("Los folios 69–70 se encuentran después del 85. Seleccione un cuaderno para consultar los expedientes y redes asociados. Los asientos que atraviesan un límite pertenecen a ambos cuadernos.","Folios 69–70 follow folio 85. Select a quire to explore its dossiers and networks. Entries spanning a boundary appear in both quires.")}</p>
 {unitFilter&&<p className="my-3 font-medium text-primary">{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)}</p>}
 <div className="mt-6 border-t border-outline-variant/30 pt-4"><h3 className="font-headline text-xl font-bold text-primary">{unitFilter?unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en):section?manuscriptSections.find(s=>s[0]===section)?.[en?2:1]:t("Todas las entradas","All entries")}</h3><p className="my-3 text-sm leading-6">{t("Los totales y los accesos siguientes corresponden al grupo documental o a la unidad manuscrita. Los filtros de la tabla inferior se aplican solo a esa tabla.","The totals and links below refer to the documentary group or manuscript unit. The filters beneath them apply only to the table.")}</p><p className="mt-2 text-sm">{sectionEntries.size} {t("entradas del grupo o unidad","entries in the group or unit")} · {people.filter(p=>p[2].split(",").some(id=>sectionEntries.has(id))).length} {t("expedientes vinculados a entradas","dossiers linked to entries")} · {sectionEdges.length} {t("aserciones directas en red","direct assertions in networks")}</p><div className="mt-3 flex flex-wrap gap-2">{[["people",t("Expedientes","Dossiers")],["network",t("Redes","Networks")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]].map(([id,l])=><button key={id} className={btn} onClick={()=>{reset();clearNet();setTab(id);setNetworkFamily("")}}>{l}</button>)}</div></div>
 <div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar la tabla al expediente seleccionado","Limit the table to the selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-[180px] flex-1 text-sm">{t("Buscar entrada exacta (§) o contexto","Search exact entry (§) or context")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="§32, 1242, 69–70"/></label><label className="text-sm">{t("Evidencia cronológica del acto o registro","Chronological evidence for act or record")}<select className={cls+" mt-1 block"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>
 {activeTimeDoc&&<article className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>}
 <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>setTimeEntry(d[0])}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 {tab==="documents"&&<><h2 className={title}>{t("Referencias documentales","Documentary references")}</h2><p className="my-3 text-sm leading-6">{t("Cada fila localiza un asiento en la edición y en el códice. Seleccione su número para ver la cronología y acceder a los expedientes. La coocurrencia requiere al menos dos referentes distintos en el mismo asiento, incluso si intervinieron en episodios diferentes.","Each row locates an entry in the edition and the codex. Select its number to see its chronology and open the dossiers. Co-occurrence requires at least two distinct referents in one entry, even if they took part in different episodes.")}</p><button className={btn+" mt-3"} data-net="co" onClick={()=>{clearNet();setDocProjection(false);setTab("occurrence")}}>{modes[3][1]}</button><div className="mt-4 max-h-[650px] overflow-auto"><table className="w-full text-left text-sm"><tbody>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><tr key={d[0]} className="border-b"><td className="p-2"><button className="text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setTimeOnlySelected(false);setTimeEntry(d[0]);setTimeQuery("");setTimeGroup("");setTimePage(0)}}>{d[0]}</button></td><td className="p-2">{d[1]}</td><td className="p-2">{materialLabel(d[0])||sectionLabel(d[0])}</td></tr>)}</tbody></table></div></>}
 {tab==="stats"&&<>
<h2 className={title}>{t("Relaciones indirectas por afiliación","Indirect ties through affiliation")}</h2><p className="mt-3 text-sm">{t("Se cuentan parejas dentro de cada episodio o acontecimiento del ámbito seleccionado. Una pareja puede figurar en varias categorías y cuenta una vez en el total de esa unidad. Los botones abren la red correspondiente. El gráfico muestra el entorno del actante elegido.","Pairs are counted within each episode or event in the selected scope. A pair may fall into several categories and counts once in the total for that unit. The buttons open the corresponding network. The graph shows the selected actor’s neighbourhood.")}</p><details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{t("Concordancia de entradas paralelas","Concordance of parallel entries")}</summary><p className="mt-2">{t("La concordancia identifica actos o pasajes comunes. Solo las parejas documentadas en la misma actuación pueden cambiar de peso. Cuando la equivalencia queda abierta, los episodios se cuentan por separado. Las lecturas en reserva de los expedientes quedan excluidas.","The concordance identifies shared acts or passages. Only pairs recorded in the same activity can change weight. Episodes are counted separately where their equivalence is unresolved. Dossier readings held in reserve are excluded.")}</p>{Object.entries(catalog?.matches46||{}).filter(([,m])=>m[0].some(e=>sectionEntries.has(e))).map(([id,[entries,grade,es,eng]])=><p key={id} className="my-2 border-t pt-2"><strong>§§{entries.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</strong> · {en?eng:es}</p>)}</details><p className="my-3 font-bold">{t("Pares por acontecimiento · coincidencias altas y probables","Pair–event records · high-confidence and probable matches")} · {historyCount()} · {t("Solo coincidencias de alta confianza","High-confidence matches only")} · {historyCount("","strict")}</p><p>{total44(scoped44)} {t("pares por episodio","pair–episode records")} · {[...counts(scoped44).values()].filter(n=>n>1).length} {t("con varias afiliaciones","with multiple affiliations")} · {scoped44.reduce((n,g)=>n+g[4].length*g[1].split("+").length,0)} {t("al sumar las categorías","when summed across categories")}</p><div className="my-5 grid gap-3 sm:grid-cols-2">{Object.entries(layers).map(([k,v])=>{const sets=groups44.filter(([e,l])=>sectionEntries.has(e)&&l.split("+").includes(k));return <button key={k} className={btn} onClick={()=>{clearNet();setLayer(k);setProof("");setEventEntry("");setTab("affiliation")}}>{v} · {historyCount(k)} {t("pares por acontecimiento (altas y probables)","pair–event records (high-confidence and probable)")} · {total44(sets)} {t("pares por episodio","pair–episode records")}</button>})}</div><h3 className="font-bold">{t("Evidencia de copresencia","Evidence of co-presence")} · {total44(scoped44)} {t("pares por episodio","pair–episode records")}</h3><div className="my-4 flex flex-wrap gap-2">{Object.keys(catalog?.evidence44||{}).map(k=><button key={k} className={btn} onClick={()=>{clearNet();setProof(k);setLayer("");setEventEntry("");setTab("affiliation")}}>{proofName(k)} · {total44(scoped44.filter(g=>g[3]===k))}</button>)}</div><h2 className={title}>{t("Relaciones directas por categoría","Direct ties by category")}</h2><p className="mt-2 font-semibold" data-direct-total="">{sectionEdges.length} {t("aserciones directas en red","direct assertions in networks")}</p><p className="mt-3 text-sm text-on-surface-variant">{t("El gráfico cuenta aserciones afirmativas de la selección. Una misma pareja puede intervenir más de una vez.","The chart counts affirmative assertions in the selection. The same pair may appear more than once.")}</p><p className="my-3 text-sm">{t("Cada afirmación se cuenta una vez en su categoría principal. Selecciona una categoría para explorar su red.","Each assertion counts once in its main category. Select a category to explore its network.")}</p>
 {families.map(k=>{const n=sectionEdges.filter(e=>data.M[e[2]]===k).length;return <button type="button" disabled={!n} key={k} className="block w-full border-b py-3 text-left text-primary hover:bg-primary/5 disabled:opacity-60" onClick={()=>{clearNet();setNetworkFamily(k);setClaim("");setTab("network")}}><span className="flex items-baseline justify-between gap-4 text-sm"><span>{familyLabel(k)}</span><span className="shrink-0 tabular-nums">{n}</span></span><span className="mt-1 block h-3 bg-primary/10"><span className="block h-full bg-primary" style={{width:n/Math.max(1,sectionEdges.length)*100+"%"}}/></span></button>})}<details className="mt-5 text-sm"><summary className="cursor-pointer font-bold">{t("Inventario de aserciones","Assertion inventory")}</summary><div className="my-4 grid gap-2 sm:grid-cols-2">{Object.entries(modesB).map(([code,label])=>{const n=raw?.facts.filter(f=>sectionEntries.has(f[1])&&f[10]===code).length;return n?<button key={code} className={btn} onClick={()=>{reset();setStatus(code);setTab("people")}}>{label[en?1:0]} · {n}</button>:null})}</div></details></>}
 </section><aside style={{scrollMarginTop:96}} className={panel}>{current&&<button className={btn+" mb-2 xl:hidden"} onClick={()=>document.querySelector("main[data-bonarcado] nav")?.scrollIntoView({block:"center"})}>{t("Volver a las herramientas","Back to tools")}</button>}<h2 className={title}>{t("Ficha prosopográfica","Prosopographic dossier")}</h2>{current?<><p data-dossier-scope="" className="mt-2 text-xs">{t("Ficha completa","Full dossier")}{tab==="people"&&!filtered.includes(current)&&t(" · fuera de los resultados actuales"," · outside the current results")}</p><p className="mt-3 font-headline text-xl text-primary">{name(current[0])}</p>

<p className="my-2 text-sm">{typeName(selected)} · {current[0]}</p>
 {identity&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{identity[2]==="alta"?t("Identificación bien sustentada","Well-supported identification"):identity[2]==="contextual"?t("Agrupación y variantes en R16","Grouping and variants in R16"):t("Identificación abierta","Unresolved identification")}</summary><p className="mt-2">{identity[en?1:0]}</p>{identity[2]==="contextual"&&<p className="mt-2">{t("La agrupación sigue el expediente de R16 y no transfiere automáticamente títulos entre asientos. El criterio de ponderación distingue acontecimientos.","The grouping follows R16 and does not automatically transfer titles between entries. The weighting criterion distinguishes events.")}</p>}</details>}
 {catalog?.review47.map(key=>{
 const [ee,grade,es,eng]=catalog.matches46[key];
 if(!ee.some(e=>current[2].split(",").includes(e)))return null;
 return <details key={key} className="my-3 text-sm leading-relaxed"><summary className="cursor-pointer font-bold">{t("Entradas paralelas","Parallel entries")} · §§{ee.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</summary><p className="pt-2">{en?eng:es}</p></details>
 })}<details className="mb-3 text-xs"><summary>{t("Referencia para citar la ficha","Dossier citation reference")}</summary>Bonarcado · {name(current[0])} · {current[0]} · §{current[2].split(",").join(", §")}</details>
 {categories.map(g=>{
  const facts=current[4].filter(f=>f[0]===g).sort((a,b)=>sortDoc(a[1],b[1]));
  const grouped=new Map<string,Fact[]>();
  for(const f of facts){const key=JSON.stringify([renderFact(f),data.X[f[5]]]);const list=grouped.get(key)||[];list.push(f);grouped.set(key,list)}
  return facts.length?<div className="my-4 text-sm" key={g}><h3 className="font-bold">{groupTitle(g)}</h3>
  {Array.from(grouped.values()).map(([f,...rest])=><div key={f[5]} data-fact={[f,...rest].map(x=>x[5]).join(" ")} className="py-1">
   <p>{renderFact(f)}{rest.length>0&&<span className="ml-1 text-xs">({1+rest.length} {t("registros","records")})</span>}</p>
   {data.X[f[5]]&&<details className="my-1 pl-2 border-l"><summary className="cursor-pointer text-primary">{f[2].startsWith("i:")?t("Soportes del grupo de afiliación","Evidence for the affiliation group"):t("Precisiones del pasaje","Passage details")}</summary>
    {Array.from(new Set(data.X[f[5]].map(v=>v[en?1:0]))).map(x=><p key={x}>{x}</p>)}</details>}
  </div>)}</div>:null})}
 {data.Z[selected]&&<details data-reserves className="my-4 rounded border border-outline-variant/50 p-3 text-sm">
 <summary className="cursor-pointer font-semibold">{t("Lecturas en reserva","Open readings")} ({data.Z[selected].length})</summary>
 <p className="my-2">{t("Estas interpretaciones se incluyen en el inventario y se excluyen de la red directa.","These readings are listed in the inventory but excluded from the direct network.")}</p>
 {data.Z[selected].map(([e,a,b,k,reason,extra],i)=><div key={i} className="border-t py-2">§{e} · {name(a)} · {k[en?1:0]}{b?" · "+name(b):""}<p>{reason[en?1:0]}</p>{extra.map((x,j)=><p key={j}>{x[en?1:0]}</p>)}</div>)}</details>}

 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");chooseSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{modes[1][1]} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Aserciones directas incluidas en la red","Direct assertions included in the network")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{domain(e[2])} · {relationLabel(e[2])} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("La red directa no incluye aserciones para este expediente.","The direct network includes no assertions for this dossier.")}</p>}</>:<p className="mt-3 text-sm">{t("Seleccione un resultado para consultar su ficha, red, genealogía o trayectoria.","Select a result to inspect its dossier, network, genealogy or trajectory.")}</p>}{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}</aside></div></>}</>}
</main>
}
