type Row=[grade:string,relation:number,family:number,event:number,dimension:string,effect:string,phase:string]
export interface Projection {rows:Record<string,Row>;aliases:Record<string,string>}
type Edge=string[]
type Pair=[string,string]
const units:Record<string,Pair>={
 source:["Afirmaciones","Assertions"],entry:["Asientos","Documentary entries"],family:["Familias documentales","Documentary families"],unique:["Vínculos reconstruidos","Reconstructed ties"],event:["Acontecimientos identificados","Identified events"],multi:["Multiplexidad · dimensiones","Multiplexity · dimensions"]
}
const grades:Record<string,Pair>={E:["Expreso","Explicit"],I:["Inferencia fundamentada","Supported inference"],P:["Probable","Probable"],S:["Posible","Possible"],D:["Controvertido","Disputed"],U:["Sin calificación suficiente","Insufficiently qualified"]}
const effects:Record<string,Pair>={relato:["Relato sin marca especial","Account without a special flag"],cancelado:["Texto cancelado","Cancelled text"],revocado:["Acto revocado","Revoked act"],eventual:["Eventual o propuesto","Contingent or proposed"],alegación:["Alegación","Claim"]}
const phases:Record<string,string>={"antes":"before","antes por reconstrucción":"before, reconstructed","anterior":"earlier","antes · inferencia":"before, inferred","antecedente":"antecedent","saldo":"balance","balance":"balance","saldo inferido":"inferred balance","después":"after","reparto":"division","donación":"gift","venta":"sale","conjunta sin desglose":"joint, undivided","variación":"change","permuta":"exchange","pretensión":"claim","prueba jurada":"sworn evidence","asignación o adscripción":"allocation or affiliation","mención":"mention","situación declarada":"declared situation","condición en el relato":"status in the account","nómina":"list","alegación":"allegation","adjudicación":"allocation","reclamación":"claim","entrega":"handover","tenencia":"holding","testimonio paralelo a §28":"parallel account of §28"}
export function engine(meta:Projection,en:boolean){
 const ix=en?1:0, tr=(d:Record<string,Pair>,k:string)=>d[k]?.[ix]||k
 const options=(d:Record<string,Pair>)=>Object.keys(d).map(k=>[k,tr(d,k)])
 const node=(id:string)=>meta.aliases[id]||id
 function accepts(e:Edge,mode:string,grade:string,effect:string){
  const row=meta.rows[e[0]]
  return !!row&&(!grade||row[0]===grade)&&(!effect||row[5]===effect)&&(mode!=="event"||!!row[3])
 }
 function key(e:Edge,mode:string){
  const r=meta.rows[e[0]]
  switch(mode){case "source":return e[0];case "entry":return e[1];case "unique":return r[1];case "family":return r[2];case "event":return r[3];case "multi":return r[4];default:throw Error(mode)}
 }
 function count(items:{edge?:Edge}[],mode:string){
  const set=new Set<string|number>()
  for(const {edge} of items)if(edge){const id=key(edge,mode);if(id)set.add(id)}
  return set.size
 }
 function detail(e:Edge){
  const r=meta.rows[e[0]]
  if(!r)return ""
  const phase=en?phases[r[6].toLowerCase()]:r[6]
  return [e[0],tr(grades,r[0]),r[5]==="relato"?"":tr(effects,r[5]),phase,"R"+r[1],"F"+r[2],r[3]?"E"+r[3]:""].filter(Boolean).join(" · ")
 }
 return {accepts,node,count,detail,unit:(k:string)=>tr(units,k),units:options(units),grades:options(grades),effects:options(effects).filter(([k])=>Object.values(meta.rows).some(r=>r[5]===k))}
}
export function Guide({en,bon}:{en:boolean;bon:boolean}){
 const t=(a:string,b:string)=>en?b:a
 return <section data-method="direct-weight" className="mt-5 border-t border-outline-variant/50 pt-4 leading-7">
 <h3 className="font-headline text-lg font-bold text-primary">{t("Qué mide una línea de la red","What a network line measures")}</h3>
 <p className="mt-3">{t("Cada línea reúne dos actantes. Primero se filtran los testimonios por ámbito documental, cronología y calificación. Después se cuentan las unidades distintas dentro de la pareja. Al pulsar la línea se pueden leer todos los respaldos seleccionados. El total anterior a la elección del actante cuenta las unidades distintas del conjunto filtrado. Un acontecimiento con varios participantes puede sostener varias líneas.","Each line joins two actors. Documentary scope, chronology and evidential filters apply before distinct units are counted for each pair. Select a line to inspect all matching statements. The total before choosing an actor counts distinct units across the filtered selection. One event can support several lines.")}</p>
 <ol className="my-3 list-decimal space-y-2 pl-6">{Object.keys(units).map((k,i)=><li key={k}><strong>{units[k][en?1:0]}</strong> · {[
 t("Cada afirmación relacional admisible cuenta una vez, aunque otra versión la repita.","Each eligible relational assertion counts once, including repetitions in other accounts."),
 t("Cada asiento cuenta una vez, aunque formule varias afirmaciones.","Each entry counts once, even if it contains several assertions."),
 t("F agrupa versiones concordantes. Un asiento sin paralelo establecido forma una unidad provisional. El resultado aproxima el número de tradiciones independientes. La independencia exige crítica de transmisión.","F groups parallel accounts. An entry without an established parallel forms a provisional unit. This approximates the number of independent traditions. Independence requires an assessment of transmission."),
 t("R reúne formulaciones equivalentes atendiendo a participantes, dirección, objeto y fase. Las identificaciones probables nuevas se mantienen aparte. Dos propiedades o dos cuotas sucesivas pueden dar lugar a relaciones distintas.","R groups equivalent statements by participants, direction, object and phase. New tentative identifications remain separate. Distinct assets or successive shares may represent different ties."),
 t("E cuenta episodios identificados o reconstruidos a partir de los papeles y del pasaje. Quedan fuera los vínculos sin episodio identificable. La filiación, por sí sola, no fecha un nacimiento. La cobertura varía según la fuente.","E counts episodes identified or reconstructed from roles and passage context. Ties without an identifiable episode are excluded. A statement of parentage alone cannot date a birth. Coverage varies by source."),
 t("Cada dimensión relacional representada cuenta una vez. Parentesco y dependencia aportan dos dimensiones aunque se reiteren en muchos pasajes.","Each represented relationship dimension counts once. Kinship and dependency contribute two dimensions however often they recur.")
 ][i]}</li>)}</ol>
 <p>{t("Un testimonio expreso recoge lo que afirma el texto. Una inferencia se apoya en el contexto. Probable señala una lectura preferente y posible una alternativa admisible. Controvertido identifica versiones en disputa. La falta de fundamento suficiente se indica aparte. La calificación procede de dictámenes y de una clasificación asistida de las modalidades documentales. La marca de eficacia es independiente y su ausencia no acredita ejecución. Una cuota sobre una persona y una prestación de trabajo se registran por separado.","Explicit records what the text states. An inference rests on context. Probable indicates a preferred reading and possible a viable alternative. Disputed flags conflicting accounts. Insufficient grounds are marked separately. Grades derive from historical assessments and assisted classification of documentary wording. Effect is flagged separately. An unflagged statement does not prove performance. Shares in a person and labour obligations are recorded separately.")}</p>
 <p className="mt-3">{bon?t("R44 recupera las 165 afirmaciones antes retiradas. En §§12 y 26 la venta se puede consultar desde cualquiera de los dos testimonios. En §§116 y 121 coinciden el matrimonio y la descendencia conjunta, pero se distinguen el consentimiento y el alcance del litigio. En §207 se conservan cinco formulaciones cuyos paralelos en §1 carecen de segundo extremo o tienen participantes diferentes.","R44 restores 165 previously omitted assertions. The sale in §§12 and 26 can be retrieved from either account. In §§116 and 121 marriage and joint parenthood recur, while consent and the scope of litigation remain distinct. Five statements in §207 are retained because their parallels in §1 lack a second endpoint or concern different participants."):t("R58 reúne la concesión de Kitarone en §§4, 6 y 12. En §§365 y 374 se distingue el pleito de la adscripción de Dorgotori. En §408 tres cláusulas sobre descendencia existente o futura quedan en las fichas. No permiten contar nacimientos. Una mención en un texto cancelado se puede estudiar sin dar por vigente la permuta.","R58 groups the grant of Kitarone in §§4, 6 and 12. In §§365 and 374 the lawsuit is distinguished from Dorgotori’s affiliation. Three clauses in §408 concerning existing or future offspring remain in the dossiers. They cannot establish a count of births. A mention in a cancelled text can be studied without assuming that the exchange remained in force.")}</p>
 <p className="mt-3">{t("La fecha del soporte o de la copia no se transfiere automáticamente al acto. La afiliación indirecta conserva sus ponderaciones por episodio y la coocurrencia sus asientos compartidos. Los identificadores R, F y E son locales a cada versión.","A date assigned to a quire or copy does not automatically date the act. Indirect affiliation retains its episode weights and co-occurrence its shared entries. R, F and E identifiers are local to each release.")}</p>
 </section>
}
