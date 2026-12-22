// Codicological reading of the public edition's folio locators.
// Strinna, introductory study, pp. 49–51, 66–69. These are reconstructed
// surviving material units named by modern folio, not current fascicle numbers.
export type ManuscriptUnit = {
  id: string; register: "CSP1"|"CSQ"|"CSM"|"CSP2"; from: number; to: number;
  kind: "fragment"|"quaternion"|"binion"|"leaf"|"defective"; order: number; color: string;
};
const colors = { CSP1:"#365e54", CSQ:"#496a85", CSM:"#75546b", CSP2:"#8b542f" };
const make = (register:ManuscriptUnit["register"],from:number,to:number,kind:ManuscriptUnit["kind"],order:number):ManuscriptUnit => ({id:"F"+from,register,from,to,kind,order,color:colors[register]});
export const manuscriptUnits: ManuscriptUnit[] = [
  make("CSP1",1,7,"fragment",0),
  ...Array.from({length:8},(_,i)=>make("CSP1",8+8*i,15+8*i,"quaternion",i+1)),
  make("CSQ",72,79,"quaternion",10),make("CSM",80,87,"quaternion",11),
  make("CSP2",88,95,"quaternion",12),make("CSP1",96,99,"binion",9),
  make("CSP2",100,106,"defective",13),make("CSP2",107,114,"quaternion",14),
  make("CSP2",115,122,"quaternion",15),make("CSP2",123,123,"leaf",16),
  make("CSP2",124,124,"leaf",17),make("CSP2",125,125,"leaf",18),
];
export function unitsForLocator(locator:string):ManuscriptUnit[]{
  // Work with attested endpoints. Never fill a numeric interval across a displaced quire.
  const folios=Array.from(locator.split("·")[0].matchAll(/(\d+)[rv]/g),m=>Number(m[1]));
  return [...new Set(folios.map(f=>manuscriptUnits.find(u=>f>=u.from&&f<=u.to)).filter((u):u is ManuscriptUnit=>!!u))];
}
export function registerName(r:string,en:boolean){
  const names:Record<string,[string,string]>={CSP1:["CSP1 · Sanctu Petru, registro antiguo","CSP1 · Sanctu Petru, old register"],CSQ:["CSQ · Sanctu Imbiricu de Sauren","CSQ · Sanctu Imbiricu de Sauren"],CSM:["CSM · Sancta Maria de Cotronianu","CSM · Sancta Maria de Cotronianu"],CSP2:["CSP2 · Sanctu Petru, registro nuevo","CSP2 · Sanctu Petru, new register"]};
  return names[r]?.[en?1:0]??r;
}
export function unitLabel(u:ManuscriptUnit,en:boolean){
  const labels:Record<ManuscriptUnit["kind"],[string,string]>={fragment:["cuaternión mutilado","defective quaternion"],quaternion:["cuaternión","quaternion"],binion:["binión","binion"],leaf:["hoja originalmente suelta","originally loose leaf"],defective:["cuaternión mutilado","defective quaternion"]};
  return u.register+" · "+labels[u.kind][en?1:0]+" · ff. "+u.from+(u.from===u.to?"":"–"+u.to);
}
export function unitContext(u:ManuscriptUnit,en:boolean){
  const i=en?1:0;
  if(u.from===1)return ["Cuaderno antepuesto, copia de la primera mitad del siglo XIII.","Prefixed quire, copied in the first half of the thirteenth century."][i];
  const contexts={CSP1:["Renovación iniciada en 1147–1154 y continuaciones.","Renewal begun in 1147–1154 and later additions."],CSQ:["Renovación entre 1154 y 1170 y adiciones.","Renewal between 1154 and 1170 and later additions."],CSM:["Renovación hacia 1147–1154 y adiciones.","Renewal c. 1147–1154 and later additions."],CSP2:["Compilación iniciada en 1180, continuada hasta mediados del siglo XIII.","Compilation begun in 1180, continued to the mid-thirteenth century."]};
  return contexts[u.register][i];
}
export const silkiHighlights: Record<string,[string,string]> = {
  "2":["Donación anterior de Mariano I y litigio posterior de Massimilla.","Earlier donation by Mariano I and subsequent litigation under Massimilla."],
  "19":["Delimitación de Arave, continuación desplazada en 115v según Strinna (p. 51); véase §412.","Boundary description of Arave, displaced continuation at 115v according to Strinna (p. 51); see §412."],
  "83":["Préstamo de Sarra, reclamación ante Costantino I (ca. 1082–1127), entrega de Dorgotori de Rosa en pago y donación posterior a Sanctu Petru. Véase Soddu, p. 25, n. 90.","Sarra’s loan, claim before Costantino I (c. 1082–1127), Dorgotori de Rosa delivered in payment and subsequently donated to Sanctu Petru. See Soddu, p. 25, n. 90."],
  "243":["Libertad por carta en la corona de Gunnari; prueba posterior en la corona de Barusone.","Freedom by charter in Gunnari’s court; subsequent proof in Barusone’s court."],
  "275":["Misma audiencia ante Gunnari; el localizador pasa de 71v al binión de 96–99.","Same hearing before Gunnari; the locator moves from 71v to the binion at 96–99."],
  "322":["Teodora I bajo Costantino I según las tablas editoriales (p. 43); renovación de CSM posterior.","Teodora I under Costantino I according to the editorial tables (p. 43); later renewal of CSM."],
  "347":["1180, inicio del nuevo registro. Fecha de compilación.","1180, opening of the new register. Date of compilation."],
  "386":["Permuta cancelada. Atribución en discusión (Strinna, pp. 43, 52, 69); véase §388.","Cancelled exchange. Attribution disputed (Strinna, pp. 43, 52, 69); see §388."],
  "387":["Permuta de Tedora cancelada; véase §388.","Tedora’s cancelled exchange; see §388."],
  "388":["Anulación de una permuta anterior.","Annulment of an earlier exchange."],
  "392":["Deuda, tenencia en prenda y petición anteriores; restitución de la domo de Ogothi en 1210.","Earlier debt, holding in pledge and petition; restitution of the domo of Ogothi in 1210."],
  "411":["La bula de 2 de julio de 1252 menciona la elección de Preziosa (p. 18, n. 40).","The bull of 2 July 1252 mentions Preziosa’s election (p. 18, n. 40)."],
  "438":["Testimonio paralelo de §411; la bula de 1252 menciona la elección de Preziosa.","Parallel witness to §411; the bull of 1252 mentions Preziosa’s election."],
};
