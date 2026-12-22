(()=>{const root='/atlas/bonarcado/r16/';
async function read(path){const res=await fetch(root+path+'.json');if(!res.ok)throw Error(path);return res.json()}
async function data(){const d=await read('atlas');
await Promise.all(['facts','pairs','actors','loc','types'].map(async key=>{
const parts=await Promise.all(Array.from({length:d[key]},(_,i)=>read(key+i)));
d[key]=Array.isArray(parts[0])?parts.flat():Object.assign({},...parts)
}));return d}
function start(host,document,D){
document.innerHTML=`<style>
:host{--ink:#360935;--gold:#f7bd48;--line:#d9cec2;--paper:#fef9ef;--tint:#f3ede4;--mute:#64525d;--ser:"Noto Serif",Georgia,serif}
*{box-sizing:border-box;min-width:0}
#app{margin:0;background:var(--paper);color:#30262c;font:16px/1.5 "Work Sans",Arial,sans-serif;overflow-wrap:anywhere}
main,header,nav,footer{max-width:100%;margin:auto;padding:0}
header,nav,.row{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
header{justify-content:space-between;padding-block:15px;border-bottom:1px solid var(--line)}
a{color:#6b3069}
header a{font:bold 24px "Grenze Gotisch",Georgia,serif;letter-spacing:.04em;color:var(--ink);text-decoration:none}
article{padding:26px 4vw 23px;max-width:1360px;margin:auto}
h1,h2,h3{font:normal clamp(26px,3vw,42px)/1.14 var(--ser);color:var(--ink);margin:.4em 0}
h1{max-width:1040px;margin:8px 0 12px}
h2{font-size:29px}h3{font-size:21px}
article p{max-width:1040px;margin:0;color:#4e444b}
.k{font:bold 12px/1.45 "Work Sans",Arial,sans-serif;letter-spacing:.13em;color:#795313;text-transform:uppercase}
nav{gap:0;border-bottom:2px solid var(--ink)}
button,input,select{font:inherit;font-size:14px;max-width:100%;padding:9px 12px;background:#fffefa;border:1px solid #b9abb1;color:var(--ink);border-radius:4px}
button,select,summary,[tabindex]{cursor:pointer}
button:hover,summary:hover{background:#fae9c9;color:var(--ink)}
button{font-weight:600}
nav button{border:0;border-radius:5px 5px 0 0;padding:13px 20px;background:none;font-size:15px}
.active,.cta{color:white;background:var(--ink);border-color:var(--ink)}
.gold{background:var(--gold);border-color:var(--ink)}
:focus-visible{outline:3px solid #027585;outline-offset:2px}
main{margin-block:22px}
.grid{display:grid;grid-template-columns:minmax(255px,29%) 1fr;gap:24px;align-items:start}
aside,section,.box{border:1px solid var(--line);border-radius:8px;background:#fffdf9;padding:20px}
aside{background:var(--tint);padding:15px}
label{display:block;font-size:13px;color:var(--mute);font-weight:600;margin:5px 0}
input,select{display:block;width:100%;margin:4px 0 0;height:40px}
.controls{display:flex;flex-wrap:wrap;align-items:end;gap:8px;margin:10px 0}
.controls label{flex:1 1 185px}
.list{max-height:510px;overflow:auto;margin-top:10px;border-top:1px solid var(--line)}
.list button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:11px}
small,.note,footer{color:var(--mute);font-size:14px}.active small{color:#fff}
.note{margin:.55em 0 1em}
.line{border-top:1px solid var(--line);padding:14px 0}
.tag{background:#efe6ef;color:#542453;font-size:13px;padding:3px 8px;border-radius:3px;display:inline-block}
.warn{background:#fff1cc;color:#684100}
.link{font:inherit;padding:0;border:none;text-align:left;color:#6b3069;background:none;text-decoration:underline;text-underline-offset:3px}
summary{color:#653063;margin:.4em 0;font-size:14px}
blockquote{font:italic 17px/1.55 var(--ser);border-left:3px solid #b08d57;margin:10px 0;padding:6px 14px;background:#faf6ed}
p{margin:.55em 0 1em}
.box{background:#faf6ed;margin:12px 0}
.plate{overflow:auto;max-height:68vh;background:radial-gradient(#e9dfd1 .8px,transparent .8px) 0 0/16px 16px,#fffdf9;border:1px solid var(--line);margin:12px 0}
svg{display:block}
g:hover circle,g:focus circle,g:hover rect,g:focus rect{stroke:#027585;stroke-width:4}
g:hover .edge,g:focus .edge{stroke:#027585}
table{border-collapse:collapse;width:100%;text-align:left;font-size:15px;table-layout:fixed}
th,td{vertical-align:top;border-bottom:1px solid var(--line);padding:10px 7px}
th{font-size:13px;color:var(--mute);background:var(--tint)}
.track{position:relative;background:#f3ece6;height:9px;margin:10px 0}
.track i{position:absolute;background:#6b3069;min-width:7px;height:9px;border-radius:6px}
.track.alt i{background:#946610}
.prose{max-width:900px;margin:auto}footer{border-top:1px solid var(--line);padding-block:24px}
@media(max-width:740px){.grid{display:block}aside{margin-bottom:14px}.list{max-height:132px}nav button{width:50%;padding:10px 4px;font-size:14px;border-radius:2px}section,.box,aside{padding:12px}header a{font-size:19px}article{padding-block:15px}article p{font-size:14px}th,td{font-size:13px;padding:8px 3px}button{padding:9px}h2{font-size:24px}.controls label{flex-basis:130px}}
:host{display:block}#app{background:transparent}main,nav{scroll-margin-top:110px}nav{gap:6px;margin:20px 0;display:flex;flex-wrap:wrap}nav button{padding:10px 14px;font-size:15px;border-radius:6px;width:auto}section{overflow-wrap:anywhere}a,button,select,input,summary{scroll-margin-top:120px}button:focus-visible{outline:3px solid #b98a25}table{table-layout:fixed}#app .box{max-width:100%}@media(max-width:740px){nav button{flex:1 1 43%;padding:8px 4px}}</style><div id="app"></div>`;
const app=document.getElementById('app');

const F=D.facts,P=D.pairs,T=D.time,A=D.actors, ids=Object.keys(A), uniq=a=>[...new Set(a)], byId=new Map(F.map(f=>[f[0],f])), ep=new Map(F.map(f=>[f[2],String(f[1])]));
if(!ids.length||!F.length||!P||!T)throw Error('Incomplete data');
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\[\]]/g,'');
const collator=new Intl.Collator('es',{numeric:true}),sort=(a,b)=>collator.compare(String(a),String(b));
const entries=uniq([...Object.keys(T),...F.map(f=>String(f[1]))]).sort(sort);
const anchors=new Map();for(let f of F)for(let a of [f[3],f[6]])if(a){if(!anchors.has(a))anchors.set(a,new Set());anchors.get(a).add(f[1])}
const refs=a=>[...(anchors.get(a)||[])].map(e=>'§'+esc(e)).join(', ');
const first=F.find(f=>+f[1]===110&&norm(A[f[3]]).includes('pandulfin'))?.[3]||ids[0];
const base={release:D.version||'R7',l:0,v:'d',a:first,m:'p',w:'2',depth:'1',z:1,limit:40,s:'actor',axis:'1',page:0,pg:0};
let S={...base},L=0,t=(es,en)=>L?en:es,name=a=>L&&D.en?.[a]||A[a]||a,N=a=>esc(name(a)),ty=a=>D.types?.[a]||'open',alias=a=>D.alias?.[a]||[],B=(text,data,c='')=>'<button class="'+c+'" data-go="'+esc(JSON.stringify(data))+'">'+text+'</button>',link=(a)=>B(N(a),{a,v:'d',pg:0,q:'',kind:'',ft:'',sub:'',mod:'',sheet:'',e:'',pair:'',detail:''},'link');
let labels,dom,layer,mode,pres,types,weight,views,units,classes,mods;
function lex(){
labels={d:t('Actantes y expedientes','Actors and dossiers'),n:t('Redes','Networks'),c:t('Cronología y composición','Chronology and composition'),h:t('Método y datos','Methods and data')};
dom={kin:t('Parentesco','Kinship'),mar:t('Relaciones conyugales y sexuales','Conjugal and sexual relations'),care:t('Cuidado, crianza y protección','Care, fostering and protection'),dep:t('Dependencia y sujeción personal','Dependency and personal subjection'),eco:t('Economía y patrimonio','Economic and property relations'),pol:t('Política e instituciones','Political and institutional relations'),jud:t('Justicia y procedimiento','Judicial and procedural relations'),rel:t('Religión y espiritualidad','Religious and spiritual relations'),conf:t('Conflicto, coerción y violencia','Conflict, coercion and violence'),meet:t('Encuentro personal','Personal encounter')};
layer={W:t('Testimonio conjunto','Co-witnessing'),J:t('Participación judicial conjunta','Joint participation in judicial proceedings'),E:t('Participación económica conjunta','Joint participation in economic transactions'),O:t('Juramento conjunto','Joint oath-taking'),A:t('Participación conjunta en asambleas','Joint participation in assemblies'),X:t('Otros acontecimientos compartidos','Other shared events')};
mode={d:t('Relaciones directas','Direct ties'),p:t('Relaciones indirectas por afiliación','Indirect ties through affiliation'),x:t('Coocurrencia documental','Documentary co-occurrence')};
pres={0:t('Presencia física indeterminada','Physical presence uncertain'),1:t('Presencia inferida por el contexto','Joint presence inferred from context'),2:t('Presencia conjunta explícita','Explicit joint presence')};
types={person:t('Persona','Person'),group:t('Colectivo','Group'),institution:t('Institución','Institution'),voice:t('Voz documental','Documentary voice'),open:t('Referente sin clasificar','Unclassified referent')};
weight={2:t('Documental','Documentary'),3:t('Estricto','Strict'),4:t('Histórico','Historical')};
views={map:t('Proyección','Projection'),inc:t('Incidencia','Incidence'),gen:t('Generaciones','Generations'),table:t('Tabla','Table')};
units={d:t('aserciones','assertions'),x:t('entradas','entries'),p:[,,t('episodios documentales','documentary episodes'),t('acontecimientos estrictos','strict events'),t('acontecimientos históricos propuestos','proposed historical events')][S.w]};
classes={a:t('Factoides atribucionales','Attributional factoids'),r:t('Factoides relacionales','Relational factoids')};
mods={intención:t('Intención','Intention'),edición:t('Lectura editorial','Editorial reading'),afirma:t('Afirmación','Assertion'),alega:t('Alegación','Claim'),niega:t('Negación','Denial'),condición:t('Condición','Condition'),reserva:t('Lectura abierta','Open reading'),orden:t('Orden','Order'),anulado:t('Anulación','Annulment')};
}
const sel=(key,title,obj,blank=t('Todos','All'))=>'<label>'+title+'<select id="'+key+'">'+(blank?'<option value="">'+blank+'</option>':'')+Object.entries(obj).map(([k,v])=>'<option value="'+esc(k)+'" '+(String(S[key])===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
const inp=(k,title,kind='search')=>'<label>'+title+'<input id="'+k+'" type="'+kind+'" value="'+esc(S[k])+'"></label>';
const ent=(k='e')=>sel(k,t('Entrada','Entry'),Object.fromEntries(entries.map(x=>[x,'§'+x])),t('Todas','All'));
const att=(a,f)=>f[3]===a||f[6]===a, inE=(x,k='e')=>!S[k]||String(x)===S[k];
const pred=f=>esc(f[4+L]),value=f=>esc(f[7+L]),folio=e=>esc(T[e]?.[0]);
const badge=f=>'<span class="tag '+(f[10]==='afirma'?'':'warn')+'">'+esc(mods[f[10]]||f[10])+'</span>';
const entryBtn=e=>B('§'+esc(e),{sheet:String(e),v:'d'},'link');
const uniqueBy=(arr,key)=>[...new Map(arr.map(f=>[f[key],f])).values()];
function fact(f,full=false){
let [id,e,u,a,,,b]=f;
return '<div class="line"><div class="row">'+badge(f)+'<small>'+esc(b?dom[f[11]]:classes.a)+'</small>'+entryBtn(e)+'<small>'+folio(e)+'</small></div><p>'+link(a)+' <strong>'+pred(f)+'</strong> '+(b?link(b)+' ':'')+value(f)+'</p><details data-id="'+esc(id)+'" '+(full||S.detail===id?'open':'')+'><summary>'+t('Evidencia','Evidence')+' · '+esc(id)+'</summary><small>'+t('Episodio','Episode')+' '+esc(u)+' · <i>Condaghe di Santa Maria di Bonarcado</i> §'+esc(e)+' '+folio(e)+' · 04a '+(D.loc[id]||[]).join('–')+'</small>'+(f[9]?'<blockquote>'+esc(f[9])+'</blockquote>':'')+'</details></div>'
}
function pager(n,k,sz=24){let i=+S[k]||0;
return n<=sz?'':'<div class="row">'+(i?B('← '+t('Anterior','Previous'),{[k]:i-1}):'')+' '+(i+1)+' / '+Math.ceil(n/sz)+' '+((i+1)*sz<n?B(t('Siguiente','Next')+' →',{[k]:i+1}):'')+'</div>'}
const range=(arr,k,sz=24)=>arr.slice(S[k]*sz,(S[k]+1)*sz);
function dossier(){
if(S.sheet){
let e=S.sheet,R=F.filter(f=>String(f[1])===e);
return '<section>'+B('← '+labels.b,{sheet:'',v:'b'})+' '+B(N(S.a),{sheet:''})+'<h2>§'+esc(e)+' · '+folio(e)+'</h2>'+timeline([e])+R.map(f=>fact(f)).join('')+'</section>'}
let q=norm(S.q||'').trim(),act=S.a,search=new Set(),af=[],ap=[],all=new Set();
for(let f of F)if(inE(f[1])&&(!S.mod||S.mod===f[10])&&(!S.ft||(S.ft==='a'?!f[6]:S.sub!=='p'&&f[6]))){
if(att(act,f))af.push(f);
for(let a of [f[3],f[6]])if(a){all.add(a);if(q&&(/^§?\d+[a-z]*$/i.test(q)?String(f[1])===q.replace('§',''):norm([f[0],f[2],f[4],f[5],...f.slice(7,10)].join(' ')).includes(q)))search.add(a)}
}
if(!S.mod&&(!S.ft||S.ft==='r'&&S.sub!=='d'))for(let p of P)if(inE(ep.get(p[2]))){all.add(p[0]);all.add(p[1]);if(p[0]===act||p[1]===act)ap.push(p)}
if(/^§?\d+[a-z]*$/i.test(q)) {
let requested=q.replace('§','');af=af.filter(f=>String(f[1])===requested);ap=ap.filter(p=>ep.get(p[2])===requested)
}
let options=ids.filter(a=>all.has(a)&&(!S.kind||ty(a)===S.kind)&&(!q||search.has(a)||norm([a,A[a],D.en?.[a],...alias(a)].join(' ')).includes(q))).sort((a,b)=>sort(A[a],A[b]));
if(S.group)af.sort((a,b)=>sort(a[11],b[11])||sort(a[2],b[2]));else af.sort((a,b)=>sort(a[1],b[1])||sort(a[2],b[2]));
let buttons=uniqueBy(ap,5).map(p=>B((p[5]==='W'?t('Ver testigos del mismo acto','View witnesses to the same act'):esc(layer[p[5]])),{v:'n',m:'p',lay:p[5],cp:'',ne:S.e||(/^§?\d+[a-z]*$/i.test(q)?q.replace('§',''):''),event:'',pair:'',pv:'map',depth:'1',z:1},'gold')).join('');
return '<div class="grid"><aside>'+inp('q',t('Nombre, variante, entrada, clave o texto','Name, variant, entry, ID or text'))+ent()+(D.types?sel('kind',t('Referente','Referent'),types):'')+sel('ft',t('Factoides','Factoids'),classes)+(S.ft==='r'?sel('sub',t('Relaciones','Ties'),{d:mode.d,p:mode.p}):'')+sel('mod',t('Modalidad de la aserción','Assertion modality'),mods)+'<div class="row">'+B(t('Restablecer','Reset'),{q:'',kind:'',e:'',ft:'',mod:'',sub:'',pg:0})+'<small>'+t('Expedientes','Dossiers')+' · '+options.length+'</small></div><div class="list">'+options.map(a=>B(N(a)+'<br><small>'+refs(a)+' · '+esc(a)+'</small>',{a,pg:0,pair:'',detail:''},a===act?'active':'')).join('')+'</div></aside><section><div class="k">'+t('Expediente','Dossier')+' · '+esc(act)+'</div><h2>'+N(act)+'</h2><p class="note">'+refs(act)+' · '+(D.types?esc(types[ty(act)]):'')+esc(alias(act).length?' · '+alias(act).join(' · '):'')+'</p>'+(act===first&&af.some(f=>f[10]==='reserva'&&f[11]==='eco')?'<p class="box">'+t('Su papel en la contrapartida de §110 sigue abierto. El oficio y el testimonio se documentan por separado.','His role in the consideration for the transaction in §110 remains uncertain. His office and his role as a witness are recorded separately.')+'</p>':'')+(!options.includes(act)?'<p class="warn">'+t('El foco se conserva fuera de los resultados de búsqueda.','The current focus lies outside the search results.')+'</p>':'')+'<div class="row">'+buttons+B(labels.n,{v:'n',sheet:'',ne:S.e||'',pair:''})+B(t('Tiempo y soporte','Time and support'),{v:'c',s:'actor',ce:S.e||''})+'</div><div class="controls">'+sel('group',t('Orden','Order'),{dim:t('Ámbito','Domain')},t('Episodio','Episode'))+'</div><p class="note">'+t('Aserciones','Assertions')+' · '+af.length+' / '+t('Contribuciones de afiliación','Affiliation contributions')+' · '+ap.length+'</p>'+(!af.length&&!ap.length?t('Sin datos para estos filtros.','No data for these filters.'):'')+range(af,'pg').map(f=>fact(f)).join('')+pager(af.length,'pg')+(ap.length?'<h3>'+mode.p+'</h3>'+ap.map(p=>'<div class="line">'+link(p[0]===act?p[1]:p[0])+' · '+entryBtn(ep.get(p[2]))+' · '+B(esc(layer[p[5]]),{v:'n',m:'p',lay:p[5],cp:'',ne:String(ep.get(p[2])),pair:pairId(...p),pv:'map',event:'',depth:'1'},'link')+'</div>').join(''):'')+'</section></div>'
}
const pairId=(a,b)=>JSON.stringify([a,b].sort());
const groupBy=(rows,key)=>{let out=new Map();for(let r of rows){let k=key(r);if(!out.has(k))out.set(k,[]);out.get(k).push(r)}return out};
const sym=f=>/^(sibling|brother(?!-in-law)|sister|spouse|union|first cousin|cousin|kinship|married|husband|wife|relative|partner|co-heir)/i.test(f[5]);
const genOf=f=>/^(child|daughter|son) (of|by sworn testimony)/i.test(f[5])?-1:/^(parent|father|mother) of/i.test(f[5])?1:0;
function network(){
let a=S.a,m=S.m,p=m==='p',x=m==='x',g=!p&&!x&&S.dom==='kin'&&S.dv==='gen',v=x?'table':p?S.pv||'map':g?'gen':S.dv==='table'?'table':'map',pool=new Map(),actors=new Set(),connected=new Map();
function add(i,j,r){
if(!i||!j||i===j)return;
let id=pairId(i,j);
if(!pool.has(id))pool.set(id,{i,j,id,rows:[]});
pool.get(id).rows.push(r);
for(let [b,c] of [[i,j],[j,i]]){actors.add(b);if(!connected.has(b))connected.set(b,new Set());connected.get(b).add(c)}
}
if(x){
for(let [e,ff] of groupBy(F.filter(f=>inE(f[1],'ne')),f=>f[1])){
let aa=uniq(ff.flatMap(f=>[f[3],f[6]]).filter(Boolean));
if(aa.length>1)aa.forEach(b=>actors.add(b));
if(aa.includes(a))for(let b of aa)add(a,b,e)
}
}else if(p){
for(let r of P)if(inE(ep.get(r[2]),'ne')&&(!S.lay||r[5]===S.lay)&&(!S.cp||String(r[6])===S.cp))add(r[0],r[1],r)
}else for(let f of F)if(f[6]&&f[10]==='afirma'&&inE(f[1],'ne')&&(!S.dom||S.dom===f[11]||g&&f[11]==='mar'&&sym(f)))add(f[3],f[6],f);
let aa=[...actors].filter(b=>!S.find||norm([A[b],b,D.en?.[b]].join(' ')).includes(norm(S.find))).sort((i,j)=>sort(A[i],A[j]));
let head='<div class="row">'+B('← '+t('Expediente','Dossier'),{v:'d',sheet:''})+'<h2>'+N(a)+'</h2></div><div class="row">'+Object.keys(mode).map(k=>B(mode[k],{m:k,pair:'',page:0,z:1,limit:40},k===m?'active':'')).join('')+'</div><div class="controls">'+inp('find',t('Buscar actante','Find actor'))+sel('a',t('Actantes con resultados','Actors with results'),Object.fromEntries(aa.map(b=>[b,name(b)+' · '+[...(anchors.get(b)||[])].map(e=>'§'+e).join(', ')+' · '+b])),t('Elegir…','Choose…'))+ent('ne')+(x?'':p?sel('lay',t('Tipo de afiliación','Affiliation type'),layer,t('Agregada','Aggregate'))+sel('cp',t('Evidencia de copresencia','Evidence of co-presence'),pres)+sel('w',t('Peso','Weight'),weight,'')+sel('pv',t('Vista','View'),{map:views.map,inc:views.inc,table:views.table},''):sel('dom',t('Ámbito de la relación','Relationship domain'),dom)+sel('dv',t('Vista','View'),{map:t('Grafo','Graph'),...S.dom==='kin'?{gen:views.gen}:{},table:views.table},''))+(x?'':sel('depth',t('Grados de separación','Degrees of separation'),{1:'1',2:'2',3:'3',99:t('Componente','Component')},''))+B(t('Restablecer filtros','Reset filters'),{find:'',lay:'',cp:'',dom:'',ne:'',depth:'1',dv:'map',pv:'map',pair:'',page:0,z:1,limit:40})+'</div>';
if(!connected.has(a))return head+'<div class="box">'+(F.some(f=>att(a,f))?t('Sin vínculos para los filtros activos. Compruebe la clase de relación, la entrada y los criterios seleccionados. Se mantiene el foco en ','No ties under the active filters. Check the class of tie, entry and selected criteria. The focus remains on '):t('Información insuficiente para ','Insufficient information for '))+N(a)+'.</div>';
let selected=new Set([a]),next=[a];
for(let k=0;k<(x?1:+S.depth)&&next.length;k++){
let old=next;next=[];for(let b of old)for(let c of connected.get(b))if(!selected.has(c)){next.push(c);selected.add(c)}
}
let edges=[...pool.values()].filter(e=>selected.has(e.i)&&selected.has(e.j));
for(let e of edges)e.w=uniq(e.rows.map(r=>p?r[S.w]:x?r:r[0])).length;
edges.sort((b,c)=>(+(c.i===a||c.j===a))-(+(b.i===a||b.j===a))||c.w-b.w);
let nodes=[...selected].slice(0,+S.limit),shown=edges.filter(e=>nodes.includes(e.i)&&nodes.includes(e.j));
let unit=units[m],chosen=edges.find(e=>e.id===S.pair);
let note=x?t('Una coincidencia por pareja y entrada en este extracto. La vecindad documental no acredita contacto ni genera un vínculo social.','One match per pair and entry in this extract. Documentary proximity does not establish contact or create a social tie.'):p?t('Cada pareja cuenta una vez por unidad, incluso si comparte varias capas. Las líneas entre vecinos se conservan.','Each pair counts once per unit, even across layers. Ties between neighbours are retained.'):t('Solo se grafican afirmaciones. Las flechas siguen el sentido del predicado. Consulte otras modalidades en los expedientes.','Only assertions are plotted. Arrows follow predicate direction. See dossiers for other modalities.');
let info='<p class="note">'+note+'</p><div class="row"><b>'+t('Actantes','Actors')+' · '+selected.size+' &nbsp; '+t('Parejas','Pairs')+' · '+edges.length+'</b><small>'+t('Unidad de peso','Weight unit')+' · '+unit+'</small></div>';
let picture=v==='table'?'':graph(nodes,shown,v,p,selected.size);
let proof=chosen?'<section id="proof"><div class="row">'+B(t('Cerrar','Close'),{pair:''})+' <h3>'+N(chosen.i)+' / '+N(chosen.j)+'</h3></div><strong>'+chosen.w+' · '+unit+'</strong>'+(!p&&!x?chosen.rows.map(f=>fact(f,true)).join(''):x?chosen.rows.map(e=>'<p>'+entryBtn(e)+' '+folio(e)+'</p>').join(''):[...groupBy(chosen.rows,r=>r[S.w])].map(([k,rows])=>'<div class="box"><b>'+weight[S.w]+' · '+esc(k)+'</b>'+rows.map(r=>'<p>'+esc(layer[r[5]])+' · '+esc(pres[r[6]])+' · '+esc(r[2])+' '+entryBtn(ep.get(r[2]))+'</p>').join('')+uniq(rows.flatMap(r=>r[7])).map(id=>fact(byId.get(id),true)).join('')+'</div>').join(''))+'</section>':'';
return head+info+picture+proof+'<h3>'+t('Parejas y pruebas','Pairs and evidence')+'</h3>'+pager(edges.length,'page')+'<table><thead><tr><th>'+t('Actantes','Actors')+'</th><th>'+t('Fundamento','Basis')+'</th><th>'+t('Peso · abrir prueba','Weight · view evidence')+'</th></tr></thead><tbody>'+range(edges,'page').map(e=>'<tr><td>'+link(e.i)+' / '+link(e.j)+'</td><td>'+uniq(e.rows.map(r=>p?esc(layer[r[5]]):x?'§'+esc(r):pred(r))).join(' · ')+'</td><td>'+B(e.w+' →',{pair:e.id},e.id===S.pair?'gold':'')+'</td></tr>').join('')+'</tbody></table>'+pager(edges.length,'page')
}
function graph(nodes,edges,v,p,total){
let inc=v==='inc',gen=v==='gen',pts=new Map(),W=820,H=450,nums=new Map(),warning='',events=new Set();
if(inc){
let mat=new Map();for(let e of edges)for(let r of e.rows)for(let i of [e.i,e.j]){events.add(r[2]);mat.set(pairId(i,r[2]),{i,j:r[2],id:e.id,w:1,rows:[r]})}
edges=[...mat.values()];H=Math.max(320,68*Math.max(nodes.length,events.size));[nodes,[...events]].forEach((arr,j)=>arr.forEach((i,k)=>pts.set(i,[j?630:190,H*(k+.5)/arr.length])));
}else if(gen){
let levels=new Map([[S.a,0]]),rules=edges.flatMap(e=>e.rows).filter(f=>genOf(f)||sym(f)&&!/cousin|kinship|relative/i.test(f[5]));
for(let l=0;l<nodes.length;l++){
let prev=levels.size;
for(let f of rules)for(let [a,b,g] of [[f[3],f[6],genOf(f)],[f[6],f[3],-genOf(f)]])if(levels.has(a)){
if(levels.has(b)&&levels.get(b)!==levels.get(a)+g)warning=t('Desajuste generacional. Revise los vínculos y las identidades.','Generation conflict. Review ties and identities.');
else levels.set(b,levels.get(a)+g)}
if(prev===levels.size)break
}
let groups=[...groupBy(nodes,i=>levels.get(i)??999)].sort(([a],[b])=>a-b);
W=Math.max(820,Math.max(...groups.map(g=>g[1].length))*180);H=160*groups.length;
groups.forEach(([k,arr],j)=>arr.forEach((i,l)=>{pts.set(i,[W*(l+.5)/arr.length,70+160*j]);nums.set(i,k===999?'?':String(k))}));
}else{
let bands=[],rest=nodes.slice(1),r=0;
while(rest.length){r+=156;bands.push([r,rest.splice(0,Math.floor(6.28*r/150))])}
W=Math.max(650,2*r+210);H=Math.max(402,2*r+110);pts.set(S.a,[W/2,H/2]);
for(let [radius,arr] of bands)arr.forEach((i,k)=>{let an=2*Math.PI*k/arr.length-Math.PI/2;pts.set(i,[W/2+radius*Math.cos(an),H/2+radius*Math.sin(an)])})
}
const go=(obj,title)=>' role="button" tabindex="0" data-go="'+esc(JSON.stringify(obj))+'" aria-label="'+esc(title)+'"><title>'+esc(title)+'</title>';
let lines=edges.map(e=>{
let [x,y]=pts.get(e.i),[u,v]=pts.get(e.j),d=Math.hypot(u-x,v-y)||1,dx=14*(u-x)/d,dy=14*(v-y)/d,c=e.id===S.pair?'#9d4000':'#745072',width=Math.min(9,1.5+1.5*Math.log2(e.w)),pos='x1="'+(x+dx)+'" y1="'+(y+dy)+'" x2="'+(u-dx)+'" y2="'+(v-dy)+'"',dir=i=>!p&&e.rows.some(f=>f[3]===i&&!sym(f)),dash=gen&&!e.rows.some(genOf)?e.rows.some(f=>f[11]==='mar')?'9 5':'2 5':inc?'6 4':'none';
return '<g'+go(inc?{sheet:String(ep.get(e.j)),v:'d'}:{pair:e.id},name(e.i)+' / '+name(e.j)+' · '+e.w)+'<line '+pos+' stroke="transparent" stroke-width="14"/><line class="edge" '+pos+' stroke="'+c+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'" '+(dir(e.i)?'marker-end="url(#arr)"':'')+(dir(e.j)?' marker-start="url(#arr)"':'')+'/>'+(e.w>1?'<text text-anchor="middle" x="'+(x+u)/2+'" y="'+(y+v)/2+'" stroke="#fff" stroke-width="5" paint-order="stroke" fill="#360935">'+e.w+'</text>':'')+'</g>'
}).join('');
let marks=[...pts].map(([i,[x,y]])=>{
let ev=events.has(i),title=ev?'§'+ep.get(i)+' · '+i:name(i),cap=title.length>18?title.slice(0,17)+'…':title;
return '<g transform="translate('+x+' '+y+')"'+go(ev?{v:'d',sheet:String(ep.get(i))}:{a:i,page:0,pair:''},title)+(ev?'<rect x="-10" y="-10" width="20" height="20" stroke="#360935" fill="#f7bd48"/>':'<circle r="'+(i===S.a?12:9)+'" stroke="#360935" stroke-width="2" fill="'+(i===S.a?'#f7bd48':'#360935')+'"/>')+'<text text-anchor="middle" y="32" font-size="14" font-weight="bold" fill="#360935" stroke="#fffdf9" stroke-width="5" paint-order="stroke">'+esc(cap)+(gen?' · '+nums.get(i):'')+'</text></g>'
}).join('');
return '<div class="row">'+B('−',{z:Math.max(.5,+S.z-.5)})+B('+',{z:Math.min(10,+S.z+.5)})+B(t('Ajustar','Fit'),{z:1})+'<small>'+nodes.length+' / '+total+' '+t('actantes','actors')+'</small>'+(total>nodes.length?B(t('Ampliar','Expand'),{limit:S.limit*2}):'')+'</div><div class="plate"><svg style="width:'+100*S.z+'%" viewBox="0 0 '+W+' '+H+'"><defs><marker id="arr" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" refX="8" refY="4" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 Z" fill="#360935"/></marker></defs>'+lines+marks+'</svg></div><p class="note">'+(inc?t('Círculo · actante. Cuadrado · episodio. Cada línea indica participación verificada en un par.','Circle · actor. Square · episode. Each line indicates participation supported by a pair.'):t('Seleccione un nodo para centrar o una línea para ver pruebas. Grosor para pesos 1, 2, 3, 4','Select a node to centre or a line for evidence. Width for weights 1, 2, 3, 4')+' → 1.5, 3, 3.9, 4.5 px · '+t('máximo','maximum')+' 9 px.')+(gen?t(' Continua · filiación. Rayas · unión. Puntos · otro parentesco. ? · generación abierta.',' Solid · parentage. Dashed · union. Dotted · other kinship. ? · generation uncertain.'):'')+' '+warning+'</p>'
}
function years(e,k){
let v=T[e]?.[k]||'',r=v.split(' · ')[0];
if(/^1\d{3}(-\d\d){0,2}$/.test(r))return [+r.slice(0,4),+r.slice(0,4)];
if(k===3&&/fines del XII$/.test(v))return null;
let interval=v.match(/(?:^| · )(1\d{3})–(1\d{3})$/);
return interval?[+interval[1],+interval[2]]:null
}
function timeline(rows){
let bar=(e,k)=>{let y=years(e,k);return y?'<div class="track '+(k===3?'alt':'')+'"><i style="left:'+(y[0]-1100)/2+'%;width:'+(y[1]-y[0])/2+'%"></i></div>':''};
return '<table><thead><tr><th style="width:13%">§</th><th style="width:35%">'+t('Acto o contexto','Act or context')+'<div class="row" style="justify-content:space-between"><span>1100</span><span>1300</span></div></th><th style="width:34%">'+t('Registro y composición','Record and composition')+'</th><th>'+t('Folios','Folios')+'</th></tr></thead><tbody>'+rows.map(e=>'<tr><td>'+entryBtn(e)+'</td><td>'+esc(T[e]?.[1+L])+bar(e,1)+'</td><td>'+esc(T[e]?.[3+L])+bar(e,3)+'</td><td>'+folio(e)+'</td></tr>').join('')+'</tbody></table>'
}
function chronology(){
let links=new Set(F.filter(f=>att(S.a,f)).map(f=>String(f[1])));
let matches=entries.filter(e=>{
if(!inE(e,'ce')||S.s==='actor'&&!links.has(e))return false;
let y=years(e,+S.axis);
if(S.und)return !y;
if(!S.lo&&!S.hi)return true;
return y&&y[1]>=Number(S.lo||0)&&y[0]<=Number(S.hi||9999)
});
return '<section><div class="row"><h2>'+labels.c+'</h2>'+link(S.a)+'</div><div class="controls">'+sel('s',t('Alcance','Scope'),{actor:name(S.a),all:t('Corpus completo','Entire corpus')},'')+ent('ce')+sel('axis',t('Banda temporal','Time band'),{1:t('Acto o contexto','Act or context'),3:t('Registro','Record')},'')+sel('und',t('Anclaje','Dating'),{yes:t('Sin año o intervalo numérico','Without numeric date or interval')},t('Todos','All'))+(S.und?'':inp('lo',t('Desde','From'),'number')+inp('hi',t('Hasta','To'),'number'))+'</div><p>'+t('El punto marca el año y la barra una ventana, sin atribuir duración. Los intervalos de contexto sitúan el cuaderno y no fechan cada acción. La selección incluye ventanas que se solapan con el periodo. Las referencias relativas y las fechas de siglo se conservan fuera del eje numérico.','A dot marks a year and a bar denotes a dating window without implying duration. Contextual ranges locate the quire and do not date each action. The filter includes windows overlapping the period. Relative references and century dates remain off the numerical axis.')+'</p><p class="note">'+t('Soporte y composición según Virdis (2003), pp. 36–43. Abra el número de entrada para ver sus testimonios.','Support and composition after Virdis (2003), pp. 36–43. Select the entry number to inspect the evidence.')+'</p><b>'+t('Entradas','Entries')+' · '+matches.length+'</b>'+(matches.length?timeline(matches):'<p>'+t('Sin entradas para estos filtros. Las fechas relativas no se convierten en años.','No entries match these filters. Relative dates are not converted into years.')+'</p>')+'</section>'
}
function method(){
return '<section class="prose"><p>'+t('R16 conserva los paralelos como referencias de análisis, fuera de la red social. Distingue la lectura editorial y la intención declarada. Ninguna de estas modalidades genera vínculos directos afirmados.','R16 keeps textual parallels separate from social ties. It distinguishes editorial readings and stated intentions. Neither category creates direct asserted ties.')+'</p><div class="k">Bonarcado · '+esc(D.version||'R7')+'</div><h2>'+labels.h+'</h2><p>'+t('El atlas presenta una selección de testimonios. La selección editorial excluye §36 del cómputo de vínculos, conserva las referencias locales y solo reúne identidades en paralelos seleccionados a título de hipótesis. Una ventana de cuaderno no asigna fecha al acto. Las traducciones íntegras se mantienen fuera de la consulta. Un expediente puede designar una voz, un grupo o una institución. Figurar aquí no acredita condición servil. No se autoriza la redistribución de las fuentes.','The atlas presents selected evidence. This editorial selection excludes §36 from tie counts, retains local references and links identities only as hypotheses in selected parallel records. A quire window does not date the act. Full translations are withheld. A dossier may refer to a voice, group or institution. Inclusion does not establish servile status. Redistribution of the sources is not authorised.')+'</p><p><i>Condaghe di Santa Maria di Bonarcado</i> · '+esc(D.source||'Metcalfe, Fernández Aceves & Virdis')+' · <a href="https://doi.org/10.1163/9789004750951_004">'+t('Edición','Edition')+'</a> · Virdis (2003), pp. 36–43.</p><div class="box">'+[[t('Entradas','Entries'),entries.length],[t('Expedientes','Dossiers'),ids.length],[classes.a,F.filter(f=>!f[6]).length],[mode.d,F.filter(f=>f[6]).length],[t('Aserciones directas afirmativas','Affirmative direct assertions'),F.filter(f=>f[6]&&f[10]==='afirma').length],[t('Pares por episodio y capa','Pairs by episode and layer'),P.length]].map(([k,n])=>'<div class="line">'+k+' · <b>'+n+'</b></div>').join('')+'</div><h3>'+t('De la fuente al vínculo','From source to tie')+'</h3><p>'+t('Bradley y Short distinguen la afirmación localizada del hecho histórico referido. El modelo relacional de Fernández Aceves vincula dos referencias documentales mediante una predicación. La identidad histórica requiere un juicio ulterior. Una afirmación directa se consulta desde ambos extremos y se cuenta una vez. La red excluye propósitos, glosas en modalidad editorial, lecturas en reserva, condiciones, órdenes, alegaciones, negaciones y anulaciones.','Bradley and Short distinguish a statement in a source from the historical event it describes. Fernández Aceves’s relational model links two documentary references through a predicate. Historical identification requires a further judgement. A direct statement is accessible from both endpoints and counted once. The graph excludes open readings, conditions, orders, claims, denials and annulments.')+' <a href="https://github.com/falcando/relational-factoid-ontology">Relational Factoid Prosopography Ontology</a>.</p><h3>'+t('Cómo se calcula una afiliación','How affiliation is calculated')+'</h3><p>'+t('En cada capa se cruzan actantes y episodios en una matriz binaria. La proyección entre actantes conserva solo parejas distintas con papeles admisibles en ese episodio. Las listas paralelas se proyectan por separado antes de agrupar. La presencia física requiere una fórmula explícita, se infiere del contexto de actuación o queda indeterminada.','Each layer records actors and episodes in a binary matrix. Projection onto actors retains only distinct pairs with eligible roles in that episode. Parallel lists are projected separately before grouping. Physical presence may be explicit in the wording, inferred from shared action or left uncertain.')+'</p><p>'+t('El peso documental distingue episodios. El estricto reúne paralelos de confianza alta. El histórico incorpora además equivalencias probables admitidas como hipótesis. Si faltan equivalencias aceptadas, los tres pesos coinciden. El grosor indica frecuencia, sin medir cercanía afectiva. La coocurrencia solo indica que dos referencias constan en el mismo asiento.','Documentary weight distinguishes episodes. Strict weight groups high-confidence parallels. Historical weight also counts probable equivalences accepted as hypotheses. The three weights coincide where no equivalences have been accepted. Line width indicates frequency and cannot measure emotional closeness. Co-occurrence simply places two references in one entry.')+'</p></section>'
}
function render(){
L=host.getAttribute('lang')==='en'?1:0;lex();
labels={d:t('Personas y expedientes','People and dossiers'),n:labels.n,c:labels.c,b:t('Documentos','Documents'),s:t('Estadísticas','Statistics'),h:t('Metodología','Methodology'),r:t('Fuentes y datos','Sources and data')};
const home=()=>'<section><h2>'+labels.b+'</h2><p>'+t('Seleccione un asiento para consultar su expediente. El §36 se conserva como referencia documental y queda fuera del cómputo de vínculos.','Select an entry to inspect its dossier. Entry §36 remains a documentary reference and is excluded from tie counts.')+'</p>'+timeline(entries)+'</section>';
const row=(k,n)=>'<tr><td>'+esc(k)+'</td><td>'+n.toLocaleString(L?'en-GB':'es-MX')+'</td></tr>';
function stats(){
const sub=F.filter(f=>!S.stat||String(f[1])===S.stat),pairs=P.filter(p=>!S.stat||ep.get(p[2])===S.stat);
return '<section class="prose"><h2>'+labels.s+'</h2>'+ent('stat')+'<p>'+t('Los referentes incluyen personas, colectivos, instituciones y voces. Las cifras de aserciones miden testimonios, no individuos.','Referents include people, groups, institutions and voices. Assertion counts measure statements, not individuals.')+'</p><table>'+row(t('Referentes','Referents'),new Set(sub.flatMap(f=>[f[3],f[6]]).filter(Boolean)).size)+row(t('Aserciones','Assertions'),sub.length)+row(classes.a,sub.filter(f=>!f[6]).length)+row(classes.r,sub.filter(f=>f[6]).length)+row(t('Pares por episodio y capa','Pairs by episode and layer'),pairs.length)+'</table><h3>'+t('Modalidades','Modalities')+'</h3><table>'+Object.entries(mods).map(([k,v])=>row(v,sub.filter(f=>f[10]===k).length)).join('')+'</table><h3>'+mode.p+'</h3><table>'+Object.entries(layer).map(([k,v])=>row(v,pairs.filter(p=>p[5]===k).length)).join('')+'</table></section>'}
const sources=()=>'<section class="prose"><h2>'+labels.r+'</h2><p>Hervin Fernández Aceves (2026). <i>'+t('Atlas prosopográfico de la servidumbre y la sujeción personal en Bonarcado','Prosopographical Atlas of Servitude and Personal Bondage in Bonarcado')+'</i>. México Medieval, R16.</p><h3>'+t('Ediciones','Editions')+'</h3><p>Alex Metcalfe, Hervin Fernández Aceves &amp; Maurizio Virdis, <a href="https://doi.org/10.1163/9789004750951"><i>Vernacular Documents of Medieval Sardinia</i></a> (Brill, 2026).</p><p>Maurizio Virdis, ed., <i>Il Condaghe di Santa Maria di Bonarcado</i> (CUEC, 2002 · Ilisso, 2003).</p><p>'+t('Las fichas permiten volver al asiento, al folio y al identificador de cada aserción. La transcripción completa y las traducciones íntegras quedan fuera de la versión pública.','Dossiers give the entry, folio and assertion identifier. The public edition excludes full transcriptions and translations.')+'</p><a href="https://github.com/falcando/relational-factoid-ontology">Relational Factoid Ontology</a></section>';
app.innerHTML='<nav aria-label="'+t('Herramientas','Tools')+'">'+Object.keys(labels).map(k=>B(labels[k],{v:k,sheet:''},S.v===k?'active':'')).join('')+'</nav><main>' +({d:dossier,n:network,c:chronology,b:home,s:stats,h:method,r:sources}[S.v]())+'</main>';
}
const one=s=>document.querySelector(s);
function go(change,replace=false){
const prev=S,open=[...document.querySelectorAll('details[open]')].map(d=>d.dataset.id),plate=one('.plate'),x=plate?.scrollLeft,y=plate?.scrollTop,top=one('.list')?.scrollTop,focus=document.activeElement?.id,pos=document.activeElement?.selectionStart;
S={...S,...change};
if(change.a){S.pg=0;S.page=0;S.pair=''}
if(change.v==='n'&&prev.v==='d'&&!('ne' in change)&&prev.e)S.ne=prev.e;
render();
if(plate&&one('.plate'))one('.plate').scrollTo(x,y);
if(one('.list')&&top&&!(change.q!==undefined||change.e!==undefined))one('.list').scrollTop=top;
if(prev.v===S.v&&!change.a)document.querySelectorAll('details').forEach(d=>{if(open.includes(d.dataset.id))d.open=true});
if(focus&&document.getElementById(focus)){let el=document.getElementById(focus);el.focus({preventScroll:true});if(pos!==null&&el.type==='search')el.setSelectionRange(pos,pos)}
if('l' in change&&S.pair&&one('#proof'))one('#proof').scrollIntoView({block:'start'});else if(change.pair&&one('#proof'))one('#proof').scrollIntoView({block:'start'});
else if(change.v||change.sheet!==undefined||change.a)one('nav').scrollIntoView({block:'start'})
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b)go(JSON.parse(b.dataset.go))});
document.addEventListener('keydown',e=>{if(e.target.matches('g[data-go]')&&['Enter',' '].includes(e.key)){e.preventDefault();go(JSON.parse(e.target.dataset.go))}});
function selectField(el,replace=false){let k=el.id;if(!k||k==='a'&&!el.value)return;
let ch={[k]:el.value};
if(S.v==='d')Object.assign(ch,{pg:0,sub:k==='ft'?'':S.sub});
if(S.v==='n'&&k!=='find')Object.assign(ch,{pair:'',page:0});
if(k==='dom'&&el.value!=='kin'&&S.dv==='gen')ch.dv='map';
go(ch,replace)}
document.addEventListener('change',e=>{if(e.target.type!=='search')selectField(e.target)});
document.addEventListener('input',e=>{if(e.target.type==='search')selectField(e.target,true)});
render();host.refresh=render;
}
class BonarcadoAtlas extends HTMLElement{
static observedAttributes=['lang'];
attributeChangedCallback(){this.refresh?.()}
connectedCallback(){
if(this.shadowRoot)return;
const node=this.attachShadow({mode:'open'});node.textContent='Cargando… / Loading…';
data().then(d=>start(this,node,d)).catch(err=>{console.error(err);node.textContent='Error al cargar el atlas. / Could not load the atlas.'})
}}
if(!customElements.get('bonarcado-atlas'))customElements.define('bonarcado-atlas',BonarcadoAtlas);
})();
