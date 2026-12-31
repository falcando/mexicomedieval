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
 `}),(0,s.jsx)(J8,{href:"/papers#research-resources",className:"text-sm text-primary underline",children:A("Papers y recursos","Papers and resources")}),e.header(),pn?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("p",{className:"mt-5 text-sm font-semibold",children:A("Conjunto del atlas \xB7 cifras sin filtros","Entire atlas \xB7 unfiltered totals")}),(0,s.jsx)("div",{className:"my-6 grid grid-cols-2 gap-3 md:grid-cols-4",children:[[Lt.length,A("Expedientes y referencias","Dossiers and references")],[Ht.length,A("Entradas con factoides","Entries with factoids")],[si,A("Afirmaciones directas en red","Direct assertions in networks")],[pa,A("Componentes de la red directa","Direct network components")]].map(([a,E])=>(0,s.jsxs)("div",{className:S1,children:[(0,s.jsx)("strong",{className:"font-headline text-3xl text-primary",children:Number(a).toLocaleString(l1?"en-GB":"es-MX")}),(0,s.jsx)("p",{className:"text-sm",children:E})]},String(E)))}),e.summary(),(0,s.jsxs)("details",{className:"mb-4 text-sm",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-semibold text-primary",children:A("C\xF3mo se cuentan los v\xEDnculos \xB7 I18","How ties are counted \xB7 I18")}),(0,s.jsx)("p",{className:"my-2",children:A("La vista integral muestra seis medidas por separado. Una entrada puede contener varias afirmaciones. Las versiones paralelas pueden documentar un mismo v\xEDnculo. La multiplexidad cuenta categor\xEDas diferentes por pareja. Las subcategor\xEDas de parentesco no suman otra categor\xEDa.","The integrated view shows six separate measures. An entry may contain several assertions. Parallel accounts may document the same tie. Multiplexity counts distinct categories per pair. Kinship subcategories do not add another category.")}),(0,s.jsx)("p",{children:A("La red amplia incluye interpretaciones calificadas. La red estricta se limita a afirmaciones expresas y excluye alegaciones, negaciones, condiciones futuras, cancelaciones y revocaciones. La inclusi\xF3n de un testimonio no certifica su eficacia hist\xF3rica.","The broader graph includes qualified interpretations. The strict graph uses explicit assertions and excludes claims, denials, future conditions, cancellations and revocations. Including a statement does not establish its historical effect.")})]}),(0,s.jsx)("nav",{style:{scrollMarginTop:115},className:"mb-5 flex flex-wrap gap-2","aria-label":A("Herramientas","Tools"),children:xs.map(([a,E])=>(0,s.jsx)("button",{"data-atlas-tab":a,type:"button",onClick:()=>{X1(a==="network"?kl:a),a!=="method"&&a!=="sources"&&Z1(""),a==="timeline"&&(jl(!1),C0(""),f0(""),Gl(""),ci(0))},"aria-pressed":a==="network"?V&&!C:a==="documents"?$==="documents"||C:$===a,className:u1+((a==="network"?V&&!C:a==="documents"?$==="documents"||C:$===a)?" !bg-primary !text-on-primary":""),children:E},a))}),$==="method"||$==="sources"?e.editorial(Y3,Q3):(0,s.jsxs)(s.Fragment,{children:[e.instructions(),(0,s.jsxs)("div",{className:"mb-5 flex flex-wrap items-center gap-3",children:[(0,s.jsxs)("label",{className:"min-w-0 max-w-full text-sm font-medium",children:[A("Fuente","Source")," ",(0,s.jsxs)("select",{className:L1+" w-full sm:w-80",value:Ol,onChange:a=>zn(a.target.value),children:[(0,s.jsx)("option",{value:"",children:A("Todas las fuentes","All sources")}),Ll.map(a=>(0,s.jsxs)("option",{value:a[0],children:[a[l1?2:1]," \xB7 ",a[3]]},a[0]))]})]}),(0,s.jsxs)("span",{className:"text-xs text-on-surface-variant",children:[le.size," ",A("entradas en el \xE1mbito seleccionado","entries in the selected scope")]}),Ut&&(0,s.jsxs)("button",{type:"button",className:u1,"data-unit-scope":"",onClick:()=>zn(""),children:[pe(Qn.find(a=>a.id===Ut),l1)," \xB7 ",A("Quitar filtro documental","Clear documentary filter")]})]}),(0,s.jsxs)("div",{className:"grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]",children:[(0,s.jsxs)("section",{className:S1,children:[V&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:C?on[3][1]:A("Redes","Networks")}),C&&(0,s.jsx)("button",{className:u1+" mt-3",onClick:()=>X1("documents"),children:A("Volver a documentos","Back to documents")}),(0,s.jsxs)("div",{"data-atlas-controls":"",className:"my-4 grid gap-3 sm:grid-cols-2",children:[!C&&L("mode",A("Tipo de relaci\xF3n","Relationship type"),Z?"network":$,a=>{X1(a),Yn(""),he(1)},on.slice(0,1),""),!d&&!C&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"min-w-0 text-sm",children:[A("Medici\xF3n y ponderaci\xF3n de los v\xEDnculos","Measurement and weighting of ties"),(0,s.jsxs)("select",{"data-net":"directWeight","aria-describedby":"weight-explanation",className:L1+" mt-1 w-full min-w-0",value:j,onChange:a=>V0(a.target.value),children:[(0,s.jsx)("option",{value:d0,children:Ca[l1?1:0]}),oi.map(([a,E,x])=>(0,s.jsx)("optgroup",{label:l1?E:a,children:x.map(B=>(0,s.jsx)("option",{value:B,children:S.unit(B)},B))},a))]})]}),L("grade",A("Fundamento de la afirmaci\xF3n","Evidential basis"),_,mi,S.grades),L("effect",A("Eficacia jur\xEDdica documentada","Documented legal effect"),q,_t,S.effects)]}),(Z||$==="network")&&L("category",A("Categor\xEDa de relaci\xF3n directa","Direct relationship category"),Z?"kin":Mn,a=>{ge(a),Z&&a!=="kin"&&X1("network")},oe),$==="network"&&Wl.length>0&&L("subcategory",A("Subcategor\xEDa de la relaci\xF3n","Relationship subcategory"),w0,a=>ge(a?Mn+":"+a:Mn),Wl),(Z||$==="network"&&Mn==="kin")&&L("kinView",A("Vista de parentesco","Kinship view"),$,a=>{ge("kin"),X1(a),he(1)},[["network",A("Red de parentesco","Kinship network")],["genealogy",A("Genealog\xEDa por generaciones","Genealogy by generation")]],""),d&&L("type",A("Tipo de afiliaci\xF3n","Affiliation type"),g,Hl,di,A("Todos","All")),Z&&L("branch",A("Rama geneal\xF3gica","Genealogical branch"),Nn,Ul,[["up",A("Ascendientes","Ancestors")],["down",A("Descendientes","Descendants")],["side",A("Colaterales expl\xEDcitos","Explicit collateral kin")]]),C&&L("frequency",A("Entradas compartidas como m\xEDnimo","Minimum shared entries"),String(M),a=>Ai(+a),[1,2,3,4,5].map(a=>[String(a),String(a)]),""),d&&yi(z,un),sn&&L("weight",A("C\xF3mo contar los v\xEDnculos","How to count ties"),W1,va,[["history",A("Acontecimientos \xB7 coincidencias altas y probables","Events \xB7 high-confidence and probable matches")],["strict",A("Acontecimientos \xB7 solo coincidencias de alta confianza","Events \xB7 high-confidence matches only")],["document",A("Episodios documentales \xB7 cada registro por separado","Documentary episodes \xB7 count each record separately")]],""),(d||C)&&L("view",A("Visualizaci\xF3n","View"),te?"pairs":"two",a=>d?Ci(a==="two"):fi(a==="pairs"),d?[["pairs",A("Red no dirigida entre actantes","Undirected actor network")],["two",A("Vista bipartita \xB7 actantes y episodios","Bipartite view \xB7 actors and episodes")]]:[["two",A("Actantes y entradas","Actors and entries")],["pairs",A("Proyecci\xF3n entre actantes","Actor projection")]],""),(0,s.jsxs)("label",{className:"text-sm min-w-0",children:[A("Buscar actante","Find an actor"),(0,s.jsx)("input",{"data-net":"find",className:L1+" mt-1 w-full",value:A0,onChange:a=>Yn(a.target.value)})]}),L("actor",A("Actante central","Focal actor")+" ("+k0.length+")",C1,N,(C1&&!k0.includes(C1)?[C1,...k0]:k0).map(a=>[a,z1(a)+(z1(a).endsWith("\xA7"+v.get(a)?.[2])?"":" \xB7 \xA7"+v.get(a)?.[2])]),A("Seleccionar expediente","Select dossier")),L("entry",A("Entrada","Entry"),zl,Vi,Ht.filter(a=>K1.has(a[0])).map(a=>[a[0],Ie(a[0])])),L("depth",Z?A("Pasos de parentesco","Kinship steps"):A("Grados de separaci\xF3n","Degrees of separation"),String(y0),a=>ha(+a),[1,2,3,4,5].map(a=>[String(a),String(a)]),""),L("register",pi,Y1,p0,vi,A("Todos","All")),L("time",A("Evidencia cronol\xF3gica del acto o registro","Chronological evidence for act or record"),_l,a=>{hi(a),Vi("")},gi.map(a=>[a[0],a[l1?2:1]])),!C&&!d&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("label",{className:"text-sm self-end flex items-center gap-2 py-2 min-h-11",children:[(0,s.jsx)("input",{type:"checkbox","data-net":"strict",checked:wn,onChange:a=>{Z1(""),Jn(a.target.checked)}})," ",A("Solo red estricta","Strict network only")]}),(0,s.jsxs)("div",{className:"sm:col-span-2 text-sm leading-6 border-l-2 border-primary pl-3","data-weight-help":"",children:[wn&&(0,s.jsx)("p",{children:A("La red estricta conserva las formulaciones expresas y excluye alegaciones, negaciones, previsiones, cancelaciones, anulaciones y revocaciones. Una petici\xF3n sigue siendo una petici\xF3n.","The strict network retains explicit assertions and excludes allegations, denials, contingencies, cancellations, annulments and revocations. A request remains a request.")}),(0,s.jsx)("p",{id:"weight-explanation","aria-live":"polite","aria-atomic":"true",children:I1?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("strong",{children:Ca[l1?1:0]})," \xB7 ",A("Explore todos los v\xEDnculos admisibles de la selecci\xF3n. Las l\xEDneas tienen grosor uniforme; consulte por separado las seis medidas o seleccione una para ponderar el grafo.","Explore all eligible ties in the selection. Lines have uniform width; inspect the six measures separately or choose one to weight the graph.")]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("span",{className:"block text-xs font-semibold text-primary",children:[oi.find(a=>a[2].includes(j))?.[l1?1:0]," \xB7 ",S.unit(j)]}),(0,s.jsx)("strong",{children:m0[j][1][l1?1:0]})," ",m0[j][2][l1?1:0]," ",A("El grosor de la l\xEDnea no mide la intensidad social.","Line width does not measure social intensity.")]})}),(0,s.jsxs)("details",{children:[(0,s.jsx)("summary",{className:"cursor-pointer text-primary underline",children:Ti[0]}),(0,s.jsx)("p",{children:Ti[1]}),(0,s.jsx)("button",{type:"button","data-example":"pair",className:u1,onClick:()=>{Kn(),v0(),zn(""),Ve(Ti[2]),X1("network")},children:A("Ver ejemplo sin filtros","View unfiltered example")})]})]})]})]}),(0,s.jsx)("button",{className:u1,onClick:()=>{Kn(),zn(""),Jn(!1)},children:A("Quitar filtros","Clear filters")}),(0,s.jsx)("p",{className:"my-3 text-sm",children:C?A("Coincidir en una entrada no demuestra contacto ni copresencia. Cada par cuenta una vez por entrada.","Sharing an entry does not establish contact or co-presence. Each pair counts once per entry."):d&&te?W1==="document"?A("Cada episodio documental cuenta una vez por pareja, aunque el acto se repita en otra entrada.","Each documentary episode counts once per pair, even if another entry repeats the act."):A("El grosor cuenta acontecimientos compartidos. Las versiones paralelas del mismo acto cuentan una vez seg\xFAn el criterio elegido. Seleccione una l\xEDnea para comparar las fuentes. La afiliaci\xF3n por s\xED sola no demuestra copresencia f\xEDsica.","Line width counts shared events. Parallel accounts of the same act count once under the selected criterion. Select a line to compare sources. Affiliation alone does not establish physical co-presence."):d?A("Cada l\xEDnea conecta a un actante con un episodio. Al proyectar la red se conservan solo las parejas respaldadas por sus papeles. La copresencia se eval\xFAa por separado.","Each line connects an actor to an episode. The projection retains only pairs supported by their roles. Co-presence is assessed separately."):Z?A("Esta vista ordena por generaci\xF3n las filiaciones, los v\xEDnculos entre abuelos y nietos, entre hermanos y entre t\xEDos y sobrinos que se pueden situar. Para consultar la afinidad o los grados inciertos, vuelva a la red de parentesco.","This view arranges identifiable parent\u2013child, grandparent\u2013grandchild, sibling and aunt or uncle relationships by generation. Return to the kinship network for affinity or uncertain degrees of kinship."):A("Seleccione un v\xEDnculo para consultar su direcci\xF3n, formulaci\xF3n y fuente.","Select a tie to see its direction, wording and source.")}),!d&&!C&&(0,s.jsxs)("div",{className:"mb-3 rounded border border-outline-variant/40 p-3 text-sm","data-net":"direct-count","aria-live":"polite",children:[(0,s.jsx)("strong",{children:I1?A("Medidas del \xE1mbito filtrado","Measures of the filtered scope"):S.unit(j)+" \xB7 "+E1(M0.filter(Wn))}),(0,s.jsx)("p",{children:A("Total de unidades distintas del \xE1mbito filtrado antes de centrar la red. Pulse una l\xEDnea para ver sus testimonios.","Distinct units in the filtered scope before centring the network. Select a line to inspect its evidence.")}),I1&&Ds(O0,A("Medidas del \xE1mbito filtrado","Measures of the filtered scope")),j==="family"&&(0,s.jsx)("p",{children:A("Las entradas sin paralelo conocido cuentan provisionalmente por separado. La independencia no est\xE1 demostrada.","Entries without a known parallel count separately on a provisional basis. Independence is not established.")}),j==="event"&&(0,s.jsx)("p",{children:A("Se muestran solo los v\xEDnculos con episodio identificado. La genealog\xEDa puede quedar vac\xEDa.","Only ties with an identified episode are shown. The genealogy may be empty.")})]}),C1&&(0,s.jsx)("h3",{className:"text-lg font-bold text-primary",children:z1(C1)}),$1.size?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"my-3 flex flex-wrap items-center gap-2 text-sm",children:[(0,s.jsxs)("span",{"data-net":"summary",children:[$1.size," / ",ie.size," ",A("expedientes visibles","visible dossiers"),sn&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",Q1.size," ",A("v\xEDnculos no dirigidos","undirected ties"),W1!=="document"&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",Gi," ",Gi===1?A("acontecimiento","event"):A("acontecimientos","events")]})," \xB7 ",G0.length," ",G0.length===1?A("episodio registrado","recorded episode"):A("episodios registrados","recorded episodes")]}),!sn&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",!d&&!C&&j==="unique"&&(0,s.jsxs)(s.Fragment,{children:[E1(xe)," ",A("v\xEDnculos ponderados","weighted ties")," \xB7 "]}),xe.length," ",C?A("registros de pareja por entrada","pair\u2013entry records"):d?A("pares por episodio","pair\u2013episode records"):A("afirmaciones","assertions")]})]}),(0,s.jsx)("button",{className:u1,"aria-label":A("Alejar","Zoom out"),onClick:()=>he(a=>Math.max(.001,a/1.25)),children:"\u2212"}),(0,s.jsx)("button",{className:u1,"aria-label":A("Acercar","Zoom in"),onClick:()=>he(a=>Math.min(5,a*1.25)),children:"+"}),(0,s.jsx)("button",{className:u1,onClick:a=>{let E=a.currentTarget.closest("section")?.querySelector("[data-net=graph]")?.parentElement;E&&he(Math.min(1,540/Be*Math.max(1,cn/E.clientWidth)))},children:A("Ajustar","Fit")}),(0,s.jsx)("button",{className:u1,onClick:()=>he(1),children:A("Escala inicial","Reset zoom")})]}),ie.size>$1.size&&(0,s.jsx)("p",{children:A("El gr\xE1fico y su tabla se limitan a 90 expedientes. Los recuentos de Estad\xEDsticas abarcan el grupo o la unidad elegidos.","The graph and its table show up to 90 dossiers. Statistics covers the selected group or unit.")}),(0,s.jsx)("div",{className:"max-h-[550px] overflow-auto border border-outline-variant/40",ref:a=>{if(a&&a.dataset.ready!=="1"){if(a.dataset.ready="1",!$1.has(C1))return;let E=c(C1),x=(a.querySelector("svg")?.getBoundingClientRect().width||cn*nt)/cn;a.scrollTop=E.y*x-a.clientHeight/2,a.scrollLeft=E.x*x-a.clientWidth/2}},children:(0,s.jsxs)("svg",{"data-net":"graph",preserveAspectRatio:"xMidYMid meet","aria-label":on.find(a=>a[0]===$)?.[1],width:cn*nt,height:Be*nt,style:{width:nt*100+"%",maxWidth:cn*nt+"px",height:"auto"},viewBox:"0 0 "+cn+" "+Be,children:[[...Q1].map(([a,{a:E,b:x,items:B}])=>{let w=c(E),O=c(x),X=E1(B),p1="M"+w.x+","+w.y+(sn?" L"+O.x+","+O.y:w.y===O.y&&Z?" q"+(O.x-w.x)/2+",-88 "+(O.x-w.x)+",0":w.x===O.x&&!Z?" q-185,"+(O.y-w.y)/2+" 0,"+(O.y-w.y):" L"+O.x+","+O.y),k1=new Set(B.flatMap(({edge:Se})=>Se?h0(Se):[])),In=k1.size===1,ws=(In?[...k1][0]:"")===x?.66:.34;return(0,s.jsxs)("g",{"data-weight":I1?void 0:X,"data-pair":a,role:"button",tabIndex:0,"aria-label":F(E)+" / "+F(x)+(I1?"":" \xB7 "+X),onKeyDown:Se=>{(Se.key==="Enter"||Se.key===" ")&&(Se.preventDefault(),Z1(a))},className:"cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-primary",onClick:()=>Z1(a),children:[(0,s.jsx)("title",{children:F(E)+" / "+F(x)+(I1?"":" \xB7 "+X)}),(0,s.jsx)("path",{d:p1,stroke:"transparent",vectorEffect:"non-scaling-stroke",strokeWidth:18,fill:"none"}),(0,s.jsx)("path",{d:p1,stroke:M1===a?"#bd4a1a":C?"#69768c":d?"#337970":"#65365c",strokeWidth:I1?1.5:I(X),opacity:M1===a?1:sn?Q1.has(M1)?.24:$1.size>16?.35:.66:.62,strokeDasharray:C||B.some(Se=>Se.edge&&B1.sub[Se.edge[0]]==="spouse")?"5 4":void 0,fill:"none"}),In&&(Z||w.x!==O.x)&&(0,s.jsx)("circle",{cx:w.x+(O.x-w.x)*ws,cy:w.y+(O.y-w.y)*ws,r:"4",fill:"#65365c"})]},a)}),[...$1,...ue?G0:[]].map(a=>{let{x:E,y:x}=c(a),B=$1.has(a),w=F(a),O=()=>B?N(a):Z1(a);return(0,s.jsxs)("g",{"data-node":B?"actor":"hub",transform:"translate("+E+" "+x+")",role:"button","aria-label":w,tabIndex:0,className:"cursor-pointer",onClick:O,onKeyDown:X=>{(X.key==="Enter"||X.key===" ")&&(X.preventDefault(),O())},children:[(0,s.jsx)("title",{children:w}),sn?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("circle",{r:a===C1?10:7,fill:a===C1?"#390f36":"#23695f",stroke:"white",strokeWidth:"2"}),(0,s.jsxs)("g",{transform:"translate("+(E<cn/2?-15:15)+" 0)",textAnchor:E<cn/2?"end":"start",fill:"#390f36",children:[(0,s.jsx)("text",{y:"-2",fontSize:"13",fontWeight:a===C1?700:500,children:w.length>19?w.slice(0,18)+"\u2026":w}),(0,s.jsxs)("text",{y:"13",fontSize:"11",children:["\xA7",v.get(a)?.[2].split(",")[0]]})]})]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("rect",{x:"-82",y:"-18",width:"164",height:"36",rx:B?18:3,fill:a===C1?"#390f36":B?"#fff":C?"#e3ebf6":"#d8ede7",stroke:"#65495e"}),(0,s.jsx)("text",{textAnchor:"middle",y:B?-2:4,fontSize:"12",fill:a===C1?"white":"#31122e",children:w.length>23?w.slice(0,21)+"\u2026":w}),B&&(0,s.jsxs)("text",{textAnchor:"middle",y:"11",fontSize:"10",fill:a===C1?"white":"#65495e",children:["\xA7",v.get(a)?.[2].split(",")[0]]})]})]},a)})]})},[$,$e,te,y0,cn,Be,nt].join(":")),!ue&&(0,s.jsx)("div",{className:"my-3 flex flex-wrap items-center gap-3 text-xs","data-net":"legend",children:I1?(0,s.jsxs)("span",{className:"inline-flex items-center gap-2",children:[(0,s.jsx)("svg",{width:"33",height:"12","aria-hidden":"true",children:(0,s.jsx)("path",{d:"M0 6H33",stroke:"#65365c",strokeWidth:"1.5"})}),A("Grosor uniforme \xB7 sin ponderaci\xF3n cuantitativa","Uniform line width \xB7 no quantitative weighting")]}):(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("span",{children:[A("Grosor seg\xFAn el n\xFAmero de ","Line width by number of "),n1]}),[1,2,3,5].map(a=>(0,s.jsxs)("span",{className:"inline-flex items-center gap-1",children:[(0,s.jsx)("svg",{width:"33",height:"12","aria-hidden":"true",children:(0,s.jsx)("path",{d:"M0 6H33",stroke:C?"#69768c":d?"#337970":"#65365c",strokeWidth:I(a),strokeDasharray:C?"5 4":void 0})}),a]},a))]})}),!d&&!C&&(0,s.jsx)("p",{className:"mt-2 text-xs",children:A("El punto, cuando aparece, se\xF1ala al descendiente. El trazo discontinuo se\xF1ala una referencia conyugal. Consulte su fundamento y su eficacia antes de interpretar el v\xEDnculo.","A dot, where shown, marks the descendant. A dashed line indicates a conjugal reference. Check the evidence and legal effect before interpreting the tie.")}),(0,s.jsx)("p",{className:"mt-2 text-xs",children:A("Pulse un nombre para centrar la red. Pulse una l\xEDnea para ver la evidencia.","Select a name to centre the network or a line to inspect the evidence.")}),M1&&(0,s.jsxs)("div",{className:"my-3 max-h-96 overflow-auto bg-primary/5 p-3 text-sm","aria-live":"polite",children:[!ue&&Q1.has(M1)&&(0,s.jsxs)("p",{className:"font-bold",children:[I1?A("V\xEDnculo seleccionado","Selected tie"):A("Peso","Weight")+" \xB7 "+E1(Q1.get(M1).items),sn&&(0,s.jsxs)(s.Fragment,{children:[" \xB7 ",A("Episodios documentales","Documentary episodes")," \xB7 ",new Set(Q1.get(M1).items.map(a=>a.hub)).size]})]}),no&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("p",{children:[F(Q1.get(M1).a)," / ",F(Q1.get(M1).b)]}),Ds(no,A("Medidas del v\xEDnculo seleccionado","Measures of the selected tie")),(0,s.jsx)("p",{className:"mb-2 text-xs",children:A("Medidas de las afirmaciones admisibles de la pareja bajo los filtros vigentes, independientemente de la ponderaci\xF3n elegida.","Measures of eligible statements for the pair under the current filters, regardless of the selected weighting.")})]}),!d&&!C&&!Q1.has(M1)&&(0,s.jsx)("p",{children:A("El v\xEDnculo seleccionado no est\xE1 visible con la medida o \xE1mbito actual. Puede volver a la vista integral.","The selected tie is not visible with the current measure or scope. Return to the integrated view.")}),q3.map((a,E)=>(0,s.jsxs)("p",{className:"mb-2",children:[ga(a)," \xB7 ",Ie(a.e)," \xB7 ",Ei(a.e)," ",Ta(a.e)]},E))]}),(0,s.jsxs)("details",{className:"my-4 text-sm",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:C?A("Tabla de coincidencias","Co-occurrence table"):A("Tabla de v\xEDnculos visibles","Visible ties table")}),xe.map((a,E)=>(0,s.jsxs)("button",{className:"block border-b py-2 text-left text-primary",onClick:()=>Z1(ue?a.hub:y(a.a,a.b)),children:[ga(a)," \xB7 ",Ie(a.e)]},E))]})]}):(0,s.jsx)("p",{role:"status",className:"my-4",children:$e?A("Este actante no tiene v\xEDnculos con la selecci\xF3n actual. Su expediente sigue seleccionado.","This actor has no links in the current selection. The dossier remains selected."):A("Elija un actante para explorar su red.","Select an actor to explore their network.")})]}),$==="occurrence"&&(0,s.jsxs)("details",{className:"mt-5 border-t pt-4",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:A("Consultar referentes por entrada","Browse references by entry")}),(0,s.jsx)("h2",{className:ve,children:A("Referentes de la entrada","Referents in the entry")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("El m\xEDnimo de entradas compartidas se aplica a las parejas del gr\xE1fico. Aqu\xED se conservan todos los referentes de la entrada elegida.","The minimum number of shared entries applies to pairs in the graph. This list retains all referents in the selected entry.")}),(0,s.jsx)("p",{className:"my-4 text-sm",children:A("Estos referentes figuran en una misma entrada, incluso cuando pertenecen a generaciones o actuaciones distintas. Esta lista se consulta aparte y no genera v\xEDnculos en la red.","These references occur in one entry and may belong to different generations or events. This list is separate and creates no network ties.")}),(0,s.jsxs)("label",{children:[A("Entrada con varios referentes","Entry with multiple referents"),(0,s.jsx)("select",{className:L1+" mt-1 w-full",disabled:!Fi,value:Fi,onChange:a=>bi(a.target.value),children:Ea.map(([a])=>(0,s.jsx)("option",{value:a,children:Ie(a)},a))})]}),(0,s.jsxs)("p",{className:"my-4 text-sm",children:[Rt.length," ",A("referentes en la selecci\xF3n","referents in the selection")]}),(0,s.jsx)("div",{className:"flex flex-wrap gap-2",children:Rt.map(a=>(0,s.jsx)("button",{className:u1,onClick:()=>et(a),children:z1(a)},a))})]}),$==="affiliation"&&(0,s.jsxs)("section",{className:"mt-5 border-t pt-4",children:[e.affiliation(),(0,s.jsxs)("details",{className:"my-4",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:A("Consultar grupos por episodio","Browse groups by episode")}),(0,s.jsxs)("div",{className:"my-4",children:[(0,s.jsxs)("p",{className:"sm:col-span-2 text-sm font-bold","aria-live":"polite",children:[tt(Rl)," ",A("registros de pareja por episodio en","pair\u2013episode records across")," ",g0.length," ",A("entradas","entries")]}),(0,s.jsxs)("label",{children:[A("Entrada","Entry"),(0,s.jsx)("select",{className:L1+" mt-1 w-full",value:Te||"",disabled:!Te,onChange:a=>Ee(a.target.value),children:g0.map(a=>(0,s.jsx)("option",{value:a,children:Ie(a)},a))})]})]}),!Te&&(0,s.jsx)("p",{children:A("Sin grupos para esta selecci\xF3n.","No groups match this selection.")}),Rl.filter(([a])=>a===Te).map((a,E)=>{let[x,B,w,O,X,p1]=a;return(0,s.jsxs)("article",{className:"border-t py-4",children:[(0,s.jsxs)("h3",{className:"font-bold",children:["\xA7",x," \xB7 ",A("Episodio","Episode")," ",p1," \xB7 ",T0(B)]}),(0,s.jsx)("p",{children:ql(D.groupRefs[p.indexOf(a)]).slice(3)}),(0,s.jsxs)("p",{className:"my-2 text-sm",children:[Di(O)," \xB7 ",X.length," ",X.length===1?A("par","pair"):A("pares","pairs")]}),(0,s.jsx)("div",{className:"flex flex-wrap gap-2",children:X.length===w.length*(w.length-1)/2?w.map(k1=>(0,s.jsx)("button",{type:"button",className:u1,onClick:()=>et(k1),children:z1(k1)},k1)):X.map(([k1,In])=>(0,s.jsxs)("div",{className:"flex items-center gap-2 text-sm",children:[(0,s.jsx)("button",{className:u1,onClick:()=>et(w[k1]),children:z1(w[k1])}),"\xB7",(0,s.jsx)("button",{className:u1,onClick:()=>et(w[In]),children:z1(w[In])})]},k1+"."+In))})]},x+"."+E)})]})]}),$==="people"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:A("Buscar personas y expedientes","Search people and dossiers")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("Los filtros seleccionan expedientes. Las columnas de la tabla resumen la ficha completa. El n\xFAmero de registros incluye atributos, papeles y relaciones. Una menci\xF3n puede tener expediente aunque no se le haya atribuido ning\xFAn factoide.","Filters select dossiers. The table columns summarise the full dossier. Record totals include attributes, roles and relationships. A mention may have a dossier even if no factoid has been assigned to it.")}),(0,s.jsx)("p",{className:"mt-3 text-sm",children:A("Busque nombres y términos de la fuente. Una misma grafía puede corresponder a personas distintas. Para acotar los resultados, seleccione la fuente o la entrada.","Search names and source terms. Several people may share a spelling. Narrow the results by source or entry.")}),(0,s.jsxs)("div",{className:"mt-4 grid gap-2 sm:grid-cols-2",children:[(0,s.jsxs)("label",{className:"text-sm",children:[A("Nombre o referencia","Name or reference"),(0,s.jsx)("input",{className:L1+" mt-1 w-full min-w-0",value:Fa,onChange:a=>{Pl(a.target.value),an(0)},placeholder:E0})]}),(0,s.jsxs)("label",{className:"text-sm",children:[A("Clase de factoide","Factoid class"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:rn,onChange:a=>{ba(a.target.value),Fe(""),qt(""),Zl(""),Xl(""),F0(""),b0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),xi.map(a=>(0,s.jsx)("option",{value:a,children:D0(a)},a))]})]}),(0,s.jsxs)("label",{className:"text-sm",children:[A("Entrada","Entry"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:x0,onChange:a=>{B0(a.target.value),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todas las entradas","All entries")}),Ht.filter(a=>le.has(a[0])).map(a=>(0,s.jsxs)("option",{value:a[0],children:[a[0]," \xB7 ",a[1]]},a[0]))]})]}),rn==="R"&&(0,s.jsxs)("label",{className:"text-sm",children:[A("Tipo de relaci\xF3n","Relationship type"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full",value:lt,onChange:a=>{qt(a.target.value),Fe(""),Zl(""),Xl(""),b0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),(0,s.jsx)("option",{value:"direct",children:on[0][1]})]})]}),rn==="R"&&lt==="direct"&&(0,s.jsxs)("label",{className:"text-sm",children:[A("Categor\xEDa de relaci\xF3n directa","Direct relationship category"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full",value:be,onChange:a=>{Xl(a.target.value),b0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todas las categor\xEDas","All categories")}),oe.map(([a,E])=>(0,s.jsx)("option",{value:a,children:E},a))]})]}),(rn==="A"||rn==="R"&&lt==="indirect")&&(0,s.jsxs)("label",{className:"text-sm",children:[rn==="A"?A("Atributo","Attribute"):A("Tipo de afiliaci\xF3n","Affiliation type"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:S0,onChange:a=>{b0(a.target.value),F0(""),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),(rn==="R"?di.map(([a])=>"i:"+a):Da(rn)).filter(a=>!be||t.some(E=>E[2]===a&&B1.rows[E[0]]?.[4]===be)||pn.M[a]===be).map(a=>(0,s.jsx)("option",{value:a,children:Bi(a)},a))]})]}),rn==="R"&&lt==="indirect"&&yi(xa,a=>{Zl(a),an(0)}),rn==="A"&&S0&&!S0.startsWith("a:")&&Yl.some(Boolean)&&(0,s.jsxs)("label",{className:"text-sm",children:[A("T\xE9rmino o valor","Term or value"),(0,s.jsxs)("select",{className:L1+" mt-1 w-full min-w-0",value:Ba,onChange:a=>{F0(a.target.value),an(0)},children:[(0,s.jsx)("option",{value:"",children:A("Todos","All")}),Yl.map(a=>(0,s.jsx)("option",{value:a,children:pn.T[a]?.[l1?1:0]||a},a))]})]})]}),(0,s.jsxs)("div",{className:"my-3 grid gap-3 sm:grid-cols-2",children:[L("referent",A("Clase de referente","Referent type"),Sa,a=>{wa(a),an(0)},Na),lt!=="indirect"&&L("modality",A("Modalidad","Modality"),za,a=>{Fe(a),an(0)},Ql)]}),(0,s.jsxs)("div",{className:"my-4 flex flex-wrap items-center justify-between gap-2",children:[(0,s.jsxs)("span",{className:"text-sm",children:[De.length," ",De.length===1?A("resultado","result"):A("resultados","results")]}),(0,s.jsx)("button",{className:u1,onClick:()=>{v0(),zn("")},children:A("Restablecer","Reset")})]}),!De.length&&(0,s.jsx)("p",{role:"status",className:"py-3",children:A("Sin coincidencias. Cambie los filtros o restablezca la b\xFAsqueda.","No matches. Change the filters or reset your search.")}),(0,s.jsx)("div",{className:"overflow-x-auto",children:(0,s.jsxs)("table",{className:"w-full text-left text-sm",children:[(0,s.jsx)("thead",{className:"border-b",children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{className:"p-2",children:A("Nombre o referencia","Name or reference")}),(0,s.jsx)("th",{className:"p-2",children:A("Entradas de la ficha","Dossier entries")}),(0,s.jsx)("th",{className:"p-2",children:A("Registros de la ficha","Dossier records")})]})}),(0,s.jsx)("tbody",{children:Si.map(a=>(0,s.jsxs)("tr",{className:"border-b border-outline-variant/20 "+($e===a[0]?"bg-primary/10":""),children:[(0,s.jsx)("td",{className:"p-2",children:(0,s.jsx)("button",{className:"text-left font-medium text-primary underline underline-offset-2",onClick:()=>{Ve(a[0]),window.innerWidth<1280&&setTimeout(()=>document.querySelector("main[data-atlas] aside")?.scrollIntoView({block:"start"}),40)},children:z1(a[0])})}),(0,s.jsx)("td",{className:"p-2",children:a[2]}),(0,s.jsx)("td",{className:"p-2",children:a[3]})]},a[0]))})]})}),(0,s.jsxs)("div",{className:"mt-4 flex items-center gap-3 text-sm",children:[(0,s.jsx)("button",{className:u1,disabled:!Jl,onClick:()=>an(a=>a-1),children:"\u2190"}),(0,s.jsxs)("span",{children:[De.length?Jl+1:0," / ",Math.ceil(De.length/30)]}),(0,s.jsx)("button",{className:u1,disabled:(Jl+1)*30>=De.length,onClick:()=>an(a=>a+1),children:"\u2192"})]})]}),$==="timeline"&&e.timeline(Z3,X3),$==="documents"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:A("Referencias documentales","Documentary references")}),(0,s.jsx)("p",{className:"my-3 text-sm leading-6",children:A("Cada fila localiza una entrada en la edici\xF3n y su transmisi\xF3n. Seleccione su n\xFAmero para ver la cronolog\xEDa y acceder a los expedientes. La coocurrencia requiere al menos dos referentes distintos en la misma entrada, incluso si intervinieron en episodios diferentes.","Each row locates an entry in the edition and its transmission. Select its number to see its chronology and open the dossiers. Co-occurrence requires at least two distinct referents in one entry, even if they took part in different episodes.")}),(0,s.jsx)("button",{className:u1+" mt-3","data-net":"co",onClick:()=>{Kn(),fi(!1),X1("occurrence")},children:on[3][1]}),(0,s.jsx)("div",{className:"mt-4 max-h-[650px] overflow-auto",children:(0,s.jsxs)("table",{className:"w-full text-left text-sm",children:[(0,s.jsx)("thead",{className:"sticky top-0 bg-surface",children:(0,s.jsx)("tr",{children:[A("Entrada","Entry"),A("Referencia","Reference"),A("Contexto de escritura","Writing context")].map(a=>(0,s.jsx)("th",{className:"p-2",children:a},a))})}),(0,s.jsx)("tbody",{children:Ht.filter(a=>le.has(a[0])).map(a=>(0,s.jsxs)("tr",{className:"border-b",children:[(0,s.jsx)("td",{className:"p-2",children:(0,s.jsx)("button",{className:"text-primary underline",onClick:()=>{X1("timeline"),wi(""),jl(!1),Gl(a[0]),Ss(),f0("\xA7"+a[0]),C0(""),ci(0)},children:a[0]})}),(0,s.jsx)("td",{className:"p-2",children:a[1]}),(0,s.jsx)("td",{className:"p-2",children:Ta(a[0])})]},a[0]))})]})})]}),$==="stats"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("h2",{className:ve,children:A("Relaciones directas por categor\xEDa","Direct ties by category")}),(0,s.jsxs)("p",{className:"mt-2 font-semibold","data-direct-total":"",children:[U.length," ",A("afirmaciones directas en red","direct assertions in networks")]}),(0,s.jsx)("p",{className:"mt-3 text-sm text-on-surface-variant",children:A("Recuento de relaciones directas entre referentes de la selecci\xF3n, incluidas lecturas contextuales y alegaciones, no de v\xEDnculos \xFAnicos ni de personas. Se conservan los t\xE9rminos sardos cuando su equivalencia moderna no es inequ\xEDvoca; las uniones no implican necesariamente matrimonio.","Count of selected direct relationships between referents, including contextual readings and claims, not unique ties or people. Sardinian terms are retained when their modern equivalents are ambiguous; unions do not necessarily imply marriage.")}),(0,s.jsx)("p",{className:"my-3 text-sm",children:A("Cada afirmaci\xF3n se cuenta una vez en su categor\xEDa principal. Selecciona una categor\xEDa para explorar su red.","Each assertion counts once in its main category. Select a category to explore its network.")}),f.map(a=>{let E=U.filter(x=>B1.rows[x[0]]?.[4]===a).length;return(0,s.jsxs)("button",{type:"button",disabled:!E,className:"block w-full border-b py-3 text-left text-primary hover:bg-primary/5 disabled:opacity-60",onClick:()=>{Kn(),ge(a),Z1(""),X1("network")},children:[(0,s.jsxs)("span",{className:"flex items-baseline justify-between gap-4 text-sm",children:[(0,s.jsx)("span",{children:h(a)}),(0,s.jsx)("span",{className:"shrink-0 tabular-nums",children:E})]}),(0,s.jsx)("span",{className:"mt-1 block h-3 bg-primary/10",children:(0,s.jsx)("span",{className:"block h-full bg-primary",style:{width:E/Math.max(1,U.length)*100+"%"}})})]},a)}),(0,s.jsxs)("details",{"data-inventory":"",className:"mt-5 text-sm",children:[(0,s.jsx)("summary",{className:"cursor-pointer font-bold",children:A("Inventario de afirmaciones","Assertion inventory")}),(0,s.jsx)("p",{className:"my-3",children:A("Cada modalidad cuenta una sola vez cada identificador de afirmaci\xF3n de las fichas del \xE1mbito seleccionado. Se excluyen las afiliaciones derivadas. Pulse una modalidad para ver los expedientes correspondientes.","Each modality counts distinct assertion identifiers in dossiers within the selected scope. Derived affiliations are excluded. Select a modality to open the relevant dossiers.")}),(0,s.jsx)("div",{className:"grid gap-2 sm:grid-cols-2",children:Ql.map(([a,E])=>eo.get(a)?.size?(0,s.jsxs)("button",{className:u1+" break-words",onClick:()=>{v0(),Fe(a),X1("people")},children:[E," \xB7 ",eo.get(a).size]},a):null)})]})]})]}),(0,s.jsxs)("aside",{style:{scrollMarginTop:96},className:S1,children:[vn&&(0,s.jsx)("button",{className:u1+" mb-2 xl:hidden",onClick:()=>document.querySelector("main[data-atlas] nav")?.scrollIntoView({block:"center"}),children:A("Volver a las herramientas","Back to tools")}),(0,s.jsx)("h2",{className:ve,children:A("Ficha prosopogr\xE1fica","Prosopographic dossier")}),vn?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("p",{"data-dossier-scope":"",className:"mt-2 text-xs",children:[A("Ficha según la fuente seleccionada","Dossier for the selected source"),$==="people"&&!De.includes(vn)&&A(" \xB7 fuera de los resultados actuales"," \xB7 outside the current results")]}),(0,s.jsx)("p",{className:"mt-3 font-headline text-xl text-primary",children:z1(vn[0])}),e.context(),(()=>{let a=new Map;for(let E of D?.review47||[]){let[x,B,w,O]=D.matches46[E];if(!x.some(p1=>vn[2].split(",").includes(p1)))continue;let X=JSON.stringify([x,B]);a.has(X)||a.set(X,{ee:x,grade:B,notes:new Set}),a.get(X).notes.add(l1?O:w)}return Array.from(a,([E,{ee:x,grade:B,notes:w}])=>(0,s.jsxs)("details",{className:"my-3 text-sm leading-relaxed",children:[(0,s.jsxs)("summary",{className:"cursor-pointer font-bold",children:[A("Entradas paralelas","Parallel entries")," \xB7 \xA7\xA7",x.join(", ")," \xB7 ",B==="alta"?A("Confianza alta","High confidence"):B==="probable"?A("Probable","Probable"):A("En reserva","Unresolved")]}),Array.from(w,O=>(0,s.jsx)("p",{className:"pt-2",children:O},O))]},E))})(),(0,s.jsxs)("details",{className:"mb-3 text-xs",children:[(0,s.jsx)("summary",{children:A("Referencia para citar la ficha","Dossier citation reference")}),zi," \xB7 ",z1(vn[0])," \xB7 ",vn[0]," \xB7 \xA7",vn[2].split(",").filter(x=>le.has(x)).join(", \xA7")]}),xi.map(a=>{let E=vn[4].filter(B=>B[0]===a&&le.has(B[1])).sort((B,w)=>Mi(B[1],w[1])),x=new Map;for(let B of E){let w=JSON.stringify([ki(B),pn.X[B[5]]]),O=x.get(w)||[];O.push(B),x.set(w,O)}return E.length?(0,s.jsxs)("div",{className:"my-4 text-sm",children:[(0,s.jsx)("h3",{className:"font-bold",children:D0(a)}),Array.from(x.values()).map(([B,...w])=>(0,s.jsxs)("div",{"data-fact":[B,...w].map(O=>O[5]).join(" "),className:"py-1",children:[(0,s.jsxs)("p",{children:[ki(B),w.length>0&&(0,s.jsxs)("span",{className:"ml-1 text-xs",children:["(",1+w.length," ",A("registros","records"),")"]})]}),pn.X[B[5]]&&(0,s.jsxs)("details",{className:"my-1 pl-2 border-l",children:[(0,s.jsx)("summary",{className:"cursor-pointer text-primary",children:B[2].startsWith("i:")?A("Soportes del grupo de afiliaci\xF3n","Evidence for the affiliation group"):A("Precisiones del pasaje","Passage details")}),Array.from(new Set(pn.X[B[5]].map(O=>O[l1?1:0]))).map(O=>(0,s.jsx)("p",{children:O},O))]}),Ma?.(B[5],B[1])]},B[5]))]},a):null}),e.dossier()]}):(0,s.jsx)("p",{className:"mt-3 text-sm",children:A("Seleccione un expediente para consultar su ficha.","Select a dossier to view its contents.")}),e.claim()]})]})]})]}):(0,s.jsx)("p",{className:"my-8",role:"status",children:Va?A("No se pudo cargar el atlas. Vuelva a cargar la p\xE1gina.","Unable to load the atlas. Please reload the page."):A("Cargando prosopograf\xEDa\u2026","Loading prosopography\u2026")})]})}var k=React;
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
function bs({ en: n }) {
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
      timeline: (c, F) =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)("h2", {
              className: T0,
              children: e("Cronolog\xEDa documental", "Documentary chronology"),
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
