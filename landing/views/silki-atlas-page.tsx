"use client";
import projection from "./silki.json";
import {engine,Guide,familiesRF,normaliseRF,type Projection} from "./ponderacion";
const meta=projection as unknown as Projection;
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
 if(d.R.length!==3028||d.R.filter(r=>meta.rows[r[0]]).length!==2832)throw Error("Silki R61")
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
   setData(d);setGroups44(u.groups);setCatalog(u);
  }).catch(e=>{if(active)setErr(String(e))});
  return ()=>{active=false};
 },[]);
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
 
 const terms=Array.from(new Set(people.flatMap(p=>p[4].filter(f=>f[0]==="A"&&f[2]===role).map(f=>f[3])))).sort();
 const sectionEntries=useMemo(()=>new Set(docs.filter(d=>(!section||d[2]===section)&&(!unitFilter||data?.U[d[0]]?.includes(unitFilter))).map(d=>d[0])),[data,docs,section,unitFilter]);
 const [directWeight,setDirectWeight]=useState("source"); const sectionEdges=useMemo(()=>edges.filter(e=>sectionEntries.has(e[1])),[edges,sectionEntries]);
 const [evidenceGrade,setGrade]=useState(""),[effect,setEffect]=useState("");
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
 const choose=(id:string)=>{setSelected(id);setClaim("");};const reset=()=>{setQ("");setTerm("");setRole("");setEntry("");setKind("");setVia("");setPersonProof("");setFamily("");setPage(0);};
 const relationText=(e:R)=>domain(e[2])+" · "+name(e[3])+" · "+relationLabel(e[2])+" · "+name(e[4]);
 const cls="max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface";const btn="rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10";const title="font-headline text-2xl font-bold text-primary";const panel="min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5";
 const assessment=(id:string)=>{
 const lang=en?1:0;
 return [meta.rows[id]?"":data?.labels57[data.grade57[id]]?.[lang],data?.review[id]?.[lang]||data?.notes57[id]?.[lang]||(id==="f7761"?t("La revocación se explica en §388.","Revocation is explained in §388."):"")].filter(Boolean).join(" · ");
 };
 const renderFact=([g,e,k,v,m,id]:Fact)=>{
  const [num,place,horizon,part]=v.split("|");
  const ref="§"+e+" · "+t("Episodio ","Episode ")+num+(e==="196"?t(" · continuación en §198, f. 52r"," · continued in §198, f. 52r"):"");
  const note=(edgeIndex.has(id)&&meta.rows[id]?" · "+weights.detail(edgeIndex.get(id)!):"")+(assessment(id)?" · "+assessment(id):qualifier(m)?" ("+qualifier(m)+")":"")+(data?.blocked.includes(id)?t(" · Solo en ficha, fuera de la red directa"," · dossier only, excluded from the direct network"):"");
  if(k.startsWith("i:")){
   const others=linked(id,selected).map(name);
   return ref+" · "+familyLabel("affiliation")+" · "+roleLabel(k)+" · "+proofName(groups44[Number(id.slice(6))][3])+" · "+others.join(", ")+reconciliation(catalog!.groupRefs[Number(id.slice(6))]);
  }
  if(k.startsWith("a:")){
   const scope=(part==="Ardar"||part==="Kitarone")?" · "+part:part?(part==="siblings"?t(" · cuota de Comita y Bera"," · share of Comita and Bera"):t(" · cuota de Dorgotori"," · Dorgotori’s share")):"";
   return ref+scope+" · "+roleLabel(k)+(place?" · "+place:"")+(horizon?t(" · marco temporal "," · time frame ")+horizon:"")+note;
  }
  const edge=g==="R"?edgeIndex.get(id):undefined;
  return (data?.episodes[id]?"§"+e+" · "+t("Episodio ","Episode ")+data.episodes[id]:"§"+e)+" · "+(edge?(data?.blocked.includes(id)?t("Contexto · ","Context · "):t("Directa · ","Direct · "))+relationText(edge):roleLabel(k)+(v?" · "+(data?.T[v]?.[en?1:0]||v):""))+note;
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
 const clearNet=()=>{setDirectWeight("source");setGrade("");setEffect("");setWeightMode("history");setNetEntry("");setPeriod("");setDating("");setBranch("");setFreq(1);setProof("");setLayer("");setNetworkFamily("");setClaim("");search("");setScale(1);setDepth(1)};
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
  }else { for(const edge of sectionEdges){
   if(!weights.accepts(edge,directWeight,evidenceGrade,effect))continue;
   const [,e,k]=edge,a=weights.node(edge[3]),b=weights.node(edge[4]);
   if(!matchesEntry(e))continue;
   if(!gene && networkFamily && meta.rows[edge[0]]?.[4]!==networkFamily)continue;
   if(!gene){if(!networkFamily||meta.rows[edge[0]]?.[4]===networkFamily)add(a,b,e,"",0,edge);continue}
   if(["v61_f11076","v61_f11077","v61_f8704","v61_f10143","parentOf","parentOfGroup","silki23_P","progenitor de","motherOfGroup","silki24_o","Paternidad del grupo de hijos"].includes(k))add(a,b,e,"",1,edge);
   else if(reverseDescent(k))add(b,a,e,"",1,edge);
   else if(["grandfatherOf","relGrandfatherof"].includes(k))add(a,b,e,"",2,edge);
   else if(["v61_f8714","v61_f8757","v61_f8793","relFratile","hermano de","hermanos de","siblingOf","siblingGroup","silki24_K","B43.kin12","B43.kin13","B43.kin14"].includes(k))add(a,b,e,"",0,edge);
   else if(["relAuntof","uncleOf"].includes(k))add(a,b,e,"",1,edge);
  }
  }
  return rows;
 },[weights,directWeight,evidenceGrade,effect,tab,scope,netEntry,byId,catalog,groups44,layer,proof,freq,sectionEdges,networkFamily,data]);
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
 if(adj.has(focusId)){levels.set(focusId,0);hops.set(focusId,0)}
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
  const band=gene?levels.get(id)!:bip?(id===focusId?0:visible.has(id)?2:1):hops.get(id)!;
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
 const describe=(r:LinkRow)=>r.edge?relationText(r.edge)+" · "+weights.detail(r.edge)+(data?.episodes[r.edge[0]]?" · "+t("Episodio ","Episode ")+data.episodes[r.edge[0]]:"")+" · "+(assessment(r.edge[0])||qualifier(r.edge[5])):aff?name(r.a)+" / "+name(r.b)+" · "+layerLabel(r.kind!)+" · "+proofName(r.proof!)+" · "+r.hub+reconciliation(r.ref!):name(r.a)+" / "+name(r.b);
 const labelNode=(id:string)=>visible.has(id)?name(id):aff?id.replace(" · ",t(" · episodio "," · episode ")):id;
 const pick=(id:string)=>{search("");choose(id)};
 const selectNet=(key:string,label:string,value:string,update:(v:string)=>void,opts:string[][],all=t("Todas","All"))=><label className="min-w-0 text-sm">{label}<select data-net={key} className={cls+" mt-1 w-full min-w-0"} value={value} onChange={e=>{update(e.target.value);setClaim("")}}>{all&&<option value="">{all}</option>}{opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>;
 const scoped44=groups44.filter(([e,,, ,pairs])=>pairs.length>0&&sectionEntries.has(e));
 const links36=scoped44.filter(([e,l,,v])=>matchesEntry(e)&&(!layer||l.split("+").includes(layer))&&(!proof||v===proof)).sort((a,b)=>sortDoc(a[0],b[0])||Number(a[5])-Number(b[5]));
 const total44=(xs:Update44["groups"])=>xs.reduce((n,g)=>n+g[4].length,0);
 const docList=docs.filter(([e])=>matchesEntry(e)&&(catalog?.documentary[e]?.length||0)>1);
 const shownDoc=docList.find(([e])=>e===doc44)?.[0]||docList[0]?.[0]||"";
 const docMembers=catalog?.documentary[shownDoc]||[];
 const open44=(a:string)=>{reset();choose(a);setTab("people")};
 const entries36=Array.from(new Set(links36.map(x=>x[0])));
 const chosen36=entries36.includes(eventEntry)?eventEntry:entries36[0];
 const lineWidth=(n:number)=>1.5+2.1*Math.log2(Math.max(n,1));
 const unitOfWeight=occ?t("entradas compartidas","shared entries"):aff?(weightMode==="document"?t("episodios documentales","documentary episodes"):t("acontecimientos compartidos","shared events")):weights.unit(directWeight);
 const weightOf=(items:LinkRow[])=>aff||occ?new Set(items.map(r=>projected?historical(r.ref!,weightMode):r.hub)).size:weights.count(items,directWeight);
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




 const directCategories=families.filter(k=>edges.some(e=>meta.rows[e[0]]?.[4]===k)).map(k=>[k,familyLabel(k)]);
 const affiliationTypes=Object.entries(layers);
 const matches=filtered.slice(page*30,page*30+30);
 return <main className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 <header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}</h1><p className="mt-2 text-xl italic">Condaghe de Sanctu Petru de Silki <span className="text-base">(Condaghe di San Pietro di Silki)</span></p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los cuatro registros del Condaghe de Sanctu Petru de Silki. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the four registers of the Condaghe de Sanctu Petru de Silki. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
 {!data?<p className="my-8" role="status">{err?t("No se pudo cargar el atlas. Vuelva a cargar la página.","Unable to load the atlas. Please reload the page."):t("Cargando prosopografía…","Loading prosopography…")}</p>:<>
 <p className="mt-5 text-sm font-semibold">{t("Conjunto del atlas · cifras sin filtros","Entire atlas · unfiltered totals")}</p><div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[[people.length,t("Expedientes y referencias","Dossiers and references")],[docs.length,t("Entradas documentales","Documentary entries")],[edges.length,t("Afirmaciones directas en red","Direct assertions in networks")],[componentCount,t("Componentes de la red directa","Direct network components")]].map(([n,l])=><div key={String(l)} className={panel}><strong className="font-headline text-3xl text-primary">{Number(n).toLocaleString(en?"en-GB":"es-MX")}</strong><p className="text-sm">{l}</p></div>)}</div>
 <p className="mb-4 text-xs text-on-surface-variant">{t("R61 · La red conserva 2.832 afirmaciones y 2.693 vínculos reconstruidos. Las fichas conservan otras 196 menciones relacionales.","R61 · The network retains 2,832 assertions and 2,693 reconstructed ties. Dossiers preserve 196 further relational statements.")}</p>
 <nav className="mb-5 flex flex-wrap gap-2" aria-label={t("Herramientas","Tools")}>{tabs.map(([id,l])=><button key={id} type="button" onClick={()=>{setTab(id==="network"?lastMode:id);if(id!=="method"&&id!=="sources")setClaim("");if(id==="timeline"){setTimeOnlySelected(false);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}} aria-pressed={(id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)} className={btn+((id==="network"?activeNetwork&&!occ:id==="documents"?tab==="documents"||occ:tab===id)?" !bg-primary !text-on-primary":"")}>{l}</button>)}</nav>
 {tab==="method"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Metodología","Methodology")}</h2>
<Guide en={en} bon={false}/>
<section className="mt-4 space-y-3" data-method="silki61">
<h3 className="font-semibold">{t("R61 · Cómo leer las relaciones de Silki","R61 · Reading the Silki relationships")}</h3>
<p>{t("R61 revisa quince lecturas. La calificación expresa, inferida o probable se refiere al vínculo y a sus participantes. La eficacia indica si el texto relata una actuación, recoge una pretensión o consigna una decisión.","R61 revises fifteen readings. Explicit, inferred or probable describes the evidence for the tie and its participants. Legal effect distinguishes reported actions, claims and decisions.")}</p>
<p>{t("En §42 dos hermanos reciben una entrega conjunta. En §65 un colectivo de servos interviene en dos sustracciones de Furata, con continuidad inferida en la segunda. Por esa pareja se cuentan dos afirmaciones y dos acontecimientos en un asiento. En §72 la captura, los azotes y la expulsión se distinguen del juramento que los contextualiza. Los cuatro litigantes no se cuentan otra vez como quinto adversario colectivo.","In §42 two brothers receive one joint grant. In §65 a group of servos takes Furata twice, with continuity of agency inferred for the second taking. This pair contributes two assertions and two events in one entry. In §72 seizure, flogging and expulsion are distinguished from the related oath. The four litigants are not counted again as a fifth collective opponent.")}</p>
<p>{t("En §98 consta la entrega de Iusta. Se discute el permiso. En §245 dos formulaciones de parentesco representan un vínculo. En §324 la parte de Maria Flaca es el objeto del litigio. La contraparte de Massimilla son los hijos de Mariane de Castavar. En §348 se atribuye probablemente la penitencia a Petru Pirillu, enviado por el prior Bernardu.","In §98 Iusta’s handover is recorded. Permission is disputed. In §245 two kinship statements represent one tie. In §324 Maria Flaca’s share is the object of the suit. Massimilla’s opponents are the sons of Mariane de Castavar. In §348 Petru Pirillu, sent by Prior Bernardu, probably administered penance.")}</p>
<p>{t("Las 2.832 afirmaciones de la red representan 2.693 vínculos. Se distinguen 519 acontecimientos. En §§425 y 443, el mismo terreno de Urco, los mismos cónyuges y la conformidad de los hijos permiten reconstruir un episodio. Se conservan las dos formulaciones, don con gratificación y compra. Una relación sin episodio identificado sigue visible al contar afirmaciones.","The network contains 2,832 assertions representing 2,693 ties. It distinguishes 519 events. In §§425 and 443, the same land at Urco, the same spouses and their children’s consent support reconstructing a single episode. Both accounts survive, a gift with a reward and a purchase. A tie without an identified event remains visible when counting assertions.")}</p>
</section>
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Qué permite reconstruir el condaghe","What the condaghe allows us to reconstruct")}</h3><p className="mt-3 text-base leading-7">{en ? <>The <i>Condaghe de Sanctu Petru de Silki</i> brings together accounts of gifts, sales, exchanges, divisions of property and disputes of concern to several religious houses in Sardinia. For some of the people who appear in these records we know little more than their name, their mother’s name and the share of their labour that someone claimed. How can such uneven evidence help us reconstruct the relationships on which their social standing depended?</> : <>El <i>Condaghe de Sanctu Petru de Silki</i> reúne testimonios sobre donaciones, compraventas, permutas, particiones y pleitos que interesaban a varias casas religiosas de Cerdeña. En ellos aparecen personas de las que, en ocasiones, solo conocemos el nombre, el de su madre y la parte de su trabajo que alguien reclamaba. ¿Cómo reconstruir, con noticias tan desiguales, las relaciones de las que dependía su posición social?</>}</p>
<p className="mt-3 text-base leading-7">{t("Desde la perspectiva de la historia social relacional, la pregunta por la condición de una persona exige averiguar quién podía disponer de su trabajo, en virtud de qué derecho, frente a quién podía hacerlo valer y en qué circunstancias se impugnaba. La prosopografía permite reunir las noticias dispersas sobre una misma persona y comparar su trayectoria con las de otras. El punto de partida es cada intervención documentada. Que el monasterio reclamara un derecho, que la otra parte lo reconociera y que llegara a ejercerlo son cuestiones que requieren pruebas distintas.","A relational approach to social history asks who could lay claim to a person’s labour, on what grounds, against whom the claim could be upheld and under what circumstances it was challenged. Prosopography brings together scattered references to an individual and allows us to compare their experience with that of others. Each recorded action provides a starting point. A monastery’s claim to a right, its acknowledgement by another party and its eventual exercise each require evidence of their own.")}</p>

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

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Qué significa el grado de certeza","What the degree of certainty means")}</summary>
<p className="mt-3 text-base leading-7">{t("Las notas de identificación de las fichas expresan un juicio sobre la correspondencia entre menciones. Para interpretarlas conviene distinguir tres preguntas. ¿Se entiende el pasaje? ¿Sabemos a quién se refiere? ¿Qué permite concluir acerca de lo ocurrido? Una declaración puede leerse con seguridad aunque se discuta la identidad de quien la hizo o la veracidad de su contenido.","Identification notes assess the correspondence between mentions. Three questions matter here. Can we construe the passage? Can we identify its referent? What can we infer about what happened? The wording of a statement may be clear even where the identity of the speaker or the truth of the statement is disputed.")}</p>
<p className="mt-3 text-base leading-7">{en ? <><b>Well-supported identification.</b> The wording of the record or the convergence of specific clues distinguishes the referent from other candidates. Where an identification note is available, it gives the grounds for the attribution.</> : <><b>Identificación bien sustentada.</b> La formulación del testimonio o la convergencia de indicios específicos permite distinguir al referente de los demás candidatos. La ficha indica el fundamento de la atribución cuando se dispone de una nota de identificación.</>}</p>
<p className="mt-3 text-base leading-7">{en ? <><b>Probable identification from context.</b> Continuity of action, narrative voice or relationships favours one reading, although the evidence falls short of excluding an alternative.</> : <><b>Identificación probable por contexto.</b> La continuidad de una actuación, de una voz narrativa o de un conjunto de relaciones favorece una lectura, aunque falte una indicación que permita excluir del todo otra posibilidad.</>}</p>
<p className="mt-3 text-base leading-7">{en ? <><b>Unresolved identification.</b> The evidence is insufficient or conflicting. These descriptions express the strength of the available evidence. They carry no numerical probabilities. A particular relationship may remain uncertain even when the individuals are securely identified.</> : <><b>Identificación abierta.</b> Los indicios son insuficientes o contradictorios. Las denominaciones expresan la fuerza de la evidencia disponible. No se les asignan porcentajes de probabilidad. Una reserva sobre un vínculo concreto puede coexistir con una identificación personal bien fundada.</>}</p>
<p className="mt-3 text-base leading-7">{en ? <>Tedora illustrates the distinction. The succession of abbesses allows us to connect the activities of a Tedora who headed Asca and Silki. Another entry mentions the house of a <i>donna</i> Tedora. The name and title are compatible with the identification, but the passage gives insufficient grounds for attributing the house to the abbess. That reference is therefore kept separate (§422).</> : <>La diferencia se aprecia en el caso de Tedora. La sucesión de abadesas permite relacionar las actuaciones de una Tedora al frente de Asca y de Silki. En otro asiento se menciona la casa de una <i>donna</i> Tedora. El nombre y el tratamiento son compatibles con la identificación, pero el pasaje no basta para atribuir a la abadesa la casa allí mencionada. Por ello se conserva aparte esa referencia (§422).</>}</p>
</details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se datan las actuaciones","How actions are dated")}</summary>
<p className="mt-3 text-base leading-7">{en ? <>Six temporal dimensions distinguish the act, mention, personal status, relationship, copy and later interventions. A lawsuit may recall a gift made a generation earlier and may itself have been recorded years after judgement was given. Much of the <i>condaghe</i> gives no explicit date for the action. It may still be possible to establish a sequence or narrow down a period.</> : <>Se distinguen seis temporalidades. El acto, la mención, la condición personal y la relación pueden tener fechas distintas. La copia y las intervenciones posteriores pertenecen a la historia material del registro. Un pleito puede recordar una donación hecha una generación antes y haber quedado por escrito años después de la sentencia. En gran parte del <i>condaghe</i> falta una fecha expresa para la actuación. Aun así, a veces es posible establecer qué ocurrió antes y qué después, o acotar un intervalo.</>}</p>
<ol className="list-decimal space-y-3 pl-6 text-base leading-7"><li className="pl-1">{t("Se examinan el texto, la rúbrica y las fórmulas de apertura y cierre. Cuando aparece un año se determina a qué actuación o fase de escritura corresponde. Así, 1180 señala el comienzo del registro nuevo de Sanctu Petru, mientras que la rúbrica que menciona 1210 fecha la restitución de Ogothi (§392). Esta última fecha tampoco se extiende a la deuda que motivó la restitución.","Examine the text, rubric and opening and closing formulae. Where a year is given, establish which action or stage of writing it dates. Thus 1180 marks the beginning of the new register of Sanctu Petru, whereas the rubric giving the year 1210 dates the restitution of Ogothi (§392). The latter date cannot simply be extended to the debt that occasioned the restitution.")}</li>
<li className="pl-1">{t("A falta de una fecha expresa, se buscan sincronismos. Si un juez preside una asamblea o una abadesa interviene en el acto, la cronología de su mandato puede acotar la actuación. Antes de hacer coincidir dos mandatos hay que comprobar que los titulares intervienen en el mismo episodio y que su identificación se sostiene por razones independientes de la fecha que se intenta establecer.","In the absence of an explicit date, look for synchronisms. Where a ruler presides over an assembly or an abbess takes part in an act, their tenure may help date the proceedings. Before using the overlap between two terms of office, we need to establish that both officeholders took part in the same episode and that their identification rests on evidence independent of the proposed date.")}</li>
<li className="pl-1">{t("Se ordenan los antecedentes y las actuaciones posteriores. Una donación invocada en juicio hubo de preceder al pleito según el relato. La sucesión de generaciones, la minoría de edad o el recuerdo de una intervención anterior pueden dar un orden relativo sin proporcionar un año. Cuando los indicios solo fijan un límite, se conserva ese límite. Si ni siquiera es posible establecerlo, la actuación queda sin datación resoluble.","Establish the order of earlier and later actions. In the account of a dispute, a gift invoked in court must precede the proceedings. Generations, minority or recollection of an earlier action may establish relative order without supplying a year. Where the evidence gives only one chronological bound, that bound is retained. If even this is impossible, the action remains undated.")}</li>
</ol></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Cómo se formó el manuscrito","How the manuscript took shape")}</summary>
<p className="mt-3 text-base leading-7">{t("El códice que hoy se consulta reúne cuatro registros. Dos pertenecen a Sanctu Petru de Silki, el antiguo y el nuevo. Los otros proceden de Sanctu Imbiricu de Sauren (San Quirico di Sauren) y Sancta Maria de Cotronianu (Santa Maria di Cotronianu). Cada casa llevó sus noticias a la escritura en momentos distintos. Al renovar un registro se podían copiar actuaciones anteriores y, después, aprovechar los espacios disponibles para consignar otras nuevas. De ahí las distintas etapas de escritura que se superponen en el volumen.","The surviving codex brings together four registers. Two are the old and new registers of Sanctu Petru de Silki. The others come from Sanctu Imbiricu de Sauren (San Quirico di Sauren) and Sancta Maria de Cotronianu (Santa Maria di Cotronianu). Each house committed its records to writing at different times. When a register was renewed, earlier acts could be copied into it and new entries subsequently written in the space available. These successive stages of writing account for the different chronological layers in the volume.")}</p>
<p className="mt-3 text-base leading-7">{t("Para situar cada asiento se coteja la referencia a los folios de la edición con la reconstrucción de los cuadernos propuesta por Giovanni Strinna. Un cuaderno es un conjunto de hojas plegadas y reunidas para formar una unidad del libro. Los cambios de mano, las copias y las adiciones que distingue el estudio del manuscrito ayudan a situar la escritura. El atlas adopta esa reconstrucción y permite comparar el orden de los folios conservados con el que se propone para los cuadernos.","Each entry’s folio reference in the edition is compared with Giovanni Strinna’s reconstruction of the quires. A quire is a gathering of folded sheets forming a unit of the book. Changes of hand, copying and additions distinguished in the manuscript study help to place the writing in time. The atlas follows that reconstruction and allows readers to compare the present foliation with the proposed order of the gatherings.")}</p>
<p className="mt-3 text-base leading-7">{t("Los folios que hoy llevan los números 96–99 seguían originalmente al folio 71 vuelto. Al alternar entre los dos órdenes se aprecia qué fragmentos del registro antiguo de Silki eran contiguos antes de la encuadernación actual. Esa proximidad ayuda a leer la secuencia de escritura. Para establecer la sucesión de los actos hay que volver al contenido de cada asiento.","The leaves now numbered 96–99 originally followed the verso of folio 71. Switching between the two arrangements shows which parts of the old Silki register once lay together. Their proximity helps reconstruct the sequence of writing. Establishing the order of the acts requires a return to the contents of each entry.")}</p>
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
<p className="mt-2 leading-7">{t("Al precisar quiénes permanecían en Sanctu Petru, el §387 identifica a la esposa y a dos hijas de Gosantine Zinga. La anulación de la permuta no invalida por sí sola este testimonio familiar. La relación conyugal se consulta en Conyugalidad y sexualidad. Las dos filiaciones se exploran en Parentesco y en Genealogías.","In specifying who remained at Sanctu Petru, §387 identifies Gosantine Zinga’s wife and two daughters. Annulment of the exchange does not in itself invalidate this evidence of family relationships. The marital tie appears under Conjugal and sexual relations. Both father–daughter ties appear in Kinship and Genealogies.")}</p>
<details className="my-4 text-sm leading-6" data-assertions=""><summary className="cursor-pointer font-semibold text-primary">{t("Ver las 22 afirmaciones de estos siete asientos y el criterio aplicado a cada una","View the 22 assertions assessed in these seven entries and the reasons for each decision")}</summary>
<p className="my-2">{t("De las 22 afirmaciones examinadas en estos siete asientos, 9 cuentan en la red, 2 quedan en contexto y 11 se conservan solo en ficha.","Of the 22 assertions examined in these seven entries, 9 count in the network, 2 remain contextual and 11 are restricted to dossiers.")}</p>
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
<p className="my-3 text-sm leading-6">{t("En Estadísticas, la unidad de la red directa es la afirmación. Para las afiliaciones se cuenta cada pareja por episodio o por acontecimiento. En la vista bipartita una línea une a un participante con el episodio. En la proyección une a dos participantes. La posición en el dibujo facilita la lectura y no mide proximidad social. Los componentes de la cabecera agrupan a los referentes conectados por cadenas de afirmaciones directas, sin atender al sentido del predicado.","Statistics counts assertions in the direct network and pairs per episode or event for affiliations. In the bipartite view a line connects a participant to an episode. In the projection it connects two participants. Placement aids legibility and does not measure social proximity. The components in the header group referents connected by chains of direct assertions regardless of predicate direction.")}</p><p className="mt-4"><strong>{tabs[3][1]} · {modes[3][1]}</strong></p>
<p className="mt-2">{t("Esta consulta permite localizar a quienes figuran en una misma entrada. Un asiento puede recordar una donación y relatar un pleito posterior entre los descendientes de quienes participaron en ella. El donante y los litigantes coinciden en el texto aunque intervinieran en episodios distintos. Por eso la coocurrencia se consulta en Documentos y, por sí sola, no genera una relación en Redes.","This search finds people mentioned in the same entry. An entry may recall a gift and recount a later dispute among the descendants of those involved. The donor and the litigants appear in the same text even though they took part in different episodes. Co-occurrence is therefore available under Documents and on its own creates no tie in Networks.")}</p>
</div></details>

<details className="mt-5 border-t border-outline-variant/50 pt-4"><summary className="cursor-pointer font-headline text-lg font-bold leading-7 text-primary">{t("Alcance y límites de la consulta","Scope and limits of the evidence")}</summary>
<p className="mt-3 text-base leading-7">{t("Las casas religiosas conservaron noticias que podían servirles para administrar sus bienes y defender sus derechos. Un pleito puede hacernos visibles varias generaciones de una familia, mientras que de otras personas solo conocemos una actuación aislada. La frecuencia con que aparece alguien depende en parte de las circunstancias que llevaron a registrar y conservar esos actos.","Religious houses kept records that could help them administer property and defend their rights. A dispute may bring several generations of a family into view, while other individuals appear only once. The frequency with which someone appears depends in part on the circumstances that led to an act being recorded and the account preserved.")}</p>
<p className="mt-3 text-base leading-7">{t("Por ello el número de expedientes no equivale al de habitantes ni al de personas de condición servil. Para interpretar la posición de alguien en una red conviene abrir los testimonios que sostienen sus vínculos, distinguir la reiteración de un cargo de la diversidad de relaciones y contrastar el resultado con los expedientes que permanecen abiertos.","Dossier totals cannot serve as population figures or as counts of people of servile status. To interpret someone’s position in a network, examine the records underlying their ties, distinguish repeated appearances in one office from a variety of relationships and compare the result with unresolved identifications.")}</p>
</details>
</div></section>:tab==="sources"?<section className={panel}><div className="mx-auto max-w-3xl">
<h2 className={title}>{t("Fuentes y datos","Sources and data")}</h2>
<h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Cómo citar el atlas","How to cite the atlas")}</h3>
<p className="mt-3 leading-7">Fernández Aceves, Hervin (2026). <em>{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Silki","Prosopographical Atlas of Servitude and Personal Bondage in Silki")}</em>. México Medieval · R61. <a className="break-words text-primary underline" href="https://www.mexicomedieval.org/recursos/silki-prosopografia">https://www.mexicomedieval.org/recursos/silki-prosopografia</a></p>
<p className="mt-3 text-base leading-7">{t("Para citar una ficha, copie su referencia de citación e indique el asiento (§) y el folio. Para un vínculo directo, precise qué se afirma, acerca de quién y con qué reservas. Para una afiliación, identifique el episodio y el papel que comparten los participantes. Al citar un recuento, indique la fecha de consulta, la pestaña, el ámbito, los filtros y la unidad de cómputo. En una red especifique además el actante central, la profundidad y el criterio de recuento utilizado.","To cite a dossier, copy its citation reference and give the entry (§) and folio. For a direct tie, specify the statement, whom it concerns and any qualifications. For an affiliation, give the episode and the participants’ shared role. When citing a count, state the access date, tab, scope, filters and counting unit. For a network, also give the focal actor, depth and counting criterion used.")}</p><h3 className="mt-6 font-headline text-xl font-bold text-primary">{t("Texto, traducción y estudios del manuscrito","Text, translation and manuscript studies")}</h3><p className="mt-3 leading-7"><a className="text-primary underline" href="https://doi.org/10.1163/9789004750951_004">“The Condaghe of San Pietro di Silki”</a>, <em>Vernacular Documents of Medieval Sardinia</em> (Brill, 2026).</p>
<p className="mt-3 leading-7">Alessandro Soddu {t("y","and")} Giovanni Strinna (eds.), <a className="text-primary underline" href="https://www.ilisso.it/prodotti/libri/il-condaghe-di-san-pietro-silki-36927"><em>Il condaghe di San Pietro di Silki</em></a> (Ilisso, 2013).</p><p className="mt-3 text-base leading-7">{t("Para contrastar las identificaciones y situar las actuaciones se consultaron las tablas de titulares de cargos y la discusión cronológica de la edición de Soddu y Strinna (pp. 43–45). La distribución de los asientos por cuadernos y la distinción entre las etapas de escritura siguen el estudio de Strinna (pp. 49–51 y 66–69).","The lists of officeholders and the discussion of chronology in Soddu and Strinna’s edition (pp. 43–45) inform the assessment of identities and dates. The assignment of entries to quires and the distinction between stages of writing follow Strinna’s study (pp. 49–51 and 66–69).")}</p></div></section>:<>
<details key={tab} className="mb-4 text-sm"><summary className="cursor-pointer font-bold text-primary">{t("Cómo leer esta vista","How to read this view")}</summary>{tab==="people"&&<p className="mt-3 text-sm leading-6">{t("La ficha distingue actuaciones, atributos y lecturas en reserva. Compruebe quién formula cada pretensión.","The dossier distinguishes actions, attributes and readings under review. Check who makes each claim.")}</p>}{tab==="timeline"&&<p className="mt-3 text-sm leading-6">{t("Compruebe si el intervalo corresponde al acto, al registro o a la composición del manuscrito.","Check whether the interval concerns the act, the record or the compilation of the manuscript.")}</p>}{(tab==="documents"||occ)&&<p className="mt-3 text-sm leading-6">{t("Compartir un asiento no demuestra contacto. Compruebe si las menciones pertenecen al mismo episodio.","Sharing an entry does not establish contact. Check whether the mentions concern the same episode.")}</p>}{tab==="stats"&&<p className="mt-3 text-sm leading-6">{t("Una pareja puede aparecer en varias capas. La vista agregada cuenta cada unidad una vez por pareja.","A pair may appear in several layers. The aggregate view counts each unit once per pair.")}</p>}{activeNetwork&&!occ&&<p className="mt-3 text-sm leading-6">{t("Elija Relaciones directas para consultar lo que el texto afirma de un actante respecto de otro. Elija Relaciones indirectas por afiliación para explorar la participación en episodios compartidos. La distancia gráfica no mide cercanía social.","Choose Direct ties for statements about one actor in relation to another. Choose Indirect ties through affiliation to explore participation in shared episodes. Graphical distance does not measure social proximity.")}</p>}<button type="button" className={btn+" mt-3"} onClick={()=>setTab("method")}> {t("Metodología","Methodology")}</button></details>
 <div className="mb-5 flex flex-wrap items-center gap-3"><label className="min-w-0 max-w-full text-sm font-medium">{t("Grupo documental","Documentary group")} <select className={cls} value={section} onChange={e=>chooseSection(e.target.value)}><option value="">{t("Todas las secciones","All sections")}</option>{manuscriptSections.map(s=><option key={s[0]} value={s[0]}>{s[en?2:1]} · {s[3]}</option>)}</select></label><span className="text-xs text-on-surface-variant">{sectionEntries.size} {t("entradas en el ámbito seleccionado","entries in the selected scope")}</span>
 {unitFilter&&<button type="button" className={btn} data-unit-scope="" onClick={()=>chooseSection("")}>{unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en)} · {t("Quitar filtro de cuaderno u hoja","Clear quire or leaf filter")}</button>}</div>
 <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]"><section className={panel}>
 {activeNetwork&&<>
 <h2 className={title}>{occ?modes[3][1]:t("Redes","Networks")}</h2>
 {occ&&<button className={btn+" mt-3"} onClick={()=>setTab("documents")}>{t("Volver a documentos","Back to documents")}</button>}
 <div className="my-4 grid gap-3 sm:grid-cols-2">
 {!aff&&!occ&&<>
 {selectNet("directWeight",t("Unidad de ponderación","Weighting unit"),directWeight,setDirectWeight,weights.units,"")}
 {selectNet("grade",t("Fundamento de la afirmación","Evidential basis"),evidenceGrade,setGrade,weights.grades)}
 {selectNet("effect",t("Eficacia jurídica documentada","Documented legal effect"),effect,setEffect,weights.effects)}
 </>}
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
 {selectNet("actor",t("Actante central","Focal actor")+" ("+candidates.length+")",focusId,pick,(focusId&&!candidates.includes(focusId)?[focusId,...candidates]:candidates).map(a=>[a,name(a)+" · §"+byId.get(a)?.[2]]),t("Seleccionar expediente","Select dossier"))}
 {selectNet("entry",t("Entrada","Entry"),netEntry,setNetEntry,docs.filter(d=>scope.has(d[0])).map(d=>[d[0],source(d[0])]))}
 {selectNet("depth",gene?t("Pasos de parentesco","Kinship steps"):t("Grados de separación","Degrees of separation"),String(depth),v=>setDepth(+v),[1,2,3,4,5].map(n=>[String(n),String(n)]),"")}
 {selectNet("register",t("Registro y fase de escritura","Register and writing phase"),period,v=>{setPeriod(v);setNetEntry("")},phases,t("Todos","All"))}
 {selectNet("time",t("Evidencia cronológica del acto o registro","Chronological evidence for act or record"),dating,v=>{setDating(v);setNetEntry("")},temporalGroups.map(g=>[g[0],g[en?2:1]]))}
 </div>
 <button className={btn} onClick={()=>{clearNet();chooseSection("")}}>{t("Quitar filtros","Clear filters")}</button>
 
 <p className="my-3 text-sm">{occ?t("Coincidir en una entrada no demuestra contacto ni copresencia. Cada par cuenta una vez por entrada.","Sharing an entry does not establish contact or co-presence. Each pair counts once per entry."):aff&&projection?(weightMode==="document"?t("Cada episodio documental cuenta una vez por pareja, aunque el acto se repita en otra entrada.","Each documentary episode counts once per pair, even if another entry repeats the act."):t("El grosor cuenta acontecimientos compartidos. Las versiones paralelas del mismo acto cuentan una vez según el criterio elegido. Seleccione una línea para comparar las fuentes. La afiliación por sí sola no demuestra copresencia física.","Line width counts shared events. Parallel accounts of the same act count once under the selected criterion. Select a line to compare sources. Affiliation alone does not establish physical co-presence.")):aff?t("Cada línea conecta a un actante con un episodio. Al proyectar la red se conservan solo las parejas respaldadas por sus papeles. La copresencia se evalúa por separado.","Each line connects an actor to an episode. The projection retains only pairs supported by their roles. Co-presence is assessed separately."):gene?t("Esta vista ordena por generación las filiaciones, los vínculos entre abuelos y nietos, entre hermanos y entre tíos y sobrinos que se pueden situar. Para consultar la afinidad o los grados inciertos, vuelva a la red de parentesco.","This view arranges identifiable parent–child, grandparent–grandchild, sibling and aunt or uncle relationships by generation. Return to the kinship network for affinity or uncertain degrees of kinship."):t("Seleccione un vínculo para consultar su dirección, formulación y fuente.","Select a tie to see its direction, wording and source.")}</p>
 {!aff&&!occ&&<div className="mb-3 rounded border border-outline-variant/40 p-3 text-sm" data-net="direct-count" aria-live="polite">
 <strong>{weights.unit(directWeight)} · {weightOf(pool.filter(r=>!gene||!branch||(branch==="side")===collateral(r)))}</strong>
 <p>{t("Total del ámbito filtrado antes de centrar la red. Pulse una línea para ver sus testimonios.","Filtered total before centring the network. Select a line to inspect its evidence.")}</p>
 {directWeight==="family"&&<p>{t("Los asientos sin paralelo conocido cuentan provisionalmente por separado. La independencia no está demostrada.","Entries without a known parallel count separately on a provisional basis. Independence is not established.")}</p>}
 {directWeight==="event"&&<p>{t("Se muestran solo los vínculos con episodio identificado. La genealogía puede quedar vacía.","Only ties with an identified episode are shown. The genealogy may be empty.")}</p>}
 </div>}
 {focusId&&<h3 className="text-lg font-bold text-primary">{name(focusId)}</h3>}
 {!visible.size?<p role="status" className="my-4">{selected?t("Este actante no tiene vínculos con la selección actual. Su expediente sigue seleccionado.","This actor has no links in the current selection. The dossier remains selected."):t("Elija un actante para explorar su red.","Select an actor to explore their network.")}</p>:<>
 <div className="my-3 flex flex-wrap items-center gap-2 text-sm"><span data-net="summary">{visible.size} / {hops.size} {t("expedientes visibles","visible dossiers")}{projected&&<> · {segments.size} {t("vínculos no dirigidos","undirected ties")}{weightMode!=="document"&&<> · {eventCount} {eventCount===1?t("acontecimiento","event"):t("acontecimientos","events")}</>} · {hubs.length} {hubs.length===1?t("episodio registrado","recorded episode"):t("episodios registrados","recorded episodes")}</>}{!projected&&<> · {links.length} {occ?t("registros de pareja por entrada","pair–entry records"):aff?t("pares por episodio","pair–episode records"):t("afirmaciones","assertions")}</>}</span>
 <button className={btn} onClick={()=>setScale(x=>Math.max(.4,x-.2))}>−</button><button className={btn} onClick={()=>setScale(x=>Math.min(2,x+.2))}>+</button><button className={btn} onClick={()=>setScale(1)}>{t("Ajustar","Fit")}</button></div>
 {hops.size>visible.size&&<p>{t("El gráfico y su tabla se limitan a 90 expedientes. Los recuentos de Estadísticas abarcan el grupo o la unidad elegidos.","The graph and its table show up to 90 dossiers. Statistics covers the selected group or unit.")}</p>}
 <div className="max-h-[550px] overflow-auto border border-outline-variant/40" key={tab+selected+projection+depth+W+Ht} ref={el=>{if(el&&el.dataset.ready!=="1"){el.dataset.ready="1";if(projected)return;const p=point(selected);el.scrollTop=p.y*scale-el.clientHeight/2;el.scrollLeft=p.x*scale-el.clientWidth/2}}}>
 <svg data-net="graph" aria-label={modes.find(m=>m[0]===tab)?.[1]} width={W*scale} height={Ht*scale} style={projected?{width:scale*100+"%",maxWidth:"none",height:"auto",minWidth:0}:{maxWidth:"none"}} viewBox={"0 0 "+W+" "+Ht}>
 {[...segments].map(([k,{a,b,items}])=>{
  const p=point(a),z=point(b),weight=weightOf(items);
  const path="M"+p.x+","+p.y+(projected?" L"+z.x+","+z.y:p.y===z.y&&gene?" q"+(z.x-p.x)/2+",-88 "+(z.x-p.x)+",0":p.x===z.x&&!gene?" q-185,"+(z.y-p.y)/2+" 0,"+(z.y-p.y):" L"+z.x+","+z.y);
  const descendants=new Set(items.flatMap(({edge})=>edge?(forwardDescent.has(edge[2])?[edge[4]]:reverseDescent(edge[2])?[weights.node(edge[3])]:[]):[]));
  const parent=descendants.size===1;
  const child=parent?[...descendants][0]:"";
  const side=child===b ? .66 : .34;
  return <g key={k} data-weight={weight} data-pair={k} role="button" tabIndex={0} aria-label={labelNode(a)+" / "+labelNode(b)+" · "+weight} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setClaim(k)}}} className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-primary" onClick={()=>setClaim(k)}><title>{labelNode(a)+" / "+labelNode(b)+" · "+weight}</title><path d={path} stroke="transparent" strokeWidth={10} fill="none"/><path d={path} stroke={claim===k?"#bd4a1a":occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(weight)} opacity={claim===k?1:projected?(segments.has(claim) ? 0.24 : visible.size>16 ? .35 : .66):.62} strokeDasharray={occ||items.some(r=>r.edge&&data.M[r.edge[2]]==="union")?"5 4":undefined} fill="none"/>{parent&&(gene||p.x!==z.x)&&<circle cx={p.x+(z.x-p.x)*side} cy={p.y+(z.y-p.y)*side} r="4" fill="#65365c"/>}</g>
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
 {!bip&&<div className="my-3 flex flex-wrap items-center gap-3 text-xs" data-net="legend"><span>{t("Grosor según el número de ","Line width by number of ")}{unitOfWeight}</span>
 {[1,2,3,5].map(n=><span key={n} className="inline-flex items-center gap-1"><svg width="33" height="12" aria-hidden="true"><path d="M0 6H33" stroke={occ?"#69768c":aff?"#337970":"#65365c"} strokeWidth={lineWidth(n)} strokeDasharray={occ?"5 4":undefined}/></svg>{n}</span>)}</div>}
 {!aff&&!occ&&<p className="mt-2 text-xs">{t("El punto, cuando aparece, señala al descendiente. El trazo discontinuo indica que al menos una afirmación pertenece a Conyugalidad y sexualidad. Compruebe si se trata de una solicitud, un acuerdo, una alegación o una unión documentada.","A dot, where shown, marks the descendant. A dashed line indicates at least one assertion under Conjugal and sexual relations. Check whether it concerns a request, an agreement, a claim or a recorded union.")}</p>}
 <p className="mt-2 text-xs">{t("Pulse un nombre para centrar la red. Pulse una línea para ver la evidencia.","Select a name to centre the network or a line to inspect the evidence.")}</p>
 {claim&&<div className="my-3 max-h-64 overflow-auto bg-primary/5 p-3 text-sm" aria-live="polite">{!bip&&segments.has(claim)&&<p className="font-bold">{t("Peso","Weight")} · {weightOf(segments.get(claim)!.items)}{projected&&<> · {t("Episodios documentales","Documentary episodes")} · {segments.get(claim)!.items.length}</>}</p>}{(segments.get(claim)?.items||links.filter(r=>r.hub===claim)).map((r,i)=><p key={i} className="mb-2">{describe(r)} · {source(r.e)} · {materialLabel(r.e)} {chronLabel(r.e)}</p>)}</div>}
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
 <p className="mt-2">{t("Explícita. El texto sitúa a ambos en el mismo acto, como a los testigos de la compra en §9. La segunda lista corresponde al deslinde.","Explicit. The text places both people at the same event, as with the witnesses to the purchase in §9. The second list concerns the boundary survey.")}</p>
 <p className="mt-2">{t("Inferida. La actuación narrada permite proponer su presencia conjunta, como en la audiencia durante la asamblea de §2.","Inferred. The narrative suggests that both were present, as at the hearing during the assembly in §2.")}</p>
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
 <p className="mt-3 text-sm">{t("Ser testigo es un atributo de la persona en un acto. Para encontrar a quienes atestiguaron juntos, elija Factoides relacionales, Relaciones indirectas por afiliación y Testimonio conjunto. Para consultar parentesco, intercambios u otros vínculos expresados en la fuente, elija Relaciones directas.","Acting as a witness is an attribute of a person in a particular event. To find people who witnessed an act together, select Relational factoids, Indirect ties through affiliation and Co-witnessing. For kinship, exchanges and other ties stated in the source, select Direct ties.")}</p><div className="mt-4 grid gap-2 sm:grid-cols-2"><label className="text-sm">{t("Nombre o referencia","Name or reference")}<input className={cls+" mt-1 w-full min-w-0"} value={q} onChange={e=>{setQ(e.target.value);setPage(0)}} placeholder="Maria, Susanna, Mabrikellu"/></label><label className="text-sm">{t("Clase de factoide","Factoid class")}<select className={cls+" mt-1 w-full min-w-0"} value={kind} onChange={e=>{setKind(e.target.value);setVia("");setPersonProof("");setFamily("");setTerm("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option>{categories.map(g=><option key={g} value={g}>{groupTitle(g)}</option>)}</select></label><label className="text-sm">{t("Entrada","Entry")}<select className={cls+" mt-1 w-full min-w-0"} value={entry} onChange={e=>{setEntry(e.target.value);setPage(0)}}><option value="">{t("Todas las entradas","All entries")}</option>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><option key={d[0]} value={d[0]}>{d[0]} · {d[1]}</option>)}</select></label>{kind==="R"&&<label className="text-sm">{t("Tipo de relación","Relationship type")}<select className={cls+" mt-1 w-full"} value={via} onChange={e=>{setVia(e.target.value);setPersonProof("");setFamily("");setRole("");setPage(0)}}><option value="">{t("Todos","All")}</option><option value="direct">{modes[0][1]}</option><option value="indirect">{modes[1][1]}</option></select></label>}{kind==="R"&&via==="direct"&&<label className="text-sm">{t("Categoría de relación directa","Direct relationship category")}<select className={cls+" mt-1 w-full"} value={family} onChange={e=>{setFamily(e.target.value);setRole("");setPage(0)}}><option value="">{t("Todas las categorías","All categories")}</option>{directCategories.map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></label>}{(kind==="A"||(kind==="R"&&via==="indirect"))&&<label className="text-sm">{kind==="A"?t("Atributo","Attribute"):t("Tipo de afiliación","Affiliation type")}<select className={cls+" mt-1 w-full min-w-0"} value={role} onChange={e=>{setRole(e.target.value);setTerm("");setPage(0)}}><option value="">{t("Todos","All")}</option>{(kind==="R"?affiliationTypes.map(([k])=>"i:"+k):options(kind)).filter(p=>!family||data.M[p]===family).map(x=><option key={x} value={x}>{roleLabel(x)}</option>)}</select></label>}{kind==="R"&&via==="indirect"&&proofFilter(personProof,v=>{setPersonProof(v);setPage(0)})}{kind==="A"&&role&&!role.startsWith("a:")&&terms.some(Boolean)&&<label className="text-sm">{t("Término o valor","Term or value")}<select className={cls+" mt-1 w-full min-w-0"} value={term} onChange={e=>{setTerm(e.target.value);setPage(0)}}><option value="">{t("Todos","All")}</option>{terms.map(x=><option key={x} value={x}>{data.T[x]?.[en?1:0]||x}</option>)}</select></label>}</div><div className="my-4 flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{filtered.length} {filtered.length===1?t("resultado","result"):t("resultados","results")}</span><button className={btn} onClick={reset}>{t("Restablecer","Reset")}</button></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b"><tr><th className="p-2">{t("Nombre o referencia","Name or reference")}</th><th className="p-2">{t("Entradas de la ficha","Dossier entries")}</th><th className="p-2">{t("Registros de la ficha","Dossier records")}</th></tr></thead><tbody>{matches.map(p=><tr key={p[0]} className={"border-b border-outline-variant/20 "+(selected===p[0]?"bg-primary/10":"")}><td className="p-2"><button className="text-left font-medium text-primary underline underline-offset-2" onClick={()=>choose(p[0])}>{name(p[0])}</button></td><td className="p-2">{p[2]}</td><td className="p-2">{p[3]}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!page} onClick={()=>setPage(x=>x-1)}>←</button><span>{page+1} / {Math.max(1,Math.ceil(filtered.length/30))}</span><button className={btn} disabled={(page+1)*30>=filtered.length} onClick={()=>setPage(x=>x+1)}>→</button></div></>}

 {tab==="timeline"&&<>
 <h2 className={title}>{t("Cronología y composición documental","Chronology and documentary composition")}</h2>
 <div className="mt-3 max-w-3xl space-y-3 text-base leading-7">
 <p>{t("Muchos asientos del condaghe carecen de fecha expresa. Un mismo relato puede referir una donación, un pleito posterior y el fallo. Para fecharlos se examina qué actuación corresponde a cada indicación temporal, quién interviene en ella y qué se conoce del periodo en que desempeñó su cargo. A veces solo se puede establecer el orden de los hechos.","Many entries in the condaghe lack an explicit date. A single account may describe a gift, a later dispute and the judgement. Dating them involves asking which action each time reference concerns, who took part and what is known about their time in office. Sometimes only the sequence of events can be established.")}</p>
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
 <div className="mt-6 border-t border-outline-variant/30 pt-4"><h3 className="font-headline text-xl font-bold text-primary">{unitFilter?unitLabel(manuscriptUnits.find(u=>u.id===unitFilter)!,en):section?manuscriptSections.find(s=>s[0]===section)?.[en?2:1]:t("Todas las entradas","All entries")}</h3><p className="my-3 text-sm leading-6">{t("Los totales y los accesos siguientes corresponden al grupo documental o a la unidad manuscrita. Los filtros de la tabla inferior se aplican solo a esa tabla.","The totals and links below refer to the documentary group or manuscript unit. The filters beneath them apply only to the table.")}</p><p className="mt-2 text-sm">{sectionEntries.size} {t("entradas del grupo o unidad","entries in the group or unit")} · {people.filter(p=>p[2].split(",").some(id=>sectionEntries.has(id))).length} {t("expedientes vinculados a entradas","dossiers linked to entries")} · {sectionEdges.length} {t("afirmaciones directas en red","direct assertions in networks")}</p><div className="mt-3 flex flex-wrap gap-2">{[["people",t("Expedientes","Dossiers")],["network",t("Redes","Networks")],["documents",t("Documentos","Documents")],["stats",t("Estadísticas","Statistics")]].map(([id,l])=><button key={id} className={btn} onClick={()=>{reset();clearNet();setTab(id);setNetworkFamily("")}}>{l}</button>)}</div></div>
 <div className="mt-5 flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timeOnlySelected&&!!current} disabled={!current} onChange={e=>{setTimeOnlySelected(e.target.checked);setTimePage(0);setTimeEntry("")}}/>{t("Limitar la tabla al expediente seleccionado","Limit the table to the selected dossier")}</label></div>
 <div className="mt-4 flex flex-wrap items-end gap-3"><label className="min-w-[180px] flex-1 text-sm">{t("Buscar entrada exacta (§) o contexto","Search exact entry (§) or context")}<input className={cls+" mt-1 w-full min-w-0"} value={timeQuery} onChange={e=>{setTimeQuery(e.target.value);setTimePage(0);setTimeEntry("")}} placeholder="§442, Gunnari, 1210"/></label><label className="text-sm">{t("Evidencia cronológica del acto o registro","Chronological evidence for act or record")}<select className={cls+" mt-1 block"} value={timeGroup} onChange={e=>{setTimeGroup(e.target.value);setTimePage(0);setTimeEntry("")}}><option value="">{t("Todas","All")}</option>{temporalGroups.map(([id,es,eng])=><option key={id} value={id}>{en?eng:es}</option>)}</select></label><button className={btn} onClick={()=>chooseSection("")}>{t("Restablecer","Reset")}</button></div>
 {activeTimeDoc&&<article className="my-4 border border-primary/40 bg-surface-container-lowest p-4"><div className="flex justify-between gap-2"><h3 className="font-headline text-lg font-bold text-primary">{source(timeEntry)}</h3><button className={btn} onClick={()=>setTimeEntry("")}>{t("Cerrar","Close")}</button></div><dl className="mt-3 space-y-2 text-sm"><div><dt className="font-bold">{t("Sección manuscrita","Manuscript section")}</dt><dd>{materialLabel(timeEntry)||sectionLabel(timeEntry)}</dd></div><div><dt className="font-bold">{t("Contexto de registro","Recording context")}</dt><dd>{contextLabel(timeEntry)}</dd></div>{chronLabel(timeEntry)&&<div><dt className="font-bold">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</dt><dd>{chronLabel(timeEntry)}</dd></div>}</dl><p className="mt-3 text-xs">{t("El horizonte de registro no equivale a la fecha de los actos.","The recording horizon is not the date of the acts.")}</p><button className={btn+" mt-3"} onClick={()=>browseTimeEntry(timeEntry)}>{t("Consultar expedientes de la entrada","Browse entry dossiers")} ({people.filter(p=>p[2].split(",").includes(timeEntry)).length})</button></article>}
 <p className="my-3 text-sm" aria-live="polite">{timeResults.length} {t("entradas","entries")}</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">{t("Entrada y referencia","Entry and reference")}</th><th className="p-2">{t("Sección y contexto de registro","Section and recording context")}</th><th className="p-2">{t("Evidencia cronológica y contexto","Chronological evidence and context")}</th></tr></thead><tbody>{timeResults.slice(timePage*25,timePage*25+25).map(d=><tr key={d[0]} className="border-b border-outline-variant/20"><td className="p-2"><button className="text-left font-medium text-primary underline" onClick={()=>setTimeEntry(d[0])}>{source(d[0])}</button></td><td className="p-2"><strong>{materialLabel(d[0])||sectionLabel(d[0])}</strong><p className="text-xs">{contextLabel(d[0])}</p></td><td className="p-2">{chronLabel(d[0])}</td></tr>)}</tbody></table></div><div className="mt-4 flex items-center gap-3 text-sm"><button className={btn} disabled={!timePage} onClick={()=>setTimePage(p=>p-1)}>{t("Anterior","Previous")}</button><span>{timePage+1} / {Math.max(1,Math.ceil(timeResults.length/25))}</span><button className={btn} disabled={(timePage+1)*25>=timeResults.length} onClick={()=>setTimePage(p=>p+1)}>{t("Siguiente","Next")}</button></div><p className="mt-3 text-xs">{t("Orden de entradas, no de acontecimientos.","Entry order, not event order.")}</p>
 </>}
 {tab==="documents"&&<><h2 className={title}>{t("Referencias documentales","Documentary references")}</h2><p className="my-3 text-sm leading-6">{t("Cada fila localiza un asiento en la edición y en el códice. Seleccione su número para ver la cronología y acceder a los expedientes. La coocurrencia requiere al menos dos referentes distintos en el mismo asiento, incluso si intervinieron en episodios diferentes.","Each row locates an entry in the edition and the codex. Select its number to see its chronology and open the dossiers. Co-occurrence requires at least two distinct referents in one entry, even if they took part in different episodes.")}</p><button className={btn+" mt-3"} data-net="co" onClick={()=>{clearNet();setDocProjection(false);setTab("occurrence")}}>{modes[3][1]}</button><div className="mt-4 max-h-[650px] overflow-auto"><table className="w-full text-left text-sm"><tbody>{docs.filter(d=>sectionEntries.has(d[0])).map(d=><tr key={d[0]} className="border-b"><td className="p-2"><button className="text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setTimeOnlySelected(false);setTimeEntry(d[0]);setTimeQuery("");setTimeGroup("");setTimePage(0)}}>{d[0]}</button></td><td className="p-2">{d[1]}</td><td className="p-2">{materialLabel(d[0])||sectionLabel(d[0])}</td></tr>)}</tbody></table></div></>}
 {tab==="stats"&&<><h2 className={title}>{t("Relaciones indirectas por afiliación","Indirect ties through affiliation")}</h2><p className="mt-3 text-sm">{t("Se cuentan parejas dentro de cada episodio o acontecimiento del ámbito seleccionado. Una pareja puede figurar en varias categorías y cuenta una vez en el total de esa unidad. Los botones abren la red correspondiente. El gráfico muestra el entorno del actante elegido.","Pairs are counted within each episode or event in the selected scope. A pair may fall into several categories and counts once in the total for that unit. The buttons open the corresponding network. The graph shows the selected actor’s neighbourhood.")}</p><details className="my-4 text-sm"><summary className="cursor-pointer font-bold">{t("Concordancia de entradas paralelas","Concordance of parallel entries")}</summary><p className="mt-2">{t("La concordancia identifica actos o pasajes comunes. Solo las parejas documentadas en la misma actuación pueden cambiar de peso. Cuando la equivalencia queda abierta, los episodios se cuentan por separado. Las lecturas en reserva de los expedientes quedan excluidas.","The concordance identifies shared acts or passages. Only pairs recorded in the same activity can change weight. Episodes are counted separately where their equivalence is unresolved. Dossier readings held in reserve are excluded.")}</p>{Object.entries(catalog?.matches46||{}).filter(([,m])=>m[0].some(e=>sectionEntries.has(e))).map(([id,[entries,grade,es,eng]])=><p key={id} className="my-2 border-t pt-2"><strong>§§{entries.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</strong> · {en?eng:es}</p>)}</details><p className="my-3 font-bold">{t("Pares por acontecimiento · coincidencias altas y probables","Pair–event records · high-confidence and probable matches")} · {historyCount()} · {t("Solo coincidencias de alta confianza","High-confidence matches only")} · {historyCount("","strict")}</p><p>{total44(scoped44)} {t("pares por episodio","pair–episode records")} · {total44(scoped44.filter(g=>g[1].includes("+")))} {t("con varias afiliaciones","with multiple affiliations")} · {scoped44.reduce((n,g)=>n+g[4].length*g[1].split("+").length,0)} {t("al sumar las categorías","when summed across categories")}</p><div className="my-5 grid gap-3 sm:grid-cols-2">{Object.entries(layers).map(([k,v])=>{const sets=groups44.filter(([e,l])=>sectionEntries.has(e)&&l.split("+").includes(k));return <button key={k} className={btn} onClick={()=>{clearNet();setLayer(k);setProof("");setEventEntry("");setTab("affiliation")}}>{v} · {historyCount(k)} {t("pares por acontecimiento (altas y probables)","pair–event records (high-confidence and probable)")} · {total44(sets)} {t("pares por episodio","pair–episode records")}</button>})}</div><h3 className="font-bold">{t("Evidencia de copresencia","Evidence of co-presence")} · {total44(scoped44)} {t("pares por episodio","pair–episode records")}</h3><div className="my-4 flex flex-wrap gap-2">{Object.keys(catalog?.evidence44||{}).map(k=><button key={k} className={btn} onClick={()=>{clearNet();setProof(k);setLayer("");setEventEntry("");setTab("affiliation")}}>{proofName(k)} · {total44(scoped44.filter(g=>g[3]===k))}</button>)}</div><h2 className={title}>{t("Relaciones directas por categoría","Direct ties by category")}</h2><p className="mt-2 font-semibold" data-direct-total="">{sectionEdges.length} {t("afirmaciones directas en red","direct assertions in networks")}</p><p className="mt-3 text-sm text-on-surface-variant">{t("Recuento de relaciones directas entre referentes de la selección, incluidas lecturas contextuales y alegaciones, no de vínculos únicos ni de personas. Se conservan los términos sardos cuando su equivalencia moderna no es inequívoca; las uniones no implican necesariamente matrimonio.","Count of selected direct relationships between referents, including contextual readings and claims, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}</p><p className="my-3 text-sm">{t("Cada afirmación se cuenta una vez en su categoría principal. Selecciona una categoría para explorar su red.","Each assertion counts once in its main category. Select a category to explore its network.")}</p>
 {families.map(k=>{const n=sectionEdges.filter(e=>meta.rows[e[0]]?.[4]===k).length;return <button type="button" disabled={!n} key={k} className="block w-full border-b py-3 text-left text-primary hover:bg-primary/5 disabled:opacity-60" onClick={()=>{clearNet();setNetworkFamily(k);setClaim("");setTab("network")}}><span className="flex items-baseline justify-between gap-4 text-sm"><span>{familyLabel(k)}</span><span className="shrink-0 tabular-nums">{n}</span></span><span className="mt-1 block h-3 bg-primary/10"><span className="block h-full bg-primary" style={{width:n/Math.max(1,sectionEdges.length)*100+"%"}}/></span></button>})}</>}
 </section><aside className={panel}><h2 className={title}>{t("Ficha prosopográfica","Prosopographic dossier")}</h2>{current?<><p data-dossier-scope="" className="mt-2 text-xs">{t("Ficha completa","Full dossier")}{tab==="people"&&!filtered.includes(current)&&t(" · fuera de los resultados actuales"," · outside the current results")}</p><p className="mt-3 font-headline text-xl text-primary">{name(current[0])}</p>
 {current[2].split(",").filter(e=>readings54[e]).map(e=>{const note=readings54[e];return <details key={e} data-reading={e} className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">§{e} · {t("Lectura del pasaje","Reading of the passage")}</summary><p className="mt-2">{note[en?1:0]}</p><p className="mt-2">{t("Sardo","Sardinian")} · <i lang="sc">{note[2]}</i></p><p>{t("Traducción inglesa","English translation")} · <i lang="en">{note[3]}</i></p><p>{t("Comparar con","Compare with")} {note[4]}</p></details>})}
 {readings50[current[0]]&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{t("Forma del nombre","Name form")}</summary><p className="mt-2">{readings50[current[0]][en?3:2]}</p></details>}
 {identity&&<details className="my-3 rounded border border-outline-variant/50 p-3 text-sm"><summary className="cursor-pointer font-semibold">{identity[2]==="alta"?t("Identificación bien sustentada","Well-supported identification"):identity[2]==="contextual"?t("Identificación probable por contexto","Probable identification from context"):t("Identificación abierta","Unresolved identification")}</summary><p className="mt-2">{identity[en?1:0]}</p>{identity[2]==="contextual"&&<p className="mt-2">{t("La red reúne estas menciones bajo una hipótesis de identidad. El criterio de ponderación distingue acontecimientos.","The network groups these mentions under a proposed identification. The weighting criterion distinguishes events.")}</p>}</details>}
 {catalog?.review47.map(key=>{
 const [ee,grade,es,eng]=catalog.matches46[key];
 if(!ee.some(e=>current[2].split(",").includes(e)))return null;
 return <details key={key} className="my-3 text-sm leading-relaxed"><summary className="cursor-pointer font-bold">{t("Entradas paralelas","Parallel entries")} · §§{ee.join(", ")} · {grade==="alta"?t("Confianza alta","High confidence"):grade==="probable"?t("Probable","Probable"):t("En reserva","Unresolved")}</summary><p className="pt-2">{en?eng:es}</p></details>
 })}<details className="mb-3 text-xs"><summary>{t("Referencia para citar la ficha","Dossier citation reference")}</summary>Silki · {name(current[0])} · {current[0]} · §{current[2].split(",").join(", §")}</details>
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

 <div className="flex flex-wrap gap-2">{[...modes.slice(0,2),["timeline",t("Temporalidades del expediente","Dossier temporalities")]].map(([id,l])=><button className={btn} key={id} onClick={()=>{setTab(id);clearNet();if(id==="network"&&family==="kin")setNetworkFamily("kin");if(id==="timeline"){setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry("");setTimePage(0)}}}>{l}</button>)}</div><h3 className="mt-5 font-bold">{t("Evidencia documental","Documentary evidence")}</h3>{current[2].split(",").sort(sortDoc).map(id=><div key={id} className="mt-2 border-b border-outline-variant/20 pb-2 text-sm"><button className="text-left text-primary underline" onClick={()=>{setTab("timeline");setUnitFilter("");setSection(byDoc.get(id)?.[2]??"");setTimeOnlySelected(true);setTimeGroup("");setTimeQuery("");setTimeEntry(id);setTimePage(0)}}>{source(id)}</button><p className="mt-1 text-xs text-on-surface-variant">{materialLabel(id)||sectionLabel(id)}{chronLabel(id)&&<span className="mt-1 block">{chronLabel(id)}</span>}</p></div>)}{current[4].filter(f=>f[2].startsWith("i:")).map(f=><div className="mt-3 text-sm" key={f[5]}><h3 className="font-bold">{modes[1][1]} · §{f[1]} · {roleLabel(f[2])} · {proofName(groups44[Number(f[5].slice(6))][3])}</h3>{linked(f[5],selected).map(a=><button key={a} className="mr-3 text-primary underline" onClick={()=>choose(a)}>{name(a)}</button>)}</div>)}<h3 className="mt-5 font-bold">{t("Afirmaciones directas incluidas en la red","Direct assertions included in the network")} ({currentEdges.length})</h3>{currentEdges.length?currentEdges.map(e=><div key={e[0]} className="border-b py-2 text-sm"><button onClick={()=>setClaim(e[0])} className="text-left text-primary underline">{domain(e[2])} · {relationLabel(e[2])} · §{e[1]}</button><button onClick={()=>choose(e[3]===selected?e[4]:e[3])} className="block text-left font-medium text-primary">{name(e[3]===selected?e[4]:e[3])}</button></div>):<p className="text-sm mt-2">{t("La red directa no incluye afirmaciones para este expediente.","The direct network includes no assertions for this dossier.")}</p>}</>:<p className="mt-3 text-sm">{t("Seleccione un resultado para consultar su ficha, red, genealogía o trayectoria.","Select a result to inspect its dossier, network, genealogy or trajectory.")}</p>}{claim&&(()=>{const e=edges.find(x=>x[0]===claim);return e?<div className="mt-5 border-t pt-4"><h3 className="font-bold">{t("Afirmación","Assertion")}</h3><p className="mt-2 text-sm">{relationText(e)}</p><p className="text-sm">{qualifier(e[5])} · {source(e[1])}</p><details className="mt-2 text-xs text-on-surface-variant"><summary>{t("Identificador técnico","Technical identifier")}</summary><code>{e[0]}</code></details><button className={btn+" mt-2"} onClick={()=>setClaim("")}>{t("Cerrar","Close")}</button></div>:null})()}</aside></div></>}</>}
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
