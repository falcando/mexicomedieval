// Public editorial deltas only. Keep the source archive and direct graph separate.
export function projection161(base,delta) {
 const rows={...base.rows,...delta.rows}
 for(const id of delta.remove) delete rows[id]
 if(Object.keys(rows).length!==delta.total) throw Error("Projection v16.1")
 return {...base,rows,hidden:[],aliases:{},steps:{...base.steps,...delta.steps},
  override:{...base.override,...delta.labels},sub:{...base.sub,...delta.sub},
  labels:{...base.labels,representation:["Representación por el cargo","Representation by virtue of office"],association:["Asociación","Association"],taking:["Sustracción","Taking"]}}
}
export function apply161(d,u,meta,delta,corpus){
 const people=new Map(d.P.map(p=>[p[0],p]))
 const edges=new Map(d.R.map(r=>[r[0],r]))
 const changes=new Set(Object.keys(delta.ends))
 const note=(id,es,en)=>{
  const pair=[es,en]
  if(d.review)d.review[id]=pair
  if(d.X)d.X[id]=[pair]
 }
 if(corpus==="silki"){
  for(const [id,e,es,en] of [["G12.31","31","Hijastros de Comita de Gunale","Stepchildren of Comita de Gunale"],["G344.V16","344","Gosantine de Kerki y Mariane","Gosantine de Kerki and Mariane"]]){
   const p=[id,es,e,0,[]];people.set(id,p);d.P.push(p);d.N[id]=[es,en]
  }
  d.N["SP-340.8"]=["Marina, hija de Gavini y Marcusa","Marina, daughter of Gavini and Marcusa"]
  d.N["SP-340.12"]=["Marina, hija de Maria e Iorgi","Marina, daughter of Maria and Iorgi"]
  note("V16.S340","La simetría del reparto favorece a la hija de Gavini y Marcusa. La otra Marina no recibe adjudicación expresa.","The balance of the division favours the daughter of Gavini and Marcusa. The other Marina is not explicitly assigned.")
  for(const id of ["s57-30","s57-31"])note(id,"La secuencia de §362 favorece a Forasticu como padre. La coincidencia del nombre Contena con el del donante admite otra lectura.","The sequence in §362 favours Forasticu as father. The shared name Contena also allows a different reading.")
  note("f10876","La distinta adscripción de los progenitores explica la mitad de Maria Kervu. La reunión de las dos mitades en Saccaria es una inferencia.","The parents’ different affiliations explain the half-share in Maria Kervu. Reuniting both halves at Saccaria is inferred.")
  for(let i=10826;i<=10831;i++)note("f"+i,"Se discute si los hijos nacieron dentro del matrimonio. El relato identifica a los progenitores.","The dispute concerns birth within marriage. The account identifies the parents.")
  note("V15.S224","Representación probable de los culivertos por el mandatore de liveros. No acredita dominio personal.","Probable representation of the culivertos by the mandatore de liveros. Personal lordship is not established.")
  for(const id of ["V15.S242","V16.S242","V16.S242i"])note(id,"La entrega anterior de Sarakina comprende su parte de la descendencia. La cuota sobre Maria Pirari se infiere y no se cuantifica.","The earlier grant of Sarakina includes her share of the offspring. The share in Maria Pirari is inferred and unquantified.")
 }
 for(const p of d.P)p[4]=p[4].filter(f=>!changes.has(f[5]))
 for(const [id,[e,a,b]] of Object.entries(delta.ends)){
  let row=edges.get(id)
  if(!row){
   const key="ed161_"+id
   d.V[key]=meta.override[id];d.M[key]=meta.rows[id][4]
   row=[id,e,key,a,b,"reading",""];edges.set(id,row);d.R.push(row)
   if(d.times){const example=d.R.find(r=>r[1]===e&&d.times[r[0]]);if(example)d.times[id]=[...d.times[example[0]].slice(0,4),"expreso"]}
  }
  row[3]=a;row[4]=b
  for(const [actor,other] of [[a,b],[b,a]]){
   const p=people.get(actor)
   if(!p)throw Error("Missing public actor "+actor)
   p[4].push(["R",e,row[2],corpus==="bonarcado"?row[6]:other,row[5],id])
   p[2]=[...new Set([...p[2].split(","),e])].sort((x,y)=>parseInt(x)-parseInt(y)).join(",")
   const members=u.documentary?.[e]
   if(members&&!members.includes(actor))members.push(actor)
  }
 }
 const attributes=corpus==="silki"?[
 ["SP-64.1","72","servu de clesia","servu of the church"],
 ["SX-72.8","72","Abadesa","Abbess"],
 ["SP-43.2","95","coliverta","coliverta"],
 ["SP-43.3","95","servu","servu"],
 ["SP-252.1","252","Disfrute vitalicio del resto de la viña","Lifetime enjoyment of the remainder of the vineyard"],
 ["I252.198","252","Reversión prevista del resto de la viña al morir Cipriane","Remainder of the vineyard due to revert on Cipriane’s death"]
 ]:corpus==="trullas"?[["T191.1","191","Condición servil inferida. Padulesa dispuso la donación y sus padres la ejecutaron.","Servile status inferred. Padulesa made the grant and her parents carried it out."]]:[]
 for(const [actor,e,es,en] of attributes){
  const id="attr161."+actor+"."+e,p=people.get(actor)
  d.V[id]=[es,en];d.T[id]=["",""];p[4].push(["A",e,id,"","reading",id])
  p[2]=[...new Set([...p[2].split(","),e])].join(",")
 }
 for(const p of d.P)p[3]=p[4].length
 d.blocked=d.R.filter(r=>!meta.rows[r[0]]).map(r=>r[0])
 if(d.R.length-d.blocked.length!==delta.total)throw Error("Direct network v16.1")
 d.version="v16.1"
 return d
}
