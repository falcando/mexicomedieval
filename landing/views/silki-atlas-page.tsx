"use client";
import {projection161,apply161} from "./edition161";
import delta161 from "./silki-161.json";
import {defaultWeight} from "./ponderacion";
import AtlasView from "./atlas-view";
import projection from "./silki.json";
import {engine,Guide,familiesRF,normaliseRF,type Projection} from "./ponderacion";
import kinds from "./silki-referents.json";
const publicKinds:Record<string,string>=kinds;
const legacy=projection as unknown as Projection;
const meta=projection161(legacy,delta161) as Projection;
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
type Data={grade57:Record<string,string>;labels57:Record<string,Pair55>;weight57:Record<string,string>;notes57:Record<string,Pair55>;review:Record<string,Pair55>;episodes:Record<string,string>; blocked:string[]; Q:Record<string,Pair55>; X:Record<string,Pair55[]>; T:Record<string,Pair55>; N:Record<string,Pair55>; Z:Record<string,[string,string,string,Pair55,Pair55,Pair55[]][]>;F:Record<string,[string,string]>;M:Record<string,string>;L:[string,string];V:Record<string,[string,string]>;U:Record<string,string[]>;P:P[];R:R[];D:D[];H:H[];version:string;scope:string};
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
const forwardDescent=new Set(["v61_f11076","v61_f11077","v61_f8704","v61_f10143","parentOf","parentOfGroup","silki23_P","progenitor de","motherOfGroup","silki24_o","Paternidad del grupo de hijos","grandfatherOf","relGrandfatherof"]);
const reverseDescent=(key:string)=>["hijo de","hija de","hijos de"].includes(key)||/^B43\.kin(1|4|15|16|17|18)$/.test(key);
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

function revise61(d:Data){
 const changes:string[][]=[["f7754","42","L42.306","SX-42.6","goods","Declara haber entregado conjuntamente a","Reports a joint grant to","El iudike anónimo declara una entrega conjunta a Therkis y Egithu. Su jurisdicción en Gallura se infiere del relato.","The unnamed iudike reports a joint grant to Therkis and Egithu. Jurisdiction in Gallura is inferred."],["f7763","42","L42.306","SX-42.7","goods","Declara haber entregado conjuntamente a","Reports a joint grant to","Egithu y su hermano Therkis son correceptores. No se especifica el reparto entre ambos. Véanse §§44 y 89.","Egithu and his brother Therkis receive the grant together. Their shares are unspecified. See §§44 and 89."],["f7834","348","SX-348.16","SX-348.1","spirit","Administra probablemente la penitencia a","Probably administers penance to","El prior Bernardu envía a Petru Pirillu. Se interpreta que este último administró la penitencia a Jorgia Pinna, aunque el relativo podría remitir al prior.","Prior Bernardu sends Petru Pirillu. The latter probably administered penance to Jorgia Pinna, although the relative pronoun could refer to the prior."],["f7944","72","SP-72.6","SP-72.10","conflict","Se lleva sin autorización a","Takes away without leave","Se prefiere a Istefane como agente. La remite a Iorgia y lu al varón castigado. La traducción inglesa difiere.","Istefane is read as the agent. La refers to Iorgia and lu to the man punished. The English translation differs."],["f8182","358","SX-356.11","SX-358.1","spirit","Administra la penitencia a","Administers penance to","Levarun engloba a Furatu e Isperate en un solo acto.","The plural levarun includes Furatu and Isperate in a single act."],["f8212","324","SX-2.1","SP-318.2","court","Litiga por la participación patrimonial procedente de","Litigates over a share derived from","Massimilla litiga con los hijos de Mariane de Castavar. Maria identifica el patrimonio en disputa. Su condición personal se desconoce.","Massimilla litigates with the sons of Mariane de Castavar. Maria identifies the property at issue. Her personal status is unknown."],["f8266","111","SX-111.2","SP-111.3","depend","Señor de","Lord of","Servu meu y servu tuo vinculan a Ianne Tarai con Petru. La participación alegada de Sanctu Migali se discute.","Servu meu and servu tuo link Ianne Tarai to Petru. Sanctu Migali’s alleged share is disputed."],["f8533","72","SP-64.1","SP-72.6","conflict","Azota a","Flogs","Petru jura los azotes y la expulsión. El iudike y el curatore confirman el aviso y la orden de azotar. El relato no dice que vieran el castigo.","Petru swears that he flogged and expelled Istefane. The iudike and curatore confirm the report and the order to flog him. The account does not say they saw it."],["f8704","107","G31.107","SP-107.4","kin","Progenitores de","Parents of","Parentes davunde nasket Comita designa a los progenitores de Comita. Su condición individual queda abierta.","Parentes davunde nasket Comita denotes Comita’s parents. Their individual status is undetermined."],["f8714","159","SP-159.7","SX-159.6","kin","Primo probable de","Probable cousin of","Su fratile remite probablemente a Mariane de Varda. El testigo Petru se distingue del padre homónimo del vendedor.","Su fratile probably refers to Mariane de Varda. The witness Petru is distinguished from the seller’s father of the same name."],["f8757","358","SX-358.10","SX-357.6","kin","Primo de","Cousin of","La proximidad sintáctica y la traducción favorecen a Petru de Regitanu como referente de su fratile.","Word order and the translation favour Petru de Regitanu as the referent of su fratile."],["f8788","65","SP-65.u1","SP-65.2","conflict","Vuelven a sustraer a","Take away again","Tras recuperar a Furata atada se relata una segunda sustracción. Bennerun sugiere la continuidad de los agentes.","A second taking follows the recovery of Furata in bonds. Bennerun suggests the same agents acted again."],["f8793","85","SX-85.18","SX-85.17","kin","Hermandad probable con","Probable sibling of","El antecedente preferente de su frate es el sacerdote Gosantine Carta. Dericcor de Gitil sigue siendo posible.","The preferred antecedent of su frate is the priest Gosantine Carta. Dericcor de Gitil remains possible."],["f9500","358","SX-356.12","SX-358.1","spirit","Administra la penitencia a","Administers penance to","Isperate y Furatu intervienen juntos. Se cuenta un acontecimiento.","Isperate and Furatu act together. One event is counted."],["f9757","98","SX-98.2","SP-98.4","goods","Entrega a Iusta para unirla con","Hands Iusta over for marriage to","Deitila expresa la entrega de Iusta Calfone. Se discute el permiso. No consta transmisión de propiedad al esposo ni pago.","Deitila records the handover of Iusta Calfone. Permission is disputed. Neither transfer of ownership to the husband nor payment is established."],["f10143","103","SP-103.u1","SP-103.5","kin","Padre de","Father of","El padre de Petru Corsu queda anónimo. Su posible dependencia se infiere y se distingue de la filiación expresa.","Petru Corsu’s father is unnamed. His possible dependency is inferred separately from explicit paternity."],["f11066","65","SP-65.u1","SP-65.2","conflict","Sustraen y llevan a Coraso a","Take away and bring to Coraso","Canbella atribuye la primera sustracción de Furata a los servos de paperos. El grupo actúa colectivamente. Se desconoce cuántos eran y si Furata consintió.","Canbella attributes the first taking of Furata to the servos de paperos. The group acts collectively. Its size and Furata’s consent are unknown."],["f11076","72","SP-72.10","SP-72.u2","kin","Madre de","Mother of","Se infiere la maternidad de Iorgia de la toma y de la adjudicación de la prole a la iglesia.","Iorgia’s maternity is inferred from the taking and the award of the offspring to the church."],["f11077","72","SP-72.6","SP-72.u2","kin","Padre de","Father of","Fiios d’Istefane Barbaru identifica expresamente al padre. La disputa concierne a la descendencia.","Fiios d’Istefane Barbaru expressly identifies the father. The dispute concerns the offspring."],["f11133","95","SP-95.u2","SP-95.u1","conflict","Se lleva a la coliverta","Takes away the coliverta","Su servu es el sujeto pospuesto. La pareja podría ser Migali Aketu y Maria de Canake de §§43 y 245. Las identidades se mantienen separadas.","Su servu is the postposed subject. The couple may be Migali Aketu and Maria de Canake of §§43 and 245. Their identities remain separate."],["f11140","98","SX-98.2","SP-98.4","depend","Señor de","Lord of","Juvanne Cane emplea su servu meu en su defensa.","Juvanne Cane uses su servu meu in his defence."],["sR61.5.21","72","SP-64.1","SX-72.8","union","Cónyuge de","Spouse of","Se lee sa donna mea donna Theodora como esposa de Petru Muthuru, siguiendo la traducción inglesa. Donna por sí solo no indica un cargo.","Sa donna mea donna Theodora is read as Petru Muthuru’s wife, following the English translation. Donna alone does not indicate an office."],["sR61.5.22","72","SP-64.1","SP-72.6","conflict","Captura a","Seizes","Lu tenni. Petru relata que sujetó a Istefane antes de azotarlo.","Lu tenni. Petru reports seizing Istefane before flogging him."],["sR61.5.23","72","SP-64.1","SP-72.6","conflict","Expulsa a","Expels","Se interpreta ’nde lu iettai como expulsión. El inglés propone persecución.","’Nde lu iettai is read as expulsion. The English translation suggests pursuit."],["sR61.5.24","72","SP-64.1","G61.72","court","Litiga con el colectivo de","Litigates with the group of","El litigio se cuenta con cada uno de los cuatro adversarios identificados. El grupo no añade una quinta contraparte.","The suit is counted against each of the four identified adversaries. The group does not add a fifth opponent."],["sR61.5.25","72","G61.72","SP-72.6","depend","Ejercen señorío sobre","Exercise lordship over","Sos donnos comprende probablemente a Gunnari, Gosantine de Roma, Comita de Carbia Manos-Mannas y Comita de Serra. Se desconocen sus cuotas.","Sos donnos probably comprises Gunnari, Gosantine de Roma, Comita de Carbia Manos-Mannas and Comita de Serra. Their shares are unknown."],["sR61.10.26","107","G61.107","SX-107.3","kin","Parentela anterior de","Earlier generation of kin of","Parentes vostros se distingue de los progenitores de Comita. La disposición patrimonial no equivale a la venta de los hermanos.","Parentes vostros is distinguished from Comita’s parents. Disposing of property does not imply selling the siblings."],["sR61.13.27","324","SX-2.1","O61.324","goods","Reclama participación","Claims a share in","La participación es el objeto de la reclamación. Los demandados son los hijos de Mariane de Castavar.","The share is the subject of the claim. The defendants are the sons of Mariane de Castavar."],["sR61.13.28","324","SP-318.2","O61.324","goods","Titular de origen de","Original holder of","En §318 se adjudican bienes de Maria en Cotronianu por un robo valorado en cuarenta sollos. Probablemente §324 alude a ese patrimonio.","In §318 Maria’s assets in Cotronianu are awarded for a theft valued at forty soldi. §324 probably refers to this property."]];
 const add=(id:string,e:string,es:string,en:string)=>{
   d.N[id]=[es,en];d.P.push([id,en,e,0,[]])
 }
 add("G61.72","72","Señores de Istefane Barbaru","Lords of Istefane Barbaru")
 add("G61.107","107","Parientes de la generación anterior de los litigantes","Litigants’ kin of the previous generation")
 add("O61.324","324","Participación patrimonial de Maria Flaca","Maria Flaca’s share of property")
 const people=new Map(d.P.map(p=>[p[0],p]))
 const revised=new Set(changes.map(c=>c[0]))
 d.R=d.R.filter(r=>!revised.has(r[0]))
 for(const p of d.P)p[4]=p[4].filter(f=>!revised.has(f[5]))
 for(const [id,e,x,y,dim,es,en,ns,ne] of changes){
   const key="v61_"+id
   d.V[key]=[es,en];d.M[key]=dim;d.notes57[id]=[ns,ne]
   delete d.grade57[id]
   d.R.push([id,e,key,x,y,"reading","+"])
   for(const [s,o] of [[x,y],[y,x]])people.get(s)![4].push(["R",e,key,o,"reading",id])
 }
 for(const p of d.P)p[3]=p[4].length
 const both:Pair55=["La misma mujer aparece como sa coliverta mea y s’ankilla de Sanctu Petru. Cambia la voz que designa el vínculo. Véanse §§66 y 111. La coincidencia no demuestra sinonimia jurídica general.","The same woman is called sa coliverta mea and s’ankilla de Sanctu Petru. The speaker changes. See §§66 and 111. Co-reference does not establish general legal synonymy."]
 for(const id of ["f4877","f4878","f5071","f5072"])d.X[id]=[...(d.X[id]||[]),both]
 d.X.f9981=[["Bernardu envía a Petru Pirillu, testigo y probable oficiante.","Bernardu sends Petru Pirillu, the witness and probable officiant."]]
 d.X.f8533=[["Lu tenni, lu fusticai, ’nde lu iettai. La corona pide el juramento del servu de clesia. Petru responde en primera persona, lo que sugiere que era ese servu.","Lu tenni, lu fusticai, ’nde lu iettai. The corona calls for the oath of the servu de clesia. Petru answers in the first person, suggesting that he was that servu."]]
 d.X.f8212=[["Parthone de Maria Flaca. Véase §318. La adquisición de bienes por Maria no determina si era libre o serva.","Parthone de Maria Flaca. See §318. Maria’s acquisition of property does not establish whether she was free or a serva."]]
 d.X.f8793=[["El §85 distingue cuotas y jornadas. Menciona dos días en Iusta de Vare y dos en su hijo Ianne.","§85 distinguishes shares from days. It specifies two days in Iusta de Vare and two in her son Ianne."]]
 if(d.R.length!==3028||d.R.filter(r=>legacy.rows[r[0]]).length!==2840)throw Error("Silki R61")
 const bonus="s6e184",key="share184",giver="SP-184.2",elene="SP-184.5"
 d.N["SP-184.u2"]=["Ankilla de la promesa · probablemente Elene Thinnogesa","Ankilla in the promise · probably Elene Thinnogesa"]
 d.V[key]=["promete una cuota equivalente a la de un hijo a","promises a share equivalent to that of a son to"]
 d.M[key]="goods"
 d.R.push([bonus,"184",key,giver,elene,"reading","+"])
 for(const [s,o] of [[giver,elene],[elene,giver]]){
   const p=people.get(s)!
   p[4].push(["R","184",key,o,"reading",bonus])
   p[3]=p[4].length
 }
 const expl:Pair55=["La ankilla beneficiaria de la promesa es probablemente Elene Thinnogesa, entregada por Gispina junto con cuatro libras de plata. La petición de libertad concierne a la hija de Gosantine. Se desconoce si Elene recibió la cuota.","The ankilla who stood to benefit from the promise was probably Elene Thinnogesa, handed over by Gispina with four pounds of silver. The request for freedom concerned Gosantine’s daughter. Whether Elene received the share is unknown."]
 d.notes57[bonus]=expl
 for(const id of [bonus,"f9834","f9833","f5167","f876"])d.X[id]=[...(d.X[id]||[]),expl]
 const paper="G7.25"
 add(paper,"25","Paperos de §25","Paperos in §25")
 people.set(paper,d.P[d.P.length-1])
 d.N["R-98.1"]=["Hermanos probables de Iusta Calfone","Probable siblings of Iusta Calfone"]
 const n25:Pair55=["Iuste es probablemente servu de paperos. Non fuit servu de Sanctu Petru niega su adscripción a Silki. Cf. §§37 y 38.","Iuste was probably a servu de paperos. Non fuit servu de Sanctu Petru denies that he belonged to Silki. See §§37 and 38."]
 const n405:Pair55=["Elene, hija de Susanna, permanece en común entre las dos casas. No se precisan cuotas.","Elene, Susanna’s daughter, remains jointly held by the two houses. The shares are unspecified."]
 const add7=(id:string,e:string,a:string,b:string,note:Pair55)=>{
  const k="r7"+id
  d.V[k]=[meta.override[id][0],meta.override[id][1]]
  d.M[k]=meta.rows[id][4]
  d.R.push([id,e,k,a,b,"reading","+"])
  for(const [s,o] of [[a,b],[b,a]]){
   const p=people.get(s)!
   p[4].push(["R",e,k,o,"reading",id])
   p[3]=p[4].length
  }
  d.notes57[id]=note
  d.X[id]=[note]
 }
 add7("s725","25","SX-25.4",paper,n25)
 add7("s7405a","405","SP-405.8","I405.114",n405)
 add7("s7405b","405","SP-405.8","I405.137",n405)
 d.V["negative25"]=["no es servu de","is not a servu of"]
 d.M["negative25"]="depend"
 for(const r of d.R)if(r[0]==="f8938")r[2]="negative25"
 for(const p of d.P)for(const f of p[4]){
  if(f[5]==="f8938")f[2]="negative25"
  if(f[5]==="f7642")f[3]="servu de paperos"
 }
 const annotate7=(id:string,note:Pair55)=>{
   if(d.review[id])d.review[id]=note
   d.notes57[id]=note
   d.X[id]=[note]
 }
 for(const id of ["f8938","f7642"])annotate7(id,n25)
 annotate7("f10117",["Frates suos se refiere probablemente a los hermanos de Iusta. El juramento niega que se les pidiera autorización. Cf. §§25 y 34.","Frates suos probably refers to Iusta’s siblings. The oath denies that they were asked for permission. See §§25 and 34."])
 for(const id of ["f10885","f10886","f10887"])annotate7(id,["§388 anula la permuta. La mención de la esposa y las dos hijas de Gosantine Zinga conserva valor genealógico.","§388 annuls the exchange. The reference to Gosantine Zinga’s wife and two daughters retains its genealogical value."])
 annotate7("f7762",["La sintaxis de ki li deviat sa domo y la tenencia de la prenda apuntan a Gosantine como acreedor. La traducción inglesa invierte la dirección.","Ki li deviat sa domo and possession of the pledge suggest that Gosantine was the creditor. The English translation reverses this direction."])
 add7("s7421","421","SX-421.2","I421.691",["Los testigos juran sobre la disposición para después de la muerte de Justa. El prior vence. No se fecha la entrega material.","Witnesses swear to Justa’s grant taking effect after her death. The prior wins. The date of physical delivery is unknown."])
 add7("s7424","424","SX-387.1","LOC24.424.Parte_de_Comita_y_Susanna",["La gratificación corresponde a Tetti. Para Urcone, compárense §§425 y 443.","This return gift concerns Tetti. For Urcone compare §§425 and 443."])
 for(const id of ["f8892","f8893","f10984"])annotate7(id,["Thia nostra, nuestra tía, precisa aquí el sentido de nepotes y nectas.","Thia nostra, our aunt, clarifies the meaning of nepotes and nectas here."])
 annotate7("f10034",["Alegación inicial. Véase la decisión favorable en esta misma entrada.","Initial claim. See the favourable ruling in this entry."])
 const equiv397:Record<string,string>={"LOC23.397.E":"SX-387.1","LOC23.397.X":"SX-396.2","L397.329":"SX-396.2"}
 const note397:Pair55=["Parthivimus insara enlaza el acuerdo con §396. Probablemente Tedora recibe a Victoria y Susanna, e Istefane de Guthule a Iuvanne y al segundo varón. Comparten al quinto descendiente, sin indicación de sexo ni de cuotas.","Parthivimus insara links this agreement to §396. Tedora probably receives Victoria and Susanna, and Istefane of Guthule receives Iuvanne and the second boy. They share the fifth child. Neither sex nor shares are specified."]
 d.N["SP-397.u3"]=["Quinto descendiente de Ithoccor Varitho","Fifth child of Ithoccor Varitho"]
 d.N["SP-397.u2"]=["Segundo varón de Ithoccor Varitho","Second son of Ithoccor Varitho"]
 d.N["SP-397.u1"]=["Ankilla del prior de Guthule","Ankilla of the prior of Guthule"]
 for(const r of d.R)if(r[1]==="397"){
   r[3]=equiv397[r[3]]||r[3];r[4]=equiv397[r[4]]||r[4]
   annotate7(r[0],note397)
 }
 for(const p of d.P){
   if(p[0].startsWith("SP-397.u"))p[1]=d.N[p[0]][1]
   for(const f of p[4])if(f[1]==="397"){
     if(f[0]==="R")f[3]=equiv397[f[3]]||f[3]
     if(f[0]==="A")annotate7(f[5],note397)
   }
 }
 for(const [alias,id] of Object.entries(equiv397)){
   const target=people.get(id)!,local=people.get(alias)!
   target[4].push(...local[4])
   target[3]=target[4].length
   target[2]=Array.from(new Set([...target[2].split(","),"397"])).sort((a,b)=>Number(a)-Number(b)).join(",")
 }
 d.P=d.P.filter(p=>!equiv397[p[0]])
 const sanctu109=people.get("I109.165")!
 const local109="LOC24.109.Petru_sin_desambiguar"
 for(const r of d.R)if(r[0]==="f9778")r[4]=sanctu109[0]
 for(const f of people.get("SP-109.5")![4])if(f[5]==="f9778")f[3]=sanctu109[0]
 sanctu109[4].push(...people.get(local109)![4]);sanctu109[3]=sanctu109[4].length
 d.P=d.P.filter(p=>p[0]!==local109)
 d.N[sanctu109[0]]=["Sanctu Petru de Silki","Sanctu Petru de Silki"]
 annotate7("f9778",["In Balsamu aveat Petru iii pedes. Petru se identifica probablemente con Sanctu Petru por el contexto y el paralelo de §110. Las otras dos iglesias comparten un solo cuarto.","In Balsamu aveat Petru iii pedes. The context and §110 suggest that Petru refers to Sanctu Petru. The two other churches share one quarter."])
 annotate7("f8351",["Latus dessu fiiu Istefane se interpreta como la mitad del hijo de Inbenia, Istefane. El nombre está en aposición, como en §§20, 184, 199, 315 y 347.","Latus dessu fiiu Istefane is read as a half-share in Inbenia’s son Istefane. The name stands in apposition, as in §§20, 184, 199, 315 and 347."])
 annotate7("f9393",["Kertait mecu identifica al adversario. El obispo recibe a los cinco descendientes de Suvia.","Kertait mecu identifies the opposing party. The bishop receives all five children of Suvia."])
 annotate7("f9292",["Turiu adelanta media libra. La obligación de Frevari no acredita un segundo pago en plata.","Turiu advances half a pound. Frevari’s obligation does not establish a second payment in silver."])
 annotate7("f8875",["La libertad de Iorgia figura como alegato. La dispensa del juramento precede a la victoria sobre la condición de los hijos.","Iorgia’s freedom is asserted in a plea. The oath is waived before the victory concerning the children’s status."])
 add7("s942","42","SX-42.6","SX-42.1",["Mi los torrait indica restitución tras el primer litigio. Antes se había negado la entrega. La segunda devolución incluye a la prole.","Mi los torrait records restitution following the first dispute. An initial request had been refused. The second return includes the children."])
 const child42:Pair55=["§42 da tres nombres tras duos fiios. §44 confirma a Petru e Iusta como hijos de Muscu. Por las dos parejas de §89 se propone que Ianne sea hijo de Lukia y Simione. Cabe también un error de copia.","§42 lists three names after duos fiios. §44 confirms Petru and Iusta as Muscu’s children. The two couples in §89 suggest that Ianne was the child of Lukia and Simione. A copying error is also possible."]
 d.N["SP-42.22"]=["Ianne · filiación probable","Ianne · probable parentage"]
 annotate7("f4023",child42)
 add7("s10420","42","SP-42.3","SP-42.22",child42)
 add7("s10421","42","SP-42.16","SP-42.22",child42)
 const varda10:Pair55=["Identificación probable de los tres hermanos de Varda por §§102, 158, 159, 189, 254, 259 y 279. Frate suo de parthone (§159) expresa coparticipación patrimonial. La germanidad se documenta por separado.","The three de Varda siblings are probably the same people in §§102, 158, 159, 189, 254, 259 and 279. Frate suo de parthone (§159) denotes a share in property. Sibling ties are independently attested."]
 const bio10:Pair55=["La abadesa Massimilla se identifica en §§8 y 202. Se reconstruye una sola compra en §§9, 10 y 202 por la concordancia de vendedores, precio y testigos. §202 incluye la parte de su hermano Mariane.","Abbess Massimilla names herself in §§8 and 202. The sellers, price and witnesses point to one purchase in §§9, 10 and 202. §202 includes the share of their brother Mariane."]
 const aliases10:Record<string,string>={"V9":"SX-2.1","V10":"SX-2.1","Ath202":"Ath9","G31.202.p":"G29.9"}
 for(const [id,name,mentions] of [["SX-158.3","Gosantine","102.12 189.6 254.3 279.5"],["SX-158.4","Mariane","102.13 159.6 189.8 259.3 279.4"],["SX-159.5","Ithoccor","189.7 254.2 259.4 279.6"]]){
  d.N[id]=[name+" de Varda",name+" de Varda"]
  people.get(id)![1]=name+" de Varda"
  for(const u of mentions.split(" "))aliases10["SX-"+u]=id
 }
 for(const r of d.R){
  r[3]=aliases10[r[3]]||r[3];r[4]=aliases10[r[4]]||r[4]
  if([r[3],r[4]].some(i=>["SX-158.3","SX-158.4","SX-159.5"].includes(i))&&r[0]!=="f8714")annotate7(r[0],varda10)
  if(["f9742","f9743","f8700","f8720","f8298","f8299","f9016","f9183","f9184"].includes(r[0]))annotate7(r[0],bio10)
 }
 for(const p of d.P)for(const f of p[4])if(f[0]==="R")f[3]=aliases10[f[3]]||f[3]
 for(const [old,id] of Object.entries(aliases10)){
  const dest=people.get(id)!,local=people.get(old)!
  dest[4].push(...local[4]);dest[3]=dest[4].length
  dest[2]=Array.from(new Set([...dest[2].split(","),...local[2].split(",")])).sort((a,b)=>Number(a)-Number(b)).join(",")
 }
 d.P=d.P.filter(p=>!aliases10[p[0]])

}
export default function SilkiAtlasPage(){
 const {locale}=useTranslations();const en=locale==="en";const t=(es:string,eng:string)=>en?eng:es;
 const weights=useMemo(()=>engine(meta,en),[en]);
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
  Promise.all(files.map(k=>load("r57/"+k+".json"))).then(([core,u,R,X,N,Q,Z,T,...parts])=>{
   if(!active)return;
   const d:Data={...core,R,X,N,Q,Z,T,P:parts.flat()};
   if(d.version!=="R57"||d.D.length!==445||Object.keys(d.review).length!==22||d.blocked.length!==191||d.R.length!==3020||d.P.length!==3988)throw Error("Silki");
   const readings60:Record<string,Pair55>={"f8522": ["Restituye la prole de las colivertas", "Returns the offspring of the colivertas"], "f9757": ["Entrega de Iusta atribuida a Cane", "Handover of Iusta attributed to Cane"], "f8863": ["Nieto de (nepote, avu tuo)", "Grandson of (nepote, avu tuo)"], "f9185": ["Entrega tierras a", "Conveys land to"], "f9186": ["Entrega tierras a", "Conveys land to"], "f9183": ["Pago conjunto que incluye a", "Joint payment including"], "f9184": ["Pago conjunto que incluye a", "Joint payment including"], "f9865": ["Prestación conjunta que incluye a", "Joint performance including"], "f9866": ["Prestación conjunta que incluye a", "Joint performance including"], "f8212": ["Litiga por la parte de", "Litigates over the share of"], "f7759": ["Restituye la prole a la parte de", "Returns the offspring to the side of"], "f11034": ["Compra a según §443", "Buys from according to §443"]};
   for(const row of d.R){const key=row[0];if(readings60[key]){row[2]="r60"+key;d.V[row[2]]=readings60[key]}}
   revise61(d);d.F=familiesRF;normaliseRF(d.M,d.R,meta);d.V["silki23_Z"]=["Recibe un latus de","Receives a half-share in"];d.version="R61";d.blocked=d.R.filter(r=>!meta.rows[r[0]]).map(r=>r[0]);
   apply161(d,u,meta,delta161,"silki");const attested19:Record<string,string>={"SX-102.12":"SX-158.3","SX-189.6":"SX-158.3","SX-254.3":"SX-158.3","SX-279.5":"SX-158.3","SX-102.13":"SX-158.4","SX-159.6":"SX-158.4","SX-189.8":"SX-158.4","SX-259.3":"SX-158.4","SX-279.4":"SX-158.4","SX-189.7":"SX-159.5","SX-254.2":"SX-159.5","SX-259.4":"SX-159.5","SX-279.6":"SX-159.5"}
   for(const g of u.groups)g[2]=g[2].map((id:string)=>attested19[id]||id)
   for(const e of Object.keys(u.documentary))u.documentary[e]=Array.from(new Set(u.documentary[e].map((id:string)=>attested19[id]||id)))
   setData(d);setGroups44(u.groups);setCatalog(u);
  }).catch(e=>{if(active)setErr(String(e))});
  return ()=>{active=false};
 },[]);
 const people=useMemo(()=>data?.P||[],[data]);const edges=useMemo(()=>{const excluded=new Set([...(data?.blocked||[]),...(meta.hidden||[])]);return (data?.R||[]).filter(r=>!excluded.has(r[0]))},[data]);
 const edgeIndex=useMemo(()=>new Map(data?.R.map(r=>[r[0],r])),[data]);const docs=useMemo(()=>[...(data?.D||[])].sort((a,b)=>sortDoc(a[0],b[0])),[data]);
 const families=Object.keys(data?.F||{});
 const familyLabel=(key:string)=>key==="affiliation"?t("Relaciones indirectas por afiliación","Indirect ties through affiliation"):data?.F[key]?.[en?1:0]||"";
 
 const byId=useMemo(()=>new Map(people.map(p=>[p[0],p])),[people]);const byDoc=useMemo(()=>new Map(docs.map(d=>[d[0],d])),[docs]);const byTime=useMemo(()=>new Map((data?.H||[]).map(h=>[h[0],h])),[data]);
 const roleLabel=(x:string)=>data?.V[x]?.[en?1:0]||relationLabel(x);
 const categories=["A","R"];
 const options=(g:string)=>Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]===g).map(f=>f[2])))).sort((a,b)=>roleLabel(a).localeCompare(roleLabel(b),en?"en":"es"));
 const [term,setTerm]=useState("");
 
 const terms=Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]==="A"&&f[2]===role).map(f=>f[3])))).sort();
 const sectionEntries=useMemo(()=>new Set(docs.filter(d=>(!section||d[2]===section)&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))).map(d=>d[0])),[data,docs,section,unitFilter]);
 const [directWeight,setDirectWeight]=useState(String(defaultWeight)); const sectionEdges=useMemo(()=>edges.filter(e=>sectionEntries.has(e[1])),[edges,sectionEntries]);
 const [evidenceGrade,setGrade]=useState(""),[effect,setEffect]=useState("");
 const name=(id:string)=>{
 if(data?.N[id])return data.N[id][en?1:0];
 if(id==="SK313-x2")return t("Hijo de Dorgotori de Campu","Son of Dorgotori de Campu");
 if(id==="SK313-x1")return t("Hijos de Comita de Campu","Children of Comita de Campu");
 if(id==="V243"||id==="V313")return t("Voz del acto","Narrative voice")+" · §"+id.slice(1);
 const en49:Record<string,string>={"SP-205.u1": "Claimants to freedom", "SP-205.u2": "Parents of the claimants", "R-243.1": "Frates · proof of freedom", "R-220.1": "Possible challenger · frate", "R-317.1": "Frates · foundation", "R-429.1": "Parties to the division"};if(en&&en49[id])return en49[id];if(en&&id==="SP-205.u1")return "Claimants to freedom";
 if(en&&id==="SP-205.u2")return "Parents of the claimants";
 if(id==="R-262.1")return t("Hermanos en la donación anterior","Brothers in the earlier gift");const s=byId.get(id)?.[1]||id;return en?s.replace(/^Hijo anónimo de /,"Unnamed son of ").replace(/^Plevanu de Thathari sin nombre$/,"Unnamed plevanu of Thathari").replace(/^Reclamantes de /,"Claimants from ").replace("Liios y Vosove","Liios and Vosove").replace(/^Primera persona del acto$/,"First-person speaker").replace(/^Yernos de /,"Sons-in-law of ").replace(/^Yerno de /,"Son-in-law of ").replace(/^Hijos de /,"Children of ").replace(/^Hija de /,"Daughter of ").replace(/^Interlocutor$/,"Addressee").replace(/^Voz del acto/,"Documentary voice").replace(/^Madre de /,"Mother of ").replace(/^Mujer que huye con /,"Woman fleeing with ").replace(/^Iglesia sin nombre$/,"Unnamed church").replace(/^Grupo d’Athen$/,"D’Athen group"):s.replace(/^Mother of /,"Madre de ").replace(/^Father of /,"Padre de ").replace(/^Children of /,"Descendencia de ").replace(/^Sons of /,"Hijos de ").replace(/^Daughters of /,"Hijas de ").replace(/^Brother of /,"Hermano de ").replace(/^Sister of /,"Hermana de ").replace(/^Wife of /,"Esposa de ").replace(/^Husband of /,"Esposo de ")};
 const [status,setStatus]=useState(""),[referent,setReferent]=useState("");
 const filtered=people.filter(p=>(!referent||publicKinds[p[0]]===referent)&&(!q||norm(name(p[0])+" "+(readings50[p[0]]?.[1]||"")+" "+p[1]+" "+p[0]+" "+p[4].map(f=>f[5]).join(" ")+" "+(catalog?.notes48[p[0]]?.[3].join(" ")||"")).includes(norm(q)))&&
   ((kind||status)?p[4].some(([g,e,k,v,md,id])=>(!status||md===status)&&(via!=="indirect"||!personProof||groups44[Number(id.slice(6))]?.[3]===personProof)&&(!kind||g===kind)&&sectionEntries.has(e)&&(!entry||entry===e)&&(!via||(via==="indirect")===k.startsWith("i:"))&&(!family||(meta.rows[id]?.[4]||data?.M[k])===family)&&(!role||role===k||(role.startsWith("i:")&&k.startsWith("i:")&&k.slice(2).split("+").includes(role.slice(2))))&&(!term||term===v)):p[2].split(",").some(e=>sectionEntries.has(e)&&(!entry||entry===e))))
   .sort((a,b)=>a[1].localeCompare(b[1]));
 const current=byId.get(selected);const identity=current&&catalog?.notes48[current[0]];const currentEdges=edges.filter(e=>e[3]===selected||e[4]===selected);
 const timeLabel=(h:H|undefined)=>h&&temporalGroup(h)!=="unknown"?(en?h[1]:temporalDictionary[h[1]]?.[1]??t("Clasificación pendiente","Classification pending")):t("Sin datación resoluble","No resolvable date");
 const sectionRow=(id:string)=>manuscriptSections.find(s=>s[0]===byDoc.get(id)?.[2]);
 const sectionLabel=(id:string)=>sectionRow(id)?.[en?2:1]??t("Sección no identificada","Unidentified section");
 const contextLabel=(id:string)=>{const extra:Record<string,[string,string]>={"346":["La fecha que cierra la página corresponde a 347, no al acto de 346.","The date closing the page belongs to 347, not the act in 346."],"387":["Registro de Tedora: instrumento anulado. No trasladar la fecha de 392.","Tedora’s record: cancelled instrument. Do not transfer the date of 392."],"412":["Continuación desplazada de 19 en f. 115v; su entorno no proporciona fecha.","Displaced continuation of 19 at f. 115v; its surroundings supply no date."],"439":["Registro de Agnesa: distinguir Nascar y Silki como beneficiarios.","Agnesa’s record: distinguish Nascar and Silki as beneficiaries."],"442":["Registro retrospectivo de Tedora; la posición posterior a Agnesa no demuestra sucesión.","Tedora’s retrospective record; position after Agnesa does not establish succession."]};const units=(data?.U[id]||[]).map(k=>manuscriptUnits.find(u=>u.id===k)!).filter(Boolean);return [extra[id]?.[en?1:0],...new Set(units.map(u=>unitContext(u,en)))].filter(Boolean).join(" · ");};
 const chronLabel=(id:string)=>[...new Set([timeLabel(byTime.get(id)),silkiHighlights[id]?.[en?1:0]].filter(Boolean))].join(" · ");
 const materialLabel=(id:string)=>(data?.U[id]||[]).map(k=>manuscriptUnits.find(u=>u.id===k)!).filter(Boolean).map(u=>unitLabel(u,en)).join(" / ");
 const timeDocs=docs.filter(d=>sectionEntries.has(d[0])&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))&&(!timeOnlySelected||!!current?.[2].split(",").includes(d[0])));
 const timeResults=timeDocs.filter(d=>{const h=byTime.get(d[0]);return (!timeGroup||temporalGroup(h)===timeGroup)&&(!timeQuery||(/^§\s*\d+(?:bis)?$/i.test(timeQuery.trim())?d[0].toLowerCase()===timeQuery.trim().toLowerCase().replace(/^§\s*/,""):norm([d[0],d[1],sectionLabel(d[0]),chronLabel(d[0]),materialLabel(d[0]),contextLabel(d[0]),h?.[2]??""].join(" ")).includes(norm(timeQuery).trim().replace(/^§\s*/,""))))});
 const activeTimeDoc=byDoc.get(timeEntry);
 const browseTimeEntry=(id:string)=>{setUnitFilter("");reset();setSection(byDoc.get(id)?.[2]??"");setEntry(id);setTab("people");setClaim("");};
 const chooseSection=(s:string)=>{setNetEntry("");setUnitFilter("");setSection(s);setNetworkFamily("");setPage(0);setEntry("");setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("");setTimeOnlySelected(false);setClaim("");};





 const componentCount=useMemo(()=>{const adj=new Map<string,string[]>();for(const rawEdge of edges){const e=rawEdge.map((x,i)=>i===3||i===4?weights.node(x):x);adj.set(e[3],[...(adj.get(e[3])||[]),e[4]]);adj.set(e[4],[...(adj.get(e[4])||[]),e[3]])}let n=0;const seen=new Set<string>();for(const key of adj.keys()){if(seen.has(key))continue;n++;const stack=[key];seen.add(key);while(stack.length){for(const v of adj.get(stack.pop()!)||[]){if(!seen.has(v)){seen.add(v);stack.push(v)}}}}return n},[edges]);
 const choose=(id:string)=>{setSelected(id);setClaim("");};const reset=()=>{setStatus("");setReferent("");setQ("");setTerm("");setRole("");setEntry("");setKind("");setVia("");setPersonProof("");setFamily("");setPage(0);};
 const edgeFamily=(e:R)=>[familyLabel(meta.rows[e[0]]?.[4]||data?.M[e[2]]||""),meta.labels[meta.sub[e[0]]]?.[en?1:0]].filter(Boolean).join(" · ");
 const edgeVerb=(e:R)=>meta.override[e[0]]?.[en?1:0]||relationLabel(e[2]);
 const relationText=(e:R)=>edgeFamily(e)+" · "+name(e[3])+" · "+edgeVerb(e)+" · "+name(e[4]);
 const cls="max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5";
 const assessment=(id:string)=>{
 const lang=en?1:0;
 return [meta.rows[id]?"":data?.labels57[data.grade57[id]]?.[lang],data?.review[id]?.[lang]||data?.notes57[id]?.[lang]||(id==="f7761"?t("La revocación se explica en §388.","Revocation is explained in §388."):"")].filter(Boolean).join(" · ");
 };
 const renderFact=([g,e,k,v,m,id]:Fact)=>{
  const [num,place,horizon,part]=v.split("|");
  const ref="§"+e+" · "+t("Episodio ","Episode ")+num+(e==="196"?t(" · continuación en §198, f. 52r"," · continued in §198, f. 52r"):"");
  const note=(edgeIndex.has(id)&&meta.rows[id]?" · "+weights.detail(edgeIndex.get(id)!):"")+(assessment(id)?" · "+assessment(id):qualifier(m)?" ("+qualifier(m)+")":"")+((data?.blocked.includes(id)||meta.hidden.includes(id))?t(" · Solo en ficha, fuera de la red directa"," · dossier only, excluded from the direct network"):"");
  if(k.startsWith("i:")){
   const others=linked(id,selected).map(name);
   return ref+" · "+familyLabel("affiliation")+" · "+roleLabel(k)+" · "+proofName(groups44[Number(id.slice(6))][3])+" · "+others.join(", ")+reconciliation(catalog!.groupRefs[Number(id.slice(6))]);
  }
  if(k.startsWith("a:")){
   const scope=(part==="Ardar"||part==="Kitarone")?" · "+part:part?(part==="siblings"?t(" · cuota de Comita y Bera"," · share of Comita and Bera"):t(" · cuota de Dorgotori"," · Dorgotori’s share")):"";
   return ref+scope+" · "+roleLabel(k)+(place?" · "+place:"")+(horizon?t(" · marco temporal "," · time frame ")+horizon:"")+note;
  }
  const edge=g==="R"?edgeIndex.get(id):undefined;
  return (data?.episodes[id]?"§"+e+" · "+t("Episodio ","Episode ")+data.episodes[id]:"§"+e)+" · "+(edge?((data?.blocked.includes(id)||meta.hidden.includes(id))?t("Contexto · ","Context · "):t("Directa · ","Direct · "))+relationText(edge):roleLabel(k)+(v?" · "+(data?.T[v]?.[en?1:0]||v):""))+note;
 };
 const source=(id:string)=>{const d=byDoc.get(id);return d?d[0]+" · "+d[1]:id};
 const proofFilter=(value:string,change:(v:string)=>void)=><label className="text-sm">{t("Evidencia de copresencia","Evidence of co-presence")}<select className={cls+" mt-1 w-full"} value={value} onChange={e=>change(e.target.value)}><option value="">{t("Todas","All")}</option>{Object.keys(catalog?.evidence44||{}).map(k=><option key={k} value={k}>{proofName(k)}</option>)}</select></label>;
 const modes=[["network",t("Relaciones directas","Direct ties")],["affiliation",t("Relaciones indirectas por afiliación","Indirect ties through affiliation")],["genealogy",t("Genealogías","Genealogies")],["occurrence",t("Coocurrencia documental","Documentary co-occurrence")]];
 const activeNetwork=modes.some(([id])=>id===tab),gene=tab==="genealogy",aff=tab==="affiliation",occ=tab==="occurrence";
 const focusId=aff||occ?selected:weights.node(selected);
 const [weightMode,setWeightMode]=useState("history");
 const [lastMode,remember]=useState("network"),[netEntry,setNetEntry]=useState(""),[period,setPeriod]=useState(""),[dating,setDating]=useState(""),[branch,setBranch]=useState(""),[freq,setFreq]=useState(1),[showIncidence,setIncidence]=useState(false),[docProjection,setDocProjection]=useState(false),[query,search]=useState("");
 const projection=aff?!showIncidence:docProjection;
 useEffect(()=>{if(activeNetwork&&!occ)remember(tab)},[activeNetwork,tab,occ]);
 const [strictMode,setStrictMode]=useState(false);
 const clearNet=()=>{setStrictMode(false);setDirectWeight(defaultWeight);setGrade("");setEffect("");setWeightMode("history");setNetEntry("");setPeriod("");setDating("");setBranch("");setFreq(1);setProof("");setLayer("");setNetworkFamily("");setClaim("");search("");setScale(1);setDepth(1)};
 const phases=[["fragment",t("San Pedro · antepuesto, primera mitad del XIII","St Peter · prefixed, first half of 13th c.")],["CSP1",t("San Pedro · renovación iniciada en 1147–54 y continuaciones","St Peter · renewal begun in 1147–54 and additions")],["CSM","Sancta Maria de Cotronianu · c. 1147–54"],["CSQ","Sanctu Imbiricu de Sauren · 1154–70"],["CSP2",t("San Pedro · nuevo registro desde 1180","St Peter · new register from 1180")]];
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
 const kinshipStep=(k:string)=>{
   if(["v61_f11076","v61_f11077","v61_f8704","v61_f10143","parentOf","parentOfGroup","silki23_P","progenitor de","motherOfGroup","silki24_o","Paternidad del grupo de hijos"].includes(k))return 1;
   else if(reverseDescent(k))return -1;
   else if(["grandfatherOf","relGrandfatherof"].includes(k))return 2;
   else if(["v61_f8714","v61_f8757","v61_f8793","relFratile","hermano de","hermanos de","siblingOf","siblingGroup","silki24_K","B43.kin12","B43.kin13","B43.kin14"].includes(k))return 0;
   else if(["relAuntof","uncleOf"].includes(k))return 1;
 };
 const collateral=(r:LinkRow)=>!r.step||["relAuntof","uncleOf"].includes(r.edge?.[2]||"");
 const describe=(r:LinkRow)=>r.edge?relationText(r.edge)+" · "+weights.detail(r.edge)+(data?.episodes[r.edge[0]]?" · "+t("Episodio ","Episode ")+data.episodes[r.edge[0]]:"")+" · "+(assessment(r.edge[0])||qualifier(r.edge[5])):aff?name(r.a)+" / "+name(r.b)+" · "+layerLabel(r.kind!)+" · "+proofName(r.proof!)+" · "+r.hub+reconciliation(r.ref!):name(r.a)+" / "+name(r.b);
 const scoped44=groups44.filter(([e,,, ,pairs])=>pairs.length>0&&sectionEntries.has(e));
 const links36=scoped44.filter(([e,l,,v])=>matchesEntry(e)&&(!layer||l.split("+").includes(layer))&&(!proof||v===proof)).sort((a,b)=>sortDoc(a[0],b[0])||Number(a[5])-Number(b[5]));
 const total44=(xs:Update44["groups"])=>xs.reduce((n,g)=>n+g[4].length,0);
 const docList=docs.filter(([e])=>matchesEntry(e)&&(catalog?.documentary[e]?.length||0)>1);
 const shownDoc=docList.find(([e])=>e===doc44)?.[0]||docList[0]?.[0]||"";
 const docMembers=catalog?.documentary[shownDoc]||[];
 const open44=(a:string)=>{reset();choose(a);setTab("people")};
 const entries36=Array.from(new Set(links36.map(x=>x[0])));
 const chosen36=entries36.includes(eventEntry)?eventEntry:entries36[0];
 const historyCount=(layerCode="",mode="history")=>{
  const unique=new Set<string>();
  groups44.forEach(([e,c,ids,,ps],i)=>{
   if(!sectionEntries.has(e)||(layerCode&&!c.split("+").includes(layerCode)))return;
   const h=historical(catalog!.groupRefs[i],mode);
   for(const [a,b] of ps)unique.add(h+"|"+pairKey(ids[a],ids[b]));
  });
  return unique.size;
 };





 const directCategories=families.filter(k=>edges.some(e=>meta.rows[e[0]]?.[4]===k)).map(k=>[k,familyLabel(k)]);
 const affiliationTypes=Object.entries(layers);
 const matches=filtered.slice(page*30,page*30+30);
 const documentGroup=section;
 const directTotal=edges.length;
 const searchAlias=(a:string)=>readings50[a]?.[1]||"";
 const descendantsOf=(edge:R)=>forwardDescent.has(edge[2])?[weights.node(edge[4])]:reverseDescent(edge[2])?[weights.node(edge[3])]:[];
 const registerTitle=t("Registro y fase de escritura","Register and writing phase"),registerValue=period,changeRegister=(v:string)=>{setPeriod(v);setNetEntry("")};
const typesB:Data["V"]={"person": ["Persona", "Person"], "group": ["Colectivo", "Group"], "institution": ["Institución", "Institution"], "voice": ["Voz documental", "Documentary voice"], "open": ["Referente sin clasificar", "Unclassified referent"]};
 const searchHint="Maria, Susanna, Mabrikellu",referentOptions=Object.entries(typesB).map(([k,v])=>[k,v[en?1:0]]);
 const modalityOptions=useMemo(()=>Array.from(new Set(people.flatMap(p=>p[4].map(f=>f[4])))).filter(k=>k&&k!=="derived").map(k=>[k,qualifier(k)||k]).sort((a,b)=>a[1].localeCompare(b[1],en?"en":"es")),[people,en]);
 const example=[t("Turciu y Arrigu en los §§314bis y 383","Turciu and Arrigu in §§314bis and 383"),t("Las dos entradas transmiten versiones paralelas. Las diez afirmaciones se agrupan en un grupo documental, cinco vínculos, dos acontecimientos y dos dimensiones.","The two entries transmit parallel accounts. Ten assertions yield one documentary group, five ties, two events and two dimensions."),"SX-314bis.1"];

 const corpusName="Silki",showTime=null;
 return <AtlasView model={{edges,cases:['12', '29', '195', '314bis', '383'],multipleCount:total44(scoped44.filter(g=>g[1].includes("+"))),section,scoped44,layers,historyCount,families,familyLabel,byId,activeNetwork,occ,catalog,matchesEntry,freq,pairKey,aff,groups44,layer,proof,sectionEdges,weights,directWeight,evidenceGrade,effect,gene,networkFamily,meta,kinshipStep,tab,scope,netEntry,data,strictMode,branch,collateral,query,norm,name,searchAlias,en,focusId,depth,projection,historical,weightMode,t,search,choose,cls,setClaim,err,people,docs,directTotal,componentCount,panel,setTab,lastMode,setTimeOnlySelected,setTimeGroup,setTimeQuery,setTimeEntry,setTimePage,btn,documentGroup,chooseSection,manuscriptSections,sectionEntries,unitFilter,unitLabel,manuscriptUnits,title,modes,setScale,setDirectWeight,setGrade,setEffect,setNetworkFamily,directCategories,setLayer,affiliationTypes,setBranch,setFreq,proofFilter,setProof,setWeightMode,setIncidence,setDocProjection,setNetEntry,source,setDepth,registerTitle,registerValue,changeRegister,phases,dating,setDating,temporalGroups,setStrictMode,example,clearNet,reset,selected,scale,descendantsOf,claim,describe,materialLabel,chronLabel,shownDoc,setDoc44,docList,docMembers,open44,total44,links36,entries36,chosen36,setEventEntry,layerLabel,reconciliation,proofName,q,setQ,setPage,searchHint,kind,setKind,setStatus,setVia,setPersonProof,setFamily,setTerm,setRole,categories,groupTitle,entry,setEntry,via,family,role,options,roleLabel,personProof,terms,term,referent,setReferent,referentOptions,status,modalityOptions,filtered,matches,page,setUnitFilter,sectionLabel,current,corpusName,sortDoc,renderFact,showTime}} slots={{
header:()=><>
<header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}</h1><p className="mt-2 text-xl italic">Condaghe de Sanctu Petru de Silki <span className="text-base">(Condaghe di San Pietro di Silki)</span></p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los cuatro registros del Condaghe de Sanctu Petru de Silki. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the four registers of the Condaghe de Sanctu Petru de Silki. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
</>,
summary:()=>!data?null:<>
 <p className="mb-4 text-xs text-on-surface-variant">{t("v16.1 · La red conserva 2.792 afirmaciones y 2.643 vínculos reconstruidos. Las lecturas suspendidas se conservan fuera de la red.","v16.1 · The network retains 2,792 assertions and 2,643 reconstructed ties. Suspended readings are kept outside the graph.")}</p>
</>,
editorial:(copy:import("react").ReactNode,guideLinks:import("react").ReactNode)=>!data?null:<>
{tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Metodología","Methodology")}</h2>{guideLinks}
<Guide en={en} bon={false}/>
<section className="mt-4 space-y-3" data-method="silki61">
<h3 className="font-semibold">{t("v16.1 · Cómo leer las relaciones de Silki","v16.1 · Reading the Silki relationships")}</h3>
<p>{t("La calificación expresa, inferida o probable se refiere al vínculo y a sus participantes. La eficacia indica si el texto relata una actuación, recoge una pretensión o consigna una decisión.","Explicit, inferred or probable describes the evidence for the tie and its participants. Legal effect distinguishes reported actions, claims and decisions.")}</p>
<p>{t("En §42 dos hermanos reciben una entrega conjunta. En §65 un colectivo de servos interviene en dos sustracciones de Furata, con continuidad inferida en la segunda. Por esa pareja se cuentan dos afirmaciones y dos acontecimientos en una entrada. En §72 la captura, los azotes y la expulsión se distinguen del juramento que los contextualiza. Los cuatro litigantes no se cuentan otra vez como quinto adversario colectivo.","In §42 two brothers receive one joint grant. In §65 a group of servos takes Furata twice, with continuity of agency inferred for the second taking. This pair contributes two assertions and two events in one entry. In §72 seizure, flogging and expulsion are distinguished from the related oath. The four litigants are not counted again as a fifth collective opponent.")}</p>
<p>{t("En §98 consta la entrega de Iusta. Se discute el permiso. En §245 dos formulaciones de parentesco representan un vínculo. En §324 la parte de Maria Flaca es el objeto del litigio. La contraparte de Massimilla son los hijos de Mariane de Castavar. En §348 se atribuye probablemente la penitencia a Petru Pirillu, enviado por el prior Bernardu.","In §98 Iusta’s handover is recorded. Permission is disputed. In §245 two kinship statements represent one tie. In §324 Maria Flaca’s share is the object of the suit. Massimilla’s opponents are the sons of Mariane de Castavar. In §348 Petru Pirillu, sent by Prior Bernardu, probably administered penance.")}</p>
<p>{t("Las 2.792 afirmaciones de la red representan 2.643 vínculos. Se distinguen 512 acontecimientos. En §§425 y 443, el mismo terreno de Urco, los mismos cónyuges y la conformidad de los hijos permiten reconstruir un episodio. Se conservan las dos formulaciones, don con gratificación y compra. Una relación sin episodio identificado sigue visible al contar afirmaciones.","The network contains 2,792 assertions representing 2,643 ties. It distinguishes 512 events. In §§425 and 443, the same land at Urco, the same spouses and their children’s consent support reconstructing a single episode. Both accounts survive, a gift with a reward and a purchase. A tie without an identified event remains visible when counting assertions.")}</p>
</section>
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Qué permite reconstruir el condaghe","What the condaghe allows us to reconstruct")}</h3><p className="mt-3 text-base leading-7">{en ? <>The <i>Condaghe de Sanctu Petru de Silki</i> brings together accounts of gifts, sales, exchanges, divisions of property and disputes of concern to several religious houses in Sardinia. For some of the people who appear in these records we know little more than their name, their mother’s name and the share of their labour that someone claimed. How can such uneven evidence help us reconstruct the relationships on which their social standing depended?</> : <>El <i>Condaghe de Sanctu Petru de Silki</i> reúne testimonios sobre donaciones, compraventas, permutas, particiones y pleitos que interesaban a varias casas religiosas de Cerdeña. En ellos aparecen personas de las que, en ocasiones, solo conocemos el nombre, el de su madre y la parte de su trabajo que alguien reclamaba. ¿Cómo reconstruir, con noticias tan desiguales, las relaciones de las que dependía su posición social?</>}</p>
<p className="mt-3 text-base leading-7">{t("Desde la perspectiva de la historia social relacional, la pregunta por la condición de una persona exige averiguar quién podía disponer de su trabajo, en virtud de qué derecho, frente a quién podía hacerlo valer y en qué circunstancias se impugnaba. La prosopografía permite reunir las noticias dispersas sobre una misma persona y comparar su trayectoria con las de otras. El punto de partida es cada intervención documentada. Que el monasterio reclamara un derecho, que la otra parte lo reconociera y que llegara a ejercerlo son cuestiones que requieren pruebas distintas.","A relational approach to social history asks who could lay claim to a person’s labour, on what grounds, against whom the claim could be upheld and under what circumstances it was challenged. Prosopography brings together scattered references to an individual and allows us to compare their experience with that of others. Each recorded action provides a starting point. A monastery’s claim to a right, its acknowledgement by another party and its eventual exercise each require evidence of their own.")}</p>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("De la lectura de la entrada al registro de una relación","From reading an entry to recording a relationship")}</summary>
<p className="mt-3 text-base leading-7">{en ? <>John Bradley and Harold Short’s factoid-based prosopography takes as its unit of analysis a statement that can be located in a source. A <i>factoid</i> records what the source attributes to someone. The relational model developed by Hervin Fernández Aceves and formalised in the <i>Relational Factoid Prosopography Ontology</i> (RFPO) distinguishes the participants, the tie the text asserts between them and the circumstances in which it does so.</> : <>La prosopografía basada en factoides de John Bradley y Harold Short toma como unidad de análisis una afirmación que puede localizarse en una fuente. Un <i>factoide</i> conserva lo que el testimonio atribuye a alguien. El modelo relacional desarrollado por Hervin Fernández Aceves y formalizado en la <i>Relational Factoid Prosopography Ontology</i> (RFPO) distingue los participantes, el vínculo que el texto establece entre ellos y las circunstancias en que lo hace.</>}</p>
<p className="my-3 text-sm leading-6">{t("En Personas y expedientes, los factoides atribucionales reúnen tanto las designaciones y cualidades atribuidas a un referente como sus papeles en episodios concretos. Los relacionales recogen vínculos directos o asociaciones por afiliación. El total de registros de una ficha incluye ambos grupos. Sumar las fichas repetiría los vínculos consultables desde más de un expediente.","In People and dossiers, attributional factoids include both the designations and attributes assigned to a referent and their roles in particular episodes. Relational factoids cover direct ties and associations through affiliation. A dossier’s record total includes both groups. Summing dossier totals would count ties available from several dossiers more than once.")}</p><ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se delimita el episodio. Una entrada del registro puede narrar una donación anterior, el litigio al que dio lugar y el fallo. Se separan las actuaciones y se identifica, en lo posible, quién relata cada una y de quién procede cada declaración.","Delimit the episode. An entry may recount an earlier gift, the dispute it occasioned and the ensuing judgement. The actions are distinguished and, where possible, the narrator of each and the speaker responsible for each statement are identified.")}</li>
<li className="pl-1">{t("Se individualizan las menciones. Se conserva la forma del nombre y se distingue a una persona de un colectivo, una institución o una voz anónima. El término <i>actante</i> comprende a todos estos referentes. Un cargo sin nombre puede quedar documentado aunque ignoremos quién lo desempeñaba.","Distinguish the references. The recorded form of the name is retained. Individuals, groups, institutions and unnamed speakers are distinguished. The term <i>actor</i> covers all these referents. An office may be attested even when its holder cannot be identified.")}</li>
<li className="pl-1">{t("Se registra qué se atribuye a cada participante. Figurar como testigo es un atributo ligado a una actuación. Declarar acerca de la filiación de otra persona permite registrar, además, quién declaró y sobre quién. En las transferencias se precisa, cuando consta, qué bien, servicio o fracción de un derecho estaba en juego.","Record what the source attributes to each participant. Appearing as a witness is an attribute tied to an action. Testifying about someone’s parentage also allows us to record who gave evidence and whom it concerned. In transfers, the property, service or share of a right at issue is specified where the wording permits.")}</li>
<li className="pl-1">{t("Se cotejan la formulación sarda, la traducción y los pasajes paralelos. Se distingue entre lo afirmado, lo alegado, lo negado y lo anulado. Al revisar el resultado se vuelve al pasaje para comprobar si se ha omitido algún participante, invertido la dirección del vínculo o atribuido a toda una familia lo que se decía de uno de sus miembros.","Compare the Sardinian wording, the translation and parallel passages. Assertions, allegations, denials and annulments are distinguished. Returning to the passage makes it possible to check for missing participants, reversed relationships and statements about one family member inadvertently extended to the whole family.")}</li>
</ol><p className="mt-4"><Link href="/recursos/ontologia-relacional-factoids" className="text-primary underline underline-offset-4">{t("Consultar la ontología de factoides relacionales (RFPO)","Explore the Relational Factoid Prosopography Ontology (RFPO)")}</Link></p></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se identifican las personas","How individuals are identified")}</summary>
<p className="mt-3 text-base leading-7">{t("Una mención es la aparición de alguien en un pasaje. Un expediente reúne las menciones que se han podido atribuir a un mismo referente. La identificación se plantea cada vez que cabe preguntarse si dos menciones corresponden a la misma persona, incluso dentro de una sola entrada.","A mention is a reference to someone in a passage. A dossier brings together the mentions that can be assigned to a single referent. Identification becomes an issue whenever two mentions might refer to the same individual, even within a single entry.")}</p>
<ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se comparan las formas del nombre. Se examinan grafías, abreviaturas, patronímicos, sobrenombres y nombres de lugar. Se comprueba si una diferencia puede deberse a la escritura o a la forma de designar a alguien en cada contexto. La coincidencia del nombre sirve para localizar candidatos. Por sí sola deja abierta la posibilidad de homonimia.","Compare the forms of the name. Spellings, abbreviations, patronymics, bynames and place names are examined. Differences may arise from scribal practice or from the way someone is described in a particular context. A matching name identifies candidates. On its own it leaves open the possibility of namesakes.")}</li>
<li className="pl-1">{t("Se reconstruye el entorno inmediato de cada mención por separado. Se confrontan filiación, hermanos, cónyuge, casa de adscripción, cargo, lugar, bienes y participantes en la actuación. Importa cuánto distingue cada indicio a esa persona de otras que podrían llevar el mismo nombre. Compartir una filiación precisa suele ser más informativo que figurar repetidamente entre los testigos de una misma iglesia.","Reconstruct the immediate context of each mention separately. Parentage, siblings, spouse, religious house, office, locality, property and the other participants are compared. The value of each clue depends on how well it distinguishes the individual from possible namesakes. A specific statement of parentage usually tells us more than repeated appearances among the witnesses of the same church.")}</li>
<li className="pl-1">{t("Se comprueba la compatibilidad cronológica e institucional. Cuando se conoce la sucesión de jueces, abadesas o priores, se contrasta con los cargos y las actuaciones atribuidos a cada candidato. Antes de descartar una identidad por la distancia entre dos fechas se comprueba si ambas corresponden a actuaciones de la persona o si una fecha pertenece a la copia del relato.","Check chronological and institutional compatibility. Where the succession of rulers, abbesses or priors is known, it is compared with the offices and actions attributed to each candidate. Before a gap between dates can rule out an identification, we need to establish whether both dates concern the individual’s actions or whether one dates the copying of an account.")}</li>
<li className="pl-1">{t("Se buscan indicios en contra. Dos nombres iguales pueden ocupar lugares distintos en una partición. El “yo” de un relato puede designar a alguien distinto en el siguiente. También se comprueba si los indicios aparentemente coincidentes proceden de copias de un solo testimonio. La repetición de una noticia no aporta por sí misma una confirmación independiente.","Look for contrary evidence. Two identical names may occupy distinct positions in a division of property. The speaker behind the first-person pronoun may change from one account to the next. Apparently convergent clues may also derive from copies of a single record. Repetition alone supplies no independent corroboration.")}</li>
<li className="pl-1">{t("Se decide qué menciones reunir y cuáles conservar por separado. Antes de extender una identificación a otras entradas se revisan sus consecuencias para la genealogía, la sucesión en el cargo y la atribución de bienes y derechos. Cuando subsisten dos candidatos plausibles se mantiene abierta la atribución. Mantener separadas dos referencias tampoco demuestra que hubiera dos personas distintas.","Decide which mentions to group and which to keep apart. Before extending an identification to other entries, its implications for family relationships, succession to office and the attribution of property and rights are reviewed. Where two plausible candidates remain, the attribution is left open. Keeping two references separate as a precaution does not establish that they denote different people.")}</li>
</ol></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Qué significa el grado de certeza","What the degree of certainty means")}</summary>
<p className="mt-3 text-base leading-7">{t("Las notas de identificación de las fichas expresan un juicio sobre la correspondencia entre menciones. Para interpretarlas conviene distinguir tres preguntas. ¿Se entiende el pasaje? ¿Sabemos a quién se refiere? ¿Qué permite concluir acerca de lo ocurrido? Una declaración puede leerse con seguridad aunque se discuta la identidad de quien la hizo o la veracidad de su contenido.","Identification notes assess the correspondence between mentions. Three questions matter here. Can we construe the passage? Can we identify its referent? What can we infer about what happened? The wording of a statement may be clear even where the identity of the speaker or the truth of the statement is disputed.")}</p>
<p className="mt-3 text-base leading-7">{en ? <><b>Well-supported identification.</b> The wording of the record or the convergence of specific clues distinguishes the referent from other candidates. Where an identification note is available, it gives the grounds for the attribution.</> : <><b>Identificación bien sustentada.</b> La formulación del testimonio o la convergencia de indicios específicos permite distinguir al referente de los demás candidatos. La ficha indica el fundamento de la atribución cuando se dispone de una nota de identificación.</>}</p>
<p className="mt-3 text-base leading-7">{en ? <><b>Probable identification from context.</b> Continuity of action, narrative voice or relationships favours one reading, although the evidence falls short of excluding an alternative.</> : <><b>Identificación probable por contexto.</b> La continuidad de una actuación, de una voz narrativa o de un conjunto de relaciones favorece una lectura, aunque falte una indicación que permita excluir del todo otra posibilidad.</>}</p>
<p className="mt-3 text-base leading-7">{en ? <><b>Unresolved identification.</b> The evidence is insufficient or conflicting. These descriptions express the strength of the available evidence. They carry no numerical probabilities. A particular relationship may remain uncertain even when the individuals are securely identified.</> : <><b>Identificación abierta.</b> Los indicios son insuficientes o contradictorios. Las denominaciones expresan la fuerza de la evidencia disponible. No se les asignan porcentajes de probabilidad. Una reserva sobre un vínculo concreto puede coexistir con una identificación personal bien fundada.</>}</p>
<p className="mt-3 text-base leading-7">{en ? <>Tedora illustrates the distinction. The succession of abbesses allows us to connect the activities of a Tedora who headed Asca and Silki. Another entry mentions the house of a <i>donna</i> Tedora. The name and title are compatible with the identification, but the passage gives insufficient grounds for attributing the house to the abbess. That reference is therefore kept separate (§422).</> : <>La diferencia se aprecia en el caso de Tedora. La sucesión de abadesas permite relacionar las actuaciones de una Tedora al frente de Asca y de Silki. En otra entrada se menciona la casa de una <i>donna</i> Tedora. El nombre y el tratamiento son compatibles con la identificación, pero el pasaje no basta para atribuir a la abadesa la casa allí mencionada. Por ello se conserva aparte esa referencia (§422).</>}</p>
</details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se datan las actuaciones","How actions are dated")}</summary>
<p className="mt-3 text-base leading-7">{en ? <>Six temporal dimensions distinguish the act, mention, personal status, relationship, copy and later interventions. A lawsuit may recall a gift made a generation earlier and may itself have been recorded years after judgement was given. Much of the <i>condaghe</i> gives no explicit date for the action. It may still be possible to establish a sequence or narrow down a period.</> : <>Se distinguen seis temporalidades. El acto, la mención, la condición personal y la relación pueden tener fechas distintas. La copia y las intervenciones posteriores pertenecen a la historia material del registro. Un pleito puede recordar una donación hecha una generación antes y haber quedado por escrito años después de la sentencia. En gran parte del <i>condaghe</i> falta una fecha expresa para la actuación. Aun así, a veces es posible establecer qué ocurrió antes y qué después, o acotar un intervalo.</>}</p>
<ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se examinan el texto, la rúbrica y las fórmulas de apertura y cierre. Cuando aparece un año se determina a qué actuación o fase de escritura corresponde. Así, 1180 señala el comienzo del registro nuevo de Sanctu Petru, mientras que la rúbrica que menciona 1210 fecha la restitución de Ogothi (§392). Esta última fecha tampoco se extiende a la deuda que motivó la restitución.","Examine the text, rubric and opening and closing formulae. Where a year is given, establish which action or stage of writing it dates. Thus 1180 marks the beginning of the new register of Sanctu Petru, whereas the rubric giving the year 1210 dates the restitution of Ogothi (§392). The latter date cannot simply be extended to the debt that occasioned the restitution.")}</li>
<li className="pl-1">{t("A falta de una fecha expresa, se buscan sincronismos. Si un juez preside una asamblea o una abadesa interviene en el acto, la cronología de su mandato puede acotar la actuación. Antes de hacer coincidir dos mandatos hay que comprobar que los titulares intervienen en el mismo episodio y que su identificación se sostiene por razones independientes de la fecha que se intenta establecer.","In the absence of an explicit date, look for synchronisms. Where a ruler presides over an assembly or an abbess takes part in an act, their tenure may help date the proceedings. Before using the overlap between two terms of office, we need to establish that both officeholders took part in the same episode and that their identification rests on evidence independent of the proposed date.")}</li>
<li className="pl-1">{t("Se ordenan los antecedentes y las actuaciones posteriores. Una donación invocada en juicio hubo de preceder al pleito según el relato. La sucesión de generaciones, la minoría de edad o el recuerdo de una intervención anterior pueden dar un orden relativo sin proporcionar un año. Cuando los indicios solo fijan un límite, se conserva ese límite. Si ni siquiera es posible establecerlo, la actuación queda sin datación resoluble.","Establish the order of earlier and later actions. In the account of a dispute, a gift invoked in court must precede the proceedings. Generations, minority or recollection of an earlier action may establish relative order without supplying a year. Where the evidence gives only one chronological bound, that bound is retained. If even this is impossible, the action remains undated.")}</li>
</ol></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se formó el manuscrito","How the manuscript took shape")}</summary>
<p className="mt-3 text-base leading-7">{t("El códice que hoy se consulta reúne cuatro registros. Dos pertenecen a Sanctu Petru de Silki, el antiguo y el nuevo. Los otros proceden de Sanctu Imbiricu de Sauren (San Quirico di Sauren) y Sancta Maria de Cotronianu (Santa Maria di Cotronianu). Cada casa llevó sus noticias a la escritura en momentos distintos. Al renovar un registro se podían copiar actuaciones anteriores y, después, aprovechar los espacios disponibles para consignar otras nuevas. De ahí las distintas etapas de escritura que se superponen en el volumen.","The surviving codex brings together four registers. Two are the old and new registers of Sanctu Petru de Silki. The others come from Sanctu Imbiricu de Sauren (San Quirico di Sauren) and Sancta Maria de Cotronianu (Santa Maria di Cotronianu). Each house committed its records to writing at different times. When a register was renewed, earlier acts could be copied into it and new entries subsequently written in the space available. These successive stages of writing account for the different chronological layers in the volume.")}</p>
<p className="mt-3 text-base leading-7">{t("Para situar cada entrada se coteja la referencia a los folios de la edición con la reconstrucción de los cuadernos propuesta por Giovanni Strinna. Un cuaderno es un conjunto de hojas plegadas y reunidas para formar una unidad del libro. Los cambios de mano, las copias y las adiciones que distingue el estudio del manuscrito ayudan a situar la escritura. El atlas adopta esa reconstrucción y permite comparar el orden de los folios conservados con el que se propone para los cuadernos.","Each entry’s folio reference in the edition is compared with Giovanni Strinna’s reconstruction of the quires. A quire is a gathering of folded sheets forming a unit of the book. Changes of hand, copying and additions distinguished in the manuscript study help to place the writing in time. The atlas follows that reconstruction and allows readers to compare the present foliation with the proposed order of the gatherings.")}</p>
<p className="mt-3 text-base leading-7">{t("Los folios que hoy llevan los números 96–99 seguían originalmente al folio 71 vuelto. Al alternar entre los dos órdenes se aprecia qué fragmentos del registro antiguo de Silki eran contiguos antes de la encuadernación actual. Esa proximidad ayuda a leer la secuencia de escritura. Para establecer la sucesión de los actos hay que volver al contenido de cada entrada.","The leaves now numbered 96–99 originally followed the verso of folio 71. Switching between the two arrangements shows which parts of the old Silki register once lay together. Their proximity helps reconstruct the sequence of writing. Establishing the order of the acts requires a return to the contents of each entry.")}</p>
</details>

<details className="mt-5 border-t border-outline-variant/50 pt-4" data-ties-guide="">
<summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Los dos tipos de relación en el atlas","The two types of tie in the atlas")}</summary>
<p className="mt-3 text-base leading-7">{t("¿Qué permite vincular a dos personas? En Redes y en los factoides relacionales de Personas y expedientes, la distinción depende de dónde procede el vínculo. El texto puede expresar una relación entre ambas o puede documentar la participación de cada una en un mismo episodio. En este segundo caso, el atlas establece la asociación al comparar sus respectivas intervenciones.","What warrants linking two individuals? In Networks and in the relational factoids under People and dossiers, the distinction turns on the evidence for the tie. The text may describe a relationship between two people or record each person’s participation in the same episode. In the latter case, the atlas derives the association by comparing their respective roles.")}</p>
<h3 className="mt-6 font-headline text-lg font-bold text-primary">1. {modes[0][1]}</h3>
<p className="mt-2 leading-7">{t("El testimonio atribuye a un actante una relación con otro. Cuando el relato identifica a Bera como tía de Mabrikellu y dice que se hizo cargo de él, permite registrar dos relaciones directas entre las mismas personas (§146). La primera corresponde a Parentesco y la segunda a Crianza, cuidado y protección. Cada afirmación se consulta desde ambos expedientes y se cuenta una vez.","The record attributes a relationship to one actor in respect of another. The account identifies Bera as Mabrikellu’s aunt and states that she took charge of him (§146). This gives two direct ties between the same people. The first falls under Kinship and the second under Care, fostering and protection. Each statement can be consulted from either dossier and counts once.")}</p>
<p className="mt-3 leading-7">{t("En §93 se transfieren dos mitades personales. La cláusula de servicio se registra aparte. En §282, en cambio, seis personas suman cuatro unidades de servicio. En §291 la obligación semanal de Bonose y Albina se enuncia conjuntamente. Una jornada compartida se contabiliza una vez.","Entry 93 transfers two personal half shares. The service clause is recorded separately. In §282 six people account for four units of service. In §291 Bonose and Albina share a single weekly obligation, counted once.")}</p>
<p className="mt-3 leading-7">{t("La genealogía conserva las dos líneas anónimas de §109. La identificación con Martina y Balsamu es alternativa. En §380 sa mama admite dos antecedentes. En §§285 y 323 una misma madre sin nombre tiene dos menciones. La condición de los hijos no se atribuye automáticamente a sus progenitores.","Genealogy retains two anonymous lines in §109. Martina and Balsamu are alternative identifications. In §380 sa mama has two possible antecedents. In §§285 and 323 one unnamed mother appears twice. Children’s status is not automatically attributed to their parents.")}</p>
<p className="mt-3 leading-7">{t("En §§51 y 53 el ejercicio del cargo sitúa la donación sin probar asistencia. La proyección por afiliación conserva 3.338 pares documentales.","In §§51 and 53 office-holding contextualises a gift without establishing attendance. The affiliation projection retains 3,338 documentary pairs.")}</p>
<h4 className="mt-4 font-semibold">{t("Qué se cuenta cuando se niega una relación o se anula un acto","How denials and annulments affect the count")}</h4>
<p className="mt-2 leading-7">{t("En el §271, Petru Pinna sostuvo que Vosoveckesu Gattu estuvo presente en la muerte de Janne de Campiiolu. Istefane Unkinu juró lo contrario. La red permite estudiar quién hizo la acusación y quién la contradijo. La presencia queda calificada como alegación. El juramento se registra como actuación de Istefane, sin sumar otra presencia de Vosoveckesu. El mismo criterio se aplica a las negaciones de los §§25, 42, 43 y 83.","In §271 Petru Pinna alleged that Vosoveckesu Gattu was present at Janne de Campiiolu’s death. Istefane Unkinu swore otherwise. The network records who made the allegation and who disputed it. Presence remains an allegation. The oath counts as an act by Istefane without adding a second instance of Vosoveckesu’s presence. The same principle applies to denials in §§25, 42, 43 and 83.")}</p>
<p className="mt-2 leading-7">{t("El iudike Comita revocó la permuta de Tedora y Petru (§§387–388). La extensión al §386 es menos segura. Ambas permutas se conservan en contexto y las seis asignaciones quedan en ficha. Los consentimientos y los parentescos se evalúan por separado.","Iudike Comita revoked the exchange between Tedora and Petru (§§387–388). Its extension to §386 is less certain. Both exchanges remain contextual and six allocations remain in dossiers. Expressions of consent and kinship are assessed separately.")}</p>
<p className="mt-2 leading-7">{t("Al precisar quiénes permanecían en Sanctu Petru, el §387 identifica a la esposa y a dos hijas de Gosantine Zinga. La anulación de la permuta no invalida por sí sola este testimonio familiar. La relación conyugal se consulta en Parentesco, en la subcategoría Conyugalidad. Las dos filiaciones se exploran en Parentesco y en Genealogías.","In specifying who remained at Sanctu Petru, §387 identifies Gosantine Zinga’s wife and two daughters. Annulment of the exchange does not in itself invalidate this evidence of family relationships. The marital tie appears under Kinship, under Conjugal ties. Both father–daughter ties appear in Kinship and Genealogies.")}</p>
<details className="my-4 text-sm leading-6" data-assertions=""><summary className="cursor-pointer font-semibold text-primary">{t("Ver las 22 afirmaciones de estas siete entradas y el criterio aplicado a cada una","View the 22 assertions assessed in these seven entries and the reasons for each decision")}</summary>
<p className="my-2">{t("De las 22 afirmaciones examinadas en estas siete entradas, 9 cuentan en la red, 2 quedan en contexto y 11 se conservan solo en ficha.","Of the 22 assertions examined in these seven entries, 9 count in the network, 2 remain contextual and 11 are restricted to dossiers.")}</p>
<ol className="list-decimal pl-5">{Object.keys(data.review).map(id=>{const row=edgeIndex.get(id);return row?<li className="border-t py-2" key={id}><strong>§{row[1]} · {data.grade57[id]==="V"?t("Contexto","Context"):data.blocked.includes(id)?t("Solo en ficha","Dossier only"):t("En la red","In the network")}</strong><p>{name(row[3])} · {name(row[4])}</p><p>{assessment(id)}</p></li>:null})}</ol></details>
<p className="mt-3 font-semibold">{t("Categoría de relación directa","Direct relationship category")}</p>
<ul data-direct-categories="" className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{directCategories.map(([id,label])=><li key={id}>{label}</li>)}</ul>
<p className="mt-3 leading-7">{t("Dentro de Parentesco, la genealogía por generaciones ofrece otra forma de explorar las relaciones familiares registradas.","Within Kinship, the genealogy by generation offers another way of exploring the recorded family relationships.")}</p>
<h3 className="mt-6 font-headline text-lg font-bold text-primary">2. {modes[1][1]}</h3>
<p className="mt-2 leading-7">{t("La afiliación vincula a cada actante con el episodio en el que intervino. Por ejemplo, figurar como testigo es un atributo de una persona en un acto. Si dos personas atestiguaron ese mismo acto, el atlas las vincula por testimonio conjunto. Lo que comparten es la actuación como testigos. Para afirmar que se conocían o que estuvieron físicamente juntas habría que examinar otras indicaciones del pasaje.","Affiliation connects each actor to the episode in which they took part. For instance, acting as a witness is an attribute of an individual on a particular occasion. If two people witnessed the same act, the atlas links them through co-witnessing. What they share is their role as witnesses. Establishing acquaintance or physical co-presence would require further evidence from the passage.")}</p>
<p className="mt-3 font-semibold">{t("Tipo de afiliación","Affiliation type")}</p>
<ul data-affiliation-types="" className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{affiliationTypes.map(([id,label])=><li key={id}>{label}</li>)}</ul>
<p className="mt-3 leading-7">{t("La vista bipartita muestra quién intervino en cada episodio. La proyección entre actantes reúne por parejas a los participantes cuyos papeles corresponden al tipo de afiliación elegido. En una compraventa de derechos patrimoniales, los cuatro vendedores nombrados forman seis parejas de participación económica conjunta (§313). Las seis proceden de una sola operación.","The bipartite view shows who took part in each episode. The actor projection pairs participants whose roles qualify for the selected affiliation type. In a sale of property rights, the four named sellers yield six pairs under Joint participation in economic transactions (§313). All six derive from one transaction.")}</p>
<p className="mt-3 leading-7">{t("La dirección responde a otra pregunta. En una donación importa quién da y quién recibe. En cambio, si dos personas atestiguan juntas, la asociación es recíproca y se representa sin flecha. Por eso la proyección se denomina red no dirigida entre actantes. La palabra “indirecta” se refiere al episodio que permite relacionarlos.","Direction answers a separate question. In a gift, it matters who gives and who receives. When two people witness an act together, the association is reciprocal and is drawn without an arrow. Hence the term “undirected actor network” for the projection. “Indirect” refers to the episode through which the actors are linked.")}</p>
<div className="mt-6 border-t border-outline-variant/50 pt-4 text-sm leading-6">
<p><strong>{t("Cómo contar los vínculos","How to count ties")}</strong></p>
<p className="mt-2">{t("En la proyección por afiliación se comparan primero los participantes de cada testimonio por separado. Así, dos listas parcialmente coincidentes no generan una pareja de testigos que nunca figuraron juntos. Se puede contar cada episodio documental o reunir los relatos de un mismo acontecimiento según el grado de coincidencia. El criterio estricto agrupa solo las coincidencias altas. El más amplio incluye también las probables. En el recuento agregado, una misma pareja cuenta una vez por unidad aunque comparta varias categorías.","For the affiliation projection, participants are first compared within each account separately. This prevents partially overlapping lists from generating a pair of witnesses who never appear together. Readers can count each recorded episode separately or group accounts of the same event according to the strength of the match. The strict criterion groups only high-confidence matches. The broader criterion also includes probable matches. In the aggregate count, each pair counts once per unit even if it shares several categories.")}</p>
<p className="my-3 text-sm leading-6">{t("En Estadísticas, la unidad de la red directa es la afirmación. Para las afiliaciones se cuenta cada pareja por episodio o por acontecimiento. En la vista bipartita una línea une a un participante con el episodio. En la proyección une a dos participantes. La posición en el dibujo facilita la lectura y no mide proximidad social. Los componentes de la cabecera agrupan a los referentes conectados por cadenas de afirmaciones directas, sin atender al sentido del predicado.","Statistics counts assertions in the direct network and pairs per episode or event for affiliations. In the bipartite view a line connects a participant to an episode. In the projection it connects two participants. Placement aids legibility and does not measure social proximity. The components in the header group referents connected by chains of direct assertions regardless of predicate direction.")}</p><p className="mt-4"><strong>{t("Documentos","Documents")} · {modes[3][1]}</strong></p>
<p className="mt-2">{t("Esta consulta permite localizar a quienes figuran en una misma entrada. Una entrada puede recordar una donación y relatar un pleito posterior entre los descendientes de quienes participaron en ella. El donante y los litigantes coinciden en el texto aunque intervinieran en episodios distintos. Por eso la coocurrencia se consulta en Documentos y, por sí sola, no genera una relación en Redes.","This search finds people mentioned in the same entry. An entry may recall a gift and recount a later dispute among the descendants of those involved. The donor and the litigants appear in the same text even though they took part in different episodes. Co-occurrence is therefore available under Documents and on its own creates no tie in Networks.")}</p>
</div></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Alcance y límites de la consulta","Scope and limits of the evidence")}</summary>
<p className="mt-3 text-base leading-7">{t("Las casas religiosas conservaron noticias que podían servirles para administrar sus bienes y defender sus derechos. Un pleito puede hacernos visibles varias generaciones de una familia, mientras que de otras personas solo conocemos una actuación aislada. La frecuencia con que aparece alguien depende en parte de las circunstancias que llevaron a registrar y conservar esos actos.","Religious houses kept records that could help them administer property and defend their rights. A dispute may bring several generations of a family into view, while other individuals appear only once. The frequency with which someone appears depends in part on the circumstances that led to an act being recorded and the account preserved.")}</p>
<p className="mt-3 text-base leading-7">{t("Por ello el número de expedientes no equivale al de habitantes ni al de personas de condición servil. Para interpretar la posición de alguien en una red conviene abrir los testimonios que sostienen sus vínculos, distinguir la reiteración de un cargo de la diversidad de relaciones y contrastar el resultado con los expedientes que permanecen abiertos.","Dossier totals cannot serve as population figures or as counts of people of servile status. To interpret someone’s position in a network, examine the records underlying their ties, distinguish repeated appearances in one office from a variety of relationships and compare the result with unresolved identifications.")}</p>
</details>
</div></section>:<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Fuentes y datos","Sources and data")}</h2>{guideLinks}
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cómo citar el atlas","How to cite the atlas")}</h3>
<p id="atlas-citation" style={{overflowWrap:"anywhere"}} className="mt-3 leading-7">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}</em>. México Medieval · v16.1. <a className="break-words text-primary underline" href="https://www.mexicomedieval.org/recursos/silki-prosopografia">https://www.mexicomedieval.org/recursos/silki-prosopografia</a></p>{copy}
<p className="mt-3 text-base leading-7">{t("Para citar una ficha, copie su referencia de citación e indique la entrada (§) y el folio. Para un vínculo directo, precise qué se afirma, acerca de quién y con qué reservas. Para una afiliación, identifique el episodio y el papel que comparten los participantes. Al citar un recuento, indique la fecha de consulta, la pestaña, el ámbito, los filtros y la unidad de cómputo. En una red especifique además el actante central, la profundidad y el criterio de recuento utilizado.","To cite a dossier, copy its citation reference and give the entry (§) and folio. For a direct tie, specify the statement, whom it concerns and any qualifications. For an affiliation, give the episode and the participants’ shared role. When citing a count, state the access date, tab, scope, filters and counting unit. For a network, also give the focal actor, depth and counting criterion used.")}</p><h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Texto, traducción y estudios del manuscrito","Text, translation and manuscript studies")}</h3><p className="mt-3 leading-7"><a className="text-primary underline" href="https://doi.org/10.1163/9789004750951_004">“The Condaghe of San Pietro di Silki”</a>, <em>Vernacular Documents of Medieval Sardinia</em> (Brill, 2026).</p>
<p className="mt-3 leading-7">Alessandro Soddu {t("y","and")} Giovanni Strinna (eds.), <a className="text-primary underline" href="https://www.ilisso.it/prodotti/libri/il-condaghe-di-san-pietro-silki-36927"><em>Il condaghe di San Pietro di Silki</em></a> (Ilisso, 2013).</p><p className="mt-3 text-base leading-7">{t("Para contrastar las identificaciones y situar las actuaciones se consultaron las tablas de titulares de cargos y la discusión cronológica de la edición de Soddu y Strinna (pp. 43–45). La distribución de las entradas por cuadernos y la distinción entre las etapas de escritura siguen el estudio de Strinna (pp. 49–51 y 66–69).","The lists of officeholders and the discussion of chronology in Soddu and Strinna’s edition (pp. 43–45) inform the assessment of identities and dates. The assignment of entries to quires and the distinction between stages of writing follow Strinna’s study (pp. 49–51 and 66–69).")}</p></div></section>}
</>,
instructions:()=>!data?null:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas en reserva. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir una entrada no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Elija Relaciones directas para consultar lo que el texto afirma de un actante respecto de otro. Elija Relaciones indirectas por afiliación para explorar la participación en episodios compartidos. La distancia gráfica no mide cercanía social.","Choose Direct ties for statements about one actor in relation to another. Choose Indirect ties through affiliation to explore participation in shared episodes. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
</>,
affiliation:()=>!data?null:<>
<details className="my-3 text-sm"><summary className="cursor-pointer font-semibold text-primary">{t("¿Cómo se evalúa la copresencia?","How is co-presence assessed?")}</summary>
 <p className="mt-2">{t("Explícita. El texto sitúa a ambos en el mismo acto, como a los testigos de la compra en §9. La segunda lista corresponde al deslinde.","Explicit. The text places both people at the same event, as with the witnesses to the purchase in §9. The second list concerns the boundary survey.")}</p>
 <p className="mt-2">{t("Inferida. La actuación narrada permite proponer su presencia conjunta, como en la audiencia durante la asamblea de §2.","Inferred. The narrative suggests that both were present, as at the hearing during the assembly in §2.")}</p>
 <p className="mt-2">{t("Incierta. Comparten una actuación, pero falta confirmar que estuvieron juntos. Una lista de testigos por sí sola no lo demuestra.","Uncertain. They share an event, but their physical presence together remains unconfirmed. A witness list alone does not establish it.")}</p></details>

</>,
timeline:(timelineScope:import("react").ReactNode,shortcuts:import("react").ReactNode)=>!data?null:<>
{tab==="timeline"&&<>
 <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>{shortcuts}
 <div className="mt-3 max-w-3xl space-y-3 text-base leading-7">
 <p>{t("Muchas entradas del condaghe carecen de fecha expresa. Un mismo relato puede referir una donación, un pleito posterior y el fallo. Para fecharlos se examina qué actuación corresponde a cada indicación temporal, quién interviene en ella y qué se conoce del periodo en que desempeñó su cargo. A veces solo se puede establecer el orden de los hechos.","Many entries in the condaghe lack an explicit date. A single account may describe a gift, a later dispute and the judgement. Dating them involves asking which action each time reference concerns, who took part and what is known about their time in office. Sometimes only the sequence of events can be established.")}</p>
 <p>{t("El gráfico distingue las etapas de escritura de los cuatro registros reunidos en el códice. Al renovar un registro se copiaban también noticias anteriores. Por eso 1180 fecha el inicio del registro nuevo de Silki, mientras que 1210 corresponde a un acto concreto, la restitución de Ogothi. Más abajo puede comparar la foliación actual con el orden reconstruido de los cuadernos.","The chart distinguishes stages of writing in the four registers now bound together. Renewing a register could involve copying earlier accounts. Thus 1180 dates the start of the new Silki register, whereas 1210 dates a particular act, the restitution of Ogothi. Below, compare the present foliation with the reconstructed order of the quires.")}</p>
 </div>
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
 <div className="mt-4 flex gap-1 overflow-x-auto pb-2" aria-label={t("Unidades por folio inicial","Units by opening folio")}>{[...manuscriptUnits].sort((a,b)=>(manuscriptOrder==="reconstructed"?a.order-b.order:a.from-b.from)).map(u=><button key={u.id} type="button" aria-pressed={unitFilter===u.id} title={unitLabel(u,en)} style={{backgroundColor:u.color}} className={"min-w-[48px] flex-1 rounded px-1 py-4 text-xs font-bold text-white "+(unitFilter===u.id?"ring-2 ring-offset-2 ring-primary":"")} onClick={()=>{setSection("");setEntry("");setPage(0);setNetworkFamily("");setNetEntry("");setClaim("");setUnitFilter(unitFilter===u.id?"":u.id);setTimePage(0);setTimeEntry("");setTimeGroup("");setTimeQuery("")}}>{u.from}</button>)}</div>
 <div className="mt-3 grid gap-2 sm:grid-cols-2">{["CSP1","CSQ","CSM","CSP2"].map(r=><div key={r} className="border border-outline-variant/30 p-3 text-sm"><strong>{registerName(r,en)}</strong><p className="mt-1">{r==="CSP1"?t("Renovación iniciada en 1147–1154; cuadernos antepuestos copiados en la primera mitad del siglo XIII.","Renewal begun in 1147–1154; prefixed quires copied in the first half of the thirteenth century."):unitContext(manuscriptUnits.find(u=>u.register===r)!,en)}</p></div>)}</div>
 <p className="mt-3 text-xs text-on-surface-variant">{t("Reconstrucción codicológica de Giovanni Strinna, pp. 49–51 y 66–69 del estudio introductorio. El binión ff. 96–99 seguía originalmente a 71v. Los cuatro registros se cosieron juntos entre los siglos XIV y XV. Se muestran los tramos conservados, con los folios extremos pendientes de cotejo cuando atraviesan unidades. Los horizontes son de escritura, no fechas de actuación.","Codicological reconstruction by Giovanni Strinna, pp. 49–51 and 66–69 of the introductory study. The binion ff. 96–99 originally followed 71v. The four registers were sewn together in the fourteenth or fifteenth century. Surviving spans are shown; endpoints across units require checking. Writing horizons are distinct from dates of acts.")}</p>
 {unitFilter&&<p className="my-3 font-medium text-primary">{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)}</p>}

 {timelineScope}<div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar la tabla al expediente seleccionado","Limit the table to the selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-0 w-full sm:flex-1 text-sm">{t("Buscar entrada exacta (§) o contexto","Search exact entry (§) or context")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="§442, Gunnari, 1210"/></label><label className="min-w-0 max-w-full text-sm">{t("Evidencia cronológica del acto o registro","Chronological evidence for act or record")}<select className={cls+" mt-1 block max-w-full min-w-0"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>
 {activeTimeDoc&&<article id="atlas-pasaje" style={{scrollMarginTop:115}} className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>}
 <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>{setTimeEntry(d[0]);requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"}))}}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 
</>,
context:()=>!data?null:!current?null:<>
 {current[2].split(",").filter(e=>readings54[e]).map(e=>{const note=readings54[e];return <details key={e} data-reading={e} className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">§{e} · {t("Lectura del pasaje","Reading of the passage")}</summary><p className="mt-2">{note[en?1:0]}</p><p className="mt-2">{t("Sardo","Sardinian")} · <i lang="sc">{note[2]}</i></p><p>{t("Traducción inglesa","English translation")} · <i lang="en">{note[3]}</i></p><p>{t("Comparar con","Compare with")} {note[4]}</p></details>})}
 {readings50[current[0]]&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{t("Forma del nombre","Name form")}</summary><p className="mt-2">{readings50[current[0]][en?3:2]}</p></details>}
 {identity&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{identity[2]==="alta"?t("Identificación bien sustentada","Well-supported identification"):identity[2]==="contextual"?t("Identificación probable por contexto","Probable identification from context"):t("Identificación abierta","Unresolved identification")}</summary><p className="mt-2">{identity[en?1:0]}</p>{identity[2]==="contextual"&&<p className="mt-2">{t("La red reúne estas menciones bajo una hipótesis de identidad. El criterio de ponderación distingue acontecimientos.","The network groups these mentions under a proposed identification. The weighting criterion distinguishes events.")}</p>}</details>}
</>,
dossier:()=>!data||!current?null:<>
 {data.Z[selected]&&<details data-reserves className="my-4 rounded border border-outline-variant/50 p-3 text-sm">
 <summary className="cursor-pointer font-semibold">{t("Lecturas en reserva","Readings under review")} ({data.Z[selected].length})</summary>
 <p className="my-2">{t("Estas interpretaciones quedan fuera de los recuentos y las redes sociales.","These interpretations are excluded from counts and social networks.")}</p>
 {data.Z[selected].map(([e,a,b,k,reason,extra],i)=><div key={i} className="border-t py-2">§{e} · {name(a)} · {k[en?1:0]}{b?" · "+name(b):""}<p>{reason[en?1:0]}</p>{extra.map((x,j)=><p key={j}>{x[en?1:0]}</p>)}</div>)}</details>}

 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{modes[1][1]} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Afirmaciones directas incluidas en la red","Direct assertions included in the network")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{edgeFamily(e)} · {edgeVerb(e)} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("La red directa no incluye afirmaciones para este expediente.","The direct network includes no assertions for this dossier.")}</p>}
</>,
claim:()=>!data?null:<>
{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}
</>}}/>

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
