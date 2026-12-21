"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { manuscriptUnits, unitLabel, unitContext, silkiHighlights, registerName } from "@/lib/data/silki-codicology";
import { useTranslations } from "@/components/i18n/LocaleProvider";
type Fact=["A"|"R"|"P",string,string,string,string,string];
type P=[string,string,string,number,Fact[]];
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

type Pair55=[string,string];
type Data={episodes:Record<string,string>; blocked:string[]; Q:Record<string,Pair55>; X:Record<string,Pair55[]>; T:Record<string,Pair55>; N:Record<string,Pair55>; Z:Record<string,[string,string,string,Pair55,Pair55,Pair55[]][]>;F:Record<string,[string,string]>;M:Record<string,string>;L:[string,string];V:Record<string,[string,string]>;U:Record<string,string[]>;P:P[];R:R[];D:D[];H:H[];version:string;scope:string};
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
const unionPredicates = new Set(["unionAsIndexed", "negotiatedUnion", "reportedSexualUnion","spouseOf"]);
const readings54:Record<string,string[]> = {
 "47": [
  "Bittoria de Cannas es la mujer que Iorgi Maiule solicita para Istefane Solina. Sus señores conceden la petición. La entrada no relata la boda. La traducción inglesa entiende que el obispo pide una mujer a Bittoria.",
  "Iorgi Maiule requests Bittoria de Cannas as a wife for Istefane Solina. Her lords grant the request. The entry does not record a wedding. The English translation instead reads Bittoria as the person from whom a wife was requested.",
  "pettilila a Bittoria de Cannas",
  "requesting her from Bittoria de Cannas",
  "§§22, 29"
 ],
 "243": [
  "La parte narradora vence a Gosantine de Thori de Terre y a Petru de Roma. Gosantine de Thori Manutha representa a Sanctu Petru. El inglés presenta a Terre como vencedor. Se conserva pupillu sin atribuirle la presidencia de la audiencia.",
  "The narrator prevails against Gosantine de Thori de Terre and Petru de Roma. Gosantine de Thori Manutha represents Sanctu Petru. The English translation identifies Terre as the winner. The term pupillu is retained without assuming that it denotes the presiding officer.",
  "vinkendelu a Gosantine",
  "the winning party was Gosantine",
  "§100"
 ],
 "313": [
  "Petru, Jorgia, Justa y Bittoria venden derechos sobre tierras y cultivos en Labrea. Ithoccor es un posible vendedor. El inglés presenta a los cinco como personas compradas. El pago es colectivo. Queda abierta la identificación de Ithoccor con el hijo de Dorgotori.",
  "Petru, Jorgia, Justa and Bittoria sell rights in land and crops at Labrea. Ithoccor is a possible seller. The English translation describes all five as people purchased. Payment is collective. Whether Ithoccor is Dorgotori’s son remains uncertain.",
  "sa parte issoro canta vi avian",
  "I bought Petru, Jorgia, Justa, and Bittoria",
  "§§114, 147"
 ]
};
const labels: Record<string, [string, string]> = {
  "acquiresWith": ["Adquisición conjunta con", "Acquires jointly with"], "adscritoA": ["Adscripción a", "Affiliated to"], "affinity": ["Parentesco por afinidad", "Kinship by marriage"], "connatuOf": ["Parentesco por afinidad (connatu)", "Kinship by marriage (connatu)"], "consentsToMarriage": ["Consiente en la unión de", "Consents to the marriage of"], "consentsToRelease": ["Consiente en la liberación de", "Consents to the release of"], "consentsToSale": ["Consiente en la venta", "Consents to the sale"], "ejerceCargoEn": ["Ejerce un cargo en", "Holds office at"], "exchangesWith": ["Permuta con", "Exchanges with"], "formerAuthority": ["Autoridad anterior", "Former authority"], "grandfatherOf": ["Abuelo de", "Grandfather of"], "grantsLandTo": ["Concede tierras a", "Grants land to"], "lendsTo": ["Presta a", "Lends to"], "litigatesAgainst": ["Litiga contra", "Litigates against"], "lordsOf": ["Señores de", "Lords of"], "nectasOf": ["Parentesco (nectas)", "Kinship (nectas)"], "nepoteOf": ["Parentesco (nepote)", "Kinship (nepote)"], "parentalServiceClaim": ["Reclamación de servicio por ascendencia", "Service claimed by descent"], "purchasesFrom": ["Compra a", "Purchases from"], "recoversBound": ["Trae de vuelta a una persona atada", "Brings a person back tied up"], "representedBy": ["Representación a cargo de", "Represented by"], "spouseOf": ["Cónyuge de", "Spouse of"], "summons": ["Cita a comparecer a", "Summons"], "swearsFor": ["Jura por", "Swears for"], "describedAsLoverOf": ["Amante según el relato", "Lover according to the account"], "condición": ["Condición personal", "Personal status"], "tratamiento": ["Tratamiento", "Form of address"], "cargo": ["Cargo", "Office"], "oficio": ["Oficio", "Occupation"], "negative": ["Negación", "Negated"], "claim": ["Alegación", "Allegation"], "cancel": ["Texto cancelado", "Cancelled text"], "former": ["Cargo previo", "Former office"], "context": ["Lectura contextual", "Contextual reading"], "qualified": ["Atribución con reservas", "Qualified attribution"], "reported": ["Según el relato", "Reported"], "recital": ["Evocación", "Recalled event"], "Reported judgement": ["Sentencia referida", "Reported judgement"], "Clause reading": ["Lectura de cláusula", "Clause reading"], "designación": ["Designación", "Designation"], "attributed motive": ["Motivo atribuido por la voz narrativa", "Motive attributed by the narrator"], "Textual": ["Lectura textual", "Textual reading"], "lectura textual": ["Lectura textual", "Textual reading"], "Textual reading": ["Lectura textual", "Textual reading"],
  "parentOf": [
    "Progenitor de",
    "Parent of"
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
    "Parentesco (nepote)",
    "Kinship (nepote)"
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

const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const sortDoc=(a:string,b:string)=>parseInt(a)-parseInt(b)||a.localeCompare(b);
export default function SilkiAtlasPage(){
 const {locale}=useTranslations();const en=locale==="en";const t=(es:string,eng:string)=>en?eng:es;
 const relationLabel=(p:string)=>(data?.V[p]??labels[p])?.[en?1:0]??t("Relación pendiente de clasificación","Relation awaiting classification");
 const groupTitle=(g:string)=>g==="A"?t("Factoides atribucionales","Attributional factoids"):t("Factoides relacionales","Relational factoids");
 const qualifier=(m:string)=>data?.Q[m]?.[en?1:0]??(m==="adopted54"?t("Lectura adoptada","Adopted reading"):m==="claim"?t("Alegación","Claim"):m==="context"?t("Lectura contextual","Contextual reading"):m==="reading"?t("Según el registro","As recorded"):labels[m]?.[en?1:0]||"");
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
 useEffect(()=>{
  let active=true;
  const load=async(path:string)=>{const r=await fetch("/atlas/silki/"+path);if(!r.ok)throw Error("HTTP "+r.status);return r.json()};
  const files=["atlas","catalog","R","X","N","Q","Z","T",...Array.from({length:8},(_,i)=>"p"+i)];
  Promise.all(files.map(k=>load("r55/"+k+".json"))).then(([core,u,R,X,N,Q,Z,T,...parts])=>{
   if(!active)return;
   const d:Data={...core,R,X,N,Q,Z,T,P:parts.flat()};
   if(d.version!=="R55"||d.D.length!==445||d.R.length!==3005||d.P.length!==3989)throw Error("Silki · R55");
   setData(d);setGroups44(u.groups);setCatalog(u);
  }).catch(e=>{if(active)setErr(String(e))});
  return ()=>{active=false};
 },[]);
 const people=useMemo(()=>data?.P||[],[data]);const edges=useMemo(()=>{const excluded=new Set(data?.blocked);return (data?.R||[]).filter(r=>!excluded.has(r[0]))},[data]);
 const edgeIndex=useMemo(()=>new Map(data?.R.map(r=>[r[0],r])),[data]);const docs=useMemo(()=>[...(data?.D||[])].sort((a,b)=>sortDoc(a[0],b[0])),[data]);
 const families=Object.keys(data?.F||{});
 const familyLabel=(key:string)=>key==="affiliation"?t("Indirectas por afiliación","Indirect by affiliation"):data?.F[key]?.[en?1:0]||"";
 const domain=(key:string)=>familyLabel(data?.M[key]||"");
 const byId=useMemo(()=>new Map(people.map(p=>[p[0],p])),[people]);const byDoc=useMemo(()=>new Map(docs.map(d=>[d[0],d])),[docs]);const byTime=useMemo(()=>new Map((data?.H||[]).map(h=>[h[0],h])),[data]);
 const roleLabel=(x:string)=>data?.V[x]?.[en?1:0]||relationLabel(x);
 const categories=["A","R"];
 const options=(g:string)=>Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]===g).map(f=>f[2])))).sort((a,b)=>roleLabel(a).localeCompare(roleLabel(b),en?"en":"es"));
 const [term,setTerm]=useState("");
 const relationalOptions=kind==="R"?options("R"):[];
 const terms=Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]==="A"&&f[2]===role).map(f=>f[3])))).sort();
 const sectionEntries=useMemo(()=>new Set(docs.filter(d=>(!section||d[2]===section)&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))).map(d=>d[0])),[data,docs,section,unitFilter]);
 const sectionEdges=useMemo(()=>edges.filter(e=>sectionEntries.has(e[1])),[edges,sectionEntries]);
 const name=(id:string)=>{
 if(data?.N[id])return data.N[id][en?1:0];
 if(id==="SK313-x2")return t("Hijo de Dorgotori de Campu","Son of Dorgotori de Campu");
 if(id==="SK313-x1")return t("Hijos de Comita de Campu","Children of Comita de Campu");
 if(id==="V243"||id==="V313")return t("Voz del acto","Narrative voice")+" · §"+id.slice(1);
 const en49:Record<string,string>={"SP-205.u1": "Claimants to freedom", "SP-205.u2": "Parents of the claimants", "R-243.1": "Frates · proof of freedom", "R-220.1": "Possible challenger · frate", "R-317.1": "Frates · foundation", "R-429.1": "Parties to the division"};if(en&&en49[id])return en49[id];if(en&&id==="SP-205.u1")return "Claimants to freedom";
 if(en&&id==="SP-205.u2")return "Parents of the claimants";
 if(id==="R-262.1")return t("Hermanos en la donación anterior","Brothers in the earlier gift");const s=byId.get(id)?.[1]||id;return en?s.replace(/^Hijo anónimo de /,"Unnamed son of ").replace(/^Plevanu de Thathari sin nombre$/,"Unnamed plevanu of Thathari").replace(/^Reclamantes de /,"Claimants from ").replace("Liios y Vosove","Liios and Vosove").replace(/^Primera persona del acto$/,"First-person speaker").replace(/^Yernos de /,"Sons-in-law of ").replace(/^Yerno de /,"Son-in-law of ").replace(/^Hijos de /,"Children of ").replace(/^Hija de /,"Daughter of ").replace(/^Interlocutor$/,"Addressee").replace(/^Voz del acto/,"Documentary voice").replace(/^Madre de /,"Mother of ").replace(/^Mujer que huye con /,"Woman fleeing with ").replace(/^Iglesia sin nombre$/,"Unnamed church").replace(/^Grupo d’Athen$/,"D’Athen group"):s.replace(/^Mother of /,"Madre de ").replace(/^Father of /,"Padre de ").replace(/^Children of /,"Descendencia de ").replace(/^Sons of /,"Hijos de ").replace(/^Daughters of /,"Hijas de ").replace(/^Brother of /,"Hermano de ").replace(/^Sister of /,"Hermana de ").replace(/^Wife of /,"Esposa de ").replace(/^Husband of /,"Esposo de ")};
 const filtered=people.filter(p=>(!q||norm(name(p[0])+" "+(readings50[p[0]]?.[1]||"")+" "+p[1]+" "+p[0]+" "+(catalog?.notes48[p[0]]?.[3].join(" ")||"")).includes(norm(q)))&&
   (kind?p[4].some(([g,e,k,v,,id])=>(via!=="indirect"||!personProof||groups44[Number(id.slice(6))]?.[3]===personProof)&&g===kind&&sectionEntries.has(e)&&(!entry||entry===e)&&(!via||(via==="indirect")===k.startsWith("i:"))&&(!family||data?.M[k]===family)&&(!role||role===k||(role.startsWith("i:")&&k.startsWith("i:")&&k.slice(2).split("+").includes(role.slice(2))))&&(!term||term===v)):p[2].split(",").some(e=>sectionEntries.has(e)&&(!entry||entry===e))))
   .sort((a,b)=>a[1].localeCompare(b[1]));
 const current=byId.get(selected);const identity=current&&catalog?.notes48[current[0]];const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);
 const timeLabel=(h:H|undefined)=>h&&temporalGroup(h)!=="unknown"?(en?h[1]:temporalDictionary[h[1]]?.[1]??t("Clasificación pendiente","Classification pending")):"";
 const sectionRow=(id:string)=>manuscriptSections.find(s=>s[0]===byDoc.get(id)?.[2]);
 const sectionLabel=(id:string)=>sectionRow(id)?.[en?2:1]??t("Sección no identificada","Unidentified section");
 const contextLabel=(id:string)=>{const extra:Record<string,[string,string]>={"346":["La fecha que cierra la página corresponde a 347, no al acto de 346.","The date closing the page belongs to 347, not the act in 346."],"387":["Registro de Tedora: instrumento anulado. No trasladar la fecha de 392.","Tedora’s record: cancelled instrument. Do not transfer the date of 392."],"412":["Continuación desplazada de 19 en f. 115v; su entorno no proporciona fecha.","Displaced continuation of 19 at f. 115v; its surroundings supply no date."],"439":["Registro de Agnesa: distinguir Nascar y Silki como beneficiarios.","Agnesa’s record: distinguish Nascar and Silki as beneficiaries."],"442":["Registro retrospectivo de Tedora; la posición posterior a Agnesa no demuestra sucesión.","Tedora’s retrospective record; position after Agnesa does not establish succession."]};const units=(data?.U[id]||[]).map(k=>manuscriptUnits.find(u=>u.id===k)!).filter(Boolean);return [extra[id]?.[en?1:0],...new Set(units.map(u=>unitContext(u,en)))].filter(Boolean).join(" · ");};
 const chronLabel=(id:string)=>silkiHighlights[id]?.[en?1:0]||timeLabel(byTime.get(id));
 const materialLabel=(id:string)=>(data?.U[id]||[]).map(k=>manuscriptUnits.find(u=>u.id===k)!).filter(Boolean).map(u=>unitLabel(u,en)).join(" / ");
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||norm(d.join(" ")+" "+chronLabel(d[0])+" "+(h?.[1]||"")+" "+(h?.[2]??"")).includes(norm(timeQuery)))});
 const activeTimeDoc=byDoc.get(timeEntry);
 const browseTimeEntry=(id:string)=>{setUnitFilter("");reset();setSection(byDoc.get(id)?.[2]??"");setEntry(id);setTab("people");setClaim("");};
 const chooseSection=(s:string)=>{setNetEntry("");setUnitFilter("");setSection(s);setNetworkFamily("");setPage(0);setEntry("");setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("");setTimeOnlySelected(false);setClaim("");};





 const componentCount=useMemo(()=>{const adj=new Map<string,string[]>();for(const e of edges){adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set<string>();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop()!)||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id:string)=>{setSelected(id);setClaim("");};const reset=()=>{setQ("");setTerm("");setRole("");setEntry("");setKind("");setVia("");setPersonProof("");setFamily("");setPage(0);};
 const relationText=(e:R)=>domain(e[2])+" · "+name(e[3])+" · "+relationLabel(e[2])+" · "+name(e[4]);
 const cls="max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5";
 const renderFact=([g,e,k,v,m,id]:Fact)=>{
  const [num,place,horizon,part]=v.split("|");
  const ref="§"+e+" · "+t("Episodio ","Episode ")+num+(e==="196"?t(" · continuación en §198, f. 52r"," · continued in §198, f. 52r"):"");
  const note=qualifier(m)?" ("+qualifier(m)+")":"";
  if(k.startsWith("i:")){
   const others=linked(id,selected).map(name);
   return ref+" · "+familyLabel("affiliation")+" · "+roleLabel(k)+" · "+proofName(groups44[Number(id.slice(6))][3])+" · "+others.join(", ")+reconciliation(catalog!.groupRefs[Number(id.slice(6))]);
  }
  if(k.startsWith("a:")){
   const scope=(part==="Ardar"||part==="Kitarone")?" · "+part:part?(part==="siblings"?t(" · cuota de Comita y Bera"," · share of Comita and Bera"):t(" · cuota de Dorgotori"," · Dorgotori’s share")):"";
   return ref+scope+" · "+roleLabel(k)+(place?" · "+place:"")+(horizon?t(" · marco temporal "," · time frame ")+horizon:"")+note;
  }
  const edge=g==="R"?edgeIndex.get(id):undefined;
  return (data?.episodes[id]?"§"+e+" · "+t("Episodio ","Episode ")+data.episodes[id]:"§"+e)+" · "+(edge?t("Directa · ","Direct · ")+relationText(edge):roleLabel(k)+(v?" · "+(data?.T[v]?.[en?1:0]||v):""))+note;
 };
 const source=(id:string)=>{const d=byDoc.get(id);return d?d[0]+" · "+d[1]:id};
 const proofFilter=(value:string,change:(v:string)=>void)=><label className="text-sm">{t("Evidencia de copresencia","Evidence of co-presence")}<select className={cls+" mt-1 w-full"} value={value} onChange={e=>change(e.target.value)}><option value="">{t("Todas","All")}</option>{Object.keys(catalog?.evidence44||{}).map(k=><option key={k} value={k}>{proofName(k)}</option>)}</select></label>;
 const modes=[["network",t("Relaciones directas","Direct relationships")],["affiliation",t("Relaciones indirectas por afiliación","Indirect ties through affiliation")],["genealogy",t("Genealogías","Genealogies")],["occurrence",t("Coocurrencia documental","Documentary co-occurrence")]];
 const activeNetwork=modes.some(([id])=>id===tab),gene=tab==="genealogy",aff=tab==="affiliation",occ=tab==="occurrence";
 const [weightMode,setWeightMode]=useState("history");
 const [lastMode,remember]=useState("network"),[netEntry,setNetEntry]=useState(""),[period,setPeriod]=useState(""),[dating,setDating]=useState(""),[branch,setBranch]=useState(""),[freq,setFreq]=useState(1),[showIncidence,setIncidence]=useState(false),[docProjection,setDocProjection]=useState(false),[query,search]=useState("");
 const projection=aff?!showIncidence:docProjection;
 useEffect(()=>{if(activeNetwork&&!occ)remember(tab)},[activeNetwork,tab,occ]);
 const clearNet=()=>{setWeightMode("history");setNetEntry("");setPeriod("");setDating("");setBranch("");setFreq(1);setProof("");setLayer("");setNetworkFamily("");setClaim("");search("");setScale(1);setDepth(1)};
 const phases=[["fragment",t("San Pedro · antepuesto, primera mitad del XIII","St Peter · prefixed, first half of 13th c.")],["CSP1",t("San Pedro · renovación iniciada en 1147–54 y continuaciones","St Peter · renewal begun in 1147–54 and additions")],["CSM","Santa Maria di Cotronianu · c. 1147–54"],["CSQ","San Quirico di Sauren · 1154–70"],["CSP2",t("San Pedro · nuevo registro desde 1180","St Peter · new register from 1180")]];
 const scope=useMemo(()=>new Set([...sectionEntries].filter(e=>(!dating||temporalGroup(byTime.get(e))===dating)&&(!period||data?.U[e]?.some(id=>(id==="F1"?"fragment":manuscriptUnits.find(u=>u.id===id)?.register)===period)))),[sectionEntries,dating,period,byTime,data]);
 const matchesEntry=(e:string)=>scope.has(e)&&(!netEntry||e===netEntry);
 const reconciliation=(ref:number)=>{
  const event=catalog?.events46[ref];if(!event||!catalog)return "";
  const [entries,grade,es,eng]=catalog.matches46[event[1]];
  return " · "+event[en?3:2]+" · §§"+entries.join(", ")+" ("+(grade==="alta"?t("confianza alta","high confidence"):t("probable","probable"))+") · "+(en?eng:es);
 };
 const historical=(ref:number,mode:string)=>{
  const event=catalog?.events46[ref];
  return event&&mode!=="document"&&(mode!=="strict"||catalog?.matches46[event[1]][1]==="alta")?event[0]:String(ref);
 };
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
   if(["parentOf","parentOfGroup","silki23_P","progenitor de","motherOfGroup","silki24_o","Paternidad del grupo de hijos"].includes(k))add(a,b,e,"",1,edge);
   else if(["hijo de","hija de","hijos de"].includes(k)||/^B43\.kin(1|4|15|16|17|18)$/.test(k))add(b,a,e,"",1,edge);
   else if(["grandfatherOf","relGrandfatherof"].includes(k))add(a,b,e,"",2,edge);
   else if(["hermano de","hermanos de","siblingOf","siblingGroup","silki24_K","B43.kin12","B43.kin13","B43.kin14"].includes(k))add(a,b,e,"",0,edge);
   else if(["relAuntof","uncleOf"].includes(k))add(a,b,e,"",1,edge);
  }
  return rows;
 },[tab,scope,netEntry,byId,catalog,groups44,layer,proof,freq,sectionEdges,networkFamily,data]);
 const collateral=(r:LinkRow)=>!r.step||["relAuntof","uncleOf"].includes(r.edge?.[2]||"");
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
 const candidates=useMemo(()=>[...adj.keys()].filter(a=>!query||norm(name(a)+" "+a+" "+(readings50[a]?.[1]||"")).includes(norm(query))).sort((a,b)=>name(a).localeCompare(name(b),en?"en":"es")||a.localeCompare(b)),[adj,query,en]);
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
 const describe=(r:LinkRow)=>r.edge?relationText(r.edge)+(data?.episodes[r.edge[0]]?" · "+t("Episodio ","Episode ")+data.episodes[r.edge[0]]:"")+" · "+qualifier(r.edge[5]):aff?name(r.a)+" / "+name(r.b)+" · "+layerLabel(r.kind!)+" · "+proofName(r.proof!)+" · "+r.hub+reconciliation(r.ref!):name(r.a)+" / "+name(r.b);
 const labelNode=(id:string)=>visible.has(id)?name(id):aff?id.replace(" · ",t(" · episodio "," · episode ")):id;
 const pick=(id:string)=>{search("");choose(id)};
 const selectNet=(key:string,label:string,value:string,update:(v:string)=>void,opts:string[][],all=t("Todas","All"))=><label className="min-w-0 text-sm">{label}<select data-net={key} className={cls+" mt-1 w-full min-w-0"} value={value} onChange={e=>{update(e.target.value);setClaim("")}}>{all&&<option value="">{all}</option>}{opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>;
 const scoped44=groups44.filter(([e])=>sectionEntries.has(e));
 const links36=scoped44.filter(([e,l,,v])=>matchesEntry(e)&&(!layer||l.split("+").includes(layer))&&(!proof||v===proof)).sort((a,b)=>sortDoc(a[0],b[0])||Number(a[5])-Number(b[5]));
 const total44=(xs:Update44["groups"])=>xs.reduce((n,g)=>n+g[4].length,0);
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




 const matches=filtered.slice(page*30,page*30+30);
 return <main className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 <header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}</h1><p className="mt-2 text-xl italic">Condaghe di San Pietro di Silki</p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los cuatro registros del Condaghe di San Pietro di Silki. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the four registers of the Condaghe di San Pietro di Silki. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
 {!data?<p className="my-8" role="status">{err?t("No se pudo cargar el atlas: ","Unable to load the atlas: ")+err:t("Cargando prosopografía…","Loading prosopography…")}</p>:<>
 <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[[people.length,t("Expedientes y referencias","Dossiers and references")],[docs.length,t("Entradas documentales","Documentary entries")],[edges.length,t("Aserciones directas en red","Direct assertions in networks")],[componentCount,t("Componentes con vínculos","Linked components")]].map(([n,l])=><div key={String(l)} className={panel}><strong className="font-headline text-3xl text-primary">{Number(n).toLocaleString(en?"en-GB":"es-MX")}</strong><p className="text-sm">{l}</p></div>)}</div>
 <p className="mb-4 text-xs text-on-surface-variant">{t("Los expedientes incluyen personas, colectivos y referencias documentales. Las redes excluyen las lecturas en reserva, las negaciones y las permutas anuladas de §§386 y 387.","Dossiers include people, groups and documentary references. Networks exclude readings under review, negated claims and the annulled exchanges in §§386 and 387.")}</p>
 <nav className="mb-5 flex flex-wrap gap-2" aria-label={t("Herramientas","Tools")}>{tabs.map(([id,l])=><button key={id} type="button" onClick={()=>{setTab(id==="network"?lastMode:id);if(id!=="method"&&id!=="sources")setClaim("");if(id==="timeline"){setUnitFilter("");setTimeOnlySelected(false);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}} aria-pressed={(id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)} className={btn+((id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)?" !bg-primary !text-on-primary":"")}>{l}</button>)}</nav>
 {tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl"><h2 className={title}>{t("Metodología","Methodology")}</h2><p className="mt-3 text-sm">{t("Las categorías agrupan los vínculos por su significado histórico. El parentesco incluye tanto la filiación como los vínculos entre hermanos. La ficha conserva la formulación y las reservas de cada testimonio. En §146, Bera es tía de Mabrikellu y se hace cargo de él. Parentesco y cuidado se registran por separado. Una alegación conserva su carácter de alegación. La red recoge una selección de afirmaciones y las fichas pueden incluir testimonios adicionales.","Categories group ties by their historical meaning. Kinship includes both parentage and sibling ties. Each dossier retains the wording and qualifications of individual assertions. In §146, Bera is Mabrikellu’s aunt and takes charge of him. Kinship and care are recorded separately. Allegations remain marked as such. The network shows selected assertions and dossiers may include further testimony.")}</p><p className="mt-3 text-sm">{t("La base de datos se construye conforme al modelo de prosopografía relacional basada en factoides desarrollado por Hervin Fernández Aceves a partir de la prosopografía de factoides de John Bradley y formalizado en la Relational Factoid Prosopography Ontology (RFPO).","The database is built on the relational factoid prosopographical model developed by Hervin Fernández Aceves from John Bradley’s factoid-based prosopography and formalised in the Relational Factoid Prosopography Ontology (RFPO).")}</p><p className="mt-3 text-sm">{t("Los factoides atribucionales recogen lo que la fuente atribuye a un referente. Los relacionales identifican a los participantes y el vínculo que la fuente establece entre ellos. La unidad de análisis es la afirmación documental, vinculada a su fuente, a sus participantes y a los papeles que desempeñan en la relación o el acontecimiento. El modelo distingue las menciones documentales de las identificaciones prosopográficas y las afirmaciones de las interpretaciones históricas. Las redes, genealogías y cronologías permiten explorar estas relaciones y sus contextos sin confundir la fecha de registro con la de los actos.","Attributional factoids record what a source ascribes to a referent. Relational factoids identify the participants and the link the source asserts between them. The unit of analysis is the documentary assertion, linked to its source, participants and their roles in the relationship or event. The model distinguishes documentary mentions from prosopographical identifications, and assertions from historical interpretations. Networks, genealogies and chronologies allow these relationships and their contexts to be explored without conflating the date of recording with that of the acts.")}</p><p className="mt-4 text-sm"><Link href="/recursos/ontologia-relacional-factoids" className="font-medium text-primary underline underline-offset-4">{t("Consultar el modelo de prosopografía relacional basada en factoides (RFPO)","Explore the relational factoid prosopographical model (RFPO)")}</Link></p><details className="mt-4 border-t py-3"><summary className="cursor-pointer font-bold text-primary">{t("Historia social relacional","Relational social history")}</summary><p className="mt-3 text-sm leading-6">{t("¿Qué podía exigir una casa monástica de una persona y qué podía esta reclamar ante la corona judicial? La posición de cada persona se estudia a partir de sus relaciones con otras y de las circunstancias en que actuó. En Silki el parentesco podía importar tanto para el cuidado de un menor como para la transmisión de derechos sobre su trabajo. Conviene examinar cada actuación antes de atribuir a una designación social un significado constante.","What could a monastery demand of an individual, and what could that individual claim before a judicial assembly? The atlas examines people’s positions through their relationships and the circumstances in which they acted. At Silki kinship could matter both to the care of a child and to the transmission of rights over labour. Each action calls for examination before a fixed meaning can be assigned to a social designation.")}</p></details>
<details className="mt-4 border-t py-3"><summary className="cursor-pointer font-bold text-primary">{t("Del asiento al expediente","From entry to dossier")}</summary><p className="mt-3 text-sm leading-6">{t("El punto de partida es el pasaje en que alguien actúa, recibe una designación o es objeto de una reclamación. Se delimitan los episodios y se identifican las menciones, los papeles y la dirección de cada vínculo. Se contrasta la formulación con la traducción y los paralelos. Después se reúnen las referencias cuya identificación se sostiene y se revisan las relaciones que pueden proyectarse en la red. Un expediente puede corresponder a una persona, un colectivo, una institución o una voz sin nombre.","The starting point is a passage in which someone acts, receives a designation or becomes the subject of a claim. Episodes are delimited, and mentions, roles and the direction of each tie are identified. The wording is checked against the translation and parallel passages. References are brought together where identification is warranted, and the ties eligible for projection are reviewed. A dossier may concern an individual, group, institution or unnamed voice.")}</p></details>
<details className="mt-4 border-t py-3"><summary className="cursor-pointer font-bold text-primary">{t("Identificación y duda","Identification and uncertainty")}</summary><p className="mt-3 text-sm leading-6">{t("En §47 hay que distinguir a quién se pide la mujer, qué se concede y si llegó a celebrarse el matrimonio. La lectura adoptada identifica a Bittoria de Cannas como destinataria de la petición. El paralelo de §22 permite discutirla. La celebración queda en reserva. Para evaluar una ficha, distinga la lectura del pasaje, la identificación de los referentes y la interpretación del acontecimiento. En §442 se pueden consultar en reserva tres filiaciones propuestas para Petru Seta.","In §47 three issues arise. To whom was the request for the woman addressed? What was granted? Did the marriage take place? The preferred reading identifies Bittoria de Cannas as the recipient of the request. The parallel in §22 leaves room for debate. The marriage itself remains unconfirmed. When reading a dossier, distinguish the wording of the passage, the identification of its referents and the interpretation of the event. Three proposed filiations for Petru Seta in §442 remain under review.")}</p></details>
<details className="mt-4 border-t py-3"><summary className="cursor-pointer font-bold text-primary">{t("Redes y afiliaciones","Networks and affiliations")}</summary><p className="mt-3 text-sm leading-6">{t("Una relación directa sigue el predicado del testimonio. Una afiliación reúne actantes que comparten un episodio en papeles admisibles. La coocurrencia solo requiere que figuren en el mismo asiento. En §313 los cuatro vendedores identificados por nombre forman seis parejas en la proyección económica de una sola compraventa de derechos patrimoniales. La referencia colectiva a los hijos de Comita no aumenta el número de vendedores. La presencia física requiere una valoración independiente.","A direct tie follows the predicate in the record. Affiliation links actors who share an episode in eligible roles. Co-occurrence requires only that they appear in the same entry. In §313 the four named sellers form six pairs in the economic projection of a single sale of property rights. The collective reference to Comita’s children does not increase the number of sellers. Physical presence requires separate assessment.")}</p></details>
<details className="mt-4 border-t py-3"><summary className="cursor-pointer font-bold text-primary">{t("Cronología y composición","Chronology and composition")}</summary><p className="mt-3 text-sm leading-6">{t("La fecha de un acto, la de su registro y la composición de la unidad manuscrita responden a preguntas distintas. Antes de reconstruir una trayectoria compruebe a qué corresponde el intervalo señalado y qué testimonios carecen de fecha. El lugar que ocupa un asiento en el manuscrito permite estudiar cómo se reunió la documentación. Por sí solo no fija la fecha de la actuación.","An act, its recording and the compilation of a manuscript unit may belong to different periods. Before tracing a career, check what each interval dates and which records remain undated. The position of an entry in the manuscript helps us study how the records were assembled. It cannot in itself date the action.")}</p></details>
<details className="mt-4 border-t py-3"><summary className="cursor-pointer font-bold text-primary">{t("Alcance y límites","Scope and limitations")}</summary><p className="mt-3 text-sm leading-6">{t("Los intereses de San Pietro di Silki influyeron en qué actuaciones merecieron registro y en qué testimonios se conservaron. La frecuencia de un testigo puede obedecer a su oficio. Para atribuirle autoridad sobre quienes participaron con él habría que documentar su ejercicio. Al citar un resultado indique el asiento, los filtros, la unidad de recuento y el criterio de agrupación.","The interests of San Pietro di Silki shaped which actions were recorded and which records survived. A frequent witness may owe that prominence to an office. To infer authority over fellow participants we would need evidence of its exercise. When citing a result, give the entry, filters, counting unit and grouping criterion.")}</p></details>
</div></section>:tab==="sources"?<section className={panel}><div className="mx-auto max-w-3xl"><h2 className={title}>{t("Citación y procedencia","Citation and provenance")}</h2><p className="mt-3 text-sm">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}.</em> México Medieval.</p><p className="mt-3 text-sm">{t("Edición de referencia:","Source edition:")} <a className="text-primary underline" href="https://doi.org/10.1163/9789004750951_004">Vernacular Documents of Medieval Sardinia</a>.</p><h3 className="mt-6 font-bold">{t("Nota técnica","Technical note")}</h3><p className="mt-3 text-sm leading-6">{t("R55 es la edición de consulta de la maestra R54. De las 14.483 unidades, 3.378 son atributos, 4.760 papeles situados, 3.005 aserciones directas y 3.340 proyecciones por pareja y episodio. De las directas, 22 se consultan solo en ficha. Las otras 2.983 pueden aparecer en la red. Una alegación admitida conserva su modalidad.","R55 is the consultation edition of the R54 master database. Its 14,483 units comprise 3,378 attributes, 4,760 situated roles, 3,005 direct assertions and 3,340 projections by pair and episode. Of the direct assertions, 22 appear only in dossiers. The other 2,983 are eligible for the network. Admitted claims retain their qualification.")}</p><p className="mt-3 text-sm leading-6">{t("El peso documental cuenta episodios distintos por pareja. El estricto reúne paralelos de confianza alta y el histórico admite además equivalencias probables. En el conjunto sin filtros, la suma de pesos por pareja en la capa agregada es de 3.340, 3.100 y 3.099, respectivamente. En cada criterio, una unidad compartida en varias capas cuenta una vez por pareja. Son recuentos. La confianza en una correspondencia expresa un juicio interpretativo.","Documentary weight counts distinct episodes for each pair. Strict weight groups high-confidence parallels and historical weight also admits probable equivalences. Across the unfiltered aggregate layer the sums of pair weights are 3,340, 3,100 and 3,099 respectively. Under each criterion a unit shared across layers counts once per pair. These are counts. Confidence in a correspondence reflects interpretative judgement.")}</p></div></section>:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas en reserva. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir un asiento no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Distinga la relación declarada de la afiliación por episodio. La distancia gráfica no mide cercanía social.","Distinguish a stated relationship from affiliation through an episode. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
 <div className="mb-5 flex flex-wrap items-center gap-3"><label className="min-w-0 max-w-full text-sm font-medium">{t("Grupo documental","Documentary group")} <select className={cls} value={section} onChange={e=>chooseSection(e.target.value)}><option value="">{t("Todas las secciones","All sections")}</option>{manuscriptSections.map(s=><option key={s[0]} value={s[0]}>{s[en?2:1]} · {s[3]}</option>)}</select></label><span className="text-xs text-on-surface-variant">{sectionEntries.size} {t("entradas en el ámbito seleccionado","entries in the selected scope")}</span></div>
 <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]"><section className={panel}>
 {activeNetwork&&<>
 <h2 className={title}>{occ?modes[3][1]:t("Redes","Networks")}</h2>
 {occ&&<button className={btn+" mt-3"} onClick={()=>setTab("documents")}>{t("Volver a documentos","Back to documents")}</button>}
 <div className="my-4 grid gap-3 sm:grid-cols-2">
 {!occ&&selectNet("mode",t("Tipo de relación","Relationship type"),gene?"network":tab,k=>{setTab(k);search("");setScale(1)},modes.slice(0,2),"")}
 {(gene||tab==="network")&&selectNet("category",t("Categoría de relación directa","Direct relationship category"),gene?"kin":networkFamily,v=>{setNetworkFamily(v);if(gene&&v!=="kin")setTab("network")},families.filter(k=>edges.some(e=>data.M[e[2]]===k)).map(k=>[k,familyLabel(k)]))}
 {(gene||(tab==="network"&&networkFamily==="kin"))&&selectNet("kinView",t("Vista de parentesco","Kinship view"),tab,v=>{setNetworkFamily("kin");setTab(v);setScale(1)},[["network",t("Red de parentesco","Kinship network")],["genealogy",t("Genealogía por generaciones","Genealogy by generation")]],"")}
 {aff&&selectNet("type",t("Tipo de afiliación","Affiliation type"),layer,setLayer,Object.entries(layers),t("Todos","All"))}
 {gene&&selectNet("branch",t("Rama genealógica","Genealogical branch"),branch,setBranch,[["up",t("Ascendientes","Ancestors")],["down",t("Descendientes","Descendants")],["side",t("Colaterales explícitos","Explicit collateral kin")]])}
 {occ&&selectNet("frequency",t("Entradas compartidas como mínimo","Minimum shared entries"),String(freq),s=>setFreq(+s),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {aff&&proofFilter(proof,setProof)}
 {projected&&selectNet("weight",t("Cómo contar los vínculos","How to count ties"),weightMode,setWeightMode,[["history",t("Acontecimientos · coincidencias altas y probables","Events · high-confidence and probable matches")],["strict",t("Acontecimientos · solo coincidencias de alta confianza","Events · high-confidence matches only")],["document",t("Episodios documentales · cada registro por separado","Documentary episodes · count each record separately")]],"")}
 {(aff||occ)&&selectNet("view",t("Visualización","View"),projection?"pairs":"two",v=>aff?setIncidence(v==="two"):setDocProjection(v==="pairs"),aff?[["pairs",t("Red no dirigida entre actantes","Undirected actor network")],["two",t("Vista bipartita · actantes y episodios","Bipartite view · actors and episodes")]]:[["two",t("Actantes y entradas","Actors and entries")],["pairs",t("Proyección entre actantes","Actor projection")]],"")}
 <label className="text-sm">{t("Buscar actante","Find an actor")}<input data-net="find" className={cls+" mt-1 w-full"} value={query} onChange={e=>search(e.target.value)}/></label>
 {selectNet("actor",t("Actante central","Focal actor")+" ("+candidates.length+")",selected,pick,(selected&&!candidates.includes(selected)?[selected,...candidates]:candidates).map(a=>[a,name(a)+" · §"+byId.get(a)?.[2]]),t("Seleccionar expediente","Select dossier"))}
 {selectNet("entry",t("Entrada","Entry"),netEntry,setNetEntry,docs.filter(d=>scope.has(d[0])).map(d=>[d[0],source(d[0])]))}
 {selectNet("depth",gene?t("Pasos de parentesco","Kinship steps"):t("Grados de separación","Degrees of separation"),String(depth),v=>setDepth(+v),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {selectNet("register",t("Registro y fase de escritura","Register and writing phase"),period,v=>{setPeriod(v);setNetEntry("")},phases,t("Todos","All"))}
 {selectNet("time",t("Evidencia cronológica del acto o registro","Chronological evidence for act or record"),dating,v=>{setDating(v);setNetEntry("")},temporalGroups.map(g=>[g[0],g[en?2:1]]))}
 </div>
 <button className={btn} onClick={()=>{clearNet();chooseSection("")}}>{t("Quitar filtros","Clear filters")}</button>
 {unitFilter&&<p>{materialLabel(netEntry)||unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)}</p>}
 <p className="my-3 text-sm">{occ?t("Coincidir en una entrada no demuestra contacto ni copresencia. Cada par cuenta una vez por entrada.","Sharing an entry does not establish contact or co-presence. Each pair counts once per entry."):aff&&projection?(weightMode==="document"?t("Cada episodio documental cuenta una vez por pareja, aunque el acto se repita en otra entrada.","Each documentary episode counts once per pair, even if another entry repeats the act."):t("El grosor cuenta acontecimientos compartidos. Las versiones paralelas del mismo acto cuentan una vez según el criterio elegido. Seleccione una línea para comparar las fuentes. La afiliación por sí sola no demuestra copresencia física.","Line width counts shared events. Parallel accounts of the same act count once under the selected criterion. Select a line to compare sources. Affiliation alone does not establish physical co-presence.")):aff?t("Cada par cuenta una vez por episodio. La proyección muestra solo los pares respaldados. La copresencia se evalúa por separado.","Each pair counts once per episode. The projection shows only supported pairs. Co-presence is assessed separately."):gene?t("Esta vista de parentesco ordena los vínculos directos por generación. Se incluyen filiaciones y parentescos de generación identificable. Cada paso sigue un vínculo explícito.","This kinship view arranges direct ties by generation. Only ties with identifiable generations are shown. Each step follows an explicit tie."):t("Seleccione un vínculo para consultar su dirección, formulación y fuente.","Select a tie to see its direction, wording and source.")}</p>
 {selected&&<h3 className="text-lg font-bold text-primary">{name(selected)}</h3>}
 {!visible.size?<p role="status" className="my-4">{selected?t("Este actante no tiene vínculos con la selección actual. Su expediente sigue seleccionado.","This actor has no links in the current selection. The dossier remains selected."):t("Elija un actante para explorar su red.","Select an actor to explore their network.")}</p>:<>
 <div className="my-3 flex flex-wrap items-center gap-2 text-sm"><span data-net="summary">{visible.size} / {hops.size} {t("expedientes visibles","visible dossiers")}{projected&&<> · {segments.size} {t("vínculos no dirigidos","undirected ties")}{weightMode!=="document"&&<> · {eventCount} {eventCount===1?t("acontecimiento","event"):t("acontecimientos","events")}</>} · {hubs.length} {hubs.length===1?t("episodio registrado","recorded episode"):t("episodios registrados","recorded episodes")}</>}{!projected&&<> · {links.length} {occ?t("coocurrencias","co-occurrences"):aff?t("pares por episodio","pair–episode records"):t("aserciones","assertions")}</>}</span>
 <button className={btn} onClick={()=>setScale(x=>Math.max(.4,x-.2))}>−</button><button className={btn} onClick={()=>setScale(x=>Math.min(2,x+.2))}>+</button><button className={btn} onClick={()=>setScale(1)}>{t("Ajustar","Fit")}</button></div>
 {hops.size>visible.size&&<p>{t("Se muestran hasta 90 expedientes. Acote la selección para ver más detalle.","Up to 90 dossiers are shown. Narrow the scope for more detail.")}</p>}
 <div className="max-h-[550px] overflow-auto border border-outline-variant/40" key={tab+selected+projection+depth+W+Ht} ref={el=>{if(el&&el.dataset.ready!=="1"){el.dataset.ready="1";if(projected)return;const p=point(selected);el.scrollTop=p.y*scale-el.clientHeight/2;el.scrollLeft=p.x*scale-el.clientWidth/2}}}>
 <svg data-net="graph" aria-label={modes.find(m=>m[0]===tab)?.[1]} width={W*scale} height={Ht*scale} style={projected?{width:scale*100+"%",maxWidth:"none",height:"auto",minWidth:0}:{maxWidth:"none"}} viewBox={"0 0 "+W+" "+Ht}>
 {[...segments].map(([k,{a,b,items}])=>{
  const p=point(a),z=point(b),weight=weightOf(items);
  const path="M"+p.x+","+p.y+(projected?" L"+z.x+","+z.y:p.y===z.y&&gene?" q"+(z.x-p.x)/2+",-88 "+(z.x-p.x)+",0":p.x===z.x&&!gene?" q-185,"+(z.y-p.y)/2+" 0,"+(z.y-p.y):" L"+z.x+","+z.y);
  const parent=items.find(r=>r.edge&&["parentOf","parentOfGroup","silki23_P","grandfatherOf","relGrandfatherof"].includes(r.edge[2])||r.edge&&/^B43\.kin(1|4|15|16|17|18)$/.test(r.edge[2]));
  const child=parent?.edge?.[2].startsWith("B43.kin")?parent.edge[3]:parent?.edge?.[4];
  const side=child===b ? .66 : .34;
  return <g key={k} data-weight={weight} data-pair={k} role="button" tabIndex={0} aria-label={labelNode(a)+" / "+labelNode(b)+" · "+weight} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setClaim(k)}}} className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-primary" onClick={()=>setClaim(k)}><title>{labelNode(a)+" / "+labelNode(b)+" · "+weight}</title><path d={path} stroke="transparent" strokeWidth={10} fill="none"/><path d={path} stroke={claim===k?"#bd4a1a":occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(weight)} opacity={claim===k?1:projected?(segments.has(claim) ? 0.24 : visible.size>16 ? .35 : .66):.62} strokeDasharray={occ||items.some(r=>r.edge&&unionPredicates.has(r.edge[2]))?"5 4":undefined} fill="none"/>{parent&&(gene||p.x!==z.x)&&<circle cx={p.x+(z.x-p.x)*side} cy={p.y+(z.y-p.y)*side} r="4" fill="#65365c"/>}</g>
 })}
 {[...visible,...(bip?hubs:[])].map(id=>{
  const {x,y}=point(id),actor=visible.has(id),label=labelNode(id),action=()=>actor?pick(id):setClaim(id);
  return <g key={id} data-node={actor?"actor":"hub"} transform={"translate("+x+" "+y+")"} role="button" aria-label={label} tabIndex={0} className="cursor-pointer" onClick={action} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();action()}}}><title>{label}</title>
  {projected?<><circle r={id===selected?10:7} fill={id===selected?"#390f36":"#23695f"} stroke="white" strokeWidth="2"/>
  <g transform={"translate("+(x<W/2?-15:15)+" 0)"} textAnchor={x<W/2?"end":"start"} fill="#390f36">
  <text y="-2" fontSize="13" fontWeight={id===selected?700:500}>{label.length>19?label.slice(0,18)+"…":label}</text>
  <text y="13" fontSize="11">§{byId.get(id)?.[2].split(",")[0]}</text></g></>:<>
  <rect x="-82" y="-18" width="164" height="36" rx={actor?18:3} fill={id===selected?"#390f36":actor?"#fff":occ?"#e3ebf6":"#d8ede7"} stroke="#65495e"/>
  <text textAnchor="middle" y={actor?-2:4} fontSize="12" fill={id===selected?"white":"#31122e"}>{label.length>23?label.slice(0,21)+"…":label}</text>{actor&&<text textAnchor="middle" y="11" fontSize="10" fill={id===selected?"white":"#65495e"}>§{byId.get(id)?.[2].split(",")[0]}</text>}</>}</g>
 })}
 </svg></div>
 {!bip&&<div className="my-3 flex flex-wrap items-center gap-3 text-xs" data-net="legend"><span>{t("Grosor según el número de ","Line width by number of ")}{unitOfWeight}</span>
 {[1,2,3,5].map(n=><span key={n} className="inline-flex items-center gap-1"><svg width="33" height="12" aria-hidden="true"><path d="M0 6H33" stroke={occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(n)} strokeDasharray={occ?"5 4":undefined}/></svg>{n}</span>)}</div>}
 {!aff&&!occ&&<p className="mt-2 text-xs">{t("El punto indica el lado del descendiente. El trazo discontinuo señala una unión. El vínculo no implica convivencia ni contemporaneidad.","A dot marks the descendant’s side. A dashed line indicates a union. Ties do not imply co-residence or contemporaneity.")}</p>}
 <p className="mt-2 text-xs">{t("Pulse un nombre para centrar la red. Pulse una línea para ver la evidencia.","Select a name to centre the network or a line to inspect the evidence.")}</p>
 {claim&&<div className="my-3 max-h-64 overflow-auto bg-primary/5 p-3 text-sm" aria-live="polite">{!bip&&segments.has(claim)&&<p className="font-bold">{t("Peso","Weight")} · {weightOf(segments.get(claim)!.items)}{projected&&<> · {t("Episodios documentales","Documentary episodes")} · {segments.get(claim)!.items.length}</>}</p>}{(segments.get(claim)?.items||links.filter(r=>r.hub===claim)).map((r,i)=><p key={i} className="mb-2">{describe(r)} · {source(r.e)} · {materialLabel(r.e)} {chronLabel(r.e)}</p>)}</div>}
 <details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{occ?t("Tabla de coincidencias","Co-occurrence table"):t("Tabla de vínculos visibles","Visible ties table")}</summary>
 {links.map((r,i)=><button key={i} className="block border-b py-2 text-left text-primary" onClick={()=>setClaim(bip?r.hub:pairKey(r.a,r.b))}>{describe(r)} · {source(r.e)}</button>)}</details>
 </>}
 </>}
 {tab==="occurrence"&&<details className="mt-5 border-t pt-4"><summary className="cursor-pointer font-bold">{t("Consultar entradas completas","Browse full entries")}</summary>
 <h2 className={title}>{t("Coocurrencia documental","Documentary co-occurrence")}</h2>
 <p className="my-4 text-sm">{t("Estos referentes figuran en una misma entrada, incluso cuando pertenecen a generaciones o actuaciones distintas. Esta lista se consulta aparte y no genera vínculos en la red.","These references occur in one entry and may belong to different generations or events. This list is separate and creates no network ties.")}</p>
 <label>{t("Entrada con varios referentes","Entry with multiple references")}<select className={cls+" mt-1 w-full"} disabled={!shownDoc} value={shownDoc} onChange={e=>setDoc44(e.target.value)}>{docList.map(([e])=><option key={e} value={e}>{source(e)}</option>)}</select></label>
 <p className="my-4 text-sm">{docMembers.length} {t("referentes en la selección pública","references in the public selection")}</p>
 <div className="flex flex-wrap gap-2">{docMembers.map(a=><button key={a} className={btn} onClick={()=>open44(a)}>{name(a)}</button>)}</div>
</details>}
 {tab==="affiliation"&&<section className="mt-5 border-t pt-4">


 <details className="my-3 text-sm"><summary className="cursor-pointer font-semibold text-primary">{t("¿Cómo se evalúa la copresencia?","How is co-presence assessed?")}</summary>
 <p className="mt-2">{t("Explícita. El texto sitúa a ambos en el mismo acto, como a los testigos de la compra en §9. La segunda lista corresponde al deslinde.","Explicit. The text places both people at the same event, as with the witnesses to the purchase in §9. The second list concerns the boundary survey.")}</p>
 <p className="mt-2">{t("Inferida. La actuación narrada permite proponer su presencia conjunta, como en la audiencia durante la asamblea de §2.","Inferred. The narrative suggests that both were present, as at the hearing during the assembly in §2.")}</p>
 <p className="mt-2">{t("Incierta. Comparten una actuación, pero falta confirmar que estuvieron juntos. Una lista de testigos por sí sola no lo demuestra.","Uncertain. They share an event, but their physical presence together remains unconfirmed. A witness list alone does not establish it.")}</p></details>
<details className="my-4"><summary className="cursor-pointer font-bold">{t("Consultar grupos por episodio","Browse groups by episode")}</summary><div className="my-4">

 <p className="sm:col-span-2 text-sm font-bold" aria-live="polite">{total44(links36)} {t("pares en","pairs across")} {entries36.length} {t("entradas","entries")}</p>
 <label>{t("Entrada","Entry")}<select className={cls+" mt-1 w-full"} value={chosen36||""} disabled={!chosen36} onChange={e=>setEventEntry(e.target.value)}>{entries36.map(e=><option key={e} value={e}>{source(e)}</option>)}</select></label></div>
 {!chosen36&&<p>{t("Sin grupos para esta selección.","No groups match this selection.")}</p>}
 {links36.filter(([e])=>e===chosen36).map((group,i)=>{const [e,k,members,v,pairs,num]=group;return <article key={e+"."+i} className="border-t py-4"><h3 className="font-bold">§{e} · {t("Episodio","Episode")} {num} · {layerLabel(k)}</h3><p>{reconciliation(catalog!.groupRefs[groups44.indexOf(group)]).slice(3)}</p>
 <p className="my-2 text-sm">{proofName(v)} · {pairs.length} {pairs.length===1?t("par","pair"):t("pares","pairs")}</p>
 <div className="flex flex-wrap gap-2">{pairs.length===members.length*(members.length-1)/2?members.map(a=><button type="button" key={a} className={btn} onClick={()=>open44(a)}>{name(a)}</button>):pairs.map(([a,b])=><div key={a+"."+b} className="flex items-center gap-2 text-sm"><button className={btn} onClick={()=>open44(members[a])}>{name(members[a])}</button>·<button className={btn} onClick={()=>open44(members[b])}>{name(members[b])}</button></div>)}</div></article>})}
</details></section>}
 {tab==="people"&&<><h2 className={title}>{t("Buscar personas y expedientes","Search people and dossiers")}</h2>
 <p className="mt-3 text-sm">{t("Ser testigo es un atributo de la persona en un acto. Para encontrar a quienes atestiguaron juntos, elija Factoides relacionales, Relaciones indirectas por afiliación y Testimonio conjunto. Para consultar parentesco, intercambios u otros vínculos expresados en la fuente, elija Relaciones directas.","Acting as a witness is an attribute of a person in a particular event. To find people who witnessed an act together, select Relational factoids, Indirect ties through affiliation and Co-witnessing. For kinship, exchanges and other ties stated in the source, select Direct ties.")}</p><div className="mt-4 grid gap-2 sm:grid-cols-2"><label className="text-sm">{t("Nombre o referencia","Name or reference")}<input className={cls+" mt-1 w-full min-w-0"} value={q} onChange={e=>{setQ(e.target.value);setPage(0)}} placeholder="Maria, Susanna, Mabrikellu"/></label><label className="text-sm">{t("Clase de factoide","Factoid class")}<select className={cls+" mt-1 w-full min-w-0"} value={kind} onChange={e=>{setKind(e.target.value);setVia("");setPersonProof("");setFamily("");setTerm("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option>{categories.map(g=><option key={g} value={g}>{groupTitle(g)}</option>)}</select></label><label className="text-sm">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full min-w-0"} value={entry} onChange={e=>{setEntry(e.target.value);setPage(0)}}><option value="">{t("Todas las entradas","All entries")}</option>{docs.map(d=><option key={d[0]} value={d[0]}>{d[0]} · {d[1]}</option>)}</select></label>{kind==="R"&&<label className="text-sm">{t("Tipo de vínculo","Type of tie")}<select className={cls+" mt-1 w-full"} value={via} onChange={e=>{setVia(e.target.value);setPersonProof("");setFamily("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option><option value="direct">{t("Relaciones directas","Direct ties")}</option><option value="indirect">{t("Relaciones indirectas por afiliación","Indirect ties through affiliation")}</option></select></label>}{kind==="R"&&via==="direct"&&<label className="text-sm">{t("Categoría de relación directa","Direct relationship category")}<select className={cls+" mt-1 w-full"} value={family} onChange={e=>{setFamily(e.target.value);setRole("");setPage(0)}}><option value="">{t("Todas las categorías","All categories")}</option>{families.filter(k=>relationalOptions.some(p=>data.M[p]===k)).map(k=><option key={k} value={k}>{familyLabel(k)}</option>)}</select></label>}{(kind==="A"||(kind==="R"&&via==="indirect"))&&<label className="text-sm">{kind==="A"?t("Atributo","Attribute"):t("Tipo de afiliación","Affiliation type")}<select className={cls+" mt-1 w-full min-w-0"} value={role} onChange={e=>{setRole(e.target.value);setTerm("");setPage(0)}}><option value="">{t("Todos","All")}</option>{(kind==="R"?Object.keys(layers).map(k=>"i:"+k).sort((a,b)=>roleLabel(a).localeCompare(roleLabel(b))):options(kind)).filter(p=>!family||data.M[p]===family).map(x=><option key={x} value={x}>{roleLabel(x)}</option>)}</select></label>}{kind==="R"&&via==="indirect"&&proofFilter(personProof,v=>{setPersonProof(v);setPage(0)})}{kind==="A"&&role&&!role.startsWith("a:")&&terms.some(Boolean)&&<label className="text-sm">{t("Término o valor","Term or value")}<select className={cls+" mt-1 w-full min-w-0"} value={term} onChange={e=>{setTerm(e.target.value);setPage(0)}}><option value="">{t("Todos","All")}</option>{terms.map(x=><option key={x} value={x}>{data.T[x]?.[en?1:0]||x}</option>)}</select></label>}</div><div className="my-4 flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{filtered.length} {filtered.length===1?t("resultado","result"):t("resultados","results")}</span><button className={btn} onClick={reset}>{t("Restablecer","Reset")}</button></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b"><tr><th className="p-2">{t("Nombre o referencia","Name or reference")}</th><th className="p-2">{t("Entradas","Entries")}</th><th className="p-2">{t("Evidencias","Evidence items")}</th></tr></thead><tbody>{matches.map(p=><tr key={p[0]} className={"border-b border-outline-variant/20 "+(selected===p[0]?"bg-primary/10":"")}><td className="p-2"><button className="text-left font-medium text-primary underline underline-offset-2" onClick={()=>choose(p[0])}>{name(p[0])}</button></td><td className="p-2">{p[2]}</td><td className="p-2">{p[3]}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!page} onClick={()=>setPage(x=>x-1)}>←</button><span>{page+1} / {Math.max(1,Math.ceil(filtered.length/30))}</span><button className={btn} disabled={(page+1)*30>=filtered.length} onClick={()=>setPage(x=>x+1)}>→</button></div></>}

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
 <div className="mt-4 flex gap-1 overflow-x-auto pb-2" aria-label={t("Unidades por folio inicial","Units by opening folio")}>{[...manuscriptUnits].sort((a,b)=>(manuscriptOrder==="reconstructed"?a.order-b.order:a.from-b.from)).map(u=><button key={u.id} type="button" aria-pressed={unitFilter===u.id} title={unitLabel(u,en)} style={{backgroundColor:u.color}} className={"min-w-[48px] flex-1 rounded px-1 py-4 text-xs font-bold text-white "+(unitFilter===u.id?"ring-2 ring-offset-2 ring-primary":"")} onClick={()=>{setSection("");setEntry("");setPage(0);setNetworkFamily("");setUnitFilter(unitFilter===u.id?"":u.id);setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("")}}>{u.from}</button>)}</div>
 <div className="mt-3 grid gap-2 sm:grid-cols-2">{["CSP1","CSQ","CSM","CSP2"].map(r=><div key={r} className="border border-outline-variant/30 p-3 text-sm"><strong>{registerName(r,en)}</strong><p className="mt-1">{r==="CSP1"?t("Renovación iniciada en 1147–1154; cuadernos antepuestos copiados en la primera mitad del siglo XIII.","Renewal begun in 1147–1154; prefixed quires copied in the first half of the thirteenth century."):unitContext(manuscriptUnits.find(u=>u.register===r)!,en)}</p></div>)}</div>
 <p className="mt-3 text-xs text-on-surface-variant">{t("Reconstrucción codicológica de Giovanni Strinna, pp. 49–51 y 66–69 del estudio introductorio. El binión ff. 96–99 seguía originalmente a 71v. Los cuatro registros se cosieron juntos entre los siglos XIV y XV. Se muestran los tramos conservados, con los folios extremos pendientes de cotejo cuando atraviesan unidades. Los horizontes son de escritura, no fechas de actuación.","Codicological reconstruction by Giovanni Strinna, pp. 49–51 and 66–69 of the introductory study. The binion ff. 96–99 originally followed 71v. The four registers were sewn together in the fourteenth or fifteenth century. Surviving spans are shown; endpoints across units require checking. Writing horizons are distinct from dates of acts.")}</p>
 {unitFilter&&<p className="my-3 font-medium text-primary">{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)}</p>}
 <div className="mt-6 border-t border-outline-variant/30 pt-4"><h3 className="font-headline text-xl font-bold text-primary">{unitFilter?unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en):section?manuscriptSections.find(s=>s[0]===section)?.[en?2:1]:t("Todas las entradas","All entries")}</h3><p className="mt-2 text-sm">{timeDocs.length} {t("entradas","entries")} · {people.filter(p=>p[2].split(",").some(id=>timeDocs.some(d=>d[0]===id))).length} {t("expedientes vinculados a entradas","dossiers linked to entries")} · {edges.filter(e=>timeDocs.some(d=>d[0]===e[1])).length} {t("afirmaciones relacionales","relational assertions")}</p><div className="mt-3 flex flex-wrap gap-2">{[["people",t("Expedientes","Dossiers")],["network",t("Redes","Networks")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]].map(([id,l])=><button key={id} className={btn} onClick={()=>{reset();clearNet();setTab(id);setNetworkFamily("")}}>{l}</button>)}</div></div>
 <div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar al expediente seleccionado","Limit to selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-[180px] flex-1 text-sm">{t("Buscar entrada o evidencia","Search entry or evidence")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="442, Gunnari, 1210"/></label><label className="text-sm">{t("Evidencia del acto (opcional)","Act evidence (optional)")}<select className={cls+" mt-1 block"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>
 {activeTimeDoc&&<article className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Actuación y contexto cronológico","Act and chronological context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>}
 <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Contexto de la actuación","Context of the act")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>setTimeEntry(d[0])}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 {tab==="documents"&&<><h2 className={title}>{t("Referencias documentales","Documentary references")}</h2><button className={btn+" mt-3"} data-net="co" onClick={()=>{setTab("occurrence");setClaim("");search("");setScale(1)}}>{modes[3][1]}</button><div className="mt-4 max-h-[650px] overflow-auto"><table className="w-full text-left text-sm"><tbody>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><tr key={d[0]} className="border-b"><td className="p-2"><button className="text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setTimeOnlySelected(false);setTimeEntry(d[0]);setTimeQuery("");setTimeGroup("");setTimePage(0)}}>{d[0]}</button></td><td className="p-2">{d[1]}</td><td className="p-2">{materialLabel(d[0])||sectionLabel(d[0])}</td></tr>)}</tbody></table></div></>}
 {tab==="stats"&&<><h2 className={title}>{t("Relaciones indirectas por afiliación","Indirect ties through affiliation")}</h2><p className="mt-3 text-sm">{t("Una pareja puede figurar en varias categorías del mismo episodio. El total la cuenta una sola vez.","A pair can appear in several categories within one episode. The total counts it once.")}</p><details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{t("Concordancia de entradas paralelas","Concordance of parallel entries")}</summary><p className="mt-2">{t("La concordancia identifica actos o pasajes comunes. Solo las parejas documentadas en la misma actuación pueden cambiar de peso. Los casos en reserva se cuentan por separado.","The concordance identifies shared acts or passages. Only pairs recorded in the same activity can change weight. Unresolved cases count separately.")}</p>{Object.entries(catalog?.matches46||{}).filter(([,m])=>m[0].some(e=>sectionEntries.has(e))).map(([id,[entries,grade,es,eng]])=><p key={id} className="my-2 border-t pt-2"><strong>§§{entries.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</strong> · {en?eng:es}</p>)}</details><p className="my-3 font-bold">{t("Pares por acontecimiento","Pair–event records")} · {historyCount()} · {t("Solo coincidencias de alta confianza","High-confidence matches only")} · {historyCount("","strict")}</p><p>{total44(scoped44)} {t("pares por episodio","pair–episode records")} · {total44(scoped44.filter(g=>g[1].includes("+")))} {t("con varias afiliaciones","with multiple affiliations")} · {scoped44.reduce((n,g)=>n+g[4].length*g[1].split("+").length,0)} {t("al sumar las categorías","when summed across categories")}</p><div className="my-5 grid gap-3 sm:grid-cols-2">{Object.entries(layers).map(([k,v])=>{const sets=groups44.filter(([e,l])=>sectionEntries.has(e)&&l.split("+").includes(k));return <button key={k} className={btn} onClick={()=>{clearNet();setLayer(k);setProof("");setEventEntry("");setTab("affiliation")}}>{v} · {historyCount(k)} {t("pares por acontecimiento","pair–event records")} · {total44(sets)} {t("pares por episodio","pair–episode records")}</button>})}</div><h3 className="font-bold">{t("Evidencia de copresencia","Evidence of co-presence")} · {total44(scoped44)} {t("pares por episodio","pair–episode records")}</h3><div className="my-4 flex flex-wrap gap-2">{Object.keys(catalog?.evidence44||{}).map(k=><button key={k} className={btn} onClick={()=>{clearNet();setProof(k);setLayer("");setEventEntry("");setTab("affiliation")}}>{proofName(k)} · {total44(scoped44.filter(g=>g[3]===k))}</button>)}</div><h2 className={title}>{t("Relaciones directas por categoría","Direct ties by category")}</h2><p className="mt-3 text-sm text-on-surface-variant">{t("Recuento de relaciones directas entre referentes de la selección, incluidas lecturas contextuales y alegaciones, no de vínculos únicos ni de personas. Se conservan los términos sardos cuando su equivalencia moderna no es inequívoca; las uniones no implican necesariamente matrimonio.","Count of selected direct relationships between referents, including contextual readings and claims, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}</p><p className="my-3 text-sm">{t("Cada afirmación se cuenta una vez en su categoría principal. Selecciona una categoría para explorar su red.","Each assertion counts once in its main category. Select a category to explore its network.")}</p>
 {families.map(k=>{const n=sectionEdges.filter(e=>data.M[e[2]]===k).length;return <button type="button" disabled={!n} key={k} className="block w-full border-b py-3 text-left text-primary hover:bg-primary/5 disabled:opacity-60" onClick={()=>{clearNet();setNetworkFamily(k);setClaim("");setTab("network")}}><span className="flex items-baseline justify-between gap-4 text-sm"><span>{familyLabel(k)}</span><span className="shrink-0 tabular-nums">{n}</span></span><span className="mt-1 block h-3 bg-primary/10"><span className="block h-full bg-primary" style={{width:n/Math.max(1,sectionEdges.length)*100+"%"}}/></span></button>})}</>}
 </section><aside className={panel}><h2 className={title}>{t("Ficha prosopográfica","Prosopographic dossier")}</h2>{current?<><p className="mt-3 font-headline text-xl text-primary">{name(current[0])}</p>
 {current[2].split(",").filter(e=>readings54[e]).map(e=>{const note=readings54[e];return <details key={e} data-reading={e} className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">§{e} · {t("Lectura del pasaje","Reading of the passage")}</summary><p className="mt-2">{note[en?1:0]}</p><p className="mt-2">{t("Sardo","Sardinian")} · <i lang="sc">{note[2]}</i></p><p>{t("Traducción inglesa","English translation")} · <i lang="en">{note[3]}</i></p><p>{t("Comparar con","Compare with")} {note[4]}</p></details>})}
 {readings50[current[0]]&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{t("Forma del nombre","Name form")}</summary><p className="mt-2">{readings50[current[0]][en?3:2]}</p></details>}
 {identity&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{identity[2]==="alta"?t("Identificación bien sustentada","Well-supported identification"):identity[2]==="contextual"?t("Identificación probable por contexto","Probable identification from context"):t("Identificación abierta","Unresolved identification")}</summary><p className="mt-2">{identity[en?1:0]}</p>{identity[2]==="contextual"&&<p className="mt-2">{t("La red reúne estas menciones bajo una hipótesis de identidad. El criterio de ponderación distingue acontecimientos.","The network groups these mentions under a proposed identification. The weighting criterion distinguishes events.")}</p>}</details>}
 {catalog?.review47.map(key=>{
 const [ee,grade,es,eng]=catalog.matches46[key];
 if(!ee.some(e=>current[2].split(",").includes(e)))return null;
 return <details key={key} className="my-3 text-sm leading-relaxed"><summary className="cursor-pointer font-bold">{t("Entradas paralelas","Parallel entries")} · §§{ee.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</summary><p className="pt-2">{en?eng:es}</p></details>
 })}<details className="mb-3 text-xs"><summary>{t("Referencia para citar la ficha","Dossier citation reference")}</summary>Silki · {current[0]}</details>
 {categories.map(g=>{
  const facts=current[4].filter(f=>f[0]===g).sort((a,b)=>sortDoc(a[1],b[1]));
  const grouped=new Map<string,Fact[]>();
  for(const f of facts){const key=JSON.stringify([renderFact(f),data.X[f[5]]]);const list=grouped.get(key)||[];list.push(f);grouped.set(key,list)}
  return facts.length?<div className="my-4 text-sm" key={g}><h3 className="font-bold">{groupTitle(g)}</h3>
  {Array.from(grouped.values()).map(([f,...rest])=><div key={f[5]} data-fact={[f,...rest].map(x=>x[5]).join(" ")} className="py-1">
   <p>{renderFact(f)}{rest.length>0&&<span className="ml-1 text-xs">({1+rest.length} {t("registros","records")})</span>}</p>
   {data.X[f[5]]&&<details className="my-1 pl-2 border-l"><summary className="cursor-pointer text-primary">{t("Precisiones del pasaje","Passage details")}</summary>
    {Array.from(new Set(data.X[f[5]].map(v=>v[en?1:0]))).map(x=><p key={x}>{x}</p>)}</details>}
  </div>)}</div>:null})}
 {data.Z[selected]&&<details data-reserves className="my-4 rounded border border-outline-variant/50 p-3 text-sm">
 <summary className="cursor-pointer font-semibold">{t("Lecturas en reserva","Readings under review")} ({data.Z[selected].length})</summary>
 <p className="my-2">{t("Estas interpretaciones quedan fuera de los recuentos y las redes sociales.","These interpretations are excluded from counts and social networks.")}</p>
 {data.Z[selected].map(([e,a,b,k,reason,extra],i)=><div key={i} className="border-t py-2">§{e} · {name(a)} · {k[en?1:0]}{b?" · "+name(b):""}<p>{reason[en?1:0]}</p>{extra.map((x,j)=><p key={j}>{x[en?1:0]}</p>)}</div>)}</details>}

 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{t("Afiliación indirecta","Indirect affiliation")} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Vínculos directos entre expedientes","Direct ties between dossiers")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{domain(e[2])} · {relationLabel(e[2])} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("Sin vínculos directos entre expedientes en esta selección.","No direct ties between dossiers in this selection.")}</p>}</>:<p className="mt-3 text-sm">{t("Seleccione un resultado para consultar su ficha, red, genealogía o trayectoria.","Select a result to inspect its dossier, network, genealogy or trajectory.")}</p>}{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}</aside></div></>}</>}
</main>
}

// Public name readings only. Keep the earlier dossier identifiers searchable.
const readings50:Record<string,[string,string,string,string]> = {
  "SX-79.18": [
    "Gosantine de Laccon",
    "Gostantine de Laccon",
    "§81 · El sardo identifica al juez como Gosantine de Laccon. La traducción inglesa escribe Gostantine de Laccon.",
    "§81 · The Sardinian text names the judge Gosantine de Laccon. The English translation reads Gostantine de Laccon."
  ],
  "SX-150.7": [
    "Fotine Ocli ruiu",
    "Fotine Ocliruviu",
    "§150 · El sardo separa Ocli ruiu. La traducción inglesa reúne ambos elementos en Ocliruviu.",
    "§150 · The Sardinian text separates Ocli ruiu. The English translation joins the two elements as Ocliruviu."
  ],
  "SX-347.3": [
    "Prethiosa de Orrubu",
    "Prethiosa de Or]rubu",
    "§367 · El nombre de la reina queda dividido en el texto. La lectura completa se apoya en §347.",
    "§367 · The queen’s name is split in the text. Entry §347 supports the full reading."
  ]
};
