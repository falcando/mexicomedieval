"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { manuscriptUnits, unitsForLocator, unitLabel, unitContext, silkiHighlights, registerName } from "@/lib/data/silki-codicology";
import { useTranslations } from "@/components/i18n/LocaleProvider";
type P=[string,string,string,number,string];
type R=[string,string,string,string,string,string,string];
type D=[string,string,string];
type H=[string,string,number|null];
const manuscriptSections = [["Silki · opening material","Materiales iniciales de Silki","Opening material of Silki","1–19","Sin programa de registro fechado.","No single dated recording programme.","1"],["Silki · renewed register","Silki · renovación bajo Gunnari","Silki · renewal under Gunnari","20–288 (185bis)","Horizonte provisional ca. 1153–54 o anterior.","Tentative horizon c. 1153–54 or earlier.","20"],["Sauren · Sanctu Imbiricu","Sauren · Sanctu Imbiricu","Sauren · Sanctu Imbiricu","289–313","Renovación bajo Barusone de Laccon: provisionalmente ca. 1153/54 hasta antes de junio de 1191.","Renewal under Barusone de Laccon: provisionally c. 1153/54 to before June 1191.","289"],["Silki · Benevenuta","Silki · Benevenuta","Silki · Benevenuta","314 y 314bis","Sin fecha independiente; compárese con 382 y 383.","No independent date; compare 382 and 383.","314"],["Cotronianu · Sancta Maria","Cotronianu · Sancta Maria","Cotronianu · Sancta Maria","315–346","Renovación provisional bajo Gunnari a mediados del siglo XII; el paralelo de 1153–54 no fecha cada acto.","Tentative mid-twelfth-century renewal under Gunnari; the 1153–54 parallel does not date each act.","315"],["Silki · new register and later material","Silki · nuevo registro y materiales posteriores","Silki · new register and later material","347–443","Programa de registro de 1180; incluye manos posteriores y registros diferenciados.","1180 recording programme; includes later hands and distinct registers.","347"]];

const temporalDictionary: Record<string,[string,string]> = {
  "Unanchored": [
    "unknown",
    "Sin anclaje temporal"
  ],
  "Office reference": [
    "sync",
    "Referencia a un cargo"
  ],
  "Relative wording": [
    "relative",
    "Expresión de temporalidad relativa"
  ],
  "Displaced ending": [
    "limits",
    "Final desplazado"
  ],
  "Gunnari horizon, tentatively before or around 1153–54": [
    "sync",
    "Horizonte de Gunnari, provisionalmente antes de o hacia 1153–54"
  ],
  "Relative sequence": [
    "relative",
    "Secuencia relativa"
  ],
  "Descent and sequence": [
    "generation",
    "Descendencia y secuencia"
  ],
  "Sequence": [
    "relative",
    "Secuencia"
  ],
  "Life stages": [
    "generation",
    "Etapas de vida"
  ],
  "Three unions": [
    "relative",
    "Tres uniones"
  ],
  "Elapsed time": [
    "relative",
    "Tiempo transcurrido"
  ],
  "Retrospective": [
    "relative",
    "Referencia retrospectiva"
  ],
  "Dynastic pair": [
    "sync",
    "Pareja dinástica"
  ],
  "Periodicity": [
    "relative",
    "Periodicidad"
  ],
  "Generational evidence only": [
    "generation",
    "Solo evidencia generacional"
  ],
  "Witness synchronism only": [
    "sync",
    "Solo sincronismo de testigos"
  ],
  "Three generations": [
    "generation",
    "Tres generaciones"
  ],
  "Same hearing before Gunnari": [
    "sync",
    "Misma audiencia ante Gunnari"
  ],
  "Hearing synchronism only": [
    "sync",
    "Solo sincronismo de audiencia"
  ],
  "Contested interval": [
    "limits",
    "Intervalo controvertido"
  ],
  "One probable exchange": [
    "relative",
    "Una permuta probable"
  ],
  "Barusone de Laccon, provisionally c. 1153/54 to before June 1191": [
    "sync",
    "Barusone de Laccon, provisionalmente ca. 1153/54 hasta antes de junio de 1191"
  ],
  "Foundation before relocation": [
    "relative",
    "Fundación anterior al traslado"
  ],
  "Division before suit at Amendulas": [
    "relative",
    "Partición anterior al litigio en Amendulas"
  ],
  "Relation to 303 open": [
    "limits",
    "Relación con la entrada 303 sin resolver"
  ],
  "Gunnari horizon, potentially earlier than 289": [
    "sync",
    "Horizonte de Gunnari, posiblemente anterior a la entrada 289"
  ],
  "Under Barusone": [
    "sync",
    "Bajo Barusone"
  ],
  "Tenure and testament, see 314bis and 383": [
    "relative",
    "Tenencia y testamento, véanse 314bis y 383"
  ],
  "Gunnari with Maria and Barusone rege. Mid-twelfth century, tentatively by c. 1153–54": [
    "sync",
    "Gunnari con Maria y Barusone rege. Mediados del siglo XII, provisionalmente hacia 1153–54"
  ],
  "Division of shares before gift": [
    "relative",
    "Partición de cuotas anterior a la donación"
  ],
  "Shared interests before allocation": [
    "relative",
    "Intereses compartidos anteriores a la asignación"
  ],
  "Office synchronism": [
    "sync",
    "Sincronismo de cargos"
  ],
  "Relative only": [
    "relative",
    "Solo temporalidad relativa"
  ],
  "Marriage of eldest daughter and births precede division": [
    "generation",
    "Matrimonio de la hija mayor y nacimientos anteriores a la partición"
  ],
  "Recall of earlier disposition": [
    "relative",
    "Recuerdo de una disposición anterior"
  ],
  "Excluded date": [
    "limits",
    "Fecha excluida"
  ],
  "1180 · register programme": [
    "register",
    "1180 · programa de registro"
  ],
  "Break at 95v, continuation region at 100r": [
    "limits",
    "Interrupción en 95v, zona de continuación en 100r"
  ],
  "During the office in Usune": [
    "sync",
    "Durante el ejercicio del cargo en Usune"
  ],
  "No independent year": [
    "unknown",
    "Sin año independiente"
  ],
  "Gunnari’s court": [
    "sync",
    "Corte de Gunnari"
  ],
  "Cancelled transaction, see 388": [
    "relative",
    "Transacción anulada, véase 388"
  ],
  "Annulment after proposal": [
    "relative",
    "Anulación posterior a la propuesta"
  ],
  "Past and prospective acts within her lifetime": [
    "generation",
    "Actos pasados y previstos durante su vida"
  ],
  "1210 · act": [
    "dated",
    "1210 · acto"
  ],
  "Related acts": [
    "relative",
    "Actos relacionados"
  ],
  "Association by locality only": [
    "limits",
    "Asociación únicamente por localidad"
  ],
  "No date from the sequence": [
    "unknown",
    "La secuencia no proporciona fecha"
  ],
  "Both titles in one formula": [
    "sync",
    "Ambos títulos en una fórmula"
  ],
  "Compare 439 and Barusone Pirastru in 440–441": [
    "limits",
    "Compárese 439 con Barusone Pirastru en 440–441"
  ],
  "Four generations narrated retrospectively": [
    "generation",
    "Cuatro generaciones narradas retrospectivamente"
  ]
};
const temporalGroups = [["dated","Fecha del acto","Date of act"],["register","Fecha de registro","Date of recording"],["sync","Sincronismos y horizontes","Synchronisms and horizons"],["relative","Secuencias y referencias relativas","Relative sequences and references"],["generation","Generaciones y etapas de vida","Generations and life stages"],["limits","Límites y casos abiertos","Limits and open cases"],["unknown","Sin datación resoluble","No resolvable date"]];
const temporalGroup=(h:H|undefined)=>h?temporalDictionary[h[1]]?.[0]??"limits":"unknown";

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
 const roleLabel=(value:string):string=>{
  const trimmed=value.trim();
  if(labels[trimmed]) return labels[trimmed][en?1:0];
  if(en) return trimmed.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/^./,c=>c.toUpperCase());
  const roleEs:Record<string,string>={"attestation context":"contexto de atestación","child":"hijo/a","parent":"progenitor/a","sibling":"hermano/a","partner":"pareja","party or representative":"parte o representante","subject of account":"sujeto del asiento","presiding authority":"autoridad que preside","contextual reference":"referencia contextual","proof context":"contexto probatorio","named party":"parte identificada","issue specified or contemplated":"descendencia especificada o prevista","office or assent":"cargo o asentimiento","boundary":"lindero","place or calendar context":"contexto espacial o calendárico","person concerned":"persona interesada","seller":"vendedor/a","recording voice or representative":"voz documental o representante","donor":"donante","interest or adjoining holding":"interés o propiedad colindante","kin reference":"referencia de parentesco","donor or disposer":"donante o disponente","execution or assessment":"ejecución o tasación","subject":"sujeto","collective":"colectivo","prior context":"contexto anterior","recipient or acquirer":"receptor/a o adquirente","abbess":"abadesa","speaker":"declarante","consent":"consentimiento","dependent":"dependiente","spousal context":"contexto conyugal","claimant or holder":"reclamante o titular","witness":"testigo","exchange partner":"parte en una permuta","relative":"pariente","claimant":"reclamante","judge":"juez","spouse":"cónyuge","priest":"sacerdote","administrator":"administrador/a","deceased":"difunto/a","party":"parte","father":"padre","mother":"madre","son":"hijo","brother":"hermano","sister":"hermana","uncle":"tío","vendor":"vendedor/a","purchaser":"comprador/a","buyer":"comprador/a","lord":"señor","bishop":"obispo","archbishop":"arzobispo","ruler":"gobernante","recipient":"receptor/a"};
  return roleEs[trimmed]??trimmed;
 };
 const [manuscriptOrder,setManuscriptOrder]=useState<"current"|"reconstructed">("current"),[unitFilter,setUnitFilter]=useState("");
 const [data,setData]=useState<Data|null>(null),[err,setErr]=useState(""),[tab,setTab]=useState("people"),[q,setQ]=useState(""),[role,setRole]=useState(""),[entry,setEntry]=useState(""),[kind,setKind]=useState(""),[page,setPage]=useState(0),[selected,setSelected]=useState(""),[claim,setClaim]=useState(""),[depth,setDepth]=useState(2),[pred,setPred]=useState(""),[scale,setScale]=useState(1),[timeGroup,setTimeGroup]=useState(""),[timeQuery,setTimeQuery]=useState(""),[timeOnlySelected,setTimeOnlySelected]=useState(false),[timeEntry,setTimeEntry]=useState(""),[timePage,setTimePage]=useState(0),[section,setSection]=useState("");
 useEffect(()=>{fetch("/atlas/silki/r13/consultation.json").then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(setData).catch(e=>setErr(String(e)))},[]);
 const people=useMemo(()=>data?.P||[],[data]);const edges=useMemo(()=>data?.R||[],[data]);const docs=useMemo(()=>[...(data?.D||[])].sort((a,b)=>sortDoc(a[0],b[0])),[data]);
 const byId=useMemo(()=>new Map(people.map(p=>[p[0],p])),[people]);const byDoc=useMemo(()=>new Map(docs.map(d=>[d[0],d])),[docs]);const byTime=useMemo(()=>new Map((data?.H||[]).map(h=>[h[0],h])),[data]);
 const roles=useMemo(()=>Array.from(new Set(people.flatMap(p=>p[4].split(",").filter(Boolean)))).sort(),[people]);const preds=useMemo(()=>Array.from(new Set(edges.map(e=>e[2]))).sort(),[edges]);
 const relationOptions = preds.map(p => ({ value: p, label: relationLabel(p) })).sort((a,b)=>a.label.localeCompare(b.label,en?"en-GB":"es",{sensitivity:"base"}));
 const sectionEntries=useMemo(()=>new Set(docs.filter(d=>(!section||d[2]===section)&&(!unitFilter||unitsForLocator(d[1]).some(u=>u.id===unitFilter))).map(d=>d[0])),[docs,section,unitFilter]);
 const sectionEdges=useMemo(()=>edges.filter(e=>sectionEntries.has(e[1])),[edges,sectionEntries]);
 const filtered=useMemo(()=>people.filter(p=>((!section&&!unitFilter)||p[2].split(",").some(id=>sectionEntries.has(id)))&&(!q||norm(p[1]+" "+p[0]).includes(norm(q)))&&(!role||p[4].split(",").includes(role))&&(!entry||p[2].split(",").includes(entry))&&(!kind||p[0].startsWith(kind))).sort((a,b)=>a[1].localeCompare(b[1])),[people,q,role,entry,kind,section,unitFilter,sectionEntries]);
 const current=byId.get(selected);const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);
 const timeLabel=(h:H|undefined)=>h&&temporalGroup(h)!=="unknown"?(en?h[1]:temporalDictionary[h[1]]?.[1]??t("Clasificación pendiente","Classification pending")):"";
 const timeGroupLabel=(g:string)=>{const row=temporalGroups.find(x=>x[0]===g);return row?row[en?2:1]:g};
 const sectionRow=(id:string)=>manuscriptSections.find(s=>s[0]===byDoc.get(id)?.[2]);
 const sectionLabel=(id:string)=>sectionRow(id)?.[en?2:1]??t("Sección no identificada","Unidentified section");
 const contextLabel=(id:string)=>{const extra:Record<string,[string,string]>={"346":["La fecha que cierra la página corresponde a 347, no al acto de 346.","The date closing the page belongs to 347, not the act in 346."],"387":["Registro de Tedora: instrumento anulado. No trasladar la fecha de 392.","Tedora’s record: cancelled instrument. Do not transfer the date of 392."],"412":["Continuación desplazada de 19 en f. 115v; su entorno no proporciona fecha.","Displaced continuation of 19 at f. 115v; its surroundings supply no date."],"439":["Registro de Agnesa: distinguir Nascar y Silki como beneficiarios.","Agnesa’s record: distinguish Nascar and Silki as beneficiaries."],"442":["Registro retrospectivo de Tedora; la posición posterior a Agnesa no demuestra sucesión.","Tedora’s retrospective record; position after Agnesa does not establish succession."]};const units=unitsForLocator(byDoc.get(id)?.[1]??"");return [extra[id]?.[en?1:0],...new Set(units.map(u=>unitContext(u,en)))].filter(Boolean).join(" · ");};
 const chronLabel=(id:string)=>silkiHighlights[id]?.[en?1:0]||timeLabel(byTime.get(id));
 const materialLabel=(id:string)=>unitsForLocator(byDoc.get(id)?.[1]??"").map(u=>unitLabel(u,en)).join(" / ");
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||unitsForLocator(d[1]).some(u=>u.id===unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||norm(d.join(" ")+" "+chronLabel(d[0])+" "+(h?.[1]||"")+" "+(h?.[2]??"")).includes(norm(timeQuery)))});
 const activeTimeDoc=byDoc.get(timeEntry);
 const browseTimeEntry=(id:string)=>{setUnitFilter("");reset();setSection(byDoc.get(id)?.[2]??"");setEntry(id);setTab("people");setClaim("");};
 const chooseSection=(s:string)=>{setUnitFilter("");setSection(s);setPred("");setPage(0);setEntry("");setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("");setTimeOnlySelected(false);setClaim("");};

 const graphPool=useMemo(()=>sectionEdges.filter(e=>e[3]!==e[4]&&byId.has(e[3])&&byId.has(e[4])&&(tab==="genealogy"?e[2]==="parentOf":!pred||e[2]===pred)),[sectionEdges,byId,tab,pred]);
 const graphEligible=useMemo(()=>new Set(graphPool.flatMap(e=>[e[3],e[4]])),[graphPool]);
 const graphPeople=useMemo(()=>people.filter(p=>graphEligible.has(p[0])).sort((a,b)=>a[1].localeCompare(b[1],en?"en-GB":"es",{sensitivity:"base"})||a[0].localeCompare(b[0])),[people,graphEligible,en]);
 const graph=useMemo(()=>{if(!selected||!graphEligible.has(selected))return{nodes:[] as string[],links:[] as R[],total:0};const pool=graphPool;const seen=new Set([selected]);let frontier=[selected];for(let i=0;i<depth;i++){const next:string[]=[];for(const e of pool){if(frontier.includes(e[3])&&!seen.has(e[4])){seen.add(e[4]);next.push(e[4])}if(frontier.includes(e[4])&&!seen.has(e[3])){seen.add(e[3]);next.push(e[3])}}frontier=next;}const nodes=Array.from(seen).slice(0,90);return{nodes,links:pool.filter(e=>nodes.includes(e[3])&&nodes.includes(e[4])),total:seen.size}},[selected,graphPool,graphEligible,depth]);
 const componentCount=useMemo(()=>{const adj=new Map<string,string[]>();for(const e of edges){adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set<string>();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop()!)||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id:string)=>{setSelected(id);setClaim("");};const reset=()=>{setQ("");setRole("");setEntry("");setKind("");setPage(0);};const name=(id:string)=>byId.get(id)?.[1]||id;
 const relationText=(e:R)=>name(e[3])+" · "+relationLabel(e[2])+" · "+name(e[4]);
 const cls="rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="border border-outline-variant/30 bg-white p-4 sm:p-5";
 const source=(id:string)=>{const d=byDoc.get(id);return d?d[0]+" · "+d[1]:id};
 const tabs=[["people",t("Personas y expedientes","People and dossiers")],["network",t("Redes","Networks")],["genealogy",t("Genealogías","Genealogies")],["timeline",t("Cronología y composición","Chronology and composition")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]];
 const levels=new Map<string,number>([[selected,0]]);if(tab==="genealogy"){for(let j=0;j<depth+1;j++){for(const e of graph.links){if(levels.has(e[3])&&!levels.has(e[4]))levels.set(e[4],levels.get(e[3])!+1);if(levels.has(e[4])&&!levels.has(e[3]))levels.set(e[3],levels.get(e[4])!-1)}}}
 const groups=new Map<number,string[]>();for(const id of graph.nodes){const l=levels.get(id)||0;groups.set(l,[...(groups.get(l)||[]),id])}
 const min=Math.min(0,...groups.keys()),max=Math.max(0,...groups.keys());const W=Math.max(900,tab==="genealogy"?Math.max(1,...Array.from(groups.values()).map(a=>a.length))*160:Math.min(1500,graph.nodes.length*35));const Ht=tab==="genealogy"?Math.max(480,(max-min+1)*145):Math.max(540,graph.nodes.length*12);
 const pos=(id:string)=>{if(tab==="genealogy"){const l=levels.get(id)||0,a=groups.get(l)||[id];return[(a.indexOf(id)+1)*W/(a.length+1),65+(l-min)*145]}if(id===selected)return[W/2,Ht/2];const i=graph.nodes.filter(x=>x!==selected).indexOf(id),n=Math.max(1,graph.nodes.length-1);const angle=2*Math.PI*i/n;return[W/2+Math.cos(angle)*(W/2-95),Ht/2+Math.sin(angle)*(Ht/2-55)]};
 const matches=filtered.slice(page*30,page*30+30);
 return <main className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 <header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}</h1><p className="mt-2 text-xl italic">Condaghe di San Pietro di Silki</p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los cuatro registros del Condaghe di San Pietro di Silki. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the four registers of the Condaghe di San Pietro di Silki. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
 {!data?<p className="my-8" role="status">{err?t("No se pudo cargar el atlas: ","Unable to load the atlas: ")+err:t("Cargando prosopografía…","Loading prosopography…")}</p>:<>
 <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[[people.length,t("Expedientes de trabajo","Working dossiers")],[docs.length,t("Entradas documentales","Documentary entries")],[edges.length,t("Relaciones consultables","Browsable relations")],[componentCount,t("Componentes con vínculos","Linked components")]].map(([n,l])=><div key={String(l)} className={panel}><strong className="font-headline text-3xl text-primary">{Number(n).toLocaleString(en?"en-GB":"es-MX")}</strong><p className="text-sm">{l}</p></div>)}</div>
 <p className="mb-4 text-xs text-on-surface-variant">{t("Los expedientes comprenden personas, colectivos y referencias documentales; no equivalen necesariamente a individuos distintos.","Dossiers comprise people, groups and documentary references; they do not necessarily correspond to distinct individuals.")}</p>
 <nav className="mb-5 flex flex-wrap gap-2" aria-label={t("Herramientas","Tools")}>{tabs.map(([id,l])=><button key={id} type="button" onClick={()=>{setTab(id);setClaim("");if(id==="timeline"){setUnitFilter("");setTimeOnlySelected(false);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}} aria-pressed={tab===id} className={btn+(tab===id?" !bg-primary !text-on-primary":"")}>{l}</button>)}</nav>
 <div className="mb-5 flex flex-wrap items-center gap-3"><label className="text-sm font-medium">{t("Grupo documental","Documentary group")} <select className={cls} value={section} onChange={e=>chooseSection(e.target.value)}><option value="">{t("Todas las secciones","All sections")}</option>{manuscriptSections.map(s=><option key={s[0]} value={s[0]}>{s[en?2:1]} · {s[3]}</option>)}</select></label><span className="text-xs text-on-surface-variant">{sectionEntries.size} {t("entradas en el ámbito seleccionado","entries in the selected scope")}</span></div>
 <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]"><section className={panel}>
 {tab==="people"&&<><h2 className={title}>{t("Buscar personas y expedientes","Search people and dossiers")}</h2><div className="mt-4 grid gap-2 sm:grid-cols-2"><label className="text-sm">{t("Nombre o clave","Name or key")}<input className={cls+" mt-1 w-full"} value={q} onChange={e=>{setQ(e.target.value);setPage(0)}} placeholder="Maria, Susanna, SP-442.12"/></label><label className="text-sm">{t("Papel documentado","Documentary role")}<select className={cls+" mt-1 w-full"} value={role} onChange={e=>{setRole(e.target.value);setPage(0)}}><option value="">{t("Todos","All")}</option>{roles.map(x=><option key={x} value={x}>{roleLabel(x)}</option>)}</select></label><label className="text-sm">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full"} value={entry} onChange={e=>{setEntry(e.target.value);setPage(0)}}><option value="">{t("Todas las entradas","All entries")}</option>{docs.map(d=><option key={d[0]} value={d[0]}>{d[0]} · {d[1]}</option>)}</select></label><label className="text-sm">{t("Serie de claves","Key series")}<select className={cls+" mt-1 w-full"} value={kind} onChange={e=>{setKind(e.target.value);setPage(0)}}><option value="">{t("Todas","All")}</option>{["SP-","SX-","SC-","R-","SK"].map(x=><option key={x} value={x}>{x}</option>)}</select></label></div><div className="my-4 flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{filtered.length} {t("resultados","results")}</span><button className={btn} onClick={reset}>{t("Restablecer","Reset")}</button></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b"><tr><th className="p-2">{t("Nombre o referencia","Name or reference")}</th><th className="p-2">{t("Clave","Key")}</th><th className="p-2">{t("Entradas","Entries")}</th><th className="p-2">{t("Posiciones","Positions")}</th></tr></thead><tbody>{matches.map(p=><tr key={p[0]} className={"border-b border-outline-variant/20 "+(selected===p[0]?"bg-primary/10":"")}><td className="p-2"><button className="text-left font-medium text-primary underline underline-offset-2" onClick={()=>choose(p[0])}>{p[1]}</button></td><td className="p-2 text-xs">{p[0]}</td><td className="p-2">{p[2]}</td><td className="p-2">{p[3]}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!page} onClick={()=>setPage(x=>x-1)}>←</button><span>{page+1} / {Math.max(1,Math.ceil(filtered.length/30))}</span><button className={btn} disabled={(page+1)*30>=filtered.length} onClick={()=>setPage(x=>x+1)}>→</button></div></>}
 {(tab==="network"||tab==="genealogy")&&<><h2 className={title}>{tab==="genealogy"?t("Genealogía por filiaciones","Genealogy by parentage"):t("Red relacional","Relational network")}</h2><label className="mt-4 block text-sm">{t("Expediente central","Central dossier")}<select className={cls+" mt-1 w-full"} value={graphEligible.has(selected)?selected:""} disabled={!graphPeople.length} onChange={e=>choose(e.target.value)}><option value="">{t("Seleccione un expediente con vínculos","Select a linked dossier")}</option>{graphPeople.map(p=><option key={p[0]} value={p[0]}>{p[1]} · {p[0]}</option>)}</select></label><p className="mt-2 text-xs text-on-surface-variant">{graphPeople.length.toLocaleString(en?"en-GB":"es-MX")} {tab==="genealogy"?t("expedientes con filiaciones documentadas","dossiers with documented parentage"):t("expedientes con relaciones consultables","dossiers with browsable relationships")} · {t("según los filtros activos. Los demás permanecen en el catálogo general.","under the active filters. All others remain in the general catalogue.")}</p><div className="my-3 flex flex-wrap items-center gap-2"><label className="text-sm">{t("Grados","Degrees")} <select className={cls} value={depth} onChange={e=>setDepth(+e.target.value)}>{[1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label>{tab==="network"&&<label className="text-sm">{t("Tipo de relación","Relation type")} <select className={cls} value={pred} onChange={e=>setPred(e.target.value)}><option value="">{t("Todas las relaciones","All relations")}</option>{relationOptions.filter(opt=>sectionEdges.some(e=>e[2]===opt.value)||opt.value===pred).map(opt=><option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></label>}<button className={btn} onClick={()=>setScale(x=>Math.max(.6,x-.2))}>−</button><button className={btn} onClick={()=>setScale(x=>Math.min(2,x+.2))}>+</button><button className={btn} onClick={()=>setScale(1)}>{t("Ajustar","Fit")}</button></div>{graphEligible.has(selected)?<><p className="text-sm">{graph.nodes.length} / {graph.total} {t("expedientes","dossiers")} · {graph.links.length} {t("vínculos","links")}</p><div className="mt-3 overflow-auto border border-outline-variant/40 bg-surface-container-lowest"><svg role="group" aria-label={t("Grafo interactivo","Interactive graph")} viewBox={"0 0 "+W+" "+Ht} style={{width:scale*100+"%",minWidth:600*scale}}><defs><marker id="silki-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#785d87"/></marker></defs>{graph.links.map(e=>{const [x,y]=pos(e[3]),[a,b]=pos(e[4]);return <g key={e[0]}><line x1={x} y1={y} x2={a} y2={b} stroke={claim===e[0]?"#9a7439":"#9987a5"} strokeWidth={claim===e[0]?4:2} strokeDasharray={unionPredicates.has(e[2])?"6 4":undefined}/><line x1={x} y1={y} x2={a} y2={b} stroke="transparent" strokeWidth={15} role="button" tabIndex={0} aria-label={relationText(e)} onClick={()=>setClaim(e[0])} onKeyDown={k=>{if(k.key==="Enter"||k.key===" ")setClaim(e[0])}}><title>{relationText(e)} · {source(e[1])}</title></line>{e[2]==="parentOf"&&<circle cx={x+(a-x)*.72} cy={y+(b-y)*.72} r={3} fill="#785d87"/>}</g>})}{graph.nodes.map(id=>{const [x,y]=pos(id);const n=name(id);return <g key={id} role="button" tabIndex={0} aria-label={n+" "+id} onClick={()=>choose(id)} onKeyDown={k=>{if(k.key==="Enter"||k.key===" ")choose(id)}} className="cursor-pointer"><rect x={x-68} y={y-21} width={136} height={42} rx={5} fill={id===selected?"#f1e4c5":"white"} stroke={id===selected?"#9a7439":"#785d87"} strokeWidth={id===selected?2.5:1.2}/><text x={x} y={y-3} textAnchor="middle" fontSize={11} fill="#37243f">{n.length>23?n.slice(0,21)+"…":n}</text><text x={x} y={y+13} textAnchor="middle" fontSize={9} fill="#625469">{id}</text><title>{n}</title></g>})}</svg></div><p className="mt-2 text-xs">{t("Punto en la línea: lado del descendiente. Trazo discontinuo: unión. Las líneas no significan convivencia ni contemporaneidad.","Dot on line: descendant side. Dashed line: union. Lines do not imply co-residence or contemporaneity.")}</p><details className="mt-4"><summary>{t("Tabla de relaciones visibles","Visible relations table")}</summary>{graph.links.map(e=><button key={e[0]} onClick={()=>setClaim(e[0])} className="block border-b py-2 text-left text-sm text-primary">{relationText(e)} · {e[1]}</button>)}</details></>:<p className="mt-4" role="status">{!graphPeople.length?t("No hay vínculos consultables para estos filtros. Cambie la sección manuscrita o el tipo de relación.","No browsable links match these filters. Change the manuscript section or relation type."):selected?t("El expediente seleccionado no tiene vínculos de este tipo dentro del ámbito activo. Elija otro expediente del selector; su ficha documental sigue disponible.","The selected dossier has no links of this type within the active scope. Choose another dossier from the selector; its documentary record remains available."):t("Seleccione un expediente con vínculos para explorar su entorno.","Select a linked dossier to explore its connections.")}</p>}</>}
 {tab==="timeline"&&<>
 <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>
 <p className="mt-3 max-w-3xl text-sm leading-relaxed">{t("El manuscrito conserva registros de distinta formación. Seleccione una sección para explorar su contexto de composición, sus entradas y las relaciones documentadas. La fecha del registro no equivale a la fecha de los actos.","The manuscript preserves registers of different formation. Select a section to explore its composition, entries and documented relationships. The recording date is not the date of the acts.")}</p>
 <h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Horizontes de composición y registro","Composition and recording horizons")}</h3>
 <div className="mt-3 overflow-x-auto border border-outline-variant/30 bg-surface-container-lowest p-2">
 <svg viewBox="0 0 900 345" className="w-full min-w-[740px]" role="img" aria-label={t("Ventanas cronológicas de renovación, compilación y copia de los registros; acto de 1210","Chronological windows of renewal, compilation and copying of the registers; act of 1210")}>
 <defs><pattern id="silki-horizon-hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 L6 0" stroke="#80628d" strokeWidth="1"/></pattern></defs>
 {[1125,1150,1175,1200,1225,1250,1275].map(y=><g key={y}><line x1={270+(y-1125)*3.6} x2={270+(y-1125)*3.6} y1={27} y2={334} stroke="#c6bdc4" strokeDasharray="3 4"/><text x={270+(y-1125)*3.6} y={18} fontSize="12" textAnchor="middle" fill="#59475c">{y}</text></g>)}
 <g fontSize="13" fill="#37243f">
 {[
  {label:"CSP1 · Silki (§20)",detail:t("Inicio de renovación · 1147–1154","Renewal begun · 1147–1154"),from:1147,to:1154,y:59},
  {label:"CSM · Cotronianu (§315)",detail:t("Renovación · ca. 1147–1154","Renewal · c. 1147–1154"),from:1147,to:1154,y:109},
  {label:"CSQ · Sauren (§289)",detail:t("Renovación · 1154–1170","Renewal · 1154–1170"),from:1154,to:1170,y:159},
  {label:t("CSP1 · cuadernos antepuestos","CSP1 · prefixed quires"),detail:t("Copia · primera mitad del siglo XIII","Copied · first half of the 13th century"),from:1200,to:1250,y:259}
 ].map(row=><g key={row.label}><text x="12" y={row.y-4} fontWeight="600">{row.label}</text><text x="12" y={row.y+13} fontSize="11">{row.detail}</text><rect x={270+(row.from-1125)*3.6} y={row.y-12} width={(row.to-row.from)*3.6} height="23" fill="url(#silki-horizon-hatch)" stroke="#80628d" strokeDasharray="4 3"><title>{row.detail}</title></rect></g>)}
 <text x="12" y="205" fontWeight="600">CSP2 · Silki (§347)</text><text x="12" y="222" fontSize="11">{t("Inicio en 1180 · adiciones posteriores","Begun in 1180 · later additions")}</text>
 <line x1={270+(1180-1125)*3.6} y1="209" x2={270+(1250-1125)*3.6} y2="209" stroke="#9a7439" strokeWidth="2" strokeDasharray="6 4"/>
 <circle cx={270+(1180-1125)*3.6} cy="209" r="6" fill="#9a7439"/><text x={270+(1180-1125)*3.6} y="193" fontSize="12" textAnchor="middle">1180</text><text x={270+(1250-1125)*3.6} y="193" fontSize="12" textAnchor="middle">{t("ca. 1250","c. 1250")}</text>
 <text x="12" y="305" fontWeight="600">{t("Acto individual (§392)","Individual act (§392)")}</text><text x="12" y="322" fontSize="11">{t("Restitución · fecha explícita","Restitution · explicit date")}</text><circle cx={270+(1210-1125)*3.6} cy="309" r="6" fill="#47808b"/><text x={270+(1210-1125)*3.6+12} y="313" fontSize="12">1210</text>
 </g></svg></div>
 <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-on-surface-variant"><span><span className="mr-1 inline-block h-3 w-5 border border-dashed border-[#80628d] align-middle" style={{background:"repeating-linear-gradient(135deg, transparent 0 3px, #80628d 3px 4px, transparent 4px 6px)"}}/>{t("Ventana de datación","Dating window")}</span><span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#9a7439] align-middle"/>{t("Inicio fechado del registro","Dated beginning of register")}</span><span><span className="mr-1 inline-block w-5 border-t-2 border-dashed border-[#9a7439] align-middle"/>{t("Adiciones de cronología variable","Additions of variable chronology")}</span><span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#47808b] align-middle"/>{t("Fecha del acto","Date of act")}</span></div>
 <p className="mt-2 text-xs text-on-surface-variant">{t("Horizontes de escritura según Strinna (pp. 68–69), no periodos de actividad de las personas. El gráfico resume el códice completo; la selección de cuadernos y entradas se realiza abajo. La fecha de 1210 no se extiende a las entradas vecinas.","Writing horizons following Strinna (pp. 68–69), not periods of individual activity. The chart summarises the whole codex; select quires and entries below. The date 1210 does not extend to neighbouring entries.")}</p>
 <h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cuatro registros, un códice","Four registers, one codex")}</h3>
 <div className="mt-3 flex flex-wrap gap-2"><button className={btn} aria-pressed={manuscriptOrder==="current"} onClick={()=>setManuscriptOrder("current")}>{t("Foliación actual","Present foliation")}</button><button className={btn} aria-pressed={manuscriptOrder==="reconstructed"} onClick={()=>setManuscriptOrder("reconstructed")}>{t("Orden reconstruido","Reconstructed order")}</button>{unitFilter&&<button className={btn} onClick={()=>{setUnitFilter("");setPage(0);setTimePage(0);setTimeEntry("")}}>{t("Todas las unidades","All units")}</button>}</div>
 <div className="mt-4 flex gap-1 overflow-x-auto pb-2" aria-label={t("Unidades por folio inicial","Units by opening folio")}>{[...manuscriptUnits].sort((a,b)=>(manuscriptOrder==="reconstructed"?a.order-b.order:a.from-b.from)).map(u=><button key={u.id} type="button" aria-pressed={unitFilter===u.id} title={unitLabel(u,en)} style={{backgroundColor:u.color}} className={"min-w-[48px] flex-1 rounded px-1 py-4 text-xs font-bold text-white "+(unitFilter===u.id?"ring-2 ring-offset-2 ring-primary":"")} onClick={()=>{setSection("");setEntry("");setPage(0);setPred("");setUnitFilter(unitFilter===u.id?"":u.id);setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("")}}>{u.from}</button>)}</div>
 <div className="mt-3 grid gap-2 sm:grid-cols-2">{["CSP1","CSQ","CSM","CSP2"].map(r=><div key={r} className="border border-outline-variant/30 p-3 text-sm"><strong>{registerName(r,en)}</strong><p className="mt-1">{r==="CSP1"?t("Renovación iniciada en 1147–1154; cuadernos antepuestos copiados en la primera mitad del siglo XIII.","Renewal begun in 1147–1154; prefixed quires copied in the first half of the thirteenth century."):unitContext(manuscriptUnits.find(u=>u.register===r)!,en)}</p></div>)}</div>
 <p className="mt-3 text-xs text-on-surface-variant">{t("Reconstrucción codicológica de Giovanni Strinna, pp. 49–51 y 66–69 del estudio introductorio. El binión ff. 96–99 seguía originalmente a 71v. Los cuatro registros se cosieron juntos entre los siglos XIV y XV. Se muestran los tramos conservados, con los folios extremos pendientes de cotejo cuando atraviesan unidades. Los horizontes son de escritura, no fechas de actuación.","Codicological reconstruction by Giovanni Strinna, pp. 49–51 and 66–69 of the introductory study. The binion ff. 96–99 originally followed 71v. The four registers were sewn together in the fourteenth or fifteenth century. Surviving spans are shown; endpoints across units require checking. Writing horizons are distinct from dates of acts.")}</p>
 {unitFilter&&<p className="my-3 font-medium text-primary">{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)}</p>}
 <div className="mt-6 border-t border-outline-variant/30 pt-4"><h3 className="font-headline text-xl font-bold text-primary">{unitFilter?unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en):section?manuscriptSections.find(s=>s[0]===section)?.[en?2:1]:t("Todas las entradas","All entries")}</h3><p className="mt-2 text-sm">{timeDocs.length} {t("entradas","entries")} · {people.filter(p=>p[2].split(",").some(id=>timeDocs.some(d=>d[0]===id))).length} {t("expedientes vinculados a entradas","dossiers linked to entries")} · {edges.filter(e=>timeDocs.some(d=>d[0]===e[1])).length} {t("afirmaciones relacionales","relational assertions")}</p><div className="mt-3 flex flex-wrap gap-2">{[["people",t("Expedientes","Dossiers")],["network",t("Redes","Networks")],["genealogy",t("Genealogías","Genealogies")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]].map(([id,l])=><button key={id} className={btn} onClick={()=>{reset();setTab(id);setPred("")}}>{l}</button>)}</div></div>
 <div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar al expediente seleccionado","Limit to selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-[180px] flex-1 text-sm">{t("Buscar entrada o evidencia","Search entry or evidence")}<input className={cls+" mt-1 w-full"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="442, Gunnari, 1210"/></label><label className="text-sm">{t("Evidencia del acto (opcional)","Act evidence (optional)")}<select className={cls+" mt-1 block"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>
 {activeTimeDoc&&<article className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Actuación y contexto cronológico","Act and chronological context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>}
 <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Contexto de la actuación","Context of the act")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>setTimeEntry(d[0])}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 {tab==="documents"&&<><h2 className={title}>{t("Referencias documentales","Documentary references")}</h2><div className="mt-4 max-h-[650px] overflow-auto"><table className="w-full text-left text-sm"><tbody>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><tr key={d[0]} className="border-b"><td className="p-2"><button className="text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setTimeOnlySelected(false);setTimeEntry(d[0]);setTimeQuery("");setTimeGroup("");setTimePage(0)}}>{d[0]}</button></td><td className="p-2">{d[1]}</td><td className="p-2">{materialLabel(d[0])||sectionLabel(d[0])}</td></tr>)}</tbody></table></div></>}
 {tab==="stats"&&<><h2 className={title}>{t("Afirmaciones relacionales por tipo","Relational assertions by type")}</h2><p className="mt-3 text-sm text-on-surface-variant">{t("Recuento de afirmaciones textuales positivas, no de vínculos únicos ni de personas. Se conservan los términos sardos cuando su equivalencia moderna no es inequívoca; las uniones no implican necesariamente matrimonio.","Count of affirmative textual assertions, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}</p>{preds.map(p=>[p,sectionEdges.filter(e=>e[2]===p).length] as const).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).map(([p,n])=><div key={p} className="mt-4"><div className="flex items-baseline justify-between gap-4 text-sm"><span>{relationLabel(p)}</span><span className="shrink-0 tabular-nums font-medium">{n}</span></div><div className="mt-1 h-3 bg-primary/10"><div className="h-full bg-primary" style={{width:n/Math.max(1,sectionEdges.length)*100+"%"}}/></div></div>)}</>}
 </section><aside className={panel}><h2 className={title}>{t("Ficha prosopográfica","Prosopographic dossier")}</h2>{current?<><p className="mt-3 font-headline text-xl text-primary">{current[1]}</p><p className="text-xs">{current[0]} · {current[3]} {t("posiciones","positions")}</p><p className="my-3 text-sm">{current[4].split(",").map(roleLabel).join(" · ")}</p><div className="flex flex-wrap gap-2">{[["network",t("Red","Network")],["genealogy",t("Genealogía","Genealogy")],["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);setPred("");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}<h3 className="mt-5 font-bold">{t("Relaciones consultables","Browsable relations")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{relationText(e)} · {source(e[1])}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("Sin relaciones representadas en el atlas. No implica aislamiento histórico.","No relationships represented in the atlas. This does not imply historical isolation.")}</p>}</>:<p className="mt-3 text-sm">{t("Seleccione un resultado para consultar su ficha, red, genealogía o trayectoria.","Select a result to inspect its dossier, network, genealogy or trajectory.")}</p>}{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="text-xs">{e[0]}</p><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{e[5]==="Textual reading"?t("Lectura textual","Textual reading"):t("Clasificación no reconocida","Unrecognised classification")} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[2]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}</aside></div></>}
 <section className="mt-8 grid gap-4 md:grid-cols-2"><article className={panel}><h2 className={title}>{t("Metodología","Methodology")}</h2><p className="mt-3 text-sm">{t("La base de datos se construye conforme al modelo de prosopografía relacional basada en factoides desarrollado por Hervin Fernández Aceves a partir de la prosopografía de factoides de John Bradley y formalizado en la Relational Factoid Prosopography Ontology (RFPO).","The database is built on the relational factoid prosopographical model developed by Hervin Fernández Aceves from John Bradley’s factoid-based prosopography and formalised in the Relational Factoid Prosopography Ontology (RFPO).")}</p><p className="mt-3 text-sm">{t("La unidad de análisis es la afirmación documental, vinculada a su fuente, a sus participantes y a los papeles que desempeñan en la relación o el acontecimiento. El modelo distingue las menciones documentales de las identificaciones prosopográficas y las afirmaciones de las interpretaciones históricas. Las redes, genealogías y cronologías permiten explorar estas relaciones y sus contextos sin confundir la fecha de registro con la de los actos.","The unit of analysis is the documentary assertion, linked to its source, participants and their roles in the relationship or event. The model distinguishes documentary mentions from prosopographical identifications, and assertions from historical interpretations. Networks, genealogies and chronologies allow these relationships and their contexts to be explored without conflating the date of recording with that of the acts.")}</p><p className="mt-4 text-sm"><Link href="/recursos/ontologia-relacional-factoids" className="font-medium text-primary underline underline-offset-4">{t("Consultar el modelo de prosopografía relacional basada en factoides (RFPO)","Explore the relational factoid prosopographical model (RFPO)")}</Link></p></article><article className={panel}><h2 className={title}>{t("Citación y procedencia","Citation and provenance")}</h2><p className="mt-3 text-sm">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}.</em> México Medieval.</p><p className="mt-3 text-sm">{t("Edición de referencia:","Source edition:")} <a className="text-primary underline" href="https://doi.org/10.1163/9789004750951_004">Vernacular Documents of Medieval Sardinia</a>.</p></article></section></main>
}
