"use client";
import * as React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import Link from "next/link";
import {useTranslations} from "@/components/i18n/LocaleProvider";
// I18 snapshot of the atlas renderer, with integrated chronological and evidential dimensions.
var P1=jsxRuntime,d0="integral",Ca=["Vista integral (todas las medidas)","Integrated view (all measures)"],oi=[["Evidencia documental","Documentary evidence",["source","entry","family"]],["Reconstrucci\xF3n hist\xF3rica","Historical reconstruction",["unique","event"]],["An\xE1lisis sociol\xF3gico","Sociological analysis",["multi"]]],m0={source:[["Afirmaciones","Assertions"],["\xBFCu\xE1ntas afirmaciones documentan la relaci\xF3n?","How many assertions document the relationship?"],["Cada afirmaci\xF3n relacional admisible cuenta una vez, aunque otra versi\xF3n la repita.","Each eligible relational assertion counts once, including repetitions in other accounts."]],entry:[["Entradas","Entries"],["\xBFEn cu\xE1ntas entradas aparece?","In how many entries does it appear?"],["Cada entrada cuenta una vez, aunque formule varias afirmaciones.","Each entry counts once, even if it contains several assertions."]],family:[["Grupos documentales","Documentary groups"],["\xBFEn cu\xE1ntos grupos de testimonios aparece?","In how many groups of records does it appear?"],["F agrupa versiones concordantes. Una entrada sin paralelo establecido forma una unidad provisional. El resultado aproxima el n\xFAmero de tradiciones independientes. La independencia exige cr\xEDtica de transmisi\xF3n.","F groups parallel accounts. An entry without an established parallel forms a provisional unit. This approximates the number of independent traditions. Independence requires an assessment of transmission."]],unique:[["V\xEDnculos reconstruidos","Reconstructed ties"],["\xBFCu\xE1ntos v\xEDnculos distintos podemos reconstruir?","How many distinct ties can we reconstruct?"],["R re\xFAne formulaciones equivalentes atendiendo a participantes, direcci\xF3n, objeto y fase. Las identificaciones probables nuevas se mantienen aparte. Dos propiedades o dos cuotas sucesivas pueden dar lugar a relaciones distintas.","R groups equivalent statements by participants, direction, object and phase. New tentative identifications remain separate. Distinct assets or successive shares may represent different ties."]],event:[["Acontecimientos identificados","Identified events"],["\xBFEn cu\xE1ntos acontecimientos identificados se relacionan?","In how many identified events are the two actors linked?"],["E cuenta episodios identificados o reconstruidos a partir de los papeles y del pasaje. Los v\xEDnculos sin episodio identificable no aportan una unidad a esta medida. La filiaci\xF3n, por s\xED sola, no fecha un nacimiento. La cobertura var\xEDa seg\xFAn la fuente.","E counts episodes identified or reconstructed from roles and passage context. Ties without an identifiable episode do not contribute a unit to this measure. A statement of parentage alone cannot date a birth. Coverage varies by source."]],multi:[["Multiplexidad relacional","Relational multiplexity"],["\xBFCu\xE1ntos tipos de relaci\xF3n distintos mantienen?","How many different kinds of relationship connect them?"],["Cada \xE1mbito de relaci\xF3n cuenta una vez. Parentesco y dependencia suman dos aunque aparezcan juntos en diez entradas.","Each relationship domain counts once. Kinship and dependence count as two even if they occur together in ten entries."]]},b3=Object.fromEntries(Object.entries(m0).map(([n,e])=>[n,e[0]]));function B3({en:n}){let e=n?1:0;return(0,P1.jsxs)("div",{"data-weight-guide":"",children:[(0,P1.jsx)("h4",{className:"mt-4 font-bold",children:n?"Kinship, unions and authority":"Parentesco, uniones y autoridad"}),(0,P1.jsx)("p",{children:n?"We classify the relationship between the two actors separately from the subject of the entry. Conjugal ties fall under kinship. Shared parenthood alone does not establish marriage. A request, a betrothal or a disputed statement retains its own evidential status. The category of sexual and non-marital relations does not imply consent or duration.":"Clasificamos la relaci\xF3n entre los dos actantes por separado del tema de la entrada. La conyugalidad pertenece al parentesco. Compartir descendencia no acredita por s\xED solo matrimonio. Una petici\xF3n, un compromiso o una declaraci\xF3n controvertida conservan su alcance probatorio. La categor\xEDa de sexualidad y uniones no matrimoniales no presupone consentimiento ni duraci\xF3n."}),(0,P1.jsx)("p",{className:"mt-3",children:n?"In Trullas \xA7320 the bishop requests and the prior authorises the union. Those four ties concern institutional authority. Only the agreed union of Donatu and Maria Surtalu belongs under kinship. In Bonarcado \xA7165 we likewise separate those arranging the marriage from the couple. In Silki \xA7344 affinity and a reported sexual relationship coexist. They count as two domains. Two subcategories of kinship count as one.":"En Trullas \xA7320 el obispo solicita y el prior autoriza la uni\xF3n. Los cuatro v\xEDnculos pertenecen al \xE1mbito de la autoridad institucional. Solo la uni\xF3n convenida de Donatu y Maria Surtalu pertenece al parentesco. En Bon\xE1rcado \xA7165 distinguimos igualmente a quienes conciertan el matrimonio de la pareja. En Silki \xA7344 confluyen afinidad y relaci\xF3n sexual referida. Cuentan como dos \xE1mbitos. Dos subcategor\xEDas del parentesco cuentan como uno."}),(0,P1.jsx)("p",{className:"mt-3",children:n?"Joint flight is recorded as movement. A pleading about marriage belongs to legal procedure when the tie links the speaker to the person concerned. The generational diagram only places relationships with a supported generational position. Use the kinship network for all subcategories. Identity hypotheses are retained in dossiers and excluded from direct social ties.":"La fuga conjunta se registra como desplazamiento. El alegato sobre un matrimonio pertenece al \xE1mbito procesal cuando el v\xEDnculo une al declarante con la persona aludida. La genealog\xEDa sit\xFAa solo relaciones con posici\xF3n generacional sustentada. La red de parentesco permite consultar todas las subcategor\xEDas. Las hip\xF3tesis de identidad se conservan en las fichas y se excluyen de la red directa."}),(0,P1.jsx)("p",{className:"my-3",children:n?"Direct networks open in the integrated view, without quantitative weighting. The six measures are available separately in the summary and in each tie. Choose a measure to weight line widths; clearing the filters restores the integrated view. A tie without an identified event remains visible in the integrated view.":"Las redes directas se abren en la vista integral, sin ponderaci\xF3n cuantitativa. Las seis medidas se consultan por separado en el resumen y en cada v\xEDnculo. Elija una medida para ponderar el grosor; al quitar los filtros se restablece la vista integral. Un v\xEDnculo sin acontecimiento identificado permanece visible en la vista integral."}),(0,P1.jsx)("p",{className:"mt-3",children:n?"In Silki \xA7205, fiios suos links the listed person to their children. A clause including the children in a grant does not establish their dependence on that parent. In Bonarcado \xA7154, apus patre explains how children were allocated. The church receives them. The father is the genealogical reference. In Trullas \xA7208 the return of four people after flight is distinct from the offer of a half-share, which the narrator refuses.":"En Silki \xA7205, fiios suos vincula a la persona enumerada con sus hijos. Que la disposici\xF3n incluya a los hijos no acredita su dependencia respecto del progenitor. En Bon\xE1rcado \xA7154, apus patre explica el criterio de reparto. La iglesia recibe a los hijos asignados por v\xEDa paterna. En Trullas \xA7208 se distingue el retorno de cuatro personas tras la fuga de la oferta de una mitad, que el narrador rechaza."}),(0,P1.jsx)("p",{className:"mt-3",children:n?"A second reading of the same clause does not increase multiplexity. The count changes only when the same pair is linked in another supported category. Cousins (fratile, fradile) and siblings are distinguished within kinship. A title of lordship alone does not establish servile status.":"Una segunda lectura de la misma cl\xE1usula no aumenta la multiplexidad. El recuento cambia cuando la evidencia permite vincular a la misma pareja en otra categor\xEDa. Dentro del parentesco se distingue a los primos (fratile, fradile) de los hermanos. El tratamiento de se\xF1or, por s\xED solo, no acredita condici\xF3n servil."}),(0,P1.jsx)("p",{className:"mt-3",children:n?"In Trullas \xA7299 Petru and Comita give Ispella Conia for the soul of their sorrastra. We read this as a cousin, probably Pretiosa de Martis, because \xA7298 names the fratiles and lists the same six witnesses. Compare Bonarcado \xA7158.2. Merci reads sorellastra. We retain separate identities. In \xA7259 Iorgia\u2019s relative remains unidentified. In Silki \xA749 the two directions of one dependency count once. In Bonarcado \xA7205 in primis marks sequence and adds no second allocation.":"En Trullas \xA7299 Petru y Comita entregan a Ispella Conia por el alma de su sorrastra. La leemos como prima, probablemente Pretiosa de Martis, por los fratiles de \xA7298 y la coincidencia de seis testigos. Comp\xE1rese Bon\xE1rcado \xA7158.2. Merci traduce sorellastra. Conservamos las identidades separadas. En \xA7259 queda abierta la identidad del pariente de Iorgia. En Silki \xA749 contamos una sola vez las dos direcciones de una misma dependencia. En Bon\xE1rcado \xA7205 in primis indica el orden y no a\xF1ade una segunda adjudicaci\xF3n."}),(0,P1.jsx)("p",{className:"mt-3",children:n?"In Silki \xA7184, plakitandemi identifies the person addressed by Gosantine. The likely beneficiary of the promise is Elene Thinnogesa. We interpret parte d\u2019unu fiiu as a share of property equivalent to that of a son. The two links record roles in one promise. Neither attests fulfilment. In Trullas \xA746, challenging a grant in court need not imply personal hostility towards the donor.":"En Silki \xA7184, plakitandemi identifica a quien escucha la promesa de Gosantine. La probable beneficiaria es Elene Thinnogesa. Interpretamos parte d\u2019unu fiiu como una cuota patrimonial equivalente a la de un hijo. Los dos v\xEDnculos distinguen papeles en una misma promesa. Ninguno acredita su cumplimiento. En Trullas \xA746, impugnar una donaci\xF3n ante la corona no implica necesariamente una enemistad personal con la donante."}),oi.map(([t,l,o])=>(0,P1.jsxs)("div",{children:[(0,P1.jsx)("h4",{className:"mt-4 font-bold",children:n?l:t}),(0,P1.jsx)("ul",{className:"my-3 list-disc space-y-2 pl-6",children:o.map(i=>(0,P1.jsxs)("li",{children:[(0,P1.jsx)("strong",{children:m0[i][0][e]})," \xB7 ",m0[i][1][e]," ",m0[i][2][e]]},i))})]},t))]})}var D3={A:["Alegaci\xF3n","Allegation"],E:["Expreso","Explicit"],I:["Inferencia fundamentada","Supported inference"],P:["Probable","Probable"],S:["Posible","Possible"],D:["Controvertido","Disputed"],U:["Sin calificaci\xF3n suficiente","Insufficiently qualified"]},x3={partici\u00F3n:["Partici\xF3n","Division"],perd\u00F3n:["Perd\xF3n","Pardon"],acto:["Disposici\xF3n o ejecuci\xF3n narrada","Reported disposition or performance"],fallo:["Decisi\xF3n referida","Reported ruling"],tramite:["Actuaci\xF3n procesal","Procedural step"],estado:["Situaci\xF3n o derecho descrito","Reported status or right"],vinculo:["V\xEDnculo sin disposici\xF3n aut\xF3noma","Tie without a separate disposition"],consentimiento:["Consentimiento o autorizaci\xF3n","Consent or authorisation"],peticion:["Solicitud","Request"],alegaci\u00F3n:["Alegaci\xF3n o pretensi\xF3n","Allegation or claim"],eventual:["Previsi\xF3n o condici\xF3n","Prospective or conditional"],cancelado:["Testimonio cancelado","Cancelled account"],revocado:["Negocio revocado","Revoked transaction"],anulacion:["Acto de revocaci\xF3n","Act of revocation"],relato:["Efecto dispositivo no establecido","Dispositive effect undetermined"],negado:["Negaci\xF3n o exclusi\xF3n","Denial or exclusion"],confirmacion:["Confirmaci\xF3n referida","Reported confirmation"],contexto:["Solo expediente","Dossier only"]},S3={kin:["Parentesco","Kinship"],union:["Sexualidad y uniones no matrimoniales","Sexual relations and non-marital unions"],flight:["Desplazamiento y fuga","Movement and flight"],care:["Crianza, cuidado y protecci\xF3n","Care, fostering and protection"],depend:["Dependencia y sujeci\xF3n personal","Dependency and personal subjection"],goods:["Relaciones econ\xF3micas y patrimoniales","Economic and property relations"],authority:["Relaciones pol\xEDticas e institucionales","Political and institutional relations"],court:["Relaciones judiciales y procesales","Judicial and procedural relations"],spirit:["Relaciones religiosas y espirituales","Religious and spiritual relations"],conflict:["Conflicto, coacci\xF3n y violencia","Conflict, coercion and violence"],encounter:["Encuentro personal","Personal encounter"],context:["Referencia contextual","Contextual reference"]};var Q8={antes:"before","antes por reconstrucci\xF3n":"before, reconstructed",anterior:"earlier","antes \xB7 inferencia":"before, inferred",antecedente:"antecedent",saldo:"balance",balance:"balance","saldo inferido":"inferred balance",despu\u00E9s:"after",reparto:"division",donaci\u00F3n:"gift",venta:"sale","conjunta sin desglose":"joint, undivided",variaci\u00F3n:"change",permuta:"exchange",pretensi\u00F3n:"claim","prueba jurada":"sworn evidence","asignaci\xF3n o adscripci\xF3n":"allocation or affiliation",menci\u00F3n:"mention","situaci\xF3n declarada":"declared situation","condici\xF3n en el relato":"status in the account",n\u00F3mina:"list",alegaci\u00F3n:"allegation",adjudicaci\u00F3n:"allocation",reclamaci\u00F3n:"claim",entrega:"handover",tenencia:"holding","testimonio paralelo a \xA728":"parallel account of \xA728"};function w3(n,e){let t=e?1:0,l=(h,v)=>h[v]?.[t]||v,o=h=>Object.keys(h).map(v=>[v,l(h,v)]),i=h=>n.aliases[h]||h;function u(h,v,V,C){let D=n.rows[h[0]];return!!D&&(!V||D[0]===V)&&(!C||D[5]===C)&&(v!=="event"||!!D[3])}function r(h,v){let V=n.rows[h[0]];switch(v){case"source":return h[0];case"entry":return h[1];case"unique":return V[1];case"family":return V[2];case"event":return V[3];case"multi":return V[4];default:throw Error(v)}}function m(h,v){let V=new Set;for(let{edge:C}of h)if(C){let D=r(C,v);D&&V.add(D)}return V.size}function f(h){let v=n.rows[h[0]];if(!v)return"";let V=e?Q8[v[6].toLowerCase()]:v[6];return[h[0],l(D3,v[0]),l(x3,v[5]),V,"R"+v[1],"F"+v[2],v[3]?"E"+v[3]:""].filter(Boolean).join(" \xB7 ")}return{accepts:u,node:i,count:m,detail:f,unit:h=>l(b3,h),units:o(b3),grades:o(D3),effects:o(x3).filter(([h])=>Object.values(n.rows).some(v=>v[5]===h))}}var Ce=React;var s=jsxRuntime,J8=Link;function vs({model:n,slots:e}){let{edges:t,multipleCount:l,cases:o,section:i,scoped44:u,layers:r,historyCount:m,families:f,familyLabel:h,byId:v,activeNetwork:V,occ:C,catalog:D,matchesEntry:G,freq:M,pairKey:y,aff:d,groups44:p,layer:g,proof:z,sectionEdges:U,weights:S,directWeight:j,evidenceGrade:_,effect:q,gene:Z,networkFamily:fe,meta:B1,kinshipStep:Nl,tab:$,scope:K1,netEntry:zl,data:pn,strictMode:wn,branch:Nn,collateral:ri,query:A0,norm:Ml,name:z1,searchAlias:Gt,en:l1,focusId:C1,depth:y0,projection:te,historical:Ot,weightMode:W1,t:A,search:Yn,choose:Ve,cls:L1,setClaim:Z1,err:Va,people:Lt,docs:Ht,directTotal:si,componentCount:pa,panel:S1,setTab:X1,lastMode:kl,setTimeOnlySelected:jl,setTimeGroup:C0,setTimeQuery:f0,setTimeEntry:Gl,setTimePage:ci,btn:u1,documentGroup:Ol,chooseSection:zn,manuscriptSections:Ll,sectionEntries:le,unitFilter:Ut,unitLabel:pe,manuscriptUnits:Qn,title:ve,modes:on,setScale:he,setDirectWeight:V0,setGrade:mi,setEffect:_t,setNetworkFamily:ge,directCategories:oe,setLayer:Hl,affiliationTypes:di,setBranch:Ul,setFreq:Ai,proofFilter:yi,setProof:un,setWeightMode:va,setIncidence:Ci,setDocProjection:fi,setNetEntry:Vi,source:Ie,setDepth:ha,registerTitle:pi,registerValue:Y1,changeRegister:p0,phases:vi,dating:_l,setDating:hi,temporalGroups:gi,setStrictMode:Jn,example:Ti,clearNet:Kn,reset:v0,selected:$e,scale:nt,descendantsOf:h0,claim:M1,describe:ga,materialLabel:Ei,chronLabel:Ta,shownDoc:Fi,setDoc44:bi,docList:Ea,docMembers:Rt,open44:et,total44:tt,links36:Rl,entries36:g0,chosen36:Te,setEventEntry:Ee,layerLabel:T0,reconciliation:ql,proofName:Di,q:Fa,setQ:Pl,setPage:an,searchHint:E0,kind:rn,setKind:ba,setStatus:Fe,setVia:qt,setPersonProof:Zl,setFamily:Xl,setTerm:F0,setRole:b0,categories:xi,groupTitle:D0,entry:x0,setEntry:B0,via:lt,family:be,role:S0,options:Da,roleLabel:Bi,personProof:xa,terms:Yl,term:Ba,referent:Sa,setReferent:wa,referentOptions:Na,status:za,modalityOptions:Ql,filtered:De,matches:Si,page:Jl,setUnitFilter:wi,sectionLabel:Ni,current:vn,corpusName:zi,sortDoc:Mi,renderFact:ki,showTime:Ma}=n,Kl=a=>B1.sub[a.edge?.[0]]==="collateral"||ri(a),[Mn,w0=""]=fe.split(":"),Wl=Mn?Object.entries(B1.labels).filter(([a])=>t.some(E=>B1.rows[E[0]]?.[4]===Mn&&B1.sub[E[0]]===a)).map(([a,E])=>[a,E[l1?1:0]]):[],I1=!d&&!C&&j===d0,N0=(0,Ce.useMemo)(()=>{let a=[],E=(x,B,w,O="",X=0,p1,k1,In,at)=>{x!==B&&v.has(x)&&v.has(B)&&a.push({a:x,b:B,e:w,hub:O,step:X,edge:p1,kind:k1,proof:In,ref:at})};if(!V)return a;if(C){for(let[x,B]of Object.entries(D?.documentary||{})){if(!G(x))continue;let w=[...new Set(B)];w.forEach((O,X)=>w.slice(X+1).forEach(p1=>E(O,p1,x,"\xA7"+x)))}if(M>1){let x=new Map;for(let{a:B,b:w}of a){let O=y(B,w);x.set(O,(x.get(O)||0)+1)}return a.filter(({a:B,b:w})=>x.get(y(B,w))>=M)}}else if(d){for(let[x,[B,w,O,X,p1,k1]]of p.entries())if(!(!G(B)||g&&!w.split("+").includes(g)||z&&X!==z))for(let[In,at]of p1)E(O[In],O[at],B,"\xA7"+B+" \xB7 "+k1,0,void 0,w,X,D?.groupRefs[x])}else for(let x of U){if(!S.accepts(x,d0,_,q))continue;let[,B,w]=x,O=S.node(x[3]),X=S.node(x[4]);if(!G(B)||!Z&&Mn&&B1.rows[x[0]]?.[4]!==Mn||!Z&&w0&&B1.sub[x[0]]!==w0||Z&&B1.rows[x[0]]?.[4]!=="kin")continue;if(!Z){E(O,X,B,"",0,x);continue}let p1=Object.prototype.hasOwnProperty.call(B1.steps||{},x[0])?B1.steps[x[0]]:Nl(w);p1!=null&&E(p1<0?X:O,p1<0?O:X,B,"",Math.abs(p1),x)}return a},[S,_,q,$,K1,zl,v,D,p,g,z,M,U,fe,pn]),z0=(0,Ce.useMemo)(()=>wn&&!d&&!C?N0.filter(({edge:a})=>{let E=a&&B1.rows[a[0]];return(B1.strict?.[a[0]]??!0)&&E?.[0]==="E"&&!["alegaci\xF3n","negado","eventual","cancelado","anulacion","revocado"].includes(E[5])}):N0,[wn,d,C,N0,B1]),M0=(0,Ce.useMemo)(()=>!d&&!C&&j==="event"?z0.filter(({edge:a})=>a&&S.accepts(a,"event","","")):z0,[d,C,j,z0,S]),ot=(0,Ce.useMemo)(()=>{let a=new Map;function E(x,B){a.has(x)||a.set(x,[]),a.get(x).push(B)}for(let x of M0)Z&&Nn&&Nn==="side"!==Kl(x)||((!Z||Nn!=="up")&&E(x.a,x),(!Z||Nn!=="down")&&E(x.b,x));return a},[M0,Z,Nn]),k0=(0,Ce.useMemo)(()=>[...ot.keys()].filter(a=>!A0||Ml(z1(a)+" "+a+" "+Gt(a)).includes(Ml(A0))).sort((a,E)=>z1(a).localeCompare(z1(E),l1?"en":"es")||a.localeCompare(E)),[ot,A0,l1,pn]),j0=new Map,ie=new Map;ot.has(C1)&&(j0.set(C1,0),ie.set(C1,0));for(let[a,E]of ie)if(!(E>=y0))for(let x of ot.get(a)||[]){let B=x.a===a?x.b:x.a;ie.has(B)||(ie.set(B,E+1),j0.set(B,j0.get(a)+(x.a===a?x.step:-x.step)))}let $1=new Set([...ie.keys()].slice(0,90)),ue=(d||C)&&!te,xe=M0.filter(a=>$1.has(a.a)&&$1.has(a.b)&&(!Z||!Nn||Nn==="side"===Kl(a))),G0=[...new Set(xe.map(a=>a.hub))].filter(Boolean),Q1=new Map,Il=(a,E,x)=>{let B=y(a,E);Q1.has(B)||Q1.set(B,{a,b:E,items:[]}),Q1.get(B).items.push(x)};for(let a of xe)ue?(Il(a.a,a.hub,a),Il(a.b,a.hub,a)):Il(a.a,a.b,a);let it=new Map;for(let a of[...$1,...ue?G0:[]]){let E=Z?j0.get(a):ue?a===C1?0:$1.has(a)?2:1:ie.get(a);it.set(E,[...it.get(E)||[],a])}let Pt=[...it.keys()].sort((a,E)=>a-E),ji=Math.max(1,...[...it.values()].map(a=>a.length)),sn=d&&!ue,Gi=sn?new Set(xe.map(a=>Ot(a.ref,W1))).size:0,$l=[...$1],ut=Math.ceil($l.length/2),cn=sn?Math.max(630,460+ut*34):Z?Math.max(620,ji*188):Math.max(590,Pt.length*215),Be=sn?Math.max(340,ut*62+52):Z?Math.max(220,Pt.length*105):Math.max(255,ji*57),c=a=>{if(sn){let X=$l.indexOf(a),p1=X<ut,k1=p1?ut:$l.length-ut,at=(2*(p1?(X+Math.floor(k1/2))%k1:X-ut)+1)/k1-1;return{x:cn/2+(p1?-1:1)*(cn/2-160)*Math.sqrt(1-at*at),y:Be/2+at*(Be/2-10)}}let E=Pt.findIndex(X=>it.get(X).includes(a)),x=it.get(Pt[E]),B=x.indexOf(a),w=(B+.5)/x.length,O=(E+.5)/Pt.length;return{x:cn*(Z?w:O),y:Be*(Z?O:w)}},F=a=>$1.has(a)?z1(a):d?a.replace(" \xB7 ",A(" \xB7 episodio "," \xB7 episode ")):a,N=a=>{Yn(""),Ve(a)},L=(a,E,x,B,w,O=A("Todas","All"))=>(0,s.jsxs)("label",{className:"min-w-0 text-sm",children:[E,(0,s.jsxs)("select",{"data-net":a,className:L1+" mt-1 w-full min-w-0",value:x,onChange:X=>{B(X.target.value),Z1("")},children:[O&&(0,s.jsx)("option",{value:"",children:O}),w.map(([X,p1])=>(0,s.jsx)("option",{value:X,children:p1},X))]})]}),I=a=>1.5+2.1*Math.log2(Math.max(a,1)),n1=C?A("entradas compartidas","shared entries"):d?W1==="document"?A("episodios documentales","documentary episodes"):A("acontecimientos compartidos","shared events"):I1?Ca[l1?1:0]:S.unit(j),E1=a=>d||C?new Set(a.map(E=>sn?Ot(E.ref,W1):E.hub)).size:I1?null:S.count(a,j),Wn=a=>!Z||!Nn||Nn==="side"===Kl(a),O0=z0.filter(Wn),no=!d&&!C&&Q1.has(M1)?O0.filter(a=>y(a.a,a.b)===M1):null,Oi=a=>a.filter(({edge:E})=>E&&!B1.rows[E[0]]?.[3]),Ds=(a,E)=>(0,s.jsxs)("div",{className:"my-2 grid gap-3 sm:grid-cols-3","data-integral-measures":"","aria-label":E,children:[oi.map(([x,B,w])=>(0,s.jsxs)("div",{className:"min-w-0 rounded border border-outline-variant/40 p-3",children:[(0,s.jsx)("h4",{className:"font-semibold text-primary text-xs mb-2",children:l1?B:x}),(0,s.jsx)("dl",{className:"space-y-2",children:w.map(O=>(0,s.jsxs)("div",{className:"flex flex-wrap items-baseline justify-between gap-x-2","data-measure":O,children:[(0,s.jsx)("dt",{className:"text-sm",children:S.unit(O)}),(0,s.jsx)("dd",{className:"font-bold tabular-nums","data-measure-value":"",children:S.count(a,O)})]},O))})]},x)),Oi(a).length>0&&(0,s.jsxs)("p",{className:"sm:col-span-3 text-xs",children:[S.count(Oi(a),"source")," ",A("afirmaciones sin acontecimiento identificado; no cuentan como eventos. Esto no demuestra que ning\xFAn acontecimiento ocurriera.","assertions have no identified event and do not count as events. This does not establish that no event occurred.")]})]}),q3=no||Q1.get(M1)?.items||xe.filter(a=>a.hub===M1),xs=[["people",A("Personas y expedientes","People and dossiers")],["network",A("Redes","Networks")],["timeline",A("Cronolog\xEDa y composici\xF3n","Chronology and composition")],["documents",A("Documentos","Documents")],["stats",A("Estad\xEDsticas","Statistics")],["method",A("Metodolog\xEDa","Methodology")],["sources",A("Fuentes y datos","Sources and data")]],[P3,Bs]=(0,Ce.useState)(!1),eo=new Map;if($==="stats")for(let a of Lt)for(let[,E,x,,B,w]of a[4])!le.has(E)||!w||!B||B==="derived"||x.startsWith("i:")||(eo.has(B)||eo.set(B,new Set),eo.get(B).add(w));(0,Ce.useEffect)(()=>{Bs(!1);let a=document.querySelector("main[data-atlas] nav");a&&a.getBoundingClientRect().top<0&&a.scrollIntoView({block:"start",behavior:"instant"})},[$,l1]);let Ss=()=>requestAnimationFrame(()=>document.getElementById("atlas-pasaje")?.scrollIntoView({block:"start"})),Z3=$==="timeline"&&(0,s.jsxs)(s.Fragment,{children:[" ",(0,s.jsxs)("div",{className:"mt-6 border-t border-outline-variant/30 pt-4",children:[(0,s.jsx)("h3",{className:"font-headline text-xl font-bold text-primary",children:Ut?pe(Qn.find(a=>a.id===Ut),l1):i?Ll.find(a=>a[0]===i)?.[l1?2:1]:A("Todas las entradas","All entries")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("Los totales y los accesos siguientes corresponden a la serie o al instrumento. Los filtros de la tabla inferior se aplican solo a esa tabla.","The totals and links below refer to the series or instrument. The filters beneath them apply only to the table.")}),(0,s.jsxs)("p",{className:"mt-2 text-sm",children:[le.size," ",A("entradas del grupo o unidad","entries in the group or unit")," \xB7 ",Lt.filter(a=>a[2].split(",").some(E=>le.has(E))).length," ",A("expedientes vinculados a entradas","dossiers linked to entries")," \xB7 ",U.length," ",A("afirmaciones directas en red","direct assertions in networks")]}),(0,s.jsx)("div",{className:"mt-3 flex flex-wrap gap-2",children:[["people",A("Expedientes","Dossiers")],["network",A("Redes","Networks")],["documents",A("Documentos","Documents")],["stats",A("Estad\xEDsticas","Statistics")]].map(([a,E])=>(0,s.jsx)("button",{className:u1,onClick:()=>{v0(),Kn(),X1(a),ge("")},children:E},a))})]})]}),X3=$==="timeline"&&(0,s.jsxs)("div",{className:"my-4 flex flex-wrap items-center gap-2",children:[(0,s.jsx)("strong",{children:A("Explorar casos","Explore cases")}),o.map(a=>(0,s.jsxs)("button",{className:u1,onClick:()=>{zn(""),Gl(a),f0("\xA7"+a),Ss()},children:["\xA7",a]},a))]}),Y3=(0,s.jsx)("button",{className:u1+" mt-3","data-copy":"",onClick:async()=>{let a=document.getElementById("atlas-citation");try{await navigator.clipboard.writeText(a.innerText),Bs(!0)}catch{let E=document.createRange();E.selectNodeContents(a),window.getSelection().removeAllRanges(),window.getSelection().addRange(E)}},children:P3?A("Referencia copiada","Citation copied"):A("Copiar referencia","Copy citation")}),Q3=(0,s.jsx)("div",{className:"my-4 flex flex-wrap gap-2",children:xs.filter(([a])=>a===($==="method"?"sources":"method")).map(([a,E])=>(0,s.jsx)("button",{className:u1,onClick:()=>X1(a),children:E},a))});return(0,s.jsxs)("main",{"data-atlas":"common-v1","data-edition":"I18","data-view":$,className:"mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12",children:[(0,s.jsx)("style",{children:`
 main[data-atlas] [data-atlas-controls] :is(input:not([type=checkbox]),select){width:100%;min-width:0;height:44px}
 main[data-atlas] [data-atlas-controls] label{min-width:0}
 main[data-atlas] [data-atlas-controls] select{text-overflow:ellipsis}
 main[data-atlas] :is(aside,section,nav){scroll-margin-top:96px}

 @media(max-width:1100px){
 body:has(main[data-atlas]) nav.sticky>div>div:has(>details){display:flex}
 body:has(main[data-atlas]) nav.sticky>div>div:not(:has(>details)){display:none}
 body:has(main[data-atlas]) nav.sticky details>div{max-height:calc(100dvh - 85px);overflow:auto}
 body:has(main[data-atlas]) nav.sticky details :is(button,a){min-height:44px;min-width:44px}
 }
 @media(max-width:480px){
 body:has(main[data-atlas]) nav.sticky>div>a{font-size:18px;letter-spacing:0}
 body:has(main[data-atlas]) nav.sticky>div{padding-inline:8px}
 }
 @media(max-width:1024px),(pointer:coarse){
 main[data-atlas]{overflow-wrap:anywhere}
 main[data-atlas] :is(button,summary,select,input:not([type=checkbox])){min-height:44px;max-width:100%;touch-action:manipulation}
 main[data-atlas] button{min-width:44px;white-space:normal}
 main[data-atlas] :is(select,input:not([type=checkbox])){font-size:16px;text-overflow:ellipsis}
 main[data-atlas] label{min-width:0;max-width:100%}
 main[data-atlas] input[type=checkbox]{min-width:22px;height:22px}
 main[data-atlas] table{overflow-wrap:normal}
 main[data-atlas] td{overflow-wrap:break-word}
 main[data-atlas] :is(.overflow-auto,.overflow-x-auto){overscroll-behavior-x:contain}
 main[data-atlas] [data-net=graph]{touch-action:pan-x pan-y pinch-zoom}
 main[data-atlas] [data-net=graph] [data-node=actor] circle{stroke-width:3}
 main[data-atlas] nav button{flex:1 1 135px}
 }
 `}),(0,s.jsx)(J8,{href:"/papers#research-resources",className:"text-sm text-primary underline",children:A("Papers y recursos","Papers and resources")}),e.header(),pn?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"mt-5 text-sm font-semibold",children:A("Conjunto del atlas \xB7 cifras sin filtros","Entire atlas \xB7 unfiltered totals")}),(0,s.jsx)("div",{className:"my-6 grid grid-cols-2 gap-3 md:grid-cols-4",children:[[Lt.length,A("Expedientes y referencias","Dossiers and references")],[Ht.length,A("Entradas con factoides","Entries with factoids")],[si,A("Afirmaciones directas en red","Direct assertions in networks")],[pa,A("Componentes de la red directa","Direct network components")]].map(([a,E])=>(0,s.jsxs)("div",{className:S1,children:[(0,s.jsx)("strong",{className:"font-headline text-3xl text-primary",children:Number(a).toLocaleString(l1?"en-GB":"es-MX")}),(0,s.jsx)("p",{className:"text-sm",children:E})]},String(E)))}),e.summary(),(0,s.jsxs)("details",{className:"mb-4 text-sm",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-semibold text-primary",children:A("C\xF3mo se cuentan los v\xEDnculos \xB7 I18","How ties are counted \xB7 I18")}),(0,s.jsx)("p",{className:"my-2",children:A("La vista integral muestra seis medidas por separado. Una entrada puede contener varias afirmaciones. Las versiones paralelas pueden documentar un mismo v\xEDnculo. La multiplexidad cuenta categor\xEDas diferentes por pareja. Las subcategor\xEDas de parentesco no suman otra categor\xEDa.","The integrated view shows six separate measures. An entry may contain several assertions. Parallel accounts may document the same tie. Multiplexity counts distinct categories per pair. Kinship subcategories do not add another category.")}),(0,s.jsx)("p",{children:A("La red amplia incluye interpretaciones calificadas. La red estricta se limita a afirmaciones expresas y excluye alegaciones, negaciones, condiciones futuras, cancelaciones y revocaciones. La inclusi\xF3n de un testimonio no certifica su eficacia hist\xF3rica.","The broader graph includes qualified interpretations. The strict graph uses explicit assertions and excludes claims, denials, future conditions, cancellations and revocations. Including a statement does not establish its historical effect.")})]}),(0,s.jsx)("nav",{style:{scrollMarginTop:115},className:"mb-5 flex flex-wrap gap-2","aria-label":A("Herramientas","Tools"),children:xs.map(([a,E])=>(0,s.jsx)("button",{"data-atlas-tab":a,type:"button",onClick:()=>{X1(a==="network"?kl:a),a!=="method"&&a!=="sources"&&Z1(""),a==="timeline"&&(window.scrollTo(0,0),jl(!1),C0(""),f0(""),Gl(""),ci(0))},"aria-pressed":a==="network"?V&&!C:a==="documents"?$==="documents"||C:$===a,className:u1+((a==="network"?V&&!C:a==="documents"?$==="documents"||C:$===a)?" !bg-primary !text-on-primary":""),children:E},a))}),$==="timeline"&&e.overview?e.overview():$==="method"||$==="sources"?e.editorial(Y3,Q3):(0,s.jsxs)(s.Fragment,{children:[e.instructions(),(0,s.jsxs)("div",{className:"mb-5 flex flex-wrap items-center gap-3",children:[(0,s.jsxs)("label",{className:"min-w-0 max-w-full text-sm font-medium",children:[A("Fuente","Source")," ",(0,s.jsxs)("select",{className:L1+" w-full sm:w-80",value:Ol,onChange:a=>zn(a.target.value),children:[(0,s.jsx)("option",{value:"",children:A("Todas las fuentes","All sources")}),Ll.map(a=>(0,s.jsxs)("option",{value:a[0],children:[a[l1?2:1]," \xB7 ",a[3]]},a[0]))]})]}),(0,s.jsxs)("span",{className:"text-xs text-on-surface-variant",children:[le.size," ",A("entradas en el \xE1mbito seleccionado","entries in the selected scope")]}),Ut&&(0,s.jsxs)("button",{type:"button",className:u1,"data-unit-scope":"",onClick:()=>zn(""),children:[pe(Qn.find(a=>a.id===Ut),l1)," \xB7 ",A("Quitar filtro documental","Clear documentary filter")]})]}),(0,s.jsxs)("div",{className:"grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]",children:[(0,s.jsxs)("section",{className:S1,children:[V&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:C?on[3][1]:A("Redes","Networks")}),C&&(0,s.jsx)("button",{className:u1+" mt-3",onClick:()=>X1("documents"),children:A("Volver a documentos","Back to documents")}),(0,s.jsxs)("div",{"data-atlas-controls":"",className:"my-4 grid gap-3 sm:grid-cols-2",children:[!C&&L("mode",A("Tipo de relaci\xF3n","Relationship type"),Z?"network":$,a=>{X1(a),Yn(""),he(1)},on.slice(0,1),""),!d&&!C&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"min-w-0 text-sm",children:[A("Medici\xF3n y ponderaci\xF3n de los v\xEDnculos","Measurement and weighting of ties"),(0,s.jsxs)("select",{"data-net":"directWeight","aria-describedby":"weight-explanation",className:L1+" mt-1 w-full min-w-0",value:j,onChange:a=>V0(a.target.value),children:[(0,s.jsx)("option",{value:d0,children:Ca[l1?1:0]}),oi.map(([a,E,x])=>(0,s.jsx)("optgroup",{label:l1?E:a,children:x.map(B=>(0,s.jsx)("option",{value:B,children:S.unit(B)},B))},a))]})]}),L("grade",A("Fundamento de la afirmaci\xF3n","Evidential basis"),_,mi,S.grades),L("effect",A("Eficacia jur\xEDdica documentada","Documented legal effect"),q,_t,S.effects)]}),(Z||$==="network")&&L("category",A("Categor\xEDa de relaci\xF3n directa","Direct relationship category"),Z?"kin":Mn,a=>{ge(a),Z&&a!=="kin"&&X1("network")},oe),$==="network"&&Wl.length>0&&L("subcategory",A("Subcategor\xEDa de la relaci\xF3n","Relationship subcategory"),w0,a=>ge(a?Mn+":"+a:Mn),Wl),(Z||$==="network"&&Mn==="kin")&&L("kinView",A("Vista de parentesco","Kinship view"),$,a=>{ge("kin"),X1(a),he(1)},[["network",A("Red de parentesco","Kinship network")],["genealogy",A("Genealog\xEDa por generaciones","Genealogy by generation")]],""),d&&L("type",A("Tipo de afiliaci\xF3n","Affiliation type"),g,Hl,di,A("Todos","All")),Z&&L("branch",A("Rama geneal\xF3gica","Genealogical branch"),Nn,Ul,[["up",A("Ascendientes","Ancestors")],["down",A("Descendientes","Descendants")],["side",A("Colaterales expl\xEDcitos","Explicit collateral kin")]]),C&&L("frequency",A("Entradas compartidas como m\xEDnimo","Minimum shared entries"),String(M),a=>Ai(+a),[1,2,3,4,5].map(a=>[String(a),String(a)]),""),d&&yi(z,un),sn&&L("weight",A("C\xF3mo contar los v\xEDnculos","How to count ties"),W1,va,[["history",A("Acontecimientos \xB7 coincidencias altas y probables","Events \xB7 high-confidence and probable matches")],["strict",A("Acontecimientos \xB7 solo coincidencias de alta confianza","Events \xB7 high-confidence matches only")],["document",A("Episodios documentales \xB7 cada registro por separado","Documentary episodes \xB7 count each record separately")]],""),(d||C)&&L("view",A("Visualizaci\xF3n","View"),te?"pairs":"two",a=>d?Ci(a==="two"):fi(a==="pairs"),d?[["pairs",A("Red no dirigida entre actantes","Undirected actor network")],["two",A("Vista bipartita \xB7 actantes y episodios","Bipartite view \xB7 actors and episodes")]]:[["two",A("Actantes y entradas","Actors and entries")],["pairs",A("Proyecci\xF3n entre actantes","Actor projection")]],""),(0,s.jsxs)("label",{className:"text-sm min-w-0",children:[A("Buscar actante","Find an actor"),(0,s.jsx)("input",{"data-net":"find",className:L1+" mt-1 w-full",value:A0,onChange:a=>Yn(a.target.value)})]}),L("actor",A("Actante central","Focal actor")+" ("+k0.length+")",C1,N,(C1&&!k0.includes(C1)?[C1,...k0]:k0).map(a=>[a,z1(a)+(z1(a).endsWith("\xA7"+v.get(a)?.[2])?"":" \xB7 \xA7"+v.get(a)?.[2])]),A("Seleccionar expediente","Select dossier")),L("entry",A("Entrada","Entry"),zl,Vi,Ht.filter(a=>K1.has(a[0])).map(a=>[a[0],Ie(a[0])])),L("depth",Z?A("Pasos de parentesco","Kinship steps"):A("Grados de separaci\xF3n","Degrees of separation"),String(y0),a=>ha(+a),[1,2,3,4,5].map(a=>[String(a),String(a)]),""),L("register",pi,Y1,p0,vi,A("Todos","All")),L("time",A("Evidencia cronol\xF3gica del acto o registro","Chronological evidence for act or record"),_l,a=>{hi(a),Vi("")},gi.map(a=>[a[0],a[l1?2:1]])),!C&&!d&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"text-sm self-end flex items-center gap-2 py-2 min-h-11",children:[(0,s.jsx)("input",{type:"checkbox","data-net":"strict",checked:wn,onChange:a=>{Z1(""),Jn(a.target.checked)}})," ",A("Solo red estricta","Strict network only")]}),(0,s.jsxs)("div",{className:"sm:col-span-2 text-sm leading-6 border-l-2 border-primary pl-3","data-weight-help":"",children:[wn&&(0,s.jsx)("p",{children:A("La red estricta conserva las formulaciones expresas y excluye alegaciones, negaciones, previsiones, cancelaciones, anulaciones y revocaciones. Una petici\xF3n sigue siendo una petici\xF3n.","The strict network retains explicit assertions and excludes allegations, denials, contingencies, cancellations, annulments and revocations. A request remains a request.")}),(0,s.jsx)("p",{id:"weight-explanation","aria-live":"polite","aria-atomic":"true",children:I1?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("strong",{children:Ca[l1?1:0]})," \xB7 ",A("Explore todos los v\xEDnculos admisibles de la selecci\xF3n. Las l\xEDneas tienen grosor uniforme; consulte por separado las seis medidas o seleccione una para ponderar el grafo.","Explore all eligible ties in the selection. Lines have uniform width; inspect the six measures separately or choose one to weight the graph.")]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("span",{className:"block text-xs font-semibold text-primary",children:[oi.find(a=>a[2].includes(j))?.[l1?1:0]," \xB7 ",S.unit(j)]}),(0,s.jsx)("strong",{children:m0[j][1][l1?1:0]})," ",m0[j][2][l1?1:0]," ",A("El grosor de la l\xEDnea no mide la intensidad social.","Line width does not measure social intensity.")]})}),(0,s.jsxs)("details",{children:[(0,s.jsx)("summary",{className:"cursor-pointer text-primary underline",children:Ti[0]}),(0,s.jsx)("p",{children:Ti[1]}),(0,s.jsx)("button",{type:"button","data-example":"pair",className:u1,onClick:()=>{Kn(),v0(),zn(""),Ve(Ti[2]),X1("network")},children:A("Ver ejemplo sin filtros","View unfiltered example")})]})]})]})]}),(0,s.jsx)("button",{className:u1,onClick:()=>{Kn(),zn(""),Jn(!1)},children:A("Quitar filtros","Clear filters")}),(0,s.jsx)("p",{className:"my-3 text-sm",children:C?A("Coincidir en una entrada no demuestra contacto ni copresencia. Cada par cuenta una vez por entrada.","Sharing an entry does not establish contact or co-presence. Each pair counts once per entry."):d&&te?W1==="document"?A("Cada episodio documental cuenta una vez por pareja, aunque el acto se repita en otra entrada.","Each documentary episode counts once per pair, even if another entry repeats the act."):A("El grosor cuenta acontecimientos compartidos. Las versiones paralelas del mismo acto cuentan una vez seg\xFAn el criterio elegido. Seleccione una l\xEDnea para comparar las fuentes. La afiliaci\xF3n por s\xED sola no demuestra copresencia f\xEDsica.","Line width counts shared events. Parallel accounts of the same act count once under the selected criterion. Select a line to compare sources. Affiliation alone does not establish physical co-presence."):d?A("Cada l\xEDnea conecta a un actante con un episodio. Al proyectar la red se conservan solo las parejas respaldadas por sus papeles. La copresencia se eval\xFAa por separado.","Each line connects an actor to an episode. The projection retains only pairs supported by their roles. Co-presence is assessed separately."):Z?A("Esta vista ordena por generaci\xF3n las filiaciones, los v\xEDnculos entre abuelos y nietos, entre hermanos y entre t\xEDos y sobrinos que se pueden situar. Para consultar la afinidad o los grados inciertos, vuelva a la red de parentesco.","This view arranges identifiable parent\u2013child, grandparent\u2013grandchild, sibling and aunt or uncle relationships by generation. Return to the kinship network for affinity or uncertain degrees of kinship."):A("Seleccione un v\xEDnculo para consultar su direcci\xF3n, formulaci\xF3n y fuente.","Select a tie to see its direction, wording and source.")}),!d&&!C&&(0,s.jsxs)("div",{className:"mb-3 rounded border border-outline-variant/40 p-3 text-sm","data-net":"direct-count","aria-live":"polite",children:[(0,s.jsx)("strong",{children:I1?A("Medidas del \xE1mbito filtrado","Measures of the filtered scope"):S.unit(j)+" \xB7 "+E1(M0.filter(Wn))}),(0,s.jsx)("p",{children:A("Total de unidades distintas del \xE1mbito filtrado antes de centrar la red. Pulse una l\xEDnea para ver sus testimonios.","Distinct units in the filtered scope before centring the network. Select a line to inspect its evidence.")}),I1&&Ds(O0,A("Medidas del \xE1mbito filtrado","Measures of the filtered scope")),j==="family"&&(0,s.jsx)("p",{children:A("Las entradas sin paralelo conocido cuentan provisionalmente por separado. La independencia no est\xE1 demostrada.","Entries without a known parallel count separately on a provisional basis. Independence is not established.")}),j==="event"&&(0,s.jsx)("p",{children:A("Se muestran solo los v\xEDnculos con episodio identificado. La genealog\xEDa puede quedar vac\xEDa.","Only ties with an identified episode are shown. The genealogy may be empty.")})]}),C1&&(0,s.jsx)("h3",{className:"text-lg font-bold text-primary",children:z1(C1)}),$1.size?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"my-3 flex flex-wrap items-center gap-2 text-sm",children:[(0,s.jsxs)("span",{"data-net":"summary",children:[$1.size," / ",ie.size," ",A("expedientes visibles","visible dossiers"),sn&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",Q1.size," ",A("v\xEDnculos no dirigidos","undirected ties"),W1!=="document"&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",Gi," ",Gi===1?A("acontecimiento","event"):A("acontecimientos","events")]})," \xB7 ",G0.length," ",G0.length===1?A("episodio registrado","recorded episode"):A("episodios registrados","recorded episodes")]}),!sn&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",!d&&!C&&j==="unique"&&(0,s.jsxs)(s.Fragment,{children:[E1(xe)," ",A("v\xEDnculos ponderados","weighted ties")," \xB7 "]}),xe.length," ",C?A("registros de pareja por entrada","pair\u2013entry records"):d?A("pares por episodio","pair\u2013episode records"):A("afirmaciones","assertions")]})]}),(0,s.jsx)("button",{className:u1,"aria-label":A("Alejar","Zoom out"),onClick:()=>he(a=>Math.max(.001,a/1.25)),children:"\u2212"}),(0,s.jsx)("button",{className:u1,"aria-label":A("Acercar","Zoom in"),onClick:()=>he(a=>Math.min(5,a*1.25)),children:"+"}),(0,s.jsx)("button",{className:u1,onClick:a=>{let E=a.currentTarget.closest("section")?.querySelector("[data-net=graph]")?.parentElement;E&&he(Math.min(1,540/Be*Math.max(1,cn/E.clientWidth)))},children:A("Ajustar","Fit")}),(0,s.jsx)("button",{className:u1,onClick:()=>he(1),children:A("Escala inicial","Reset zoom")})]}),ie.size>$1.size&&(0,s.jsx)("p",{children:A("El gr\xE1fico y su tabla se limitan a 90 expedientes. Los recuentos de Estad\xEDsticas abarcan el grupo o la unidad elegidos.","The graph and its table show up to 90 dossiers. Statistics covers the selected group or unit.")}),(0,s.jsx)("div",{className:"max-h-[550px] overflow-auto border border-outline-variant/40",ref:a=>{if(a&&a.dataset.ready!=="1"){if(a.dataset.ready="1",!$1.has(C1))return;let E=c(C1),x=(a.querySelector("svg")?.getBoundingClientRect().width||cn*nt)/cn;a.scrollTop=E.y*x-a.clientHeight/2,a.scrollLeft=E.x*x-a.clientWidth/2}},children:(0,s.jsxs)("svg",{"data-net":"graph",preserveAspectRatio:"xMidYMid meet","aria-label":on.find(a=>a[0]===$)?.[1],width:cn*nt,height:Be*nt,style:{width:nt*100+"%",maxWidth:cn*nt+"px",height:"auto"},viewBox:"0 0 "+cn+" "+Be,children:[[...Q1].map(([a,{a:E,b:x,items:B}])=>{let w=c(E),O=c(x),X=E1(B),p1="M"+w.x+","+w.y+(sn?" L"+O.x+","+O.y:w.y===O.y&&Z?" q"+(O.x-w.x)/2+",-88 "+(O.x-w.x)+",0":w.x===O.x&&!Z?" q-185,"+(O.y-w.y)/2+" 0,"+(O.y-w.y):" L"+O.x+","+O.y),k1=new Set(B.flatMap(({edge:Se})=>Se?h0(Se):[])),In=k1.size===1,ws=(In?[...k1][0]:"")===x?.66:.34;return(0,s.jsxs)("g",{"data-weight":I1?void 0:X,"data-pair":a,role:"button",tabIndex:0,"aria-label":F(E)+" / "+F(x)+(I1?"":" \xB7 "+X),onKeyDown:Se=>{(Se.key==="Enter"||Se.key===" ")&&(Se.preventDefault(),Z1(a))},className:"cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-primary",onClick:()=>Z1(a),children:[(0,s.jsx)("title",{children:F(E)+" / "+F(x)+(I1?"":" \xB7 "+X)}),(0,s.jsx)("path",{d:p1,stroke:"transparent",vectorEffect:"non-scaling-stroke",strokeWidth:18,fill:"none"}),(0,s.jsx)("path",{d:p1,stroke:M1===a?"#bd4a1a":C?"#69768c":d?"#337970":"#65365c",strokeWidth:I1?1.5:I(X),opacity:M1===a?1:sn?Q1.has(M1)?.24:$1.size>16?.35:.66:.62,strokeDasharray:C||B.some(Se=>Se.edge&&B1.sub[Se.edge[0]]==="spouse")?"5 4":void 0,fill:"none"}),In&&(Z||w.x!==O.x)&&(0,s.jsx)("circle",{cx:w.x+(O.x-w.x)*ws,cy:w.y+(O.y-w.y)*ws,r:"4",fill:"#65365c"})]},a)}),[...$1,...ue?G0:[]].map(a=>{let{x:E,y:x}=c(a),B=$1.has(a),w=F(a),O=()=>B?N(a):Z1(a);return(0,s.jsxs)("g",{"data-node":B?"actor":"hub",transform:"translate("+E+" "+x+")",role:"button","aria-label":w,tabIndex:0,className:"cursor-pointer",onClick:O,onKeyDown:X=>{(X.key==="Enter"||X.key===" ")&&(X.preventDefault(),O())},children:[(0,s.jsx)("title",{children:w}),sn?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("circle",{r:a===C1?10:7,fill:a===C1?"#390f36":"#23695f",stroke:"white",strokeWidth:"2"}),(0,s.jsxs)("g",{transform:"translate("+(E<cn/2?-15:15)+" 0)",textAnchor:E<cn/2?"end":"start",fill:"#390f36",children:[(0,s.jsx)("text",{y:"-2",fontSize:"13",fontWeight:a===C1?700:500,children:w.length>19?w.slice(0,18)+"\u2026":w}),(0,s.jsxs)("text",{y:"13",fontSize:"11",children:["\xA7",v.get(a)?.[2].split(",")[0]]})]})]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("rect",{x:"-82",y:"-18",width:"164",height:"36",rx:B?18:3,fill:a===C1?"#390f36":B?"#fff":C?"#e3ebf6":"#d8ede7",stroke:"#65495e"}),(0,s.jsx)("text",{textAnchor:"middle",y:B?-2:4,fontSize:"12",fill:a===C1?"white":"#31122e",children:w.length>23?w.slice(0,21)+"\u2026":w}),B&&(0,s.jsxs)("text",{textAnchor:"middle",y:"11",fontSize:"10",fill:a===C1?"white":"#65495e",children:["\xA7",v.get(a)?.[2].split(",")[0]]})]})]},a)})]})},[$,$e,te,y0,cn,Be,nt].join(":")),!ue&&(0,s.jsx)("div",{className:"my-3 flex flex-wrap items-center gap-3 text-xs","data-net":"legend",children:I1?(0,s.jsxs)("span",{className:"inline-flex items-center gap-2",children:[(0,s.jsx)("svg",{width:"33",height:"12","aria-hidden":"true",children:(0,s.jsx)("path",{d:"M0 6H33",stroke:"#65365c",strokeWidth:"1.5"})}),A("Grosor uniforme \xB7 sin ponderaci\xF3n cuantitativa","Uniform line width \xB7 no quantitative weighting")]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("span",{children:[A("Grosor seg\xFAn el n\xFAmero de ","Line width by number of "),n1]}),[1,2,3,5].map(a=>(0,s.jsxs)("span",{className:"inline-flex items-center gap-1",children:[(0,s.jsx)("svg",{width:"33",height:"12","aria-hidden":"true",children:(0,s.jsx)("path",{d:"M0 6H33",stroke:C?"#69768c":d?"#337970":"#65365c",strokeWidth:I(a),strokeDasharray:C?"5 4":void 0})}),a]},a))]})}),!d&&!C&&(0,s.jsx)("p",{className:"mt-2 text-xs",children:A("El punto, cuando aparece, se\xF1ala al descendiente. El trazo discontinuo se\xF1ala una referencia conyugal. Consulte su fundamento y su eficacia antes de interpretar el v\xEDnculo.","A dot, where shown, marks the descendant. A dashed line indicates a conjugal reference. Check the evidence and legal effect before interpreting the tie.")}),(0,s.jsx)("p",{className:"mt-2 text-xs",children:A("Pulse un nombre para centrar la red. Pulse una l\xEDnea para ver la evidencia.","Select a name to centre the network or a line to inspect the evidence.")}),M1&&(0,s.jsxs)("div",{className:"my-3 max-h-96 overflow-auto bg-primary/5 p-3 text-sm","aria-live":"polite",children:[!ue&&Q1.has(M1)&&(0,s.jsxs)("p",{className:"font-bold",children:[I1?A("V\xEDnculo seleccionado","Selected tie"):A("Peso","Weight")+" \xB7 "+E1(Q1.get(M1).items),sn&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",A("Episodios documentales","Documentary episodes")," \xB7 ",new Set(Q1.get(M1).items.map(a=>a.hub)).size]})]}),no&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("p",{children:[F(Q1.get(M1).a)," / ",F(Q1.get(M1).b)]}),Ds(no,A("Medidas del v\xEDnculo seleccionado","Measures of the selected tie")),(0,s.jsx)("p",{className:"mb-2 text-xs",children:A("Medidas de las afirmaciones admisibles de la pareja bajo los filtros vigentes, independientemente de la ponderaci\xF3n elegida.","Measures of eligible statements for the pair under the current filters, regardless of the selected weighting.")})]}),!d&&!C&&!Q1.has(M1)&&(0,s.jsx)("p",{children:A("El v\xEDnculo seleccionado no est\xE1 visible con la medida o \xE1mbito actual. Puede volver a la vista integral.","The selected tie is not visible with the current measure or scope. Return to the integrated view.")}),q3.map((a,E)=>(0,s.jsxs)("p",{className:"mb-2",children:[ga(a)," \xB7 ",Ie(a.e)," \xB7 ",Ei(a.e)," ",Ta(a.e)]},E))]}),(0,s.jsxs)("details",{className:"my-4 text-sm",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:C?A("Tabla de coincidencias","Co-occurrence table"):A("Tabla de v\xEDnculos visibles","Visible ties table")}),xe.map((a,E)=>(0,s.jsxs)("button",{className:"block border-b py-2 text-left text-primary",onClick:()=>Z1(ue?a.hub:y(a.a,a.b)),children:[ga(a)," \xB7 ",Ie(a.e)]},E))]})]}):(0,s.jsx)("p",{role:"status",className:"my-4",children:$e?A("Este actante no tiene v\xEDnculos con la selecci\xF3n actual. Su expediente sigue seleccionado.","This actor has no links in the current selection. The dossier remains selected."):A("Elija un actante para explorar su red.","Select an actor to explore their network.")})]}),$==="occurrence"&&(0,s.jsxs)("details",{className:"mt-5 border-t pt-4",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:A("Consultar referentes por entrada","Browse references by entry")}),(0,s.jsx)("h2",{className:ve,children:A("Referentes de la entrada","Referents in the entry")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("El m\xEDnimo de entradas compartidas se aplica a las parejas del gr\xE1fico. Aqu\xED se conservan todos los referentes de la entrada elegida.","The minimum number of shared entries applies to pairs in the graph. This list retains all referents in the selected entry.")}),(0,s.jsx)("p",{className:"my-4 text-sm",children:A("Estos referentes figuran en una misma entrada, incluso cuando pertenecen a generaciones o actuaciones distintas. Esta lista se consulta aparte y no genera v\xEDnculos en la red.","These references occur in one entry and may belong to different generations or events. This list is separate and creates no network ties.")}),(0,s.jsxs)("label",{children:[A("Entrada con varios referentes","Entry with multiple referents"),(0,s.jsx)("select",{className:L1+" mt-1 w-full",disabled:!Fi,value:Fi,onChange:a=>bi(a.target.value),children:Ea.map(([a])=>(0,s.jsx)("option",{value:a,children:Ie(a)},a))})]}),(0,s.jsxs)("p",{className:"my-4 text-sm",children:[Rt.length," ",A("referentes en la selecci\xF3n","referents in the selection")]}),(0,s.jsx)("div",{className:"flex flex-wrap gap-2",children:Rt.map(a=>(0,s.jsx)("button",{className:u1,onClick:()=>et(a),children:z1(a)},a))})]}),$==="affiliation"&&(0,s.jsxs)("section",{className:"mt-5 border-t pt-4",children:[e.affiliation(),(0,s.jsxs)("details",{className:"my-4",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:A("Consultar grupos por episodio","Browse groups by episode")}),(0,s.jsxs)("div",{className:"my-4",children:[(0,s.jsxs)("p",{className:"sm:col-span-2 text-sm font-bold","aria-live":"polite",children:[tt(Rl)," ",A("registros de pareja por episodio en","pair\u2013episode records across")," ",g0.length," ",A("entradas","entries")]}),(0,s.jsxs)("label",{children:[A("Entrada","Entry"),(0,s.jsx)("select",{className:L1+" mt-1 w-full",value:Te||"",disabled:!Te,onChange:a=>Ee(a.target.value),children:g0.map(a=>(0,s.jsx)("option",{value:a,children:Ie(a)},a))})]})]}),!Te&&(0,s.jsx)("p",{children:A("Sin grupos para esta selecci\xF3n.","No groups match this selection.")}),Rl.filter(([a])=>a===Te).map((a,E)=>{let[x,B,w,O,X,p1]=a;return(0,s.jsxs)("article",{className:"border-t py-4",children:[(0,s.jsxs)("h3",{className:"font-bold",children:["\xA7",x," \xB7 ",A("Episodio","Episode")," ",p1," \xB7 ",T0(B)]}),(0,s.jsx)("p",{children:ql(D.groupRefs[p.indexOf(a)]).slice(3)}),(0,s.jsxs)("p",{className:"my-2 text-sm",children:[Di(O)," \xB7 ",X.length," ",X.length===1?A("par","pair"):A("pares","pairs")]}),(0,s.jsx)("div",{className:"flex flex-wrap gap-2",children:X.length===w.length*(w.length-1)/2?w.map(k1=>(0,s.jsx)("button",{type:"button",className:u1,onClick:()=>et(k1),children:z1(k1)},k1)):X.map(([k1,In])=>(0,s.jsxs)("div",{className:"flex items-center gap-2 text-sm",children:[(0,s.jsx)("button",{className:u1,onClick:()=>et(w[k1]),children:z1(w[k1])}),"\xB7",(0,s.jsx)("button",{className:u1,onClick:()=>et(w[In]),children:z1(w[In])})]},k1+"."+In))})]},x+"."+E)})]})]}),$==="people"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:A("Buscar personas y expedientes","Search people and dossiers")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("Los filtros seleccionan expedientes. Las columnas de la tabla resumen la ficha completa. El n\xFAmero de registros incluye atributos, papeles y relaciones. Una menci\xF3n puede tener expediente aunque no se le haya atribuido ning\xFAn factoide.","Filters select dossiers. The table columns summarise the full dossier. Record totals include attributes, roles and relationships. A mention may have a dossier even if no factoid has been assigned to it.")}),(0,s.jsx)("p",{className:"mt-3 text-sm",children:A("Busque nombres y términos de la fuente. Una misma grafía puede corresponder a personas distintas. Para acotar los resultados, seleccione la fuente o la entrada.","Search names and source terms. Several people may share a spelling. Narrow the results by source or entry.")}),(0,s.jsxs)("div",{className:"mt-4 grid gap-2 sm:grid-cols-2",children:[(0,s.jsxs)("label",{className:"text-sm",children:[A("Nombre o referencia","Name or reference"),(0,s.jsx)("input",{className:L1+" mt-1 w-full min-w-0",value:Fa,onChange:a=>{Pl(a.target.value),an(0)},placeholder:E0})]}),(0,s.jsxs)("label",{className:"text-sm",children:[A("Clase de factoide","Factoid class"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:rn,onChange:a=>{ba(a.target.value),Fe(""),qt(""),Zl(""),Xl(""),F0(""),b0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),xi.map(a=>(0,s.jsx)("option",{value:a,children:D0(a)},a))]})]}),(0,s.jsxs)("label",{className:"text-sm",children:[A("Entrada","Entry"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:x0,onChange:a=>{B0(a.target.value),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todas las entradas","All entries")}),Ht.filter(a=>le.has(a[0])).map(a=>(0,s.jsxs)("option",{value:a[0],children:[a[0]," \xB7 ",a[1]]},a[0]))]})]}),rn==="R"&&(0,s.jsxs)("label",{className:"text-sm",children:[A("Tipo de relaci\xF3n","Relationship type"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full",value:lt,onChange:a=>{qt(a.target.value),Fe(""),Zl(""),Xl(""),b0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),(0,s.jsx)("option",{value:"direct",children:on[0][1]})]})]}),rn==="R"&&lt==="direct"&&(0,s.jsxs)("label",{className:"text-sm",children:[A("Categor\xEDa de relaci\xF3n directa","Direct relationship category"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full",value:be,onChange:a=>{Xl(a.target.value),b0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todas las categor\xEDas","All categories")}),oe.map(([a,E])=>(0,s.jsx)("option",{value:a,children:E},a))]})]}),(rn==="A"||rn==="R"&&lt==="indirect")&&(0,s.jsxs)("label",{className:"text-sm",children:[rn==="A"?A("Atributo","Attribute"):A("Tipo de afiliaci\xF3n","Affiliation type"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:S0,onChange:a=>{b0(a.target.value),F0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),(rn==="R"?di.map(([a])=>"i:"+a):Da(rn)).filter(a=>!be||t.some(E=>E[2]===a&&B1.rows[E[0]]?.[4]===be)||pn.M[a]===be).map(a=>(0,s.jsx)("option",{value:a,children:Bi(a)},a))]})]}),rn==="R"&&lt==="indirect"&&yi(xa,a=>{Zl(a),an(0)}),rn==="A"&&S0&&!S0.startsWith("a:")&&Yl.some(Boolean)&&(0,s.jsxs)("label",{className:"text-sm",children:[A("T\xE9rmino o valor","Term or value"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:Ba,onChange:a=>{F0(a.target.value),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),Yl.map(a=>(0,s.jsx)("option",{value:a,children:pn.T[a]?.[l1?1:0]||a},a))]})]})]}),(0,s.jsxs)("div",{className:"my-3 grid gap-3 sm:grid-cols-2",children:[L("referent",A("Clase de referente","Referent type"),Sa,a=>{wa(a),an(0)},Na),lt!=="indirect"&&L("modality",A("Modalidad","Modality"),za,a=>{Fe(a),an(0)},Ql)]}),(0,s.jsxs)("div",{className:"my-4 flex flex-wrap items-center justify-between gap-2",children:[(0,s.jsxs)("span",{className:"text-sm",children:[De.length," ",De.length===1?A("resultado","result"):A("resultados","results")]}),(0,s.jsx)("button",{className:u1,onClick:()=>{v0(),zn("")},children:A("Restablecer","Reset")})]}),!De.length&&(0,s.jsx)("p",{role:"status",className:"py-3",children:A("Sin coincidencias. Cambie los filtros o restablezca la b\xFAsqueda.","No matches. Change the filters or reset your search.")}),(0,s.jsx)("div",{className:"overflow-x-auto",children:(0,s.jsxs)("table",{className:"w-full text-left text-sm",children:[(0,s.jsx)("thead",{className:"border-b",children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{className:"p-2",children:A("Nombre o referencia","Name or reference")}),(0,s.jsx)("th",{className:"p-2",children:A("Entradas de la ficha","Dossier entries")}),(0,s.jsx)("th",{className:"p-2",children:A("Registros de la ficha","Dossier records")})]})}),(0,s.jsx)("tbody",{children:Si.map(a=>(0,s.jsxs)("tr",{className:"border-b border-outline-variant/20 "+($e===a[0]?"bg-primary/10":""),children:[(0,s.jsx)("td",{className:"p-2",children:(0,s.jsx)("button",{className:"text-left font-medium text-primary underline underline-offset-2",onClick:()=>{Ve(a[0]),window.innerWidth<1280&&setTimeout(()=>document.querySelector("main[data-atlas] aside")?.scrollIntoView({block:"start"}),40)},children:z1(a[0])})}),(0,s.jsx)("td",{className:"p-2",children:a[2]}),(0,s.jsx)("td",{className:"p-2",children:a[3]})]},a[0]))})]})}),(0,s.jsxs)("div",{className:"mt-4 flex items-center gap-3 text-sm",children:[(0,s.jsx)("button",{className:u1,disabled:!Jl,onClick:()=>an(a=>a-1),children:"\u2190"}),(0,s.jsxs)("span",{children:[De.length?Jl+1:0," / ",Math.ceil(De.length/30)]}),(0,s.jsx)("button",{className:u1,disabled:(Jl+1)*30>=De.length,onClick:()=>an(a=>a+1),children:"\u2192"})]})]}),$==="timeline"&&e.timeline(Z3,X3),$==="documents"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:A("Referencias documentales","Documentary references")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("Cada fila localiza una entrada en la edici\xF3n y su transmisi\xF3n. Seleccione su n\xFAmero para ver la cronolog\xEDa y acceder a los expedientes. La coocurrencia requiere al menos dos referentes distintos en la misma entrada, incluso si intervinieron en episodios diferentes.","Each row locates an entry in the edition and its transmission. Select its number to see its chronology and open the dossiers. Co-occurrence requires at least two distinct referents in one entry, even if they took part in different episodes.")}),(0,s.jsx)("button",{className:u1+" mt-3","data-net":"co",onClick:()=>{Kn(),fi(!1),X1("occurrence")},children:on[3][1]}),(0,s.jsx)("div",{className:"mt-4 max-h-[650px] overflow-auto",children:(0,s.jsxs)("table",{className:"w-full text-left text-sm",children:[(0,s.jsx)("thead",{className:"sticky top-0 bg-surface",children:(0,s.jsx)("tr",{children:[A("Entrada","Entry"),A("Referencia","Reference"),A("Contexto de escritura","Writing context")].map(a=>(0,s.jsx)("th",{className:"p-2",children:a},a))})}),(0,s.jsx)("tbody",{children:Ht.filter(a=>le.has(a[0])).map(a=>(0,s.jsxs)("tr",{className:"border-b",children:[(0,s.jsx)("td",{className:"p-2",children:(0,s.jsx)("button",{className:"text-primary underline",onClick:()=>{X1("timeline"),wi(""),jl(!1),Gl(a[0]),Ss(),f0("\xA7"+a[0]),C0(""),ci(0)},children:a[0]})}),(0,s.jsx)("td",{className:"p-2",children:a[1]}),(0,s.jsx)("td",{className:"p-2",children:Ta(a[0])})]},a[0]))})]})})]}),$==="stats"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:A("Relaciones directas por categor\xEDa","Direct ties by category")}),(0,s.jsxs)("p",{className:"mt-2 font-semibold","data-direct-total":"",children:[U.length," ",A("afirmaciones directas en red","direct assertions in networks")]}),(0,s.jsx)("p",{className:"mt-3 text-sm text-on-surface-variant",children:A("Recuento de relaciones directas entre referentes de la selecci\xF3n, incluidas lecturas contextuales y alegaciones, no de v\xEDnculos \xFAnicos ni de personas. Se conservan los t\xE9rminos sardos cuando su equivalencia moderna no es inequ\xEDvoca; las uniones no implican necesariamente matrimonio.","Count of selected direct relationships between referents, including contextual readings and claims, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}),(0,s.jsx)("p",{className:"my-3 text-sm",children:A("Cada afirmaci\xF3n se cuenta una vez en su categor\xEDa principal. Selecciona una categor\xEDa para explorar su red.","Each assertion counts once in its main category. Select a category to explore its network.")}),f.map(a=>{let E=U.filter(x=>B1.rows[x[0]]?.[4]===a).length;return(0,s.jsxs)("button",{type:"button",disabled:!E,className:"block w-full border-b py-3 text-left text-primary hover:bg-primary/5 disabled:opacity-60",onClick:()=>{Kn(),ge(a),Z1(""),X1("network")},children:[(0,s.jsxs)("span",{className:"flex items-baseline justify-between gap-4 text-sm",children:[(0,s.jsx)("span",{children:h(a)}),(0,s.jsx)("span",{className:"shrink-0 tabular-nums",children:E})]}),(0,s.jsx)("span",{className:"mt-1 block h-3 bg-primary/10",children:(0,s.jsx)("span",{className:"block h-full bg-primary",style:{width:E/Math.max(1,U.length)*100+"%"}})})]},a)}),(0,s.jsxs)("details",{"data-inventory":"",className:"mt-5 text-sm",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:A("Inventario de afirmaciones","Assertion inventory")}),(0,s.jsx)("p",{className:"my-3",children:A("Cada modalidad cuenta una sola vez cada identificador de afirmaci\xF3n de las fichas del \xE1mbito seleccionado. Se excluyen las afiliaciones derivadas. Pulse una modalidad para ver los expedientes correspondientes.","Each modality counts distinct assertion identifiers in dossiers within the selected scope. Derived affiliations are excluded. Select a modality to open the relevant dossiers.")}),(0,s.jsx)("div",{className:"grid gap-2 sm:grid-cols-2",children:Ql.map(([a,E])=>eo.get(a)?.size?(0,s.jsxs)("button",{className:u1+" break-words",onClick:()=>{v0(),Fe(a),X1("people")},children:[E," \xB7 ",eo.get(a).size]},a):null)})]})]})]}),(0,s.jsxs)("aside",{style:{scrollMarginTop:96},className:S1,children:[vn&&(0,s.jsx)("button",{className:u1+" mb-2 xl:hidden",onClick:()=>document.querySelector("main[data-atlas] nav")?.scrollIntoView({block:"center"}),children:A("Volver a las herramientas","Back to tools")}),(0,s.jsx)("h2",{className:ve,children:A("Ficha prosopogr\xE1fica","Prosopographic dossier")}),vn?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("p",{"data-dossier-scope":"",className:"mt-2 text-xs",children:[A("Ficha según la fuente seleccionada","Dossier for the selected source"),$==="people"&&!De.includes(vn)&&A(" \xB7 fuera de los resultados actuales"," \xB7 outside the current results")]}),(0,s.jsx)("p",{className:"mt-3 font-headline text-xl text-primary",children:z1(vn[0])}),e.context(),(()=>{let a=new Map;for(let E of D?.review47||[]){let[x,B,w,O]=D.matches46[E];if(!x.some(p1=>vn[2].split(",").includes(p1)))continue;let X=JSON.stringify([x,B]);a.has(X)||a.set(X,{ee:x,grade:B,notes:new Set}),a.get(X).notes.add(l1?O:w)}return Array.from(a,([E,{ee:x,grade:B,notes:w}])=>(0,s.jsxs)("details",{className:"my-3 text-sm leading-relaxed",children:[(0,s.jsxs)("summary",{className:"cursor-pointer font-bold",children:[A("Entradas paralelas","Parallel entries")," \xB7 \xA7\xA7",x.join(", ")," \xB7 ",B==="alta"?A("Confianza alta","High confidence"):B==="probable"?A("Probable","Probable"):A("En reserva","Unresolved")]}),Array.from(w,O=>(0,s.jsx)("p",{className:"pt-2",children:O},O))]},E))})(),(0,s.jsxs)("details",{className:"mb-3 text-xs",children:[(0,s.jsx)("summary",{children:A("Referencia para citar la ficha","Dossier citation reference")}),zi," \xB7 ",z1(vn[0])," \xB7 ",vn[0]," \xB7 \xA7",vn[2].split(",").filter(x=>le.has(x)).join(", \xA7")]}),xi.map(a=>{let E=vn[4].filter(B=>B[0]===a&&le.has(B[1])).sort((B,w)=>Mi(B[1],w[1])),x=new Map;for(let B of E){let w=JSON.stringify([ki(B),pn.X[B[5]]]),O=x.get(w)||[];O.push(B),x.set(w,O)}return E.length?(0,s.jsxs)("div",{className:"my-4 text-sm",children:[(0,s.jsx)("h3",{className:"font-bold",children:D0(a)}),Array.from(x.values()).map(([B,...w])=>(0,s.jsxs)("div",{"data-fact":[B,...w].map(O=>O[5]).join(" "),className:"py-1",children:[(0,s.jsxs)("p",{children:[ki(B),w.length>0&&(0,s.jsxs)("span",{className:"ml-1 text-xs",children:["(",1+w.length," ",A("registros","records"),")"]})]}),pn.X[B[5]]&&(0,s.jsxs)("details",{className:"my-1 pl-2 border-l",children:[(0,s.jsx)("summary",{className:"cursor-pointer text-primary",children:B[2].startsWith("i:")?A("Soportes del grupo de afiliaci\xF3n","Evidence for the affiliation group"):A("Precisiones del pasaje","Passage details")}),Array.from(new Set(pn.X[B[5]].map(O=>O[l1?1:0]))).map(O=>(0,s.jsx)("p",{children:O},O))]}),Ma?.(B[5],B[1])]},B[5]))]},a):null}),e.dossier()]}):(0,s.jsx)("p",{className:"mt-3 text-sm",children:A("Seleccione un expediente para consultar su ficha.","Select a dossier to view its contents.")}),e.claim()]})]})]})]}):(0,s.jsx)("p",{className:"my-8",role:"status",children:Va?A("No se pudo cargar el atlas. Vuelva a cargar la p\xE1gina.","Unable to load the atlas. Please reload the page."):A("Cargando prosopograf\xEDa\u2026","Loading prosopography\u2026")})]})}var k=React;
function prepareAtlas(ii){
;var b = jsxRuntime,
  { terms: L3, entries: ai, actors: N3, facts: H3, episodes: z3 } = ii,
  M3 = Object.entries(ii.dateTypes).map(([k,v])=>[k,...v]),
k3=ii.sections,



  hs = ai.map((n) => ({ id: n.id })),
  gs = (n, e) => "\xA7" + n.id,
  Ts = {},
  W8 = Object.fromEntries(ai.map((n) => [n.id, n])),
  W = {
    V: Object.fromEntries(L3.map((n) => [n[0], n])),
    D: [],
    R: [],
    N: {},
    T: {},
    H: [],
    U: {},
    tm: {},
    notes: {},
    classes: {},
    ct: {
      Individual: "Individual",
      Institución: "Institution",
      Colectivo: "Collective",
      "Otro referente": "Other referent",
    },
    Q: {
      E: ["Expreso", "Explicit"],
      I: ["Inferencia fundamentada", "Supported inference"],
      S: ["En suspenso", "Suspended"],
      P: ["Probable", "Probable"],
      D: ["Controvertido", "Disputed"],
      A: ["Alegaci\xF3n", "Allegation"],
    },
    M: {},
    times: {},
    X: {},
    blocked: [],
    episodes: {},
  },
  ln = {
    rows: {},
    sub: {},
    labels: {
      conjugal: ["Conyugalidad", "Marriage"],
      parent: ["Filiaci\xF3n y ascendencia", "Parentage and descent"],
      collateral: ["Parentesco colateral", "Collateral kinship"],
      other: ["Otros v\xEDnculos de parentesco", "Other kinship ties"],
    },
    override: {},
    steps: {},
    aliases: {},
    hidden: [],
  },
  Xn = {
    groups: [],
    groupRefs: [],
    notes48: {},
    documentary: {},
    evidence44: {
      list: ["Lista de testigos", "Witness list"],
      parallel: ["Testimonios paralelos", "Parallel accounts"],
      context: ["Contexto procesal", "Procedural context"],
    },
    types44: {
      wit: ["Testimonio conjunto", "Joint witnessing"],
      sale: ["Compraventa", "Sale"],
      suit: ["Participaci\xF3n procesal", "Participation in proceedings"],
    },
    events46: {},
    matches46: {},
    review47: [],
  },
  U3 = Object.fromEntries(H3.map((n) => [n[0], n])),
  Fs = {};
W.ct = {
  individual: "Individual",
  institución: "Institution",
  colectivo: "Collective",
  "oficio gen\xE9rico": "Generic office",
  "an\xF3nimo o funcional": "Anonymous or functional",
};
W.Q = {
  E: ["Expreso", "Explicit"],
  P: ["Probable", "Probable"],
  I: ["Inferencia", "Inference"],
};
W.V = Object.fromEntries(L3.map(([n, ...e]) => [n, e]));
W.ct={persona:"Person",institución:"Institution",colectivo:"Collective","colectivo de número incierto":"Collective of uncertain size",oficio:"Office","persona anónima":"Anonymous person",lugar:"Place","categoría normativa":"Normative category","secuencia textual":"Textual sequence"};
for(let c of Object.values(ii.actors))W.ct[c[1]]??=c[1]

for(let grade of ii.grades)W.Q[grade]??=D3[grade]||[grade,grade]
W.Q.H=["Hipótesis","Hypothesis"];Object.assign(x3,ii.effects);Xn.types44={wit:["Testimonio conjunto","Joint witnessing"]};Xn.evidence44={list:["Testigos del mismo acto","Witnesses to the same act"]};
W.ct=ii.classes; W.Q=ii.gradeText; ln.strict = {};
for (let { id: n, pages: e, section: t, dating: l, date: o, note: i } of ai)
  (W.D.push([n, ii.sources[t][0], t]),
    W.H.push([n, l, t]),
    (W.U[n] = [n]),
    (W.tm[n] = [[o||"·", o||"·"], i]),
    (Ts[n] = i),
    (W.notes[n] = ["\xA7" + n, e]),
    (Xn.documentary[n] = []));
for (let [n, [e, t, l]] of Object.entries(N3))
  ((W.N[n] = [e, N3[n][3]]),
    (W.classes[n] = t),
    (Fs[n] = [n, e, new Set(), 0, []]),
    l.length && (Xn.notes48[n] = [null, null, null, l]));
function Es(n, e) {
  let t = e[1],
    l = Fs[n];
  (l[2].add(t),
    l[4].push(e),
    Xn.documentary[t].includes(n) || Xn.documentary[t].push(n));
}
for (let [n, e, t, l, o, i, u, r, m, f, h, v, V, C, D, G, M, y] of H3) {
  (C && (ln.sub[n] = C),
    (ln.strict[n] = !!D),
    r &&
      (W.R.push([n, e, l, t, o, u]),
      (ln.rows[n] = [u, r, m, f, i, h, ""]),
      (W.M[l] = i),
      f && (W.episodes[n] = f)),
    (W.M[l] ??= i),
(W.times[n] = G));
  let d = [o ? "R" : "A", e, l, o || v || "", u, n];
  (Es(t, d),
    o && t !== o && Es(o, d),
    (W.X[n] = [
      [
        "Localizador \xB7 " + (ii.loc18[n]?.[0]||V) + " \xB7 " + M,
        "Locator \xB7 " + (ii.loc18[n]?.[1]||V) + " \xB7 " + M,
      ],
    ]),
    t === o &&
      l === "alma" &&
      W.X[n].push([
        "Disponente y beneficiario espiritual de la misma disposici\xF3n.",
        "Grantor and spiritual beneficiary of the same disposition.",
      ]),
    v &&
      W.X[n].push([
        ii.values[v]?.[0]||v,
        {
          "vi\xF1a de Pisadu": "Pisadu vineyard",
          "25 sollus conjuntos, completo": "25 sollus jointly, paid in full",
        }[v] || ii.values[v]?.[1] || v,
      ]));
}
for(const row of H3)if(ii.pol[row[0]])W.X[row[0]].unshift(ii.pol[row[0]]);
for(const row of H3)if(ii.loc18[row[0]]) W.X[row[0]].push(["Original · "+row[12],"Original · "+row[12]]);
for(const row of H3){let v=row[11],key=row[0];if(v&&ii.values[v]){let [es,en]=ii.values[v];if(es!==v||en!==v)W.X[key].push([es!==v?"Original · "+v:"",en!==v?"Original · "+v:""])}}
z3.forEach(([n, e, t, l], o) => {
  let i = String(n),
    u = "i:" + e,
    r = "group:" + o,
    m = "g" + o;
  ((W.V[u] = Xn.types44[e]),
    (W.M[u] = "affiliation"),
    Xn.groups.push([
      i,
      e,
      t,
      l,
      t.flatMap((f, h) => t.slice(h + 1).map((v, V) => [h, h + V + 1])),
      o + 1,
    ]),
    Xn.groupRefs.push(m),
    (W.X[r] = z3[o][4].map((f) => [f, f])));
  for (let f of t)
    Es(f, ["R", i, u, String(o + 1), l === "list" ? "E" : "I", r]);
});
for(const [fact,local] of Object.entries(ii.local)){
 let row=U3[fact]
 for(let h of local)Es(h,["R",row[1],row[3],row[4],row[6],fact])
}
W.P = Object.values(Fs).filter(x=>x[4].length).map(([n, e, t, l, o]) => [
  n,
  e,
  [...t].sort((i, u) => i - u).join(","),
  o.length,
  o,
]);
var j3 = {},
  I8 = {};
for (let [n, e] of Object.entries({
  "condici\xF3n servil probable": "probable unfree status",
  "ambas compras": "both purchases",
  "ambas donaciones": "both gifts",
  "don y acuerdo": "gift and agreement",
}))
  W.N[n] = [n, e];
var G3 = (n) => n?.[1] || "context",
$8=new Set(["progenitor de","progenitor probable de","progenitora de","madre de","abuelo de"]),
  O3 = (n) => ["hijo", "hijastro", "neta"].includes(n),
  ui = (n) =>
    n
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase(),
  fa = (n, e) =>
    ord.get(n)-ord.get(e),ord=new Map(ai.map((x,j)=>[x.id,j]));
const normKey=x=>ui(x.trim()).replace(/^ds:/,"cds:"),indexFact=new Map(H3.map(row=>[row[0],ui([row[0],row[1],row[3].split("|")[1],...(W.V[row[3]]||[]),row[11],...(ii.values[row[11]]||[])].join(" "))])), 
 lookup=(c,U,scope)=>{let term=normKey(U);return ui(c[0]+" "+c[1]+" "+N3[c[0]][3]+" "+(N3[c[0]][2]||[]).join(" ")).includes(term)||c[4].some(f=>scope.has(f[1])&&indexFact.get(f[5])?.includes(term))};
const assignments={"BO:B11.100.246":"C","BO:B11.100.247":"C","BO:B11.100.248":"C","BO:B11.100.249":"C","BO:B11.100.250":"C","BO:B11.100.251":"C","BO:B11.100.252":"C","BO:B11.100.253":"C","BO:B11.100.254":"C","BO:B11.115.128":"T","BO:B11.115.129":"T","BO:B11.115.130":"T","BO:B11.115.131":"T","BO:B11.115.132":"T","BO:B11.115.133":"T","BO:B11.132.595":"C","BO:B11.132.596":"C","BO:B11.132.598":"Q","BO:B11.133.46":"C","BO:B11.133.48":"C","BO:B11.133.50":"C","BO:B11.133.52":"T","BO:B11.149.408":"C","BO:B11.150.605":"TC","BO:B11.153.410":"T","BO:B11.153.411":"T","BO:B11.155.273":"T","BO:B11.165.614":"T","BO:B11.165.615":"T","BO:B11.172.514":"Q","BO:B11.178.428":"TQ","BO:B11.178.429":"Q","BO:B11.178.430":"Q","BO:B11.25.467":"T","BO:B11.25.468":"T","BO:B11.28.565":"C","BO:B11.74.351":"Q","BO:B11.74.352":"Q","BO:B11.74.353":"Q","BO:B11.99.235":"Q","BO:B11.99.236":"Q","BO:B11.99.237":"Q","BO:B11.99.238":"Q","BO:B12.118.13":"C","BO:B12.118.14":"C","BO:B12.118.15":"C","BO:B12.118.16":"C","BO:B12.118.17":"C","BO:B13.100.217":"E","BO:B13.146.304":"C","BO:B13.146.305":"C","BO:B13.154.347":"T","BO:B13.154.348":"T","BO:B13.154.349":"T","BO:B13.172.418":"Q","BO:B13.173.425":"Q","BO:B13.173.426":"Q","BO:B13.25.70":"T","BO:B13.32.86":"C","BO:B13.32.87":"C","BO:B13.91.190":"C","BO:B13.91.191":"C","BO:B13.99.207":"Q","BO:B14.132.211":"T","BO:B14.132.212":"T","BO:B14.132.213":"T","BO:B14.132.214":"T","BO:B14.132.215":"T","BO:B14.132.216":"T","BO:B14.132.217":"T","BO:B14.132.218":"T","BO:B14.132.219":"T","BO:B14.132.220":"T","BO:B14.132.221":"T","BO:B14.132.222":"T","BO:B14.132.223":"T","BO:B14.132.224":"T","BO:B14.132.225":"TQ","BO:B14.174.291":"Q","BO:B14.93.153":"Q","BO:B14.93.154":"Q","BO:B15.220.137":"TC","BO:B16.74.21":"TQ","BO:B24.131.10":"T","BO:B24.131.9":"T","BO:B24.132.1":"T","BO:B24.132.16":"Q","BO:B24.132.17":"Q","BO:B24.132.19":"Q","BO:B24.132.2":"T","BO:B24.132.26":"Q","BO:B24.132.27":"Q","BO:B24.132.29":"Q","BO:B24.132.36":"Q","BO:B24.132.37":"Q","BO:B24.132.39":"Q","BO:B24.132.46":"Q","BO:B24.132.47":"Q","BO:B24.132.49":"Q","BO:B24.132.56":"Q","BO:B24.132.57":"Q","BO:B24.132.59":"Q","BO:B24.132.6":"Q","BO:B24.132.66":"Q","BO:B24.132.67":"Q","BO:B24.132.69":"Q","BO:B24.132.7":"Q","BO:B24.132.9":"Q","BO:B24.133.1":"T","BO:B24.133.2":"T","BO:B24.133.3":"T","BO:B24.133.4":"T","BO:B24.146.1":"T","BO:B24.146.2":"T","BO:B7.100.2265":"TC","BO:B7.100.2268":"TC","BO:B7.100.2271":"TC","BO:B7.100.2274":"TC","BO:B7.100.2277":"TC","BO:B7.100.2281":"TC","BO:B7.100.2283":"TC","BO:B7.100.2286":"TC","BO:B7.100.2290":"TC","BO:B7.100.2293":"TC","BO:B7.100.2296":"TC","BO:B7.100.2299":"TC","BO:B7.100.2303":"TC","BO:B7.100.2306":"TC","BO:B7.100.2310":"TC","BO:B7.100.2313":"TC","BO:B7.100.2316":"TC","BO:B7.100.2319":"TC","BO:B7.100.2323":"TC","BO:B7.100.2325":"TC","BO:B7.100.2327":"TC","BO:B7.100.2330":"TC","BO:B7.100.2332":"TC","BO:B7.100.2334":"TC","BO:B7.100.2336":"TC","BO:B7.100.2339":"TC","BO:B7.100.2341":"TC","BO:B7.100.2343":"TC","BO:B7.100.2345":"TC","BO:B7.100.2348":"TC","BO:B7.100.2350":"TC","BO:B7.100.2352":"TC","BO:B7.100.2354":"TC","BO:B7.100.2357":"TC","BO:B7.100.2359":"TC","BO:B7.100.2361":"TC","BO:B7.100.2365":"C","BO:B7.100.2367":"TC","BO:B7.100.2368":"C","BO:B7.100.2370":"TC","BO:B7.100.2371":"TC","BO:B7.100.2373":"TC","BO:B7.100.2376":"TC","BO:B7.100.2378":"TC","BO:B7.100.2379":"TC","BO:B7.100.2381":"TC","BO:B7.100.2387":"TC","BO:B7.100.2389":"TC","BO:B7.100.2392":"TC","BO:B7.100.2393":"TC","BO:B7.100.2395":"TC","BO:B7.100.2401":"TC","BO:B7.100.2410":"E","BO:B7.100.2418":"TC","BO:B7.100.2420":"TC","BO:B7.100.2430":"TC","BO:B7.101.2449":"TC","BO:B7.101.2450":"C","BO:B7.102.2485":"C","BO:B7.102.2487":"C","BO:B7.103.2508":"TC","BO:B7.103.2509":"TC","BO:B7.110.2614":"C","BO:B7.111.2628":"TC","BO:B7.111.2631":"TC","BO:B7.111.2634":"TC","BO:B7.111.2637":"TC","BO:B7.111.2643":"TC","BO:B7.111.2646":"TC","BO:B7.112.2655":"C","BO:B7.113.2670":"TC","BO:B7.113.2673":"TC","BO:B7.113.2676":"TC","BO:B7.113.2677":"TC","BO:B7.116.2773":"Q","BO:B7.117.2786":"TC","BO:B7.117.2788":"TC","BO:B7.117.2790":"TC","BO:B7.117.2792":"TC","BO:B7.117.2794":"TC","BO:B7.117.2796":"TC","BO:B7.118.2798":"C","BO:B7.118.2799":"TC","BO:B7.118.2800":"C","BO:B7.118.2801":"C","BO:B7.118.2802":"TC","BO:B7.121.2863":"Q","BO:B7.121.2864":"Q","BO:B7.121.2865":"Q","BO:B7.123.2929":"TC","BO:B7.123.2932":"TC","BO:B7.123.2941":"TC","BO:B7.123.2944":"TC","BO:B7.123.2947":"TC","BO:B7.123.2950":"TC","BO:B7.123.2951":"TC","BO:B7.123.2954":"TC","BO:B7.123.2955":"TC","BO:B7.123.2958":"TC","BO:B7.123.2959":"TC","BO:B7.123.2962":"TC","BO:B7.123.2963":"TC","BO:B7.123.2964":"TC","BO:B7.123.2965":"TC","BO:B7.124.2981":"TC","BO:B7.124.2984":"TC","BO:B7.124.2989":"TC","BO:B7.124.2992":"TC","BO:B7.126.3059":"TC","BO:B7.126.3062":"TC","BO:B7.127.3081":"TC","BO:B7.127.3084":"TC","BO:B7.129.3110":"TC","BO:B7.129.3113":"TC","BO:B7.129.3116":"TC","BO:B7.129.3119":"TC","BO:B7.132.3251":"Q","BO:B7.132.3258":"Q","BO:B7.132.3261":"T","BO:B7.132.3263":"Q","BO:B7.132.5724":"Q","BO:B7.146.3592":"C","BO:B7.149.3663":"TC","BO:B7.149.3665":"TC","BO:B7.149.3667":"TC","BO:B7.149.3669":"TC","BO:B7.149.3671":"TC","BO:B7.149.3673":"TC","BO:B7.149.3676":"TC","BO:B7.149.3678":"TC","BO:B7.150.3710":"TC","BO:B7.150.3712":"TC","BO:B7.150.3714":"TC","BO:B7.150.3715":"TC","BO:B7.150.3721":"TC","BO:B7.150.3723":"TC","BO:B7.150.3725":"TC","BO:B7.150.3727":"TC","BO:B7.150.3730":"TC","BO:B7.150.3731":"TC","BO:B7.150.3735":"TC","BO:B7.152.3787":"TC","BO:B7.152.3789":"TC","BO:B7.152.3791":"TC","BO:B7.152.3793":"TC","BO:B7.154.3839":"TC","BO:B7.154.3841":"TC","BO:B7.154.3843":"TC","BO:B7.154.3845":"TC","BO:B7.154.3847":"TC","BO:B7.155.3857":"TC","BO:B7.155.3860":"TC","BO:B7.155.3863":"TC","BO:B7.155.3866":"TC","BO:B7.155.3869":"TC","BO:B7.155.3872":"TC","BO:B7.155.3876":"TC","BO:B7.155.3878":"TC","BO:B7.155.3880":"TC","BO:B7.155.3882":"TC","BO:B7.155.3885":"TC","BO:B7.155.3887":"TC","BO:B7.155.3889":"TC","BO:B7.155.3891":"TC","BO:B7.156.3906":"TC","BO:B7.156.3909":"TC","BO:B7.156.3920":"C","BO:B7.156.3940":"TC","BO:B7.156.3943":"TC","BO:B7.156.3946":"TC","BO:B7.156.3949":"TC","BO:B7.156.3950":"TC","BO:B7.156.3953":"TC","BO:B7.156.3954":"TC","BO:B7.156.3957":"TC","BO:B7.156.3958":"TC","BO:B7.156.3961":"TC","BO:B7.156.3962":"C","BO:B7.156.3979":"TC","BO:B7.165.4272":"TC","BO:B7.165.4273":"TC","BO:B7.166.4292":"TC","BO:B7.166.4293":"TC","BO:B7.166.4294":"TC","BO:B7.166.4295":"TC","BO:B7.167.4339":"TC","BO:B7.167.4340":"TC","BO:B7.167.4341":"TC","BO:B7.167.4342":"TC","BO:B7.167.4345":"TC","BO:B7.167.4346":"TC","BO:B7.167.4347":"C","BO:B7.167.4348":"TC","BO:B7.167.4351":"TC","BO:B7.167.4352":"TC","BO:B7.167.4353":"C","BO:B7.167.4360":"TC","BO:B7.167.4361":"TC","BO:B7.167.4370":"TC","BO:B7.167.4373":"TC","BO:B7.167.4377":"TC","BO:B7.167.4378":"TC","BO:B7.167.4379":"TC","BO:B7.167.4380":"TC","BO:B7.167.4390":"TC","BO:B7.172.4552":"Q","BO:B7.172.4554":"Q","BO:B7.172.4566":"C","BO:B7.173.4591":"Q","BO:B7.174.4655":"Q","BO:B7.174.4656":"Q","BO:B7.177.4711":"C","BO:B7.177.4712":"C","BO:B7.177.4713":"C","BO:B7.177.4714":"C","BO:B7.177.4715":"C","BO:B7.177.4716":"C","BO:B7.177.4717":"C","BO:B7.177.4718":"C","BO:B7.177.4719":"C","BO:B7.177.4720":"C","BO:B7.177.4721":"C","BO:B7.177.4722":"C","BO:B7.177.4723":"C","BO:B7.177.4724":"C","BO:B7.177.4725":"C","BO:B7.177.4726":"TC","BO:B7.177.4727":"C","BO:B7.177.4728":"C","BO:B7.20.489":"C","BO:B7.20.491":"C","BO:B7.205.5135":"TC","BO:B7.205.5140":"TC","BO:B7.205.5145":"C","BO:B7.205.5146":"TC","BO:B7.205.5151":"TC","BO:B7.205.5154":"TC","BO:B7.205.5159":"TC","BO:B7.205.5162":"TC","BO:B7.205.5165":"TC","BO:B7.205.5168":"TC","BO:B7.205.5171":"TC","BO:B7.205.5174":"TC","BO:B7.205.5177":"TC","BO:B7.205.5180":"TC","BO:B7.205.5183":"TC","BO:B7.205.5186":"TC","BO:B7.205.5189":"TC","BO:B7.205.5192":"TC","BO:B7.205.5195":"TC","BO:B7.205.5198":"TC","BO:B7.205.5201":"TC","BO:B7.205.5204":"TC","BO:B7.205.5207":"TC","BO:B7.205.5212":"TC","BO:B7.205.5217":"TC","BO:B7.205.5222":"TC","BO:B7.205.5227":"TC","BO:B7.205.5232":"TC","BO:B7.205.5236":"TC","BO:B7.205.5243":"TC","BO:B7.206.5267":"TC","BO:B7.206.5271":"TC","BO:B7.207.5302":"C","BO:B7.218.5510":"C","BO:B7.218.5512":"C","BO:B7.22.551":"C","BO:B7.22.552":"C","BO:B7.220.5578":"TC","BO:B7.220.5579":"TC","BO:B7.25.616":"T","BO:B7.25.617":"T","BO:B7.25.632":"Q","BO:B7.25.656":"C","BO:B7.25.659":"C","BO:B7.68.1382":"C","BO:B7.68.1383":"C","BO:B7.69.1405":"TC","BO:B7.69.1406":"TC","BO:B7.71.1444":"C","BO:B7.71.1447":"C","BO:B7.72.1466":"C","BO:B7.72.1477":"C","BO:B7.74.1493":"Q","BO:B7.75.1559":"TC","BO:B7.75.1560":"C","BO:B7.75.1561":"C","BO:B7.76.1572":"TC","BO:B7.76.1573":"TC","BO:B7.80.1626":"TC","BO:B7.80.1627":"TC","BO:B7.80.1628":"TC","BO:B7.80.1629":"TC","BO:B7.81.1647":"TC","BO:B7.82.1669":"TC","BO:B7.82.1671":"TC","BO:B7.82.1673":"TC","BO:B7.82.1675":"TC","BO:B7.82.1677":"TC","BO:B7.82.1679":"TC","BO:B7.82.1681":"TC","BO:B7.82.1683":"TC","BO:B7.82.1685":"TC","BO:B7.82.1687":"TC","BO:B7.82.1689":"TC","BO:B7.82.1691":"TC","BO:B7.82.1693":"TC","BO:B7.82.1695":"TC","BO:B7.82.1697":"TC","BO:B7.82.1699":"TC","BO:B7.82.1701":"TC","BO:B7.82.1703":"TC","BO:B7.82.1705":"TC","BO:B7.82.1707":"TC","BO:B7.82.1709":"TC","BO:B7.82.1711":"TC","BO:B7.82.1713":"TC","BO:B7.82.1715":"TC","BO:B7.82.1717":"TC","BO:B7.82.1719":"TC","BO:B7.82.1721":"TC","BO:B7.82.1723":"TC","BO:B7.82.1725":"TC","BO:B7.82.1727":"TC","BO:B7.82.1729":"TC","BO:B7.82.1731":"TC","BO:B7.82.1733":"C","BO:B7.82.1734":"C","BO:B7.83.1750":"C","BO:B7.83.1751":"C","BO:B7.83.1752":"C","BO:B7.83.1753":"C","BO:B7.83.1754":"C","BO:B7.83.1755":"C","BO:B7.83.1756":"C","BO:B7.83.1757":"C","BO:B7.83.1758":"C","BO:B7.83.1759":"C","BO:B7.83.1760":"C","BO:B7.83.1761":"TC","BO:B7.83.1762":"C","BO:B7.83.1763":"TC","BO:B7.83.1764":"C","BO:B7.83.1765":"C","BO:B7.83.1766":"C","BO:B7.83.1767":"C","BO:B7.83.1768":"C","BO:B7.83.1769":"TC","BO:B7.83.1770":"C","BO:B7.83.1771":"TC","BO:B7.83.1772":"C","BO:B7.83.1773":"C","BO:B7.83.1774":"C","BO:B7.83.1775":"TC","BO:B7.83.1776":"C","BO:B7.83.1777":"C","BO:B7.83.1778":"TC","BO:B7.83.1779":"C","BO:B7.83.1780":"C","BO:B7.83.1781":"C","BO:B7.83.1782":"TC","BO:B7.83.1783":"C","BO:B7.83.1784":"TC","BO:B7.83.1785":"C","BO:B7.83.1786":"C","BO:B7.84.1808":"TC","BO:B7.84.1811":"TC","BO:B7.86.1834":"C","BO:B7.86.1836":"C","BO:B7.86.1838":"TC","BO:B7.86.1840":"TC","BO:B7.86.1842":"TC","BO:B7.86.1855":"C","BO:B7.86.1856":"C","BO:B7.86.1857":"C","BO:B7.86.1858":"C","BO:B7.86.1859":"C","BO:B7.86.1860":"C","BO:B7.87.1890":"TC","BO:B7.87.1892":"C","BO:B7.87.1894":"TC","BO:B7.87.1896":"C","BO:B7.88.1926":"C","BO:B7.88.1928":"TC","BO:B7.88.1932":"C","BO:B7.88.1933":"TC","BO:B7.89.1957":"TC","BO:B7.89.1960":"TC","BO:B7.89.1963":"TC","BO:B7.89.1966":"TC","BO:B7.89.1969":"TC","BO:B7.89.1972":"TC","BO:B7.90.1983":"TC","BO:B7.90.1984":"TC","BO:B7.90.1990":"TC","BO:B7.90.1991":"TC","BO:B7.91.1998":"C","BO:B7.91.1999":"C","BO:B7.97.2143":"C","BO:B7.98.2183":"TC","BO:B7.98.2184":"TC","BO:B7.98.2185":"TC","BO:B7.98.2186":"TC","BO:B7.98.2187":"TC","BO:B7.98.2188":"TC","BO:B7.98.2189":"TC","BO:B7.98.2190":"TC","BO:B7.98.2191":"TC","BO:B7.98.2192":"TC","BO:B7.98.2193":"TC","BO:B7.98.2194":"TC","BO:B7.99.2220":"T","BO:B7.99.2224":"T","BO:B8.177.6":"C","BO:B9.112.49":"C","BO:B9.132.108":"Q","BO:D07.b":"C","BO:N35.133.4":"C","BO:N35.133.5":"C","BS:B01.0042":"C","BS:B01.0044":"C","BS:B01.0046":"C","BS:B01.0048":"C","BS:B01.0050":"C","BS:B01.0052":"C","BS:B01.0054":"C","BS:B01.0056":"C","BS:B01.0058":"C","BS:B01.0060":"C","BS:B01.0062":"C","BS:B01.0064":"C","BS:B01.0066":"C","BS:B01.0068":"C","BS:B01.0070":"C","BS:B01.0072":"C","BS:B01.0074":"C","BS:B01.0076":"C","BS:B01.0078":"C","BS:B01.0080":"C","BS:B01.0082":"C","BS:B01.0084":"C","BS:B01.0086":"C","BS:B01.0088":"C","BS:B01.0090":"C","BS:B01.0092":"C","BS:B01.0094":"C","BS:B01.0096":"C","BS:B01.0098":"C","BS:B01.0100":"C","BS:B01.0102":"C","BS:B01.0104":"C","BS:B03.0153":"C","BS:B03.0155":"C","BS:B03.0157":"C","BS:B03.0159":"C","BS:B03.0161":"C","BS:B03.0163":"C","BS:B03.0165":"C","BS:B03.0167":"C","BS:B03.0169":"C","BS:B03.0171":"C","BS:B03.0173":"C","BS:B03.0175":"C","BS:B03.0177":"C","BS:B03.0179":"C","BS:B03.0181":"C","BS:B03.0183":"C","BS:B03.0185":"C","BS:B03.0187":"C","BS:B03.0189":"C","BS:B03.0191":"C","BS:B03.0193":"C","BS:B03.0195":"C","BS:B03.0197":"C","BS:B03.0199":"C","BS:B03.0201":"C","BS:B03.0203":"C","BS:B03.0232":"C","BS:B03.0234":"C","BS:B03.0236":"C","BS:B03.0238":"C","BS:B03.0240":"C","BS:B04.0255":"C","BS:B04.0257":"C","BS:B04.0260":"C","BS:B04.0267":"C","BS:B04.0269":"C","BS:B04.0274":"C","BS:B05.0282":"C","BS:B05.0284":"C","BS:B06.0289":"C","BS:B07.0296":"C","BS:B07.0299":"C","BS:B07.0301":"C","BS:B07.0577":"C","BS:B07.0578":"C","BS:B08.0309":"C","BS:B08.0311":"C","BS:B08.0313":"C","BS:B09.0325":"C","BS:B10.0581":"C","BS:B13.0391":"C","BS:B40.0558":"C","BS:B40.0560":"C","BS:B40.0562":"C","BS:B40.0564":"C","CDS:101":"C","CDS:106":"C","CDS:111":"C","CDS:116":"C","CDS:121":"C","CDS:126":"C","CDS:131":"C","CDS:136":"C","CDS:141":"C","CDS:146":"C","CDS:151":"C","CDS:156":"C","CDS:16":"C","CDS:161":"C","CDS:166":"C","CDS:171":"C","CDS:176":"C","CDS:181":"C","CDS:186":"C","CDS:191":"C","CDS:196":"C","CDS:201":"C","CDS:206":"C","CDS:21":"C","CDS:211":"C","CDS:216":"C","CDS:2180":"C","CDS:2185":"C","CDS:2190":"C","CDS:2195":"C","CDS:221":"C","CDS:2262":"C","CDS:2267":"C","CDS:2272":"C","CDS:2277":"C","CDS:2282":"C","CDS:2326":"C","CDS:2332":"C","CDS:2337":"C","CDS:2343":"C","CDS:2349":"C","CDS:2355":"C","CDS:2361":"C","CDS:2367":"C","CDS:2373":"C","CDS:2378":"C","CDS:2384":"C","CDS:2390":"C","CDS:2396":"C","CDS:2402":"C","CDS:2408":"C","CDS:2414":"C","CDS:2420":"C","CDS:2426":"C","CDS:2432":"C","CDS:2438":"C","CDS:2444":"C","CDS:2450":"C","CDS:2456":"C","CDS:2462":"C","CDS:2468":"C","CDS:2474":"C","CDS:2480":"C","CDS:2486":"C","CDS:2492":"C","CDS:2498":"C","CDS:2503":"C","CDS:2508":"C","CDS:2514":"C","CDS:2520":"C","CDS:2526":"C","CDS:2532":"C","CDS:2537":"C","CDS:2542":"C","CDS:2547":"C","CDS:2552":"C","CDS:2558":"C","CDS:2564":"C","CDS:2570":"C","CDS:2576":"C","CDS:2582":"C","CDS:2588":"C","CDS:2594":"C","CDS:26":"C","CDS:272":"C","CDS:278":"C","CDS:284":"C","CDS:290":"C","CDS:296":"C","CDS:302":"C","CDS:308":"C","CDS:31":"C","CDS:314":"C","CDS:320":"C","CDS:326":"C","CDS:332":"C","CDS:338":"C","CDS:344":"C","CDS:3493":"E","CDS:3497":"E","CDS:350":"C","CDS:356":"C","CDS:36":"C","CDS:362":"C","CDS:368":"C","CDS:374":"C","CDS:380":"C","CDS:386":"C","CDS:392":"C","CDS:398":"C","CDS:404":"C","CDS:41":"C","CDS:410":"C","CDS:416":"C","CDS:422":"C","CDS:428":"C","CDS:434":"C","CDS:440":"C","CDS:446":"C","CDS:452":"C","CDS:458":"C","CDS:46":"C","CDS:464":"C","CDS:470":"C","CDS:476":"C","CDS:482":"C","CDS:488":"C","CDS:494":"C","CDS:500":"C","CDS:506":"C","CDS:51":"C","CDS:512":"C","CDS:518":"C","CDS:524":"C","CDS:530":"C","CDS:536":"C","CDS:542":"C","CDS:548":"C","CDS:554":"C","CDS:56":"C","CDS:61":"C","CDS:619":"C","CDS:622":"C","CDS:625":"C","CDS:628":"C","CDS:6290":"Q","CDS:633":"C","CDS:638":"C","CDS:643":"C","CDS:648":"C","CDS:653":"C","CDS:6559":"C","CDS:6560":"C","CDS:6561":"C","CDS:6562":"C","CDS:6563":"C","CDS:6564":"C","CDS:6565":"C","CDS:6567":"C","CDS:6568":"C","CDS:6569":"C","CDS:6572":"C","CDS:6573":"C","CDS:6574":"C","CDS:6575":"C","CDS:6576":"C","CDS:658":"C","CDS:6585":"C","CDS:66":"C","CDS:663":"C","CDS:668":"C","CDS:673":"C","CDS:6741":"C","CDS:6742":"C","CDS:678":"C","CDS:683":"C","CDS:688":"C","CDS:693":"C","CDS:698":"C","CDS:703":"C","CDS:708":"C","CDS:71":"C","CDS:713":"C","CDS:718":"C","CDS:724":"C","CDS:730":"C","CDS:735":"C","CDS:7397":"C","CDS:7403":"C","CDS:7409":"C","CDS:7415":"C","CDS:7421":"C","CDS:7427":"C","CDS:7433":"C","CDS:7439":"C","CDS:7445":"C","CDS:7451":"C","CDS:7457":"C","CDS:7463":"C","CDS:7469":"C","CDS:7475":"C","CDS:7481":"C","CDS:7487":"C","CDS:7493":"C","CDS:7499":"C","CDS:7505":"C","CDS:7511":"C","CDS:7517":"C","CDS:7523":"C","CDS:7529":"C","CDS:7535":"C","CDS:7541":"C","CDS:7567":"C","CDS:7572":"C","CDS:7577":"C","CDS:7582":"C","CDS:7587":"C","CDS:7592":"C","CDS:7597":"C","CDS:76":"C","CDS:7602":"C","CDS:7607":"C","CDS:7616":"C","CDS:7621":"C","CDS:7626":"C","CDS:7631":"C","CDS:7636":"C","CDS:7641":"C","CDS:7646":"C","CDS:7651":"C","CDS:7733":"E","CDS:783":"C","CDS:788":"C","CDS:793":"C","CDS:7965":"QE","CDS:798":"C","CDS:803":"C","CDS:808":"C","CDS:81":"C","CDS:813":"C","CDS:818":"C","CDS:823":"C","CDS:828":"C","CDS:833":"C","CDS:838":"C","CDS:843":"C","CDS:848":"C","CDS:853":"C","CDS:858":"C","CDS:86":"C","CDS:864":"C","CDS:869":"C","CDS:874":"C","CDS:91":"C","CDS:9213":"Q","CDS:9311":"E","CDS:9533":"QE","CDS:9594":"E","CDS:96":"C","CV:CV-F00065":"C","CV:CV-F00066":"C","CV:CV-F00067":"C","CV:CV-F00068":"C","CV:CV-F00069":"C","CV:CV-F00070":"C","CV:CV-F00071":"C","CV:CV-F00072":"C","CV:CV-F00073":"C","CV:CV-F00074":"TC","CV:CV-F00078":"E","CV:CV-F00083":"C","CV:CV-F00084":"C","CV:CV-F00085":"C","CV:CV-F00086":"C","CV:CV-F00087":"C","CV:CV-F00088":"TC","CV:CV-F00089":"C","CV:CV-F00090":"C","CV:CV-F00091":"C","CV:CV-F00092":"C","CV:CV-F00096":"C","CV:CV-F00097":"C","CV:CV-F00098":"C","CV:CV-F00099":"C","CV:CV-F00100":"C","CV:CV-F00101":"TC","CV:CV-F00102":"C","CV:CV-F00103":"C","CV:CV-F00106":"C","CV:CV-F00107":"TC","CV:CV-F00113":"C","CV:CV-F00114":"C","CV:CV-F00115":"C","CV:CV-F00116":"C","CV:CV-F00223":"C","CV:CV-F00224":"C","CV:CV-F00225":"C","CV:CV-F00226":"C","CV:CV-F00227":"C","CV:CV-F00228":"C","CV:CV-F00229":"C","CV:CV-F00230":"TC","CV:CV-F00231":"C","CV:CV-F00232":"C","CV:CV-F00233":"C","CV:CV-F00234":"C","CV:CV-F00235":"C","CV:CV-F00236":"C","CV:CV-F00237":"C","CV:CV-F00238":"C","CV:CV-F00239":"C","CV:CV-F00240":"C","CV:CV-F00241":"C","CV:CV-F00242":"C","CV:CV-F00243":"C","CV:CV-F00244":"C","CV:CV-F00245":"C","CV:CV-F00246":"C","CV:CV-F00250":"C","CV:CV-F00251":"C","CV:CV-F00252":"C","CV:CV-F00253":"C","CV:CV-F00254":"C","CV:CV-F00255":"TC","CV:CV-F00256":"C","CV:CV-F00257":"C","CV:CV-F00263":"C","CV:CV-F00264":"C","CV:CV-F00265":"C","CV:CV-F00266":"C","CV:CV-F00354":"C","CV:CV-F00355":"C","CV:CV-F00361":"C","CV:CV-F00362":"C","CV:CV-F00472":"C","CV:CV-F00473":"C","CV:CV-F00474":"C","CV:CV-F00475":"C","CV:CV-F00479":"C","CV:CV-F00480":"C","CV:CV-F00481":"C","CV:CV-F00482":"C","CV:CV-F00485":"C","CV:CV-F00486":"C","CV:CV-F00488":"C","CV:CV-F00489":"C","CV:CV-F00493":"C","CV:CV-F00494":"C","CV:CV-F00495":"C","CV:CV-F00496":"C","CV:CV-F00528":"C","CV:CV-F00529":"C","CV:CV-F00536":"C","CV:CV-F00537":"C","CV:CV-F00542":"C","CV:CV-F00543":"C","CV:CV-F00551":"C","CV:CV-F00552":"C","CV:CV-F00556":"C","CV:CV-F00557":"C","CV:CV-F00558":"C","CV:CV-F00566":"C","CV:CV-F00567":"C","CV:CV-F00573":"C","CV:CV-F00574":"C","CV:CV-F00579":"C","CV:CV-F00580":"C","CV:CV-F00585":"C","CV:CV-F00586":"C","CV:CV-F00592":"C","CV:CV-F00593":"C","CV:CV-F00867":"C","CV:CV-F00868":"C","CV:CV-F00869":"C","CV:CV-F00870":"C","CV:CV-F00922":"C","CV:CV-F00923":"C","CV:CV-F00924":"C","CV:CV-F00925":"C","CV:CV-F01016":"C","CV:CV-F01017":"C","CV:CV-F01068":"C","CV:CV-F01069":"C","CV:CV-F01070":"TC","CV:CV-F01071":"C","CV:CV-F01072":"C","CV:CV-F01073":"TC","CV:CV-F01074":"C","CV:CV-F01075":"TC","CV:CV-F01076":"TC","CV:CV-F01077":"C","CV:CV-F01078":"TC","CV:CV-F01079":"TC","CV:CV-F01175":"C","CV:CV-F01176":"C","CV:CV-F01177":"C","CV:CV-F01178":"C","CV:CV-F01220":"C","CV:CV-F01221":"C","CV:CV-F01222":"C","CV:CV-F01223":"C","CV:CV-F01274":"C","CV:CV-F01275":"C","CV:CV-F01383":"C","CV:CV-F01384":"C","CV:CV-F01407":"C","CV:CV-F01408":"TC","CV:CV-F01478":"C","CV:CV-F01479":"C","CV:CV-F01495":"C","CV:CV-F01496":"C","CV:CV-F01518":"C","CV:CV-F01519":"C","CV:CV-F01520":"C","CV:CV-F01521":"C","CV:CV-F01522":"C","CV:CV-F01523":"C","CV:CV-F01524":"C","CV:CV-F01525":"C","CV:CV-F01559":"C","CV:CV-F01560":"C","CV:CV-F01577":"C","CV:CV-F01578":"C","CV:CV-F01684":"C","CV:CV-F01685":"C","CV:CV-F01686":"C","CV:CV-F01687":"C","CV:CV-F01688":"C","CV:CV-F01689":"C","CV:CV-F01696":"C","CV:CV-F01697":"C","CV:CV-F01698":"C","CV:CV-F01699":"C","CV:CV-F01700":"C","CV:CV-F01701":"C","CV:CV-F01702":"C","CV:CV-F01703":"C","CV:CV-F01704":"TC","CV:CV-F01705":"C","CV:CV-F01706":"C","CV:CV-F01707":"TC","CV:CV-F01731":"T","CV:CV-F01732":"T","CV:CV-F01734":"C","CV:CV-F01735":"C","CV:CV-F01736":"C","CV:CV-F01737":"TC","CV:CV-F01749":"C","CV:CV-F01750":"C","CV:CV-F01751":"C","CV:CV-F01752":"C","CV:CV-F01753":"C","CV:CV-F01754":"C","CV:CV-F01783":"C","CV:CV-F01784":"C","CV:CV-F01785":"C","CV:CV-F01786":"C","CV:CV-F01787":"C","CV:CV-F01788":"TC","CV:CV-F01789":"C","CV:CV-F01790":"TC","CV:CV-F01809":"C","CV:CV-F01810":"C","CV:CV-F01847":"C","CV:CV-F01848":"C","CV:CV-F01871":"C","CV:CV-F01872":"C","CV:CV-F01873":"C","CV:CV-F01874":"C","CV:CV-F01875":"C","CV:CV-F01876":"C","SA:S143.2181":"C","SA:S149.X2":"C","SA:S152.3412":"C","SA:S16.2105":"T","SA:S16.50":"T","SA:S16.51":"T","SA:S16.8002":"TQ","SA:S16.8003":"T","SA:S16.8004":"TQ","SA:S16.930":"TC","SA:S16.931":"T","SA:S171.2050":"C","SA:S171.3608":"C","SA:S21.2114":"T","SA:S22.2115":"T","SA:S22.6029":"T","SA:S225.1202":"C","SA:S225.1203":"C","SA:S225.1204":"C","SA:S225.1205":"C","SA:S225.1206":"C","SA:S225.1207":"C","SA:S225.2285":"TC","SA:S227.1396":"TC","SA:S23.6030":"T","SA:S230.321":"E","SA:S230.324":"E","SA:S24.6031":"T","SA:S253.2359":"C","SA:S272.3422":"C","SA:S295.2408":"C","SA:S3.6004":"TC","SA:S304.6005":"TC","SA:S5.6008":"T","SI:A26.P25.2032":"Q","SI:A26.P25.2033":"Q","SI:A:1708":"Q","SI:A:1709":"Q","SI:A:1710":"Q","SI:A:1712":"Q","SI:A:1861":"Q","SI:A:1862":"Q","SI:A:1863":"Q","SI:A:1869":"Q","SI:A:1870":"Q","SI:A:1871":"Q","SI:A:1957":"Q","SI:A:1958":"Q","SI:A:1959":"Q","SI:A:1961":"T","SI:A:2420":"Q","SI:A:2519":"Q","SI:A:2890":"Q","SI:A:2891":"Q","SI:A:2892":"Q","SI:A:6908":"Q","SI:A:6923":"TQ","SI:A:6924":"TQ","SI:A:6925":"TQ","SI:A:6960":"Q","SI:A:6961":"Q","SI:A:6963":"Q","SI:A:6964":"Q","SI:A:6966":"Q","SI:A:6967":"Q","SI:A:6969":"Q","SI:A:6970":"Q","SI:A:6972":"Q","SI:A:6973":"Q","SI:A:6975":"Q","SI:A:6976":"Q","SI:A:6979":"Q","SI:A:6980":"Q","SI:A:6983":"Q","SI:A:6984":"Q","SI:A:6986":"Q","SI:A:6987":"Q","SI:A:6989":"Q","SI:A:6990":"Q","SI:A:6992":"Q","SI:A:6993":"Q","SI:A:6995":"Q","SI:A:6996":"Q","SI:A:6999":"Q","SI:A:7000":"Q","SI:A:7003":"Q","SI:A:7004":"Q","SI:A:7007":"Q","SI:A:7008":"Q","SI:A:7011":"Q","SI:A:7012":"Q","SI:A:7014":"Q","SI:A:7015":"Q","SI:A:7017":"Q","SI:A:7018":"Q","SI:A:7020":"Q","SI:A:7021":"Q","SI:A:7023":"Q","SI:A:7024":"Q","SI:A:7028":"Q","SI:A:7029":"Q","SI:A:7032":"Q","SI:A:7033":"Q","SI:A:7036":"Q","SI:A:7037":"Q","SI:A:7040":"Q","SI:A:7041":"Q","SI:A:7044":"Q","SI:A:7045":"Q","SI:A:7048":"Q","SI:A:7049":"Q","SI:A:7052":"Q","SI:A:7053":"Q","SI:A:7056":"Q","SI:A:7057":"Q","SI:A:7060":"Q","SI:A:7061":"Q","SI:A:7063":"Q","SI:A:7064":"Q","SI:A:7067":"Q","SI:A:7068":"Q","SI:A:7071":"Q","SI:A:7072":"Q","SI:A:7075":"Q","SI:A:7076":"Q","SI:A:7079":"Q","SI:A:7080":"Q","SI:A:7083":"Q","SI:A:7084":"Q","SI:A:7087":"Q","SI:A:7088":"Q","SI:A:7091":"Q","SI:A:7092":"Q","SI:A:7095":"Q","SI:A:7096":"Q","SI:A:7099":"Q","SI:A:7100":"Q","SI:A:7102":"Q","SI:A:7103":"Q","SI:A:7106":"Q","SI:A:7107":"Q","SI:A:7110":"Q","SI:A:7111":"Q","SI:A:7114":"Q","SI:A:7115":"Q","SI:A:7118":"Q","SI:A:7119":"Q","SI:A:7122":"Q","SI:A:7123":"Q","SI:A:7126":"Q","SI:A:7127":"Q","SI:A:7130":"Q","SI:A:7131":"Q","SI:A:7134":"Q","SI:A:7135":"Q","SI:A:7138":"Q","SI:A:7139":"Q","SI:A:7142":"Q","SI:A:7143":"Q","SI:A:7146":"Q","SI:A:7147":"Q","SI:A:7150":"Q","SI:A:7151":"Q","SI:A:7154":"Q","SI:A:7155":"Q","SI:A:7157":"Q","SI:A:7158":"Q","SI:A:7161":"Q","SI:A:7162":"Q","SI:A:7165":"Q","SI:A:7166":"Q","SI:A:7168":"Q","SI:A:7169":"Q","SI:A:7172":"Q","SI:A:7173":"Q","SI:A:7175":"Q","SI:A:7176":"Q","SI:A:7179":"Q","SI:A:7180":"Q","SI:A:7183":"Q","SI:A:7184":"Q","SI:A:7187":"Q","SI:A:7188":"Q","SI:A:7191":"Q","SI:A:7192":"Q","SI:A:7195":"Q","SI:A:7196":"Q","SI:A:7199":"Q","SI:A:7200":"Q","SI:A:7203":"Q","SI:A:7204":"Q","SI:A:7207":"Q","SI:A:7208":"Q","SI:A:7211":"Q","SI:A:7212":"Q","SI:A:7215":"Q","SI:A:7216":"Q","SI:A:7219":"Q","SI:A:7220":"Q","SI:A:7222":"Q","SI:A:7223":"Q","SI:A:7225":"Q","SI:A:7226":"Q","SI:A:7229":"Q","SI:A:7230":"Q","SI:A:7232":"Q","SI:A:7233":"Q","SI:A:7236":"Q","SI:A:7237":"Q","SI:A:7240":"Q","SI:A:7241":"Q","SI:A:7243":"Q","SI:A:7244":"Q","SI:A:7246":"Q","SI:A:7247":"Q","SI:A:7249":"Q","SI:A:7250":"Q","SI:A:7252":"Q","SI:A:7253":"Q","SI:A:7255":"Q","SI:A:7256":"Q","SI:A:7258":"Q","SI:A:7259":"Q","SI:A:7261":"Q","SI:A:7262":"Q","SI:A:7265":"Q","SI:A:7266":"Q","SI:A:7268":"Q","SI:A:7269":"Q","SI:A:7271":"Q","SI:A:7272":"Q","SI:A:7274":"Q","SI:A:7275":"Q","SI:A:7278":"Q","SI:A:7279":"Q","SI:A:7282":"Q","SI:A:7283":"Q","SI:B43.155.hijos":"T","SI:B43.depend14":"C","SI:B43.depend15":"C","SI:B43.depend16":"C","SI:B43.depend6":"C","SI:C.Z0.492":"Q","SI:C.Z0.591":"C","SI:C.Z0.754":"C","SI:C.Z0.756":"C","SI:C.Z5.562":"TQ","SI:F52.5.166":"T","SI:F53.0.16":"Q","SI:F53.0.35":"Q","SI:F53.0.37":"Q","SI:F53.0.4":"Q","SI:N25.109.180":"C","SI:N25.160.6":"C","SI:N25.181.142":"C","SI:N25.181.143":"C","SI:N25.181.144":"C","SI:N25.181.145":"C","SI:N25.181.146":"C","SI:N25.181.147":"C","SI:N25.205.177":"Q","SI:N25.242.155":"C","SI:N25.242.156":"C","SI:N25.242.157":"C","SI:N25.242.158":"C","SI:N25.308.79":"C","SI:N25.308.80":"C","SI:N25.308.81":"C","SI:N25.308.82":"C","SI:N25.308.83":"C","SI:N25.308.84":"C","SI:N25.308.85":"C","SI:N25.308.86":"C","SI:N25.308.88":"C","SI:N25.308.89":"C","SI:N25.32.64":"C","SI:N25.32.65":"C","SI:N25.32.66":"C","SI:N25.32.67":"C","SI:N25.341.164":"C","SI:N25.37.27":"TC","SI:N25.37.28":"TC","SI:N25.37.29":"TC","SI:N25.37.30":"TC","SI:N25.37.31":"C","SI:N25.37.32":"C","SI:N25.37.33":"TC","SI:N25.37.34":"TC","SI:N25.37.35":"TC","SI:N25.37.36":"TC","SI:N25.37.37":"TC","SI:N25.37.38":"TC","SI:N25.38.69":"C","SI:N25.38.70":"C","SI:N25.38.71":"C","SI:N25.38.72":"C","SI:N25.38.73":"C","SI:N25.395.166":"C","SI:N25.395.167":"C","SI:N25.397.165":"C","SI:N25.407.149":"TC","SI:N25.407.150":"TC","SI:N25.407.151":"TC","SI:N25.407.152":"TC","SI:N25.407.153":"TC","SI:N25.407.154":"TC","SI:N25.82.127":"C","SI:N25.82.128":"C","SI:N25.98.178":"TC","SI:N26.66.18":"TC","SI:R27.204.1":"C","SI:R27.205.3":"C","SI:R27.205.4":"C","SI:R27.205.5":"C","SI:R27.319.1":"TC","SI:R27.319.2":"TC","SI:R27.319.3":"TC","SI:R27.319.4":"TC","SI:R27.319.5":"TC","SI:R27.34.4":"C","SI:R31.27.087":"C","SI:R31.44.089":"C","SI:R:L13.184.R1.u1.consentsToRelease":"E","SI:R:L13.184.R2.u1.consentsToRelease":"E","SI:R:L13.205.R3.R2.parentalServiceClaim":"TQ","SI:R:L13.338.R1.8.reportedRelease":"QE","SI:R:S23.101.eYW":"C","SI:R:S23.101.eYZ":"C","SI:R:S23.109.eXY":"C","SI:R:S23.166.A13":"C","SI:R:S23.184.R21":"E","SI:R:S23.184.R31":"E","SI:R:S23.185bis.eEW":"C","SI:R:S23.185bis.eEY":"C","SI:R:S23.185bis.eEZ":"C","SI:R:S23.185bis.eXF":"C","SI:R:S23.185bis.eXT":"C","SI:R:S23.185bis.eXU":"C","SI:R:S23.21.eUF":"C","SI:R:S23.21.eUG":"C","SI:R:S23.21.eZT":"C","SI:R:S23.21.eZW":"C","SI:R:S23.28.e2Y":"C","SI:R:S23.28.e2Z":"C","SI:R:S23.28.eXT":"C","SI:R:S23.28.eXW":"C","SI:R:S23.297.eX4":"C","SI:R:S23.297.eX5":"C","SI:R:S23.297.eYW":"C","SI:R:S23.297.eYZ":"C","SI:R:S23.300.eCY":"C","SI:R:S23.300.eCZ":"C","SI:R:S23.300.eXT":"C","SI:R:S23.300.eXW":"C","SI:R:S23.303.ZTG":"C","SI:R:S23.303.ZZG":"C","SI:R:S23.303.eTU":"C","SI:R:S23.303.eZF":"C","SI:R:S23.304.eCY":"C","SI:R:S23.304.eCZ":"C","SI:R:S23.304.eXT":"C","SI:R:S23.304.eXW":"C","SI:R:S23.31.e2W":"C","SI:R:S23.31.e2Y":"C","SI:R:S23.31.e2Z":"C","SI:R:S23.31.eX5":"C","SI:R:S23.31.eX6":"C","SI:R:S23.320.e01":"C","SI:R:S23.320.e32":"C","SI:R:S23.339.eUF":"C","SI:R:S23.339.eWF":"C","SI:R:S23.339.eYT":"C","SI:R:S23.340.ZWJ":"C","SI:R:S23.340.ZYJ":"C","SI:R:S23.340.eWT":"C","SI:R:S23.340.eWU":"C","SI:R:S23.340.eYF":"C","SI:R:S23.341.eEW":"C","SI:R:S23.341.eEZ":"C","SI:R:S23.341.eT0":"C","SI:R:S23.341.eT1":"C","SI:R:S23.342.eC4":"C","SI:R:S23.342.eXY":"C","SI:R:S23.349.e42":"C","SI:R:S23.349.e43":"C","SI:R:S23.349.eEX":"C","SI:R:S23.349.eEY":"C","SI:R:S23.35.e34":"C","SI:R:S23.35.e35":"C","SI:R:S23.35.e36":"C","SI:R:S23.35.e78":"C","SI:R:S23.35.e79":"C","SI:R:S23.35.e7A":"C","SI:R:S23.36.eYT":"C","SI:R:S23.36.eZW":"C","SI:R:S23.38.eXZ":"C","SI:R:S23.38.eYW":"C","SI:R:S23.39.eXZ":"C","SI:R:S23.39.eYW":"C","SI:R:S23.397.eE1":"C","SI:R:S23.397.eE2":"C","SI:R:S23.397.eX0":"C","SI:R:S23.400.e0Z":"C","SI:R:S23.400.eXY":"C","SI:R:S23.405.eXT":"C","SI:R:S23.405.eXU":"C","SI:R:S23.405.eXZ":"C","SI:R:S23.405.eYW":"C","SI:R:S23.406.e0X":"C","SI:R:S23.406.e1Y":"C","SI:R:S23.406.e2Z":"C","SI:R:S23.406.e3W":"C","SI:R:S23.406.e4T":"C","SI:R:S23.406.e5U":"C","SI:R:S23.68.eXW":"C","SI:R:S23.68.eXZ":"C","SI:R:S23.68.eYT":"C","SI:R:S23.68.eYU":"C","SI:R:S24.I.109.authority.1":"C","SI:R:S24.I.14.depend.1":"C","SI:R:S24.I.14.depend.2":"C","SI:R:S24.I.15.depend.1":"C","SI:R:S24.I.15.depend.2":"C","SI:R:S24.I.15.depend.3":"C","SI:R:S24.I.15.depend.4":"C","SI:R:S24.I.16.depend.1":"C","SI:R:S24.I.16.depend.2":"C","SI:R:S24.I.16.depend.3":"C","SI:R:S24.I.16.depend.4":"C","SI:R:S24.I.17.depend.1":"C","SI:R:S24.I.17.depend.2":"C","SI:R:S24.I.184.goods.2":"C","SI:R:S24.I.184.goods.4":"E","SI:R:S24.I.191.depend.1":"C","SI:R:S24.I.206.depend.1":"C","SI:R:S24.I.206.depend.2":"C","SI:R:S24.I.24.depend.1":"C","SI:R:S24.I.24.depend.2":"C","SI:R:S24.I.24.depend.3":"C","SI:R:S24.I.24.depend.4":"C","SI:R:S24.I.24.depend.5":"C","SI:R:S24.I.24.depend.6":"C","SI:R:S24.I.24.depend.7":"C","SI:R:S24.I.26.depend.3":"C","SI:R:S24.I.26.depend.4":"C","SI:R:S24.I.26.depend.5":"C","SI:R:S24.I.26.depend.6":"C","SI:R:S24.I.286.depend.1":"C","SI:R:S24.I.286.depend.2":"C","SI:R:S24.I.286.depend.3":"C","SI:R:S24.I.287.depend.1":"C","SI:R:S24.I.288.depend.1":"C","SI:R:S24.I.288.depend.3":"C","SI:R:S24.I.288.depend.4":"C","SI:R:S24.I.296.depend.1":"C","SI:R:S24.I.296.depend.2":"C","SI:R:S24.I.312.depend.1":"C","SI:R:S24.I.316.depend.1":"C","SI:R:S24.I.322.depend.5":"C","SI:R:S24.I.322.depend.6":"C","SI:R:S24.I.376.depend.2":"C","SI:R:S24.I.390.depend.3":"C","SI:R:S24.I.41.depend.1":"C","SI:R:S24.I.41.depend.2":"C","SI:R:S24.I.41.depend.3":"C","SI:R:S24.I.50.depend.1":"C","SI:R:S24.I.51.depend.1":"C","SI:R:S24.I.51.depend.2":"C","SI:R:S24.I.55.depend.1":"C","SI:R:S24.I.58.depend.1":"C","SI:R:S24.I.59.depend.1":"C","SI:R:S24.I.60.depend.1":"C","SI:R:S24.I.67.depend.3":"C","SI:R:S24.I.69.depend.1":"C","SI:R:S24.I.69.depend.2":"C","SI:R:S24.I.69.depend.3":"C","SI:R:S24.I.70.depend.1":"C","SI:R:S24.I.70.depend.2":"C","SI:R:S24.I.71.depend.1":"C","SI:R:S24.I.71.depend.2":"C","SI:R:S24.I.72.depend.2":"TC","SI:R:S24.I.75.depend.1":"TC","SI:R:S24.I.76.depend.2":"C","SI:R:S24.I.76.depend.3":"C","SI:R:S24.I.76.depend.4":"C","SI:R:S24.I.76.depend.5":"C","SI:R:S24.I.76.depend.6":"C","SI:R:S24.I.76.depend.7":"C","SI:R:S24.I.79.depend.1":"C","SI:R:S24.I.82.depend.1":"C","SI:R:S24.I.82.depend.2":"C","SI:R:S24.I.83.depend.1":"C","SI:R:S24.I.83.depend.2":"C","SI:R:S24.I.85.court.2":"C","SI:R:S24.I.86.depend.1":"C","SI:R:S24.I.86.depend.2":"C","SI:R:S24.I.90.depend.1":"C","SI:R:S24.I.91.depend.1":"C","SI:R:S24.I.91.depend.2":"C","SI:R:S24.I.92.depend.1":"C","SI:R:SK205.L_R576":"T","SI:R:SK205.L_R577":"T","SI:R:SK205.L_R578":"T","SI:R:SK205.L_R579":"T","SI:R:SK205.L_R580":"T","SI:R:SK205.L_R581":"T","SI:R:SK205.L_R582":"T","SI:R:SK205.L_R583":"T","SI:R:SK205.L_R584":"T","SI:R:SK205.L_R585":"T","SI:R:SK205.L_R586":"T","SI:R:SK205.L_R587":"T","SI:R:SK205.L_R588":"T","SI:R:SK205.L_R589":"T","SI:R:SK205.L_R590":"T","SI:R:SK205.L_R591":"T","SI:R:SK205.L_R592":"T","SI:R:SK205.L_R593":"T","SI:R:SK205.L_R594":"T","SI:R:SK205.L_R595":"T","SI:R:SK205.L_R596":"T","SI:R:SK205.L_R597":"T","SI:R:SK205.L_R598":"T","SI:R:SK205.L_R599":"T","SI:R:SK205.L_R600":"T","SI:R:SK205.L_R601":"T","SI:R:SK205.L_R602":"T","SI:R:SK205.L_R603":"T","SI:R:SK205.L_R604":"T","SI:R:SK205.L_R605":"T","SI:R:SK205.L_R606":"T","SI:R:SK205.L_R607":"T","SI:R:SK205.L_R608":"T","SI:R:SK205.L_R609":"T","SI:R:SK205.L_R610":"T","SI:R:SK205.L_R611":"T","SI:R:SK205.L_R612":"T","SI:R:SK205.L_R613":"T","SI:R:SK205.L_R614":"T","SI:R:SK205.L_R615":"T","SI:R:SK205.L_R616":"T","SI:R:SK205.L_R617":"T","SI:R:SK205.L_R618":"T","SI:R:SK205.L_R619":"T","SI:R:SK205.L_R620":"T","SI:R:SK205.L_R621":"T","SI:R:SK205.L_R622":"T","SI:R:SK205.L_R623":"T","SI:R:SK205.L_R624":"T","SI:R:SK205.L_R625":"T","SI:R:SK205.L_R626":"T","SI:R:SK205.L_R627":"T","SI:R:SK205.L_R628":"T","SI:R:SK205.L_R629":"T","SI:R:SK205.L_R630":"T","SI:R:SK205.L_R631":"T","SI:R:SK205.L_R632":"T","SI:R:SK205.L_R633":"T","SI:R:SK205.L_R635":"T","SI:R:SK205.L_R636":"T","SI:V16.S340":"C","TR:F301":"Q","TR:N300.2":"T","TR:N7.1":"C","TR:Q1":"C","TR:Q100":"C","TR:Q101":"C","TR:Q102":"C","TR:Q104":"C","TR:Q105":"C","TR:Q107":"C","TR:Q108":"C","TR:Q109":"C","TR:Q11":"C","TR:Q110":"C","TR:Q111":"C","TR:Q112":"C","TR:Q113":"C","TR:Q114":"C","TR:Q115":"C","TR:Q117":"C","TR:Q118":"C","TR:Q119":"C","TR:Q12":"C","TR:Q120":"C","TR:Q121":"C","TR:Q122":"C","TR:Q123":"C","TR:Q124":"C","TR:Q125":"C","TR:Q126":"C","TR:Q127":"C","TR:Q128":"C","TR:Q129":"C","TR:Q13":"C","TR:Q130":"C","TR:Q131":"C","TR:Q132":"C","TR:Q133":"C","TR:Q134":"C","TR:Q135":"C","TR:Q136":"C","TR:Q137":"C","TR:Q138":"C","TR:Q139":"C","TR:Q140":"C","TR:Q141":"C","TR:Q142":"C","TR:Q143":"C","TR:Q144":"C","TR:Q145":"C","TR:Q15":"C","TR:Q157":"C","TR:Q159":"C","TR:Q16":"C","TR:Q160":"C","TR:Q161":"C","TR:Q162":"C","TR:Q163":"C","TR:Q164":"C","TR:Q165":"C","TR:Q166":"C","TR:Q167":"C","TR:Q168":"C","TR:Q169":"C","TR:Q17":"C","TR:Q170":"C","TR:Q171":"C","TR:Q172":"C","TR:Q173":"C","TR:Q174":"C","TR:Q175":"C","TR:Q176":"C","TR:Q177":"C","TR:Q178":"C","TR:Q179":"C","TR:Q18":"C","TR:Q180":"C","TR:Q181":"C","TR:Q182":"C","TR:Q183":"C","TR:Q184":"C","TR:Q185":"C","TR:Q186":"C","TR:Q187":"C","TR:Q188":"C","TR:Q189":"C","TR:Q19":"C","TR:Q190":"C","TR:Q191":"C","TR:Q192":"C","TR:Q193":"C","TR:Q194":"C","TR:Q195":"C","TR:Q196":"C","TR:Q197":"C","TR:Q198":"C","TR:Q199":"C","TR:Q2":"C","TR:Q20":"C","TR:Q200":"C","TR:Q201":"C","TR:Q202":"C","TR:Q203":"C","TR:Q204":"C","TR:Q205":"C","TR:Q206":"C","TR:Q207":"C","TR:Q208":"C","TR:Q209":"C","TR:Q21":"C","TR:Q210":"C","TR:Q211":"C","TR:Q212":"C","TR:Q213":"C","TR:Q214":"C","TR:Q215":"C","TR:Q218":"C","TR:Q219":"C","TR:Q22":"C","TR:Q220":"C","TR:Q221":"C","TR:Q222":"C","TR:Q223":"C","TR:Q224":"C","TR:Q225":"C","TR:Q226":"C","TR:Q227":"C","TR:Q228":"C","TR:Q229":"C","TR:Q23":"C","TR:Q230":"C","TR:Q231":"C","TR:Q232":"C","TR:Q233":"C","TR:Q235":"C","TR:Q236":"C","TR:Q237":"C","TR:Q238":"C","TR:Q239":"C","TR:Q24":"C","TR:Q240":"C","TR:Q241":"C","TR:Q242":"C","TR:Q243":"C","TR:Q244":"C","TR:Q247":"C","TR:Q248":"C","TR:Q249":"C","TR:Q25":"C","TR:Q250":"C","TR:Q251":"C","TR:Q253":"C","TR:Q254":"C","TR:Q255":"C","TR:Q256":"C","TR:Q257":"C","TR:Q258":"C","TR:Q259":"C","TR:Q26":"C","TR:Q260":"C","TR:Q261":"C","TR:Q262":"C","TR:Q263":"C","TR:Q264":"C","TR:Q265":"C","TR:Q266":"C","TR:Q267":"C","TR:Q268":"C","TR:Q269":"C","TR:Q27":"C","TR:Q270":"C","TR:Q271":"C","TR:Q272":"C","TR:Q273":"C","TR:Q274":"C","TR:Q275":"C","TR:Q276":"C","TR:Q277":"C","TR:Q278":"C","TR:Q279":"C","TR:Q28":"C","TR:Q280":"C","TR:Q281":"C","TR:Q282":"C","TR:Q283":"C","TR:Q284":"C","TR:Q285":"C","TR:Q286":"C","TR:Q287":"C","TR:Q288":"C","TR:Q289":"C","TR:Q29":"C","TR:Q290":"C","TR:Q291":"C","TR:Q292":"C","TR:Q293":"C","TR:Q294":"C","TR:Q295":"C","TR:Q296":"C","TR:Q297":"C","TR:Q298":"C","TR:Q299":"C","TR:Q3":"C","TR:Q30":"C","TR:Q300":"C","TR:Q301":"C","TR:Q302":"C","TR:Q303":"C","TR:Q304":"C","TR:Q305":"C","TR:Q306":"C","TR:Q309":"C","TR:Q310":"C","TR:Q311":"C","TR:Q312":"C","TR:Q313":"C","TR:Q314":"C","TR:Q315":"C","TR:Q316":"C","TR:Q317":"C","TR:Q318":"C","TR:Q319":"C","TR:Q32":"C","TR:Q320":"C","TR:Q322":"C","TR:Q323":"C","TR:Q324":"C","TR:Q325":"C","TR:Q326":"C","TR:Q327":"C","TR:Q328":"C","TR:Q329":"C","TR:Q33":"C","TR:Q330":"C","TR:Q331":"C","TR:Q332":"C","TR:Q333":"C","TR:Q334":"C","TR:Q335":"C","TR:Q336":"C","TR:Q337":"C","TR:Q338":"C","TR:Q339":"C","TR:Q34":"C","TR:Q340":"C","TR:Q341":"C","TR:Q342":"C","TR:Q343":"C","TR:Q344":"C","TR:Q345":"C","TR:Q346":"C","TR:Q347":"C","TR:Q348":"C","TR:Q35":"C","TR:Q351":"T","TR:Q352":"C","TR:Q353":"C","TR:Q354":"C","TR:Q356":"C","TR:Q357":"C","TR:Q358":"C","TR:Q359":"C","TR:Q36":"C","TR:Q360":"C","TR:Q361":"C","TR:Q362":"C","TR:Q363":"C","TR:Q364":"C","TR:Q365":"C","TR:Q366":"C","TR:Q367":"C","TR:Q368":"C","TR:Q369":"C","TR:Q37":"C","TR:Q38":"C","TR:Q39":"C","TR:Q4":"C","TR:Q40":"C","TR:Q41":"C","TR:Q42":"C","TR:Q43":"C","TR:Q44":"C","TR:Q45":"C","TR:Q46":"C","TR:Q47":"C","TR:Q48":"C","TR:Q49":"C","TR:Q5":"C","TR:Q50":"C","TR:Q51":"C","TR:Q52":"C","TR:Q53":"C","TR:Q54":"C","TR:Q55":"C","TR:Q56":"C","TR:Q57":"C","TR:Q58":"C","TR:Q59":"C","TR:Q6":"C","TR:Q60":"C","TR:Q61":"C","TR:Q64":"C","TR:Q65":"C","TR:Q66":"C","TR:Q67":"C","TR:Q68":"C","TR:Q69":"C","TR:Q7":"C","TR:Q70":"C","TR:Q71":"C","TR:Q72":"C","TR:Q73":"C","TR:Q74":"C","TR:Q75":"C","TR:Q76":"C","TR:Q77":"C","TR:Q78":"C","TR:Q79":"C","TR:Q80":"C","TR:Q81":"C","TR:Q82":"C","TR:Q83":"C","TR:Q84":"C","TR:Q85":"C","TR:Q86":"C","TR:Q87":"C","TR:Q88":"C","TR:Q89":"C","TR:Q90":"C","TR:Q91":"C","TR:Q92":"C","TR:Q93":"C","TR:Q94":"C","TR:Q95":"C","TR:Q96":"C","TR:Q97":"C","TR:Q98":"C","TR:Q99":"C","TR:R215.0":"C","TR:R218.0":"C","TR:R308.0":"C","TR:R308.1":"C"};
function Panorama({en,scope,source,choose,dates,person,legacy,go}){
 const h=k.createElement,t=(a,b)=>en?b:a,[cell,pick]=k.useState(null),[limit,more]=k.useState(12),[mode,set]=k.useState("all")
 const [byEntry,setByEntry]=k.useState(false),[view,switchView]=k.useState("themes"),themes=view==="themes"
 const processes=[["T","Prole y transmisión","Offspring and transmission"],["C","Circulación de derechos","Transfers of rights"],["Q","Condición disputada","Contested status"],["E","Emancipación","Emancipation"]]
 const rows=themes?processes:[
 ["condition depend","Condición y dependencia","Status and dependence"],
 ["kin union care","Familia y uniones","Family and unions"],
 ["prestacion","Prestaciones y compromisos","Obligations and undertakings"],
 ["goods","Bienes y derechos","Property and rights"],
 ["court conflict","Pleitos y conflictos","Litigation and disputes"],
 ["flight","Huidas y retornos","Flight and return"],
 ["authority office spirit","Autoridad, cargos y religión","Authority, office and religion"],
 ["participacion testimonio encounter","Participación y testimonio","Participation and testimony"],
 ["attrib other context","Otras menciones y contexto","Other mentions and context"]]
 const periods=["1051–1100","1101–1150","1151–1200","1201–1250","1251–1300","1301–1350",t("Varios","Multi"),t("S. f.","N.d.")]
 const {grid,total}=k.useMemo(()=>{
 const grid=rows.map(()=>periods.map(()=>[])),total=periods.map(()=>[]),map={}
 rows.forEach(([keys],i)=>keys.split(' ').forEach(x=>map[x]=i))
 for(let f of H3){
 let a=W8[f[1]];if(!scope.has(a.id))continue
 let type=['acto','instrumento','registro','mención'].includes(a.dating)?a.dating:'rest'
 if(mode!='all'&&mode!==type)continue
 let bin=x=>Math.floor((x-1051)/50),j=a.lo==null||a.hi==null?7:bin(a.lo)!=bin(a.hi)?6:bin(a.lo)
 if(themes){
 const tags=assignments[f[0]]
 if(!tags)continue
 for(const tag of tags)grid[map[tag]][j].push(f)
 }else grid[map[f[5]]][j].push(f);total[j].push(f)
 }
 return {grid,total}
 },[scope,mode,view])
 const count=a=>byEntry?new Set(a.map(f=>f[1])).size:a.length,sum=xs=>xs.reduce((s,x)=>s+count(x),0),fmt=x=>x.toLocaleString(en?'en-GB':'es-MX'),peak=Math.max(1,...grid.flat().map(count))
 const open=(i,j)=>{pick([i,j]);more(12);requestAnimationFrame(()=>document.getElementById('findings')?.scrollIntoView({block:'start'}))}
 const opt=([id,label])=>h('option',{key:id,value:id},label)
 const line=(row,i)=>h('div',{className:'line',key:i},h('strong',null,i<0?t('Sin duplicar','Unique total'):rows[i][en?2:1]),row.map((a,j)=>{
 let x=Math.sqrt(count(a)/peak),on=cell?.[0]===i&&cell[1]===j
 return h('button',{key:j,disabled:!a.length,'aria-pressed':on,'aria-label':(i<0?t('Total','Total'):rows[i][en?2:1])+' · '+periods[j]+' · '+count(a),onClick:()=>open(i,j),style:{background:i<0?'#392335':!a.length?'#f1eee7':j>5?'rgba(161,98,30,'+(.12+.82*x)+')':'rgba(27,98,94,'+(.11+.89*x)+')',color:i<0||x>.57?'white':'#282322'}},a.length?fmt(count(a)):'·')
 }))
 let [i,j]=cell||[-1,0],list=i<0?total[j]:grid[i][j],counts={}
 for(const f of list){let name=W8[f[1]].section;counts[name]=(counts[name]||0)+1}
 return h('section',{id:'panorama'},h('div',{className:'top19'},
 h('select',{'aria-label':t('Unidad','Unit'),value:byEntry?'entries':'facts',onChange:x=>setByEntry(x.target.value==='entries')},[['facts',t('Factoides','Factoids')],['entries',t('Entradas','Entries')]].map(opt)),
 h('select',{className:'move','aria-label':t('Navegación','Navigation'),value:'timeline',onChange:x=>go(x.target.value)},[['timeline',t('Atlas','Atlas')],['people',t('Personas','People')],['network',t('Redes','Networks')],['documents',t('Documentos','Documents')],['stats',t('Estadísticas','Statistics')],['method',t('Metodología','Methodology')],['sources',t('Fuentes','Sources')]].map(opt)),
 h('select',{'aria-label':t('Vista','View'),value:view,onChange:x=>{if(x.target.value==='old'){legacy();return}switchView(x.target.value);pick(null)}},[['themes',t('Procesos históricos','Historical processes')],['all',t('Nueve dimensiones','Nine dimensions')],['old',t('Cronología documental','Documentary chronology')]].map(opt))),
 h('style',null,`main[data-view=timeline]{padding-block:12px}#panorama{font-size:14px;color:#352434}#panorama .line{display:grid;grid-template-columns:2fr repeat(8,1fr);gap:3px;margin:3px 0;align-items:stretch}#panorama .line>*{display:flex;align-items:center;justify-content:center;min-height:31px;text-align:center;line-height:1.1;font-variant-numeric:tabular-nums}#panorama .line strong{justify-content:flex-start;text-align:left;font-weight:500}#panorama .line button{border-radius:3px}#panorama button[aria-pressed=true],#panorama button:enabled:hover{outline:2px solid #a04b29;outline-offset:1px}#panorama select{padding:4px;border:1px solid #b8afa1;border-radius:4px;background:white}#panorama summary{cursor:pointer}#panorama article{border-bottom:1px solid #d7ccba;padding:12px 0}#panorama article button{text-decoration:underline}#findings{scroll-margin-top:86px}#panorama h2{font:bold 26px Georgia}#panorama .tools{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px}#panorama .tools div{display:flex;gap:5px;flex-wrap:wrap}#panorama .move{display:none}@media(max-width:700px){#panorama .move{display:block;margin-bottom:6px}#panorama{font-size:12px}#panorama h2{font-size:20px}#panorama .line{grid-template-columns:2.75fr repeat(8,minmax(0,1fr));gap:1px;font-size:10px}#panorama .line strong{font-size:10px}#panorama .line>*{min-height:34px}#panorama .tools select{width:47%;font-size:12px}#panorama .tools div{width:100%}main[data-view=timeline] nav{display:none!important}#panorama .line button{min-width:0!important;min-height:35px!important;padding:0!important;font-size:clamp(8px,2.4vw,12px)}}main[data-view=timeline]:has(#panorama)>:has(~nav){display:none!important}
#panorama .top19{float:right;margin-left:10px}
#panorama .note19{font-size:13px;margin:5px 0}
#panorama .tools{padding-bottom:4px}
#panorama p{line-height:1.28}
#panorama .line button{min-width:0!important}
#panorama .line button:disabled{cursor:default}
#panorama .line>*{min-height:clamp(30px,4.6vh,50px)}
#panorama .line button{min-height:clamp(30px,4.6vh,50px)!important}
main[data-view=timeline]:has(#panorama){scroll-margin-top:76px}
@media(max-width:1100px){
main[data-view=timeline]:has(#panorama)>nav{display:none!important}
#panorama .top19{float:none;display:flex;gap:6px;margin:0 0 4px}
#panorama .top19 select,#panorama .tools select{margin:0;display:block;flex:1;width:48%;font-size:13px!important;min-height:36px!important}
#panorama .tools h2{font-size:clamp(16px,5vw,22px)}
#panorama .tools div{width:100%}
#panorama .note19{font-size:11px}
#panorama .line>*{min-height:30px}
#panorama .line button{min-height:clamp(30px,4.6dvh,38px)!important}
}
@media(max-height:730px){
#panorama .line>*{min-height:25px}
#panorama .line button{min-height:26px!important}
#panorama .line strong{line-height:1}
#panorama p{font-size:11px}
}
#panorama .top19 select{min-width:0}
@media(min-width:1101px){#panorama .top19{display:flex;gap:5px}#panorama .tools{clear:both}}
@media(max-width:1100px){#panorama .top19 select{flex:1 1 28%;font-size:12px!important}#panorama .top19 select:last-child{flex:1.6 1 44%}#panorama .top19 select.move{order:-1}}
@media(max-width:420px){#panorama .line span{font-size:9px}#panorama .line button{font-size:9px!important}}
`),
 h('div',{className:'tools'},h('h2',null,t('Servidumbre y sujeción personal','Servitude and personal dependence')),h('div',null,
 h('select',{'aria-label':t('Fuente','Source'),value:source,onChange:x=>{choose(x.target.value);pick(null)}},[['',t('Todas las fuentes','All sources')],...k3.map(x=>[x[0],x[en?2:1]])].map(opt)),
 h('select',{'aria-label':t('Datación','Dating'),value:mode,onChange:x=>{set(x.target.value);pick(null)}},[['all',t('Todas las dataciones','All dating evidence')],['acto',t('Acto','Act')],['instrumento',t('Instrumento','Instrument')],['registro',t('Registro','Record')],['mención',t('Mención','Mention')],['rest',t('Contexto o fecha incierta','Context or uncertain date')]].map(opt)))),
 h('p',null,t('Cada cifra abre los factoides. Los periodos corresponden a la datación de la entrada.','Select a count to read the factoids. Periods reflect the dating of each entry.')),
 h('div',{className:'line'},h('strong',null,fmt(sum(total))+' · '+(byEntry?t('entradas','entries'):t('factoides','factoids'))),periods.map((p,j)=>h('span',{key:j,style:{color:j>5?'#894a11':'#165b56'}},j<6?h('span',null,p.slice(0,4),h('wbr'),'–',p.slice(-4)):p))),
 grid.map(line),line(total,-1),
 h('p',{className:'note19'},t('Varios = cruza periodos. S. f. = sin intervalo cerrado.','Multi = spans periods. N.d. = no bounded interval.'),' ',themes?t('Las filas se solapan. Incluye alegaciones y promesas.','Rows may overlap. Includes claims and promises.'):''),
 
 h('details',null,h('summary',null,t('Cómo leer los intervalos y los silencios','Reading intervals and gaps')),h('p',null,t('Puede contar entradas distintas o factoides. En ambos casos, al pulsar una cifra se muestran los testimonios individuales. Silki 205, por ejemplo, contiene múltiples afirmaciones sobre un mismo litigio. El selector de datación permite aislar los actos de los instrumentos, registros, menciones y contextos.','Count distinct entries or factoids. Selecting either count opens the individual assertions. Silki 205, for example, contains multiple assertions about one dispute. The dating selector separates acts from instruments, records, mentions and contexts.')),
 h('p',null,t('Los tres cotejos se conciliaron por el sentido del predicado, el valor y el contexto del pasaje. La etiqueta es temática. En Bonarcado se cruzó la filiación con la adjudicación en el mismo asiento. La presencia conjunta de progenitores e hijos en una disposición no demuestra por sí sola una norma hereditaria. Las confirmaciones sin nueva transferencia se excluyen del recuento de circulación.','Three reviews were reconciled by examining the predicate, value and context of each passage. Labels are thematic. In Bonarcado, filiation was cross-checked against allocation in the same entry. The inclusion of parents and children in one disposition does not in itself establish a hereditary rule. Confirmations without a new transfer are excluded from circulation.')),
 h('p',null,t('La transmisión incluye la libertad alegada por línea materna y exige una vinculación de hijos o descendencia con servicios, adscripciones o cuotas. La circulación se refiere a derechos sobre personas, incluidos repartos y cuotas de servicio, no a una compraventa de tierras por sí sola. La contestación comprende pretensiones contrarias acerca de la libertad o de la sujeción. La emancipación reúne fórmulas de liberación, incluidas solicitudes, promesas, alegaciones y mandatos de restitución. Una declaración de libertad previa no constituye por sí misma una manumisión.','Transmission includes claims of free status through the mother and links offspring to services, attachments or shares. Transfers concern rights over people, including partitions and shares of service, not land sales alone. Contested status covers competing claims about freedom or subjection. Emancipation includes provisions for release, including requests, promises, allegations and orders for restitution. Recognition of prior freedom does not by itself constitute manumission.')),
 h('p',null,t('Los recuentos no equivalen a personas, actos consumados ni tasas de incidencia. El total elimina las repeticiones por identificador. El color se intensifica con el recuento dentro de la vista. Los puntos indican ausencia de casos clasificados. Las nueve dimensiones permiten recuperar todos los factoides del ámbito seleccionado.','Counts do not represent individuals, completed acts or incidence rates. Totals count each identifier once. Darker shades indicate larger counts within the view. Dots indicate no classified evidence. Nine dimensions gives access to all factoids in scope.')),
 h('p',null,t('Los cortes de cincuenta años sirven para comparar testimonios. Cada factoide se cuenta una vez por la datación de su entrada. Los intervalos que cruzan un corte se mantienen íntegros en ocre. Las fechas abiertas y alternativas sin límites comunes quedan aparte. Ninguna fecha contextual se atribuye al acto.','Fifty-year bins compare evidence. Each factoid is counted once by its entry’s dating. Ranges spanning bins remain intact in ochre. Open dates and alternatives without common bounds are kept apart. Context does not date the act.')),h('p',null,t('Una misma disputa puede generar numerosas afirmaciones. Una filiación no prueba que la condición se heredara. Bienes y derechos incluye transacciones sin personas transferidas. Compruebe la fuente, la modalidad y las seis temporalidades antes de interpretar un cambio.','One dispute can generate many claims. Filiation does not prove inherited status. Property and rights include transactions without transfers of persons. Check the source, modality and six time dimensions before interpreting change.'))),
 cell&&h('div',{id:'findings'},h('h2',null,(i<0?t('Conjunto','All'):rows[i][en?2:1])+' · '+periods[j]),h('p',null,fmt(list.length)+' '+t('factoides en ','factoids in ')+new Set(list.map(f=>f[1])).size+t(' entradas',' entries')+' · '+k3.filter(x=>counts[x[0]]).map(x=>x[en?2:1]+' '+counts[x[0]]).join(' · ')),
 list.slice(0,limit).map(f=>{let a=W8[f[1]],who=id=>h('button',{onClick:()=>person(id)},YName(id)),YName=id=>N3[id]?.[en?3:0]||N3[id]?.[0]||id
 return h('article',{key:f[0]},h('small',null,processes.filter(x=>assignments[f[0]]?.includes(x[0])).map(x=>x[en?2:1]).join(' · ')),h('br'),h('small',null,f[0]+' · §'+a.id+' · '+a.note[+en]),h('div',null,who(f[2]),' · ',W.V[f[3]]?.[+en]||f[3],' · ',f[4]?who(f[4]):ii.values[f[11]]?.[+en]||f[11], ' · ',W.Q[f[6]]?.[+en]||f[6]),h('p',null,ii.loc18[f[0]]?.[+en]||f[12]),h('p',null,ii.pol[f[0]]?.[+en]),f[4]&&f[11]?h('p',null,ii.values[f[11]]?.[+en]||f[11]):null,dates(f[0]))}),
 limit<list.length&&h('button',{onClick:()=>more(limit+24)},t('Ver más factoides','Show more factoids'))))
}
function bs({ en: n }) {
 const [documentView,showDocuments]=k.useState(false)

 
  let e = (c, F) => (n ? F : c),
    t = (0, k.useMemo)(() => w3(ln, n), [n]),
    l = (c) =>
      (M?.V[c] ?? j3[c])?.[n ? 1 : 0] ??
      e(
        "Relaci\xF3n pendiente de clasificaci\xF3n",
        "Relation awaiting classification",
      ),
    o = (c) =>
      c === "A"
        ? e("Factoides atribucionales", "Attributional factoids")
        : e("Factoides relacionales", "Relational factoids"),
    i = (c) =>
      M?.Q[c]?.[n ? 1 : 0] ??
      (c === "adopted54"
        ? e("Lectura adoptada", "Adopted reading")
        : c === "claim"
          ? e("Alegaci\xF3n", "Claim")
          : c === "context"
            ? e("Lectura contextual", "Contextual reading")
            : c === "reading"
              ? e("Seg\xFAn el registro", "As recorded")
              : j3[c]?.[n ? 1 : 0] || c||""),
    [u, r] = (0, k.useState)(""),
    [m, f] = (0, k.useState)(""),
    [h, v] = (0, k.useState)(""),
    [V, C] = (0, k.useState)("current"),
    [D, G] = (0, k.useState)(""),
    [M, y] = (0, k.useState)(null),
    [d, p] = (0, k.useState)(""),
    [g, z] = (0, k.useState)("people"),
    [U, S] = (0, k.useState)(""),
    [j, _] = (0, k.useState)(""),
    [q, Z] = (0, k.useState)(""),
    [fe, B1] = (0, k.useState)(""),
    [Nl, $] = (0, k.useState)(0),
    [K1, zl] = (0, k.useState)(""),
    [pn, wn] = (0, k.useState)(""),
    [Nn, ri] = (0, k.useState)(1),
    [A0, Ml] = (0, k.useState)(1),
    [z1, Gt] = (0, k.useState)(""),
    [l1, C1] = (0, k.useState)(""),
    [y0, te] = (0, k.useState)(!1),
    [Ot, W1] = (0, k.useState)(""),
    [A, Yn] = (0, k.useState)(0),
    [Ve, L1] = (0, k.useState)(""),
    [Z1, Va] = (0, k.useState)([]),
    [Lt, Ht] = (0, k.useState)(""),
    [si, pa] = (0, k.useState)(""),
    [S1, X1] = (0, k.useState)(null),
    [kl, jl] = (0, k.useState)(""),
    [C0, f0] = (0, k.useState)(""),
    [Gl, ci] = (0, k.useState)(""),
    u1 = (c) =>
      c
        .split("+")
        .map((F) => Ol[F])
        .join(" \xB7 "),
    Ol = Object.fromEntries(
      Object.entries(S1?.types44 || {}).map(([c, F]) => [c, F[n ? 1 : 0]]),
    ),
    zn = (c) => S1?.evidence44[c]?.[n ? 1 : 0] || "",
    Ll = (c, F) => {
      let [, , N, , L] = Z1[Number(c.slice(6))],
        I = N.indexOf(F);
      return L.filter(([n1, E1]) => n1 === I || E1 === I).map(
        ([n1, E1]) => N[n1 === I ? E1 : n1],
      );
    },
    [le, Ut] = (0, k.useState)(!1);
  (0, k.useEffect)(() => {
    (y({ ...W, F: ii.cats }), Va(Xn.groups), X1(Xn));
  }, []);
  let pe = (0, k.useMemo)(() => M?.P || [], [M]),
    Qn = (0, k.useMemo)(() => {
      let c = new Set([...(M?.blocked || []), ...(ln.hidden || [])]);
      return (M?.R || []).filter((F) => !c.has(F[0]));
    }, [M]),
    ve = (0, k.useMemo)(() => new Map(M?.R.map((c) => [c[0], c])), [M]),
    on = (0, k.useMemo)(
      () => [...(M?.D || [])].sort((c, F) => fa(c[0], F[0])),
      [M],
    ),
    he = Object.keys(M?.F || {}),
    V0 = (c) =>
      c === "affiliation"
        ? e(
            "Relaciones indirectas por afiliaci\xF3n",
            "Indirect ties through affiliation",
          )
        : M?.F[c]?.[n ? 1 : 0] || "",
    mi = (0, k.useMemo)(() => new Map(pe.map((c) => [c[0], c])), [pe]),
    _t = (0, k.useMemo)(() => new Map(on.map((c) => [c[0], c])), [on]),
    ge = (0, k.useMemo)(() => new Map((M?.H || []).map((c) => [c[0], c])), [M]),
    oe = (c) => M?.V[c]?.[n ? 1 : 0] || l(c),
    Hl = ["A", "R"],
    di = (c) =>
      Array.from(
        new Set(
          pe.flatMap((F) => F[4].filter((N) => N[0] === c).map((N) => N[2])),
        ),
      ).sort((F, N) => oe(F).localeCompare(oe(N), n ? "en" : "es")),
    [Ul, Ai] = (0, k.useState)(""),
    yi = Array.from(
      new Set(
        pe.flatMap((c) =>
          c[4].filter((F) => F[0] === "A" && F[2] === j).map((F) => F[3]),
        ),
      ),
    ).sort(),
    un = (0, k.useMemo)(
      () =>
        new Set(
          on
            .filter(
              (c) => (!Ve || c[2] === Ve) && (!D || M?.U[c[0]]?.includes(D)),
            )
            .map((c) => c[0]),
        ),
      [M, on, Ve, D],
    ),
    [va, Ci] = (0, k.useState)(String(d0)),
    fi = (0, k.useMemo)(() => Qn.filter((c) => un.has(c[1])), [Qn, un]),
    [Vi, Ie] = (0, k.useState)(""),
    [ha, pi] = (0, k.useState)(""),
    Y1 = (c) => M?.N[c]?.[n ? 1 : 0] || c,
    [p0, vi] = (0, k.useState)(""),
    [_l, hi] = (0, k.useState)(""),
    gi = pe
      .filter(
        (c) =>
          (!_l || W.classes[c[0]] === _l) &&
          (!U || lookup(c,U,un)) &&
          (fe || p0
            ? c[4].some(
                ([F, N, L, I, n1, E1]) =>
                  (!p0 || n1 === p0) &&
                  (u !== "indirect" ||
                    !C0 ||
                    Z1[Number(E1.slice(6))]?.[3] === C0) &&
                  (!fe || F === fe) &&
                  un.has(N) &&
                  (!q || q === N) &&
                  (!u || (u === "indirect") === L.startsWith("i:")) &&
                  (!m || (ln.rows[E1]?.[4] || M?.M[L]) === m) &&
                  (!j ||
                    j === L ||
                    (j.startsWith("i:") &&
                      L.startsWith("i:") &&
                      L.slice(2).split("+").includes(j.slice(2)))) &&
                  (!Ul || Ul === I),
              )
            : c[2].split(",").some((F) => un.has(F) && (!q || q === F))),
      )
      .sort((c, F) => c[1].localeCompare(F[1])),
    Jn = mi.get(K1),
    Ti = Jn && S1?.notes48[Jn[0]],
    Kn = fi.filter((c) => c[3] === K1 || c[4] === K1),
    v0 = (c) => k3.find((F) => F[0] === _t.get(c)?.[2]),
    $e = (c) =>
      v0(c)?.[n ? 2 : 1] ??
      e("Secci\xF3n no identificada", "Unidentified section"),
    nt = (c) => $e(c) + " \xB7 " + (W.notes[c] || []).join(", "),
    h0 = (c) => W.tm[c].map((F) => F[n ? 1 : 0]).join(" / "),
    M1 = (c) =>
      (M?.U[c] || [])
        .map((F) => hs.find((N) => N.id === F))
        .filter(Boolean)
        .map((F) => gs(F, n))
        .join(" / "),
    Ei = [...on].sort(([x],[y])=>(W8[x].lo??W8[x].hi??9999)-(W8[y].lo??W8[y].hi??9999)||x.localeCompare(y,"es",{numeric:true}))
      .filter(
        (c) =>
          un.has(c[0]) &&
          (!D || M?.U[c[0]]?.includes(D)) &&
          (!y0 || !!Jn?.[2].split(",").includes(c[0])),
      )
      .filter((c) => {
        let F = ge.get(c[0]);
        return (
          (!z1 || G3(F) === z1) &&
          (!l1 ||
            (/^§\s*(?:\d+|[A-H])$/i.test(l1.trim()) ||
            /^\d{1,3}$/.test(l1.trim())
              ? c[0].toLowerCase() ===
                l1.trim().toLowerCase().replace(/^§\s*/, "")
              : ui(
                  [
                    c[0],
                    c[1],
                    $e(c[0]),
                    Ts[c[0]]?.[n ? 1 : 0],
                    h0(c[0]),
                    M1(c[0]),
                    nt(c[0]),
                    F?.[2] ?? "",
                  ].join(" "),
                ).includes(ui(l1).trim().replace(/^§\s*/, ""))))
        );
      }),
    Ta = _t.get(Ot),
    Fi = (c) => {
      (G(""),
        et(),
        L1(_t.get(c)?.[2] ?? ""),
        zl(""),
        Z(c),
        z("people"),
        wn(""));
    },
    bi = (c) => {
      (x0(""),
        G(""),
        L1(c),
        v(""),
        $(0),
        Z(""),
        Yn(0),
        W1(""),
        Gt(""),
        C1(""),
        te(!1),
        wn(""));
    },
    Ea = (0, k.useMemo)(() => {
      let c = new Map();
      for (let L of W.R.filter(
        (I) => !W.blocked.includes(I[0]) && !ln.hidden.includes(I[0]),
      )) {
        let I = L.map((n1, E1) => (E1 === 3 || E1 === 4 ? t.node(n1) : n1));
        (c.set(I[3], [...(c.get(I[3]) || []), I[4]]),
          c.set(I[4], [...(c.get(I[4]) || []), I[3]]));
      }
      let F = 0,
        N = new Set();
      for (let L of c.keys()) {
        if (N.has(L)) continue;
        F++;
        let I = [L];
        for (N.add(L); I.length;)
          for (let n1 of c.get(I.pop()) || [])
            N.has(n1) || (N.add(n1), I.push(n1));
      }
      return F;
    }, [Qn]),
    Rt = (c) => {
      (zl(c), wn(""));
    },
    et = () => {
      (vi(""),
        hi(""),
        S(""),
        Ai(""),
        _(""),
        Z(""),
        B1(""),
        r(""),
        f0(""),
        f(""),
        $(0));
    },
    tt = (c) =>
      [
        V0(ln.rows[c[0]]?.[4] || M?.M[c[2]] || ""),
        ln.labels[ln.sub[c[0]]]?.[n ? 1 : 0],
      ]
        .filter(Boolean)
        .join(" \xB7 "),
    Rl = (c) => ln.override[c[0]]?.[n ? 1 : 0] || l(c[2]),
    g0 = (c) =>
      tt(c) + " \xB7 " + Y1(c[3]) + " \xB7 " + Rl(c) + " \xB7 " + Y1(c[4]),
    Te =
      "max-w-full min-w-0 rounded-md border border-outline-variant/50 bg-white px-3 py-2 text-sm text-on-surface",
    Ee =
      "rounded-md border border-primary/40 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10",
    T0 = "font-headline text-2xl font-bold text-primary",
    ql =
      "min-w-0 break-words border border-outline-variant/30 bg-white p-4 sm:p-5",
    Di = (c, F) =>
      W.times[c]
        ? (0, b.jsxs)("details", {
            className: "my-2 text-xs",
            children: [
              (0, b.jsxs)("summary", {
                children: [
                  e("Seis temporalidades", "Six temporal dimensions"),/^silki\d+_/.test(U3[c][3].split("|")[1])?" · "+U3[c][3].split("|")[1]:"",
                  " \xB7 ",
                  c,
                ],
              }),
              W.times[c].map(([aspect,ref],j)=>(0,b.jsxs)("p",{children:[(0,b.jsx)("b",{children:ii.axes[aspect][1+(+!!n)]})," · ",ii.readings[ref][+!!n]||e("Sin indicación propia","Not separately dated"),ii.readings[ref][2]&&ii.readings[ref][2]!==ii.readings[ref][+!!n]?(0,b.jsx)("small",{style:{display:"block",opacity:.8},children:e("Original · ","Original · ")+ii.readings[ref][2]}):null]},j)),
            ],
          })
        : null,
    Fact = ([c, F, N, L, I, n1]) => {
      let E1 = "\xA7" + F + " \xB7 " + e("Episodio ", "Episode ") + L;
      if (N.startsWith("i:")) {
        let O0 = Ll(n1, K1).map(Y1);
        return (
          E1 +
          " \xB7 " +
          V0("affiliation") +
          " \xB7 " +
          oe(N) +
          " \xB7 " +
          zn(Z1[Number(n1.slice(6))][3]) +
          " \xB7 " +
          O0.join(", ") +
          vn(S1.groupRefs[Number(n1.slice(6))])
        );
      }
      let Wn = ve.get(n1);
      return !Wn && c === "R"
        ? "\xA7" +
            F +
            " \xB7 " +
            e("Fuera de la red directa", "Outside the direct network") +
            " \xB7 " +
            Y1(U3[n1][2]) +
            " \xB7 " +
            oe(N) +
            " \xB7 " +
            Y1(L) +
            " \xB7 " +
            i(I) +
            " \xB7 " +
            n1
        : "\xA7" +
            F +
            " \xB7 " +
            (Wn
              ? (M.blocked.includes(n1) || ln.hidden.includes(n1)
                  ? e("Contexto \xB7 ", "Context \xB7 ")
                  : e("Directa \xB7 ", "Direct \xB7 ")) +
                g0(Wn) +
                " \xB7 " +
                t.detail(Wn)
              : oe(N) +
                " \xB7 " +
                (L ? (c==="A" ? ii.values[L]?.[+!!n]||L : Y1(L)) + " \xB7 " : "") +
                i(I) +
                " \xB7 " +
                n1);
    },
    Fa = row=>(ii.pol[row[5]]?e("Negación o exclusión · ","Denial or exclusion · ")+ii.pol[row[5]][+!!n]+" · ":"")+describe18(row),
    describe18 = row=>ii.local[row[5]]?.includes(K1)?ii.sources[W8[row[1]].section][+!!n]+" · "+row[1]+" · "+row[5]+e(" · Referente en la lectura local. La arista se ha normalizado. Consulte el pasaje."," · Referent in the local reading. See passage details for the normalised edge."):W8[row[1]]?ii.sources[W8[row[1]].section][+!!n]+" · "+Fact(row):Fact(row),
    Pl = (c) => {
      let F = _t.get(c);
      return F ? F[0] + " · " + $e(c) : c;
    },
    an = (c, F) =>
      (0, b.jsxs)("label", {
        className: "text-sm",
        children: [
          e("Evidencia de copresencia", "Evidence of co-presence"),
          (0, b.jsxs)("select", {
            className: Te + " mt-1 w-full",
            value: c,
            onChange: (N) => F(N.target.value),
            children: [
              (0, b.jsx)("option", { value: "", children: e("Todas", "All") }),
              Object.keys(S1?.evidence44 || {}).map((N) =>
                (0, b.jsx)("option", { value: N, children: zn(N) }, N),
              ),
            ],
          }),
        ],
      }),
    E0 = [
      ["network", e("Relaciones directas", "Direct ties")],
      [
        "affiliation",
        e(
          "Relaciones indirectas por afiliaci\xF3n",
          "Indirect ties through affiliation",
        ),
      ],
      ["genealogy", e("Genealog\xEDas", "Genealogies")],
      ["occurrence", e("Coocurrencia documental", "Documentary co-occurrence")],
    ],
    rn = E0.some(([c]) => c === g),
    ba = g === "genealogy",
    Fe = g === "affiliation",
    qt = g === "occurrence",
    Zl = Fe || qt ? K1 : t.node(K1),
    [Xl, F0] = (0, k.useState)("history"),
    [b0, xi] = (0, k.useState)("network"),
    [D0, x0] = (0, k.useState)(""),
    [B0, lt] = (0, k.useState)(""),
    [be, S0] = (0, k.useState)(""),
    [Da, Bi] = (0, k.useState)(""),
    [xa, Yl] = (0, k.useState)(1),
    [Ba, Sa] = (0, k.useState)(!1),
    [wa, Na] = (0, k.useState)(!1),
    [za, Ql] = (0, k.useState)(""),
    De = Fe ? !Ba : wa;
  (0, k.useEffect)(() => {
    rn && !qt && xi(g);
  }, [rn, g, qt]);
  let Si = () => {
      (Ut(!1),
        Ci(d0),
        Ie(""),
        pi(""),
        F0("history"),
        x0(""),
        lt(""),
        S0(""),
        Bi(""),
        Yl(1),
        jl(""),
        Ht(""),
        v(""),
        wn(""),
        Ql(""),
        Ml(1),
        ri(1));
    },
    Jl = hs.map((c) => [c.id, gs(c, n)]),
    wi = (0, k.useMemo)(
      () =>
        new Set(
          [...un].filter(
            (c) =>
              (!be || G3(ge.get(c)) === be) && (!B0 || W.U[c].includes(B0)),
          ),
        ),
      [un, B0, be, ge],
    ),
    Ni = (c) => wi.has(c) && (!D0 || c === D0),
    vn = (c) => {
      let F = S1?.events46[c];
      if (!F || !S1) return "";
      let [N, L, I, n1] = S1.matches46[F[1]];
      return (
        " \xB7 " +
        F[n ? 3 : 2] +
        " \xB7 \xA7\xA7" +
        N.join(", ") +
        " (" +
        (L === "alta"
          ? e("confianza alta", "high confidence")
          : e("probable", "probable")) +
        ") \xB7 " +
        (n ? n1 : I)
      );
    },
    zi = (c, F) => {
      let N = S1?.events46[c];
      return N &&
        F !== "document" &&
        (F !== "strict" || S1?.matches46[N[1]][1] === "alta")
        ? N[0]
        : String(c);
    },
    Mi = (c, F) => JSON.stringify(c < F ? [c, F] : [F, c]),
    ki = (c) => {if($8.has(c))return c==="abuelo de"?2:1;if(/herman|conyugal|cónyuge|viuda/.test(c))return 0;
      if (["abuelo", "abuela"].includes(c)) return 2;
      if (c === "neta") return -2;
      if (c === "tio") return 1;
      if (["cony", "cunado", "herm"].includes(c)) return 0;
      if (O3(c)) return -1;
      if (["nieta", "es nieto de"].includes(c)) return -2;
      if (
        [
          "hermandad",
          "c\xF3nyuge de",
          "nepote de",
          "hermano",
          "hermana",
          "hermanos de",
          "hermanastra",
        ].includes(c)
      )
        return 0;
    },
    Ma = (c) => !c.step || ["tio"].includes(c.edge?.[2] || ""),
    Kl = (c) =>
      c.edge
        ? g0(c.edge) +
          " \xB7 " +
          t.detail(c.edge) +
          (M?.episodes[c.edge[0]]
            ? " \xB7 " + e("Episodio ", "Episode ") + M.episodes[c.edge[0]]
            : "") +
          " \xB7 " +
          ("\xA7" + c.e)
        : Fe
          ? Y1(c.a) +
            " / " +
            Y1(c.b) +
            " \xB7 " +
            u1(c.kind) +
            " \xB7 " +
            zn(c.proof) +
            " \xB7 " +
            c.hub +
            vn(c.ref)
          : Y1(c.a) + " / " + Y1(c.b),
    Mn = Z1.filter(([c, , , , F]) => F.length > 0 && un.has(c)),
    w0 = Mn.filter(
      ([c, F, , N]) =>
        Ni(c) && (!Lt || F.split("+").includes(Lt)) && (!kl || N === kl),
    ).sort((c, F) => fa(c[0], F[0]) || Number(c[5]) - Number(F[5])),
    Wl = (c) => c.reduce((F, N) => F + N[4].length, 0),
    I1 = on.filter(([c]) => Ni(c) && (S1?.documentary[c]?.length || 0) > 1),
    N0 = I1.find(([c]) => c === Gl)?.[0] || I1[0]?.[0] || "",
    z0 = S1?.documentary[N0] || [],
    M0 = (c) => {
      (et(), Rt(c), z("people"));
    },
    ot = Array.from(new Set(w0.map((c) => c[0]))),
    k0 = ot.includes(si) ? si : ot[0],
    j0 = (c = "", F = "history") => {
      let N = new Set();
      return (
        Z1.forEach(([L, I, n1, , E1], Wn) => {
          if (!un.has(L) || (c && !I.split("+").includes(c))) return;
          let O0 = zi(S1.groupRefs[Wn], F);
          for (let [no, Oi] of E1) N.add(O0 + "|" + Mi(n1[no], n1[Oi]));
        }),
        N.size
      );
    },
    ie = he
      .filter((c) => Qn.some((F) => ln.rows[F[0]]?.[4] === c))
      .map((c) => [c, V0(c)]),
    $1 = Object.entries(Ol),
    ue = gi.slice(Nl * 30, Nl * 30 + 30),
    xe = Ve,
    G0 = Qn.length,
    Q1 = (c) => Xn.notes48[c]?.[3].join(" ") || "",
    Il = (c) =>
      $8.has(c[2]) ? [t.node(c[4])] : O3(c[2]) ? [t.node(c[3])] : [],
    it = e("Instrumento", "Instrument"),
    Pt = B0,
    ji = (c) => {
      (lt(c), x0(""));
    },
sn=e("Nombre, vínculo, término o identificador","Name, relationship, term or ID"),
    Gi = Object.entries(W.ct).map(([c, F]) => [c, n ? F : c]),
    $l = Object.entries(W.Q).filter(([c])=>ii.usedGrades.includes(c)).map(([c,F])=>[c,F[+!!n]]).sort((x,y)=>x[1].localeCompare(y[1])),
    ut = [
e("Iusta Calfone","Iusta Calfone"),
e("¿Qué distingue la entrega de Iusta de la unión que se aduce como finalidad? Compare las afirmaciones de la ficha.","Does the transfer of Iusta establish that the intended union took place? Compare the assertions in her dossier."),
      ii.example,
    ],
    cn = e("Atlas prosopográfico de la servidumbre y la sujeción personal en la Cerdeña medieval","Prosopographical Atlas of Servitude and Personal Dependence in Medieval Sardinia"),
    Be = Di;
  k.useEffect(()=>{if(g!=="timeline")showDocuments(false)},[g])
  return (0, b.jsx)(vs, {
    model: {
      edges: Qn,
cases:ai.map(x=>x.id),
      multipleCount: Wl(Mn.filter((c) => c[1].includes("+"))),
      section: Ve,
      scoped44: Mn,
      layers: Ol,
      historyCount: j0,
      families: he,
      familyLabel: V0,
      byId: mi,
      activeNetwork: rn,
      occ: qt,
      catalog: S1,
      matchesEntry: Ni,
      freq: xa,
      pairKey: Mi,
      aff: Fe,
      groups44: Z1,
      layer: Lt,
      proof: kl,
      sectionEdges: fi,
      weights: t,
      directWeight: va,
      evidenceGrade: Vi,
      effect: ha,
      gene: ba,
      networkFamily: h,
      meta: ln,
      kinshipStep: ki,
      tab: g,
      scope: wi,
      netEntry: D0,
      data: M,
      strictMode: le,
      branch: Da,
      collateral: Ma,
      query: za,
      norm: ui,
      name: Y1,
      searchAlias: Q1,
      en: n,
      focusId: Zl,
      depth: Nn,
      projection: De,
      historical: zi,
      weightMode: Xl,
      t: e,
      search: Ql,
      choose: Rt,
      cls: Te,
      setClaim: wn,
      err: d,
      people: pe,
      docs: on,
      directTotal: G0,
      componentCount: Ea,
      panel: ql,
      setTab: z,
      lastMode: b0,
      setTimeOnlySelected: te,
      setTimeGroup: Gt,
      setTimeQuery: C1,
      setTimeEntry: W1,
      setTimePage: Yn,
      btn: Ee,
      documentGroup: xe,
      chooseSection: bi,
      manuscriptSections: k3,
      sectionEntries: un,
      unitFilter: D,
      unitLabel: gs,
      manuscriptUnits: hs,
      title: T0,
      modes: E0,
      setScale: Ml,
      setDirectWeight: Ci,
      setGrade: Ie,
      setEffect: pi,
      setNetworkFamily: v,
      directCategories: ie,
      setLayer: Ht,
      affiliationTypes: $1,
      setBranch: Bi,
      setFreq: Yl,
      proofFilter: an,
      setProof: jl,
      setWeightMode: F0,
      setIncidence: Sa,
      setDocProjection: Na,
      setNetEntry: x0,
      source: Pl,
      setDepth: ri,
      registerTitle: it,
      registerValue: Pt,
      changeRegister: ji,
      phases: Jl,
      dating: be,
      setDating: S0,
      temporalGroups: M3,
      setStrictMode: Ut,
      example: ut,
      clearNet: Si,
      reset: et,
      selected: K1,
      scale: A0,
      descendantsOf: Il,
      claim: pn,
      describe: Kl,
      materialLabel: M1,
      chronLabel: h0,
      shownDoc: N0,
      setDoc44: ci,
      docList: I1,
      docMembers: z0,
      open44: M0,
      total44: Wl,
      links36: w0,
      entries36: ot,
      chosen36: k0,
      setEventEntry: pa,
      layerLabel: u1,
      reconciliation: vn,
      proofName: zn,
      q: U,
      setQ: S,
      setPage: $,
      searchHint: sn,
      kind: fe,
      setKind: B1,
      setStatus: vi,
      setVia: r,
      setPersonProof: f0,
      setFamily: f,
      setTerm: Ai,
      setRole: _,
      categories: Hl,
      groupTitle: o,
      entry: q,
      setEntry: Z,
      via: u,
      family: m,
      role: j,
      options: di,
      roleLabel: oe,
      personProof: C0,
      terms: yi,
      term: Ul,
      referent: _l,
      setReferent: hi,
      referentOptions: Gi,
      status: p0,
      modalityOptions: $l,
      filtered: gi,
      matches: ue,
      page: Nl,
      setUnitFilter: G,
      sectionLabel: $e,
      current: Jn,
      corpusName: cn,
      sortDoc: fa,
      renderFact: Fa,
      showTime: Be,
    },
    slots: {
      header: () =>
        (0, b.jsxs)("header", {
          className: "my-6",
          children: [
            (0, b.jsx)("p", {
              className: "text-sm",
children:e("SIGLOS XI–XIV · EDICIÓN I18","11TH–14TH CENTURIES · EDITION I18"),
            }),
            (0, b.jsx)("h1", {
              className: "font-headline text-4xl font-bold text-primary",
              children: cn,
            }),
            (0, b.jsx)("p", {
              children: e(
"Explore los vínculos de los servos y las ankillas con sus parientes, quienes reclamaban sus servicios y quienes intervenían en sus litigios.",
"Explore the ties of servos and ankillas to their relatives, those who claimed their services and those involved in their disputes."),
            }),
(0,b.jsxs)("div",{className:"mt-4 flex flex-wrap gap-2",children:[["Iusta Calfone","Iusta Calfone","Iusta Calfone"],["servu","servu","servu"],["ankilla","ankilla","ankilla"],["coliverta","coliverta","coliverta"]].map(([x,es,en])=>(0,b.jsx)("button",{className:Ee,onClick:()=>{et();bi("");z("people");zl(x==="Iusta Calfone"?ii.example:"");S(x);setTimeout(()=>document.querySelector("main input")?.scrollIntoView({block:"center"}),40)},children:e(es,en)},x))}),
          ],
        }),
      summary: () =>
        (0, b.jsx)("p", {
          className: "mb-4 text-sm",
          children: e(
"44.638 factoides. Los expedientes incluyen personas, colectivos, instituciones y otros referentes. La presencia en el atlas no determina la condición servil.",
"44,638 factoids. Dossiers include people, groups, institutions and other referents. Inclusion does not establish unfree status.",
          ),
        }),
      editorial: () =>
        (0, b.jsx)("section", {
          className: ql,
          children:
            g === "method"
              ? (0, b.jsxs)(b.Fragment, {
                  children: [
                    (0, b.jsx)("h2", {
                      className: T0,
                      children: e("M\xE9todo", "Method"),
                    }),
                    (0, b.jsx)(B3, { en: n }),
(0,b.jsxs)("details",{style:{padding:14,background:"#f5efdf",marginBlock:16,overflowWrap:"anywhere"},children:[(0,b.jsx)("summary",{children:e("Revisión de las 26 referencias","Review of the 26 references")}),Object.entries(ii.case).map(([key,x])=>(0,b.jsxs)("article",{style:{paddingBlock:9,borderBottom:"1px solid #c6b896"},children:[(0,b.jsx)("strong",{children:Y1(key)+" · "+key+" · "+(n?ii.classes[W.classes[key]]:W.classes[key])}),(0,b.jsx)("p",{children:x[+!!n]}),(0,b.jsx)("small",{children:x[2]})]},key))]}),
                    (0, b.jsx)("p", {
                      children: e(
"De 16.012 perfiles documentados se muestran los 15.470 que intervienen en algún factoide o en su proyección. La clase describe la función de la referencia en el texto. Se revisaron las 26 clases pendientes. Nueve referencias espaciales se mantienen fuera del cómputo personal. Persiste una atribución institucional probable. La clase de una mención no resuelve por sí sola la identidad. Las notas se revisaron por segmentos y en cada campo con asistencia de IA. Para citar una lectura, coteje el original. Se agrupan solo las identificaciones documentadas. La copresencia se consulta en Documentos. Las afiliaciones indirectas se consultan como factoides sin proyectarlas como vínculos directos. Las 115 uniones probables y las 13 sin resolver quedan separadas. Se representan 12.877 afirmaciones directas. La lectura estricta exige además grado E en la arista. Los actos narrados, las alegaciones y las órdenes no acreditan por sí solos su ejecución. Las etiquetas de grado y las temporalidades conservan los criterios de cada corpus.",
"Of 16,012 documented profiles, 15,470 occur in factoids or their projections. Classes describe textual roles. The 26 outstanding classifications were reviewed. Nine spatial references remain outside personal counts. One institutional attribution is probable. A textual role alone cannot establish identity. AI-assisted review covered the segments and individual fields of the notes. Check the original before quoting. Only documented identities are merged. See Documents for co-occurrence. Indirect affiliations are recorded as factoids and are excluded from the direct network. The 115 probable and 13 unresolved identifications remain separate. The network includes 12,877 direct assertions. The strict view additionally requires grade E for the edge. An allegation, instruction or reported event does not by itself prove performance. Grades and temporal dimensions retain source-specific criteria.",
                      ),
                    }),
                  ],
                })
              : (0, b.jsxs)(b.Fragment, {
                  children: [
                    (0, b.jsx)("h2", {
                      className: T0,
                      children: e("Fuentes", "Sources"),
                    }),
(0,b.jsx)("p",{children:Object.values(ii.sources).map(x=>x[+!!n]).join(" · ")}),
                    (0, b.jsx)("p", {
                      children: e(
"Hervin Fernández Aceves, Atlas prosopográfico de la servidumbre y la sujeción personal en la Cerdeña medieval, I18 (2026). Para citar, indique I18, expediente, clave del factoide, fuente y localizador. Las claves DS y CDS remiten al Diplomatario sardo. La cobertura se limita a las entradas con afirmaciones. Las fechas abiertas conservan sus referencias en cada ficha. Se preservan el tenor documental y los identificadores.",
"Hervin Fernández Aceves, Prosopographical Atlas of Servitude and Personal Dependence in Medieval Sardinia, I18 (2026). Cite I18, dossier, factoid ID, source and locator. DS and CDS refer to the Sardinian Diplomatic Collection. Only entries with assertions are covered. Open dates retain their contextual evidence in the dossier. Source wording and identifiers are retained.",
                      ),
                    }),
                  ],
                }),
        }),
      instructions: () =>
        (0, b.jsxs)("details", {
          className: "mb-4",
          children: [
            (0, b.jsx)("summary", {
              className: "font-bold text-primary",
              children: e("C\xF3mo leer esta vista", "Reading this view"),
            }),
            e(
"Busque un nombre o un término o una clave de factoide. Seleccione un expediente para abrir su ficha. En Redes, elija un actante y pulse una línea para examinar las afirmaciones.",
"Search by name, term or factoid ID and select a dossier. In Networks, choose a central actor and select an edge to inspect its assertions.",
            ),
          ],
        }),
      affiliation: () =>
        (0, b.jsx)("p", {
          children: e(
            "La participaci\xF3n com\xFAn no demuestra trato personal.",
            "Joint participation does not prove personal interaction.",
          ),
        }),
      overview: documentView||y0||Ot?null:()=>b.jsx(Panorama,{en:!!n,scope:un,source:Ve,choose:bi,dates:Di,person:M0,legacy:()=>showDocuments(true),go:tab=>document.querySelector('main [data-atlas-tab="'+tab+'"]')?.click()}),
      timeline: (c, F) =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)("h2", {
              className: T0,
              children: b.jsxs(b.Fragment,{children:[e("Cronología documental","Documentary chronology")," ",b.jsx("button",{className:Ee,onClick:()=>{te(false);W1("");showDocuments(false);window.scrollTo(0,0)},children:e("Ver procesos históricos","View historical processes")})]}),
            }),
            (0, b.jsx)("p", {
              children: e(
"Morado para actos, verde para instrumentos, registros y menciones, ocre para contextos. Solo se trazan intervalos con ambos límites. El contexto no fecha el acto. Consulte las seis temporalidades del factoide.",
"Purple marks acts, green marks instruments, registers and mentions, and ochre marks contexts. Only bounded ranges are plotted. Context does not date the act. Consult the six temporal dimensions of each factoid.",
              ),
            }),
            F,
            c,
            (0, b.jsx)("div", {
              className: "mt-5 flex flex-wrap items-center gap-3",
              children: (0, b.jsxs)("label", {
                className: "flex items-center gap-2 text-sm",
                children: [
                  (0, b.jsx)("input", {
                    type: "checkbox",
                    checked: y0 && !!Jn,
                    disabled: !Jn,
                    onChange: (N) => {
                      (te(N.target.checked), Yn(0), W1(""));
                    },
                  }),
                  e(
                    "Limitar la tabla al expediente seleccionado",
                    "Limit the table to the selected dossier",
                  ),
                ],
              }),
            }),
            (0, b.jsxs)("div", {
              className: "mt-4 flex flex-wrap items-end gap-3",
              children: [
                (0, b.jsxs)("label", {
                  className: "min-w-0 w-full sm:flex-1 text-sm",
                  children: [
                    e(
                      "Buscar entrada exacta (\xA7) o contexto",
                      "Search exact entry (\xA7) or context",
                    ),
                    (0, b.jsx)("input", {
                      className: Te + " mt-1 w-full min-w-0",
                      value: l1,
                      onChange: (N) => {
                        (C1(N.target.value), Yn(0), W1(""));
                      },
                      placeholder: "\xA7A, 1215",
                    }),
                  ],
                }),
                (0, b.jsxs)("label", {
                  className: "min-w-0 max-w-full text-sm",
                  children: [
                    e(
                      "Evidencia cronol\xF3gica del acto o registro",
                      "Chronological evidence for act or record",
                    ),
                    (0, b.jsxs)("select", {
                      className: Te + " mt-1 block max-w-full min-w-0",
                      value: z1,
                      onChange: (N) => {
                        (Gt(N.target.value), Yn(0), W1(""));
                      },
                      children: [
                        (0, b.jsx)("option", {
                          value: "",
                          children: e("Todas", "All"),
                        }),
                        M3.map(([N, L, I]) =>
                          (0, b.jsx)(
                            "option",
                            { value: N, children: n ? I : L },
                            N,
                          ),
                        ),
                      ],
                    }),
                  ],
                }),
                (0, b.jsx)("button", {
                  className: Ee,
                  onClick: () => bi(""),
                  children: e("Restablecer", "Reset"),
                }),
              ],
            }),
            (0, b.jsxs)("div", {
              style: { marginTop: 20 },
              children: [Ei.length, " ", e("entradas", "entries")],
            }),
            (0, b.jsxs)("div", {
              className: "axis",
              children: [
                (0, b.jsx)("b", { children: "\xA7" }),
                (0, b.jsxs)("div", {
                  style: { display: "flex", justifyContent: "space-between" },
                  children: [
                    (0, b.jsx)("span", { children: "1065" }),
                    (0, b.jsx)("span", { children: "1202" }),
                    (0, b.jsx)("span", { children: "1339" }),
                  ],
                }),
                (0, b.jsx)("b", { children: e("Fecha", "Date") }),
              ],
            }),
            Ei.map(([N]) => {
              let L = W8[N];
              return (0, b.jsxs)(
                "div",
                {
                  children: [
                    (0, b.jsxs)("button", {
                      className: "axis row",
                      "aria-expanded": Ot === N,
                      onClick: () => W1(Ot === N ? "" : N),
                      children: [
                        (0, b.jsx)("b", { children: N }),
                        (0, b.jsx)("span", {
                          style: {
                            background: "#ece5d8",
                            height: 6,
                            position: "relative",
                          },
                          children: (0, b.jsx)("span", {
                            style: {
                              position: "absolute",
display:L.lo==null||L.hi==null?"none":"block",left:((L.lo-1065)/275)*100+"%",
                              width: ((L.hi - L.lo + 1) / 275) * 100 + "%",
                              minWidth: 4,
                              background:
                                L.dating==="contexto"?"#937234":L.dating==="acto"?"#401339":"#246458",
                              height: 10,
                              top: -2,
                              borderRadius: 4,
                            },
                          }),
                        }),
                        (0, b.jsx)("span", { children:[(0,b.jsx)("small",{style:{display:"block"},children:ii.dateTypes[L.dating][+!!n]}),L.date||"·"] }),
                      ],
                    }),
                    Ot === N &&
                      (0, b.jsxs)("div", {
                        className: ql,
                        children: [
                          L.pages,
                          " \xB7 ",
                          L.note[n ? 1 : 0],
ii.rights.some(x=>x[1]===N)&&(0,b.jsxs)("details",{style:{margin:"12px 0"},children:[(0,b.jsx)("summary",{children:e("Derechos y prestaciones de la entrada","Rights and obligations in this entry")}),ii.rights.filter(x=>x[1]===N).map((x,j)=>(0,b.jsxs)("p",{children:[x[3]||e("Solo en la entrada","Entry level only")," · ",x[4][+!!n]," · ",x[7]||N]},j))]}),
                          " ",
                          (0, b.jsx)("button", {
                            className: Ee,
                            onClick: () => Fi(N),
                            children: e("Ver expedientes", "View dossiers"),
                          }),
                        ],
                      }),
                  ],
                },
                N,
              );
            }),
          ],
        }),
      context: () => null,
      dossier: () =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0,b.jsx)("p",{className:"text-sm",children:[e("Clase documental","Documentary class")," · ",n?ii.classes[W.classes[K1]]:W.classes[K1]]}),
            ii.case[K1]&&(0,b.jsxs)("details",{style:{padding:12,background:"#f5efdf"},children:[(0,b.jsx)("summary",{children:e("Fundamento de la clasificación","Basis for classification")}),ii.case[K1][+!!n]," · ",ii.case[K1][2]]}),
            (ii.uncertain[K1]||[]).map(([key,ref])=>(0,b.jsxs)("details",{style:{background:"#f7efde",padding:10,marginBlock:8,fontSize:"14px"},children:[(0,b.jsx)("summary",{children:e("Identificación sin resolver · perfiles separados","Unresolved identification · separate profiles")}),Y1(key)," · ",key," · ",ref]},key)),
            ii.rights.some(c=>un.has(c[1])&&Jn[4].some(f=>f[5]===c[3])) &&
              (0, b.jsxs)("details", {
                className: "my-3 text-sm",
                children: [
                  (0, b.jsx)("summary", {
                    className: "font-bold text-primary",
                    children: e(
                      "Derechos y prestaciones asociados",
                      "Associated rights and obligations",
                    ),
                  }),
                  (0, b.jsx)("p", {
                    children: e(
                      "Las personas de un mismo lote pueden compartir una disposici\xF3n. La expresi\xF3n de una parte no autoriza a suplir servicios.",
                      "Persons in a single lot may share one disposition. A share need not denote services.",
                    ),
                  }),
                  ii.rights
                    .filter(c=>un.has(c[1])&&Jn[4].some(f=>f[5]===c[3]))
                    .map(([c, F, N, L, I, n1, E1, Wn]) =>
                      (0, b.jsxs)(
                        "p",
                        {
                          children: [
                            F,
                            " \xB7 ",
                            L,
                            " \xB7 ",
                            I[n ? 1 : 0],
                            " \xB7 ",
                            (ii.rightGrade[E1]?.[+!!n]||i(E1)),
                            " \xB7 ",
                            Wn,
                          ],
                        },
                        F,
                      ),
                    ),
                ],
              }),
            (0, b.jsx)("div", {
              className: "flex flex-wrap gap-2",
              children: [
                ...E0.slice(0, 1),
                [
                  "timeline",
                  e("Temporalidades del expediente", "Dossier temporalities"),
                ],
              ].map(([c, F]) =>
                (0, b.jsx)(
                  "button",
                  {
                    className: Ee,
                    onClick: () => {
                      (z(c),
                        Si(),
                        c === "network" && m === "kin" && v("kin"),
                        c === "timeline" &&
                          (te(!0), Gt(""), C1(""), W1(""), Yn(0)));
                    },
                    children: F,
                  },
                  c,
                ),
              ),
            }),
            (0, b.jsx)("h3", {
              className: "mt-5 font-bold",
              children: e("Evidencia documental", "Documentary evidence"),
            }),
            Jn[2]
              .split(",")
              .filter(id=>un.has(id)).sort(fa)
              .map((c) =>
                (0, b.jsxs)(
                  "div",
                  {
                    className:
                      "mt-2 border-b border-outline-variant/20 pb-2 text-sm",
                    children: [
                      (0, b.jsx)("button", {
                        className: "text-left text-primary underline",
                        onClick: () => {
                          (z("timeline"),
                            G(""),
                            L1(_t.get(c)?.[2] ?? ""),
                            te(!0),
                            Gt(""),
                            C1(""),
                            W1(c),
                            Yn(0));
                        },
                        children: Pl(c),
                      }),
                      (0, b.jsxs)("p", {
                        className: "mt-1 text-xs text-on-surface-variant",
                        children: [
                          M1(c) || $e(c),
                          h0(c) &&
                            (0, b.jsx)("span", {
                              className: "mt-1 block",
                              children: h0(c),
                            }),
                        ],
                      }),
                    ],
                  },
                  c,
                ),
              ),
            Jn[4]
              .filter((c) => c[2].startsWith("i:"))
              .map((c) =>
                (0, b.jsxs)(
                  "div",
                  {
                    className: "mt-3 text-sm",
                    children: [
                      (0, b.jsxs)("h3", {
                        className: "font-bold",
                        children: [
                          E0[1][1],
                          " \xB7 \xA7",
                          c[1],
                          " \xB7 ",
                          oe(c[2]),
                          " \xB7 ",
                          zn(Z1[Number(c[5].slice(6))][3]),
                        ],
                      }),
                      Ll(c[5], K1).map((F) =>
                        (0, b.jsx)(
                          "button",
                          {
                            className: "mr-3 text-primary underline",
                            onClick: () => Rt(F),
                            children: Y1(F),
                          },
                          F,
                        ),
                      ),
                    ],
                  },
                  c[5],
                ),
              ),
            (0, b.jsxs)("h3", {
              className: "mt-5 font-bold",
              children: [
                e(
                  "Afirmaciones directas incluidas en la red",
                  "Direct assertions included in the network",
                ),
                " (",
                Kn.length,
                ")",
              ],
            }),
            Kn.length
              ? Kn.map((c) =>
                  (0, b.jsxs)(
                    "div",
                    {
                      className: "border-b py-2 text-sm",
                      children: [
                        (0, b.jsxs)("button", {
                          onClick: () => wn(c[0]),
                          className: "text-left text-primary underline",
                          children: [
                            tt(c),
                            " \xB7 ",
                            Rl(c),
                            " \xB7 \xA7",
                            c[1],
                          ],
                        }),
                        (0, b.jsx)("button", {
                          onClick: () => Rt(c[3] === K1 ? c[4] : c[3]),
                          className: "block text-left font-medium text-primary",
                          children: Y1(c[3] === K1 ? c[4] : c[3]),
                        }),
                      ],
                    },
                    c[0],
                  ),
                )
              : (0, b.jsx)("p", {
                  className: "text-sm mt-2",
                  children: e(
                    "La red directa no incluye afirmaciones para este expediente.",
                    "The direct network includes no assertions for this dossier.",
                  ),
                }),
          ],
        }),
      claim: () =>
        M
          ? (0, b.jsx)(b.Fragment, {
              children:
                pn &&
                (() => {
                  let c = Qn.find((F) => F[0] === pn);
                  return c
                    ? (0, b.jsxs)("div", {
                        className: "mt-5 border-t pt-4",
                        children: [
                          (0, b.jsx)("h3", {
                            className: "font-bold",
                            children: e("Afirmaci\xF3n", "Assertion"),
                          }),
                          (0, b.jsx)("p", {
                            className: "mt-2 text-sm",
                            children: g0(c),
                          }),
                          (0, b.jsxs)("p", {
                            className: "text-sm",
                            children: [i(c[5]), " \xB7 ", Pl(c[1])],
                          }),
                          W.X[pn]?.map((F, N) =>
                            (0, b.jsx)("p", { children: F[n ? 1 : 0] }, N),
                          ),
                          (0, b.jsxs)("details", {
                            className: "mt-2 text-xs text-on-surface-variant",
                            children: [
                              (0, b.jsx)("summary", {
                                children: e(
                                  "Identificador t\xE9cnico",
                                  "Technical identifier",
                                ),
                              }),
                              (0, b.jsx)("code", { children: c[0] }),
                            ],
                          }),
                          (0, b.jsx)("button", {
                            className: Ee + " mt-2",
                            onClick: () => wn(""),
                            children: e("Cerrar", "Close"),
                          }),
                        ],
                      })
                    : null;
                })(),
            })
          : null,
    },
  });
}

return bs;
}

let pending;
async function loadAtlas(){
 const files=["actors-00.json", "catalogue.json", "entries-00.json", "facts-00.json", "facts-01.json", "facts-02.json", "facts-03.json", "facts-04.json", "facts-05.json", "facts-06.json", "facts-07.json", "facts-08.json", "facts-09.json", "facts-10.json", "facts-11.json", "facts-12.json", "facts-13.json", "facts-14.json", "facts-15.json", "loc18-00.json", "loc18-01.json", "loc18-02.json", "loc18-03.json", "readings-00.json", "readings-01.json", "readings-02.json", "readings-03.json", "readings-04.json", "readings-05.json", "readings-06.json", "rights-00.json", "terms-00.json", "values-00.json"];
 const parts=await Promise.all(files.map(async file=>{
  const response=await fetch('/recursos/servidumbre-i18/'+file);
  if(!response.ok)throw new Error(file+' '+response.status);
  return response.json();
 }));
 const data={};
 for(const part of parts)for(const [key,value] of Object.entries(part)){
  if(!(key in data))data[key]=value;
  else if(Array.isArray(value))data[key]=data[key].concat(value);
  else Object.assign(data[key],value);
 }
 return {Atlas:prepareAtlas(data)};
}
export default function ServidumbreAtlasPage(){
 const {locale}=useTranslations();
 const en=locale==='en';
 const [result,setResult]=React.useState(null);
 React.useEffect(()=>{
 let active=true;
 (pending??=loadAtlas()).then(r=>{if(active)setResult(r)},err=>{pending=null;console.error(err);if(active)setResult({error:true})});
 return ()=>{active=false};
 },[]);
 if(!result?.Atlas)return <main className="mx-auto max-w-7xl px-4 py-12" role="status"><h1 className="font-headline text-3xl">{en?'Prosopographical Atlas of Servitude and Personal Dependence in Medieval Sardinia':'Atlas prosopográfico de la servidumbre y la sujeción personal en la Cerdeña medieval'}</h1><p>{result?.error?(en?'Unable to load the atlas. Please reload the page.':'No se pudo cargar el atlas. Vuelva a cargar la página.'):(en?'Loading prosopography…':'Cargando prosopografía…')}</p></main>;
 const Atlas=result.Atlas;
 return <div id="servos-i18"><style>{`#servos-i18 .axis{display:grid;width:100%;grid-template-columns:minmax(7em,auto) 1fr 105px;align-items:center;gap:8px;font-size:14px;padding:8px 0;text-align:left}#servos-i18 .row{border-top:1px solid #eee}#servos-i18 .row:hover,#servos-i18 .row[aria-expanded=true]{background:#faf3e4}#servos-i18 p{line-height:1.55}#servos-i18 main,#servos-i18 main *{min-width:0;overflow-wrap:anywhere}#servos-i18 main select,#servos-i18 main input{max-width:100%}#servos-i18 .axis{grid-template-columns:116px 1fr 96px}#servos-i18 .axis>span:nth-child(2){background:linear-gradient(to right,#ece5d8 67%,#b99858 67%,#b99858 67.5%,#ece5d8 67.5%)!important} @media(max-width:560px){#servos-i18 .axis{grid-template-columns:83px 1fr 68px;font-size:12px}} `}</style><Atlas en={en}/></div>;
}
