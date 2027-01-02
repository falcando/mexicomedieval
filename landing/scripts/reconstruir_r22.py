#!/usr/bin/env python3
"""Rebuild the eight private SQLite files from the R21 archive and the R22 atlas release.
Python 3.11+. Place next to Prosopografias_R21.zip and run python3 reconstruir_r22.py.
An optional first argument specifies another path to the R21 archive. No user data leaves the machine.
"""
import collections, csv, hashlib, json, os, re, shutil, sqlite3, sys, tempfile, urllib.request, zipfile
from pathlib import Path
if not __debug__:
    raise RuntimeError("Run without -O")
base = Path(__file__).resolve().parent
src = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else base/'Prosopografias_R21.zip'
dest = src.with_name('Prosopografias_R22.zip')
if dest.exists():
    raise FileExistsError(dest)
pub = base.parent/'views'/'Redes22.json'
url = 'https://raw.githubusercontent.com/falcando/mexicomedieval/54222af0ee58a3accefa330abfba2de4def60297/landing/views/Redes22.json'
data = pub.read_bytes() if pub.is_file() else urllib.request.urlopen(url,timeout=90).read()
assert hashlib.sha1(b'blob '+str(len(data)).encode()+bytes(1)+data).hexdigest()=='9c1f1f699f59ef3eab7c233c4cf49d40d798bf5b'
atlas=json.loads(data)
tables={
'SI':('Silki','all_assertions','assertion_id,entry,subject,object'),
'BO':('Bonarcado','all_assertions','assertion_id,entry,subject,object'),
'BS':('Bosove','vigentes_r14','ref,n,origen,destino'),
'CV':('Carte_volgari','ficha','id,doc,sujeto,objeto'),
'CDS':('Diplomatario','afirmaciones_R1','id,entrada,sujeto_local,objeto_local'),
'SA':('Salvennor','r128_total','ref,n,origen,destino'),
'TR':('Trullas','all_assertions','assertion_id,entry,subject,object')}
expected={'SI':(14562,44571,2812,3373,3858),'BO':(8352,39103,2962,4452,2941),'BS':(624,3040,277,170,225),'CV':(2414,32141,1000,1394,822),'CDS':(10025,94116,3009,2903,2668),'SA':(3985,15875,1718,1084,1761),'TR':(4676,11245,964,1500,2340),'I':(44638,240091,12742,14876,14531)}
def sha(f):
    with f.open('rb') as r:
        return hashlib.file_digest(r,'sha256').hexdigest()
def write(name,cols,rows):
    with (out/'Auditoria'/(name+'.csv')).open('w',newline='',encoding='utf8') as h:
        w=csv.writer(h)
        w.writerow(cols.split())
        w.writerows(rows)
def db(p):
    return sqlite3.connect(out/(names[p]+'_R22.sqlite'))
names={p:n for p,(n,t,s) in tables.items()}
names['I']='Servos'
tmp=tempfile.TemporaryDirectory(dir=src.parent)
out=Path(tmp.name)
(out/'Auditoria').mkdir()
(out/'Redes22.json').write_bytes(data)
shutil.copyfile(__file__,out/'reconstruir_r22.py')
hashes={}
with zipfile.ZipFile(src) as z:
    sums={r.split('  ',1)[1]:r.split('  ',1)[0] for r in z.read('SHA256SUMS.txt').decode().splitlines() if r}
    for p,n in names.items():
        f=n+'_R21.sqlite'
        dst=out/(n+'_R22.sqlite')
        with z.open(f) as a,dst.open('wb') as b:
            shutil.copyfileobj(a,b)
        hashes[p]=sha(dst)
        assert hashes[p]==sums[f]
d=db('I')
q=d.execute
C={i:(n,t) for i,n,t in q('select id,nombre,clase from r21_catalogo')}
original=set(C)
social={i for i, in q('select id from r21_directorio')}
A={i for i, in q('select id from r21_revision where universo1808 and vecinos=0')}
F={j:(e,u,v,a,b) for j,e,u,v,a,b in q('select factoide,entrada,sujeto_local,objeto_local,perfil_sujeto,perfil_objeto from r21_correspondencias')}
rem=dict(q("select id,remisiones from r21_catalogo where remisiones<>''"))
routes=[]
for p,(n,t,s) in tables.items():
    l=db(p)
    seen=set()
    for j,e,a,b in l.execute('select '+s+' from '+t):
        i=p+':'+str(j)
        assert i not in seen and F[i][0]==p+':'+str(e)
        seen.add(i)
        routes.append((n,t,j,a,b,i,*F[i]))
    assert seen=={j for j,r in F.items() if r[0].startswith(p+':')}
    assert set(l.execute('select * from r21_correspondencias'))==set(q('select * from r21_correspondencias where entrada like ?',(p+':%',)))
    l.close()
write('Ruta_de_factoides','base tabla nativo sujeto objeto factoide entrada local_a local_b perfil_a perfil_b',routes)
new=atlas['extra']
for i,e,a,b,es,en,grade,j in new:
    assert F[j][0]==e
    for x in (a,b):
        if x not in C:
            C[x]=(atlas['names'][x],'oficio' if x.endswith(('.SIP','.SIG','.AR')) else 'institución')
for i,(n,t) in list(C.items()):
    if t=='referente' and (i.startswith('SI:SX-') or i.startswith('BO:') and re.match('^(Iohanni |Drogodori |Mariane |Bera |Iohanne |Orçoco |Furadu |Guantine |Salusi |Troodori |Goantine |Comida de |Iorgi |Barbara |Petru |Barusone |Pedru$|Iuanni |Gunnari |Arçoccu |Antine )',n)):
        C[i]=(n,'referencia antroponímica')
C['BO:B141-87857cfd9']=(C['BO:B141-87857cfd9'][0],'colectivo')
allowed={C[i][1] for i in social}|{'persona anónima','individual','referencia antroponímica'}
O=set()
def obs(e,l,a,j,s):
    if not l:return
    a=a or l
    if a not in social and rem.get(a) in social and C[a][1] in allowed:
        a=rem[a]
    ok=C[a][1] in allowed and C[l][1] not in {'acto','lugar','referencia devocional','figura del relato','referencia normativa o prospectiva','objeto patrimonial','prueba documental'}
    if j in ('BO:B7.87.1863','BO:B7.88.1936') and C[a][1]=='referencia de uso mixto':ok=False
    O.add((e,l,a,j,s,int(ok)))
for j,(e,u,v,a,b) in F.items():
    obs(e,u,a,j,'S')
    obs(e,v,b,j,'O')
for g,e,ls,ps in q('select id,entrada,locales_json,integrados_json from r19_grupos'):
    for l,a in zip(json.loads(ls),json.loads(ps)):obs(e,l,a,g,'G')
for i,e,a,b,es,en,gr,j in new:
    for x in (a,b):obs(e,x,x,j,'R22')
for i,e,a,b in q('select id,entrada,a,b from r21_red'):
    for x in (a,b):obs(e,x,x,i,'V')
E=collections.defaultdict(set)
for e,l,a,j,s,k in O:
    if k:E[e].add(a)
def canon(e,a):
    b=rem.get(a)
    if b and b in E[e] and (C[a][0]==C[b][0] or a=='TR:T267.r2.12') and rem.get(b)!=a:return b
    return a
O=sorted({(e,l,canon(e,a) if k else a,j,s,k) for e,l,a,j,s,k in O})
E=collections.defaultdict(set)
D=collections.defaultdict(set)
L=collections.defaultdict(set)
alias=collections.defaultdict(set)
support={}
for e,l,a,j,s,k in O:
    if s in ('S','O','G'):
        D[e].add(l)
        L[l].add(e)
    if k:
        E[e].add(a)
        if s!='V':alias[l].add((e,a))
        if s in ('S','O','R22'):support[e,a]=j
        else:support.setdefault((e,a),j)
entries={r[0] for r in F.values()}
web={(p+':'+e,a) for p,m in atlas['docs'].items() for e,rows in m.items() for a,w,j in rows}
assert web=={(e,a) for e,v in E.items() if len(v)>1 for a in v}
cohort=[]
for l in sorted(A):
    keys=alias[l]
    status='social' if any(l in (r[2],r[3]) for r in new) else 'documental' if any(len(E[e])>1 and l==a for e,a in keys) else 'remisión' if any(len(E[e])>1 for e,a in keys) else 'único' if keys else 'reserva'
    cohort.append((l,*C[l],status,' | '.join(sorted(L[l])),' | '.join(sorted({a for e,a in keys})),int(any(len(D[e])>1 for e in L[l]))))
assert collections.Counter(r[3] for r in cohort)==dict(documental=1483,social=18,remisión=137,único=8,reserva=16)
write('Casos_1662','id nombre clase resultado entradas perfiles otro_id_local',cohort)
write('Adiciones','id entrada a b lectura english grado evidencia',new)
write('Entradas','entrada ids_locales perfiles pares',((e,len(D[e]),len(E[e]),len(E[e])*(len(E[e])-1)//2) for e in sorted(entries)))
write('Sin_par','entrada perfiles pasaje',((e,' | '.join(sorted(E[e])),q('select substr(texto,1,250) from r21_evidencia where entrada=? limit 1',(e,)).fetchone()[0]) for e in sorted(entries) if len(E[e])<2))
write('Remisiones','entrada local perfil',sorted({(e,l,a)for e,l,a,j,s,k in O if k and l!=a}))
d.close()
def insert(t,cols,rows):
    d.execute('create table '+t+'('+cols+')')
    if rows:d.executemany('insert into '+t+' values('+','.join('?'*len(rows[0]))+')',rows)
def digest(q,t):
    h=hashlib.sha256()
    for row in q('select * from '+t+' order by rowid'):h.update(repr(row).encode()+b'\n')
    return h.hexdigest()
stats=[]
origin=[]
checks=[]
for p,n in names.items():
    print(n,flush=True)
    d=db(p)
    q=d.execute
    old=set(q('select name,type,sql from sqlite_master'))
    before={t:digest(q,t) for t in ['r19_factoides','r19_grupos','r19_pares','r19_directas_auditadas','r20_novedades','r21_catalogo','r21_correspondencias','r21_vinculos','r21_fuentes','r21_pasajes']}
    J={e for e in entries if p=='I' or e.startswith(p+':')}
    oldids={i for i, in q('select id from r21_catalogo')}
    rows=[r for r in O if r[0] in J]
    ids=oldids|{v for e,l,a,*_ in rows for v in (l,a)}
    insert('r22_version','version,base,sha256_R21',[('R22',n,hashes[p])])
    insert('r22_catalogo','id text primary key,nombre,clase,origen',[(i,*C[i],'R22' if i not in original else 'R21' if i in oldids else 'remisión')for i in sorted(ids)])
    insert('r22_entradas','entrada text primary key,perfiles integer,pares integer',[(e,len(E[e]),len(E[e])*(len(E[e])-1)//2)for e in sorted(J)])
    insert('r22_traza','entrada text references r22_entradas,local text references r22_catalogo,perfil text references r22_catalogo,prueba,lado,admisible',rows)
    insert('r22_menciones','entrada text references r22_entradas,perfil text references r22_catalogo,ancla,primary key(entrada,perfil)',sorted((e,i,support[e,i])for e in J for i in E[e]))
    insert('r22_adiciones','id text primary key,entrada text references r22_entradas,a text references r22_catalogo,b text references r22_catalogo,es,en,grado,factoide text references r21_fuentes',[r for r in new if r[1]in J])
    insert('r22_revision','id text primary key,nombre,clase,resultado,entradas,perfiles,otro_id_local',[r for r in cohort if r[0]in oldids])
    d.executescript("""
    create index r22_local on r22_traza(local,entrada);
    create index r22_perfil on r22_traza(perfil,entrada);
    create index r22_buscar on r22_menciones(perfil,entrada);
    create view r22_evidencia as select t.*,f.localizador,f.texto,f.termino from r22_traza t left join r21_evidencia f on t.prueba=f.id;
    create view r22_coocurrencia as select x.entrada,x.perfil a,y.perfil b,x.ancla prueba_a,y.ancla prueba_b from r22_menciones x join r22_menciones y on x.entrada=y.entrada and x.perfil<y.perfil;
    create view r22_directas as select id,entrada,a,b,dimension,relacion es,ingles_adiciones en,grado,pruebas from r21_directas union all select id,entrada,a,b,case when entrada like 'CDS:%' then 'diplomacy' else 'office' end,es,en,grado,factoide from r22_adiciones;
    create view r22_indirectas as select * from r21_indirectas;
    create view r22_red as select id,entrada,a,b,'D' tipo,dimension from r22_directas union all select id,entrada,a,b,'I',dimension from r22_indirectas union all select 'DOC/'||json_array(entrada,a,b),entrada,a,b,'C','document' from r22_coocurrencia;
    create view r22_vecinos as select a centro,b vecino,entrada,tipo,dimension,id from r22_red union all select b,a,entrada,tipo,dimension,id from r22_red;
    create table r22_grado as select centro,count(distinct vecino) vecinos,sum(tipo='D') directas,sum(tipo='I') indirectas,sum(tipo='C') coocurrencias from r22_vecinos group by centro;
    create unique index r22_centro on r22_grado(centro);
    create view r22_directorio as select c.*,v.vecinos,v.directas,v.indirectas,v.coocurrencias from r22_catalogo c join r22_grado v on c.id=v.centro order by c.nombre collate nocase,c.id;
    create view r22_sin_red as select c.* from r22_catalogo c left join r22_grado v on c.id=v.centro where v.centro is null;
    """)
    d.commit()
    def cnt(t):return q('select count(*) from '+t).fetchone()[0]
    totals=tuple(cnt(t) for t in ['r21_evidencia','r22_coocurrencia','r22_directas','r22_indirectas','r22_directorio'])
    assert totals==expected[p],(p,totals)
    assert list(q('pragma integrity_check'))==[('ok',)] and not list(q('pragma foreign_key_check'))
    assert not list(q('select id from r22_red where a=b'))
    assert not list(q("select id from r22_directorio where lower(nombre) in ('deus','deo','deu','diabolus','herode','iudas traditore') or clase in ('acto','lugar','prueba documental','referencia devocional','figura del relato','referencia normativa o prospectiva')"))
    assert old<=set(q('select name,type,sql from sqlite_master'))
    for t,h in before.items():
        assert h==digest(q,t)
        checks.append((n,t,h,hashes[p]))
    stats.append([n,*totals,len(J),cnt('r22_menciones'),cnt('r22_adiciones')])
    cases=[r for r in cohort if r[0].startswith(p+':')]
    ct=collections.Counter(r[3] for r in cases)
    if p!='I':origin.append([n,tables[p][1],totals[0],len(cases),sum(r[-1]for r in cases),*[ct[s] for s in ['social','documental','remisión','reserva','único']]])
    d.close()
write('Control','base factoides pares directas indirectas directorio entradas menciones altas',stats)
write('Origen','base tabla_nativa claves_con_entrada_integrada sin_vecinos otro_id_local directas documental remision reserva unico',origin)
write('Conservacion','base tabla SHA256_repr_antes_y_despues SHA256_R21',checks)
with db('I') as master:
    for t in ['r21_evidencia','r21_vinculos','r22_menciones','r22_adiciones','r22_red']:
        def bag(ds):
            return collections.Counter(hashlib.sha256(repr(r).encode()).digest() for d in ds for r in d.execute('select * from '+t))
        assert bag([master])==bag(db(p) for p in tables),t
master.close()
(out/'LEEME.md').write_text("""# R22 · Redes documentales

Servos_R22.sqlite reúne los siete corpus. Consultar r22_directorio, r22_vecinos, r22_directas, r22_indirectas y r22_coocurrencia. Las tablas nativas y las versiones anteriores permanecen disponibles.

## Diagnóstico

El origen común de los falsos aislados está en r21_vecinos de las ocho bases. Proyectaba exclusivamente los extremos sociales de r21_vinculos. Las menciones compartidas quedaban fuera de la consulta. La interfaz anterior mantenía la coocurrencia aparte y desactivada al inicio. Silki ya tenía coocurrencia57, Bonarcado coocurrencia29 por episodio y Trullas coaparicion. Las unidades y claves varían por versión. Se reconstruyó cada entrada desde los extremos, grupos e identidades documentados. Véanse Origen.csv, Ruta_de_factoides.csv y Casos_1662.csv.

En los corpus hay también omisiones de extracción anteriores a la consolidación. Bonarcado 31bis, Silki 314 y Trullas 19 registraban el cargo o la sede de una persona como atributo sin la otra parte. En CDS XIII-125 y XIII-127 se mencionan los colectivos dependientes y las partes de las cláusulas. Adiciones.csv identifica las lecturas recuperadas. Los proyectos, promesas y condiciones no prueban ejecución. Las inferencias se marcan I. Las referencias institucionales nuevas son locales a la entrada. Los identificadores de los 44,638 factoides tienen correspondencia de entrada y las filas de los siete corpus se conservan en Servos. No se ha certificado una nueva lectura de todos los manuscritos.

La capa C vincula perfiles distintos por entrada. No demuestra trato, asistencia ni relación social. D conserva las relaciones directas e I los pares indirectos clasificados. La web muestra dos pasos mediante la entrada para evitar desplegar todas las combinaciones. Las diez menciones individuales y dos entradas sin perfil admisible carecen de par. No se añadió una contraparte implícita a las donaciones. La reserva de fórmulas, lugares, actos y figuras devocionales se mantiene. Los perfiles remitidos se consultan por su destino.

r22_traza identifica extremos documentales S y O, grupos G, vínculos anteriores V y restituciones R22. Para G use r19_grupos y r19_pares. Para V consulte r21_lecturas. Las columnas admisible y perfil explican la proyección documental. r22_grado es el resumen de la edición. r21_contexto mantiene las lecturas separadas. No sumar automáticamente testimonios paralelos como acontecimientos independientes.
""",encoding='utf8')
(out/'Consultas.sql').write_text("""SELECT * FROM r22_entradas WHERE perfiles<2;
SELECT resultado,count(*) FROM r22_revision GROUP BY resultado;
SELECT * FROM r22_coocurrencia WHERE entrada='BO:11' AND 'BO:B11-5161955e0' IN (a,b);
SELECT * FROM r22_vecinos WHERE centro='BS:BO102';
SELECT a.id,a.es,a.grado,f.localizador,f.texto FROM r22_adiciones a JOIN r21_evidencia f ON a.factoide=f.id;
""",encoding='utf8')
files=sorted(p for p in out.rglob('*') if p.is_file())
manifest=out/'SHA256SUMS.txt'
manifest.write_text(''.join(sha(f)+'  '+f.relative_to(out).as_posix()+'\n' for f in files),encoding='utf8')
partial=out/'partial.zip'
with zipfile.ZipFile(partial,'w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
    for f in files+[manifest]:z.write(f,f.relative_to(out).as_posix())
with zipfile.ZipFile(partial) as z:
    assert z.testzip() is None
    assert len([s for s in z.namelist() if s.endswith('.sqlite')])==8
if dest.exists():raise FileExistsError(dest)
partial.rename(dest)
print(dest,sha(dest))
