import {readFileSync} from 'node:fs'
function verify(read){
 const fail=(test,msg)=>{if(!test)throw Error(msg)}
 const data=name=>read('public/recursos/servidumbre-i18/'+name+'.json')
 const actors=data('actors-00').actors, cat=data('catalogue'), entries=new Set(data('entries-00').entries.map(e=>e.id))
 const facts=Array.from({length:16},(_,i)=>data('facts-'+String(i).padStart(2,'0')).facts).flat()
 const index=new Map(facts.map(f=>[f[0],f])), used=new Set(), direct={}
 fail(index.size===44638&&facts.length===index.size,'I18 fact inventory')
 for(const f of facts){
  fail(entries.has(f[1]),f[0]+' entry')
  for(const id of [f[2],f[4]].filter(Boolean)){fail(actors[id],f[0]+' '+id);used.add(id)}
  if(f[7])(direct[f[0].split(':')[0]]??=new Set()).add(f[0])
  fail(!/(^|\s)[@~#]\p{L}/u.test(f[12]),f[0]+' locator')
 }
 for(const [id,list] of Object.entries(cat.local))fail(index.has(id)&&list.every(k=>actors[k]),'local '+id)
 for(const [id,list] of Object.entries(cat.uncertain))fail(actors[id]&&list.every(x=>actors[x[0]]),'candidate '+id)
 for(const [id,row] of Object.entries(actors))fail(![row[0],row[3],...row[2]].some(v=>/^\s*[@~#]/.test(v)),id)
 for(const row of data('rights-00').rights)fail(!row[4].some(v=>/^\s*[@~#]/.test(v)),row[3])
 for(let i=0;i<4;i++)for(const [id,pair] of Object.entries(data('loc18-0'+i).loc18))fail(!pair.some(v=>/(^|\s)[@~#]\p{L}/u.test(v)),id)
 const history=read('reconciliation/i18-history.json')
 fail(Object.keys(history.unreferenced).every(k=>!actors[k])&&Object.keys(actors).length+Object.keys(history.unreferenced).length===16012,'archive')
 fail(used.size===15420,'participants')
 for(const [section,name] of [['SI','silki'],['BO','bonarcado'],['TR','trullas']]){
  const base=read('views/'+(section==='TR'?'trullas-r7/projection':name)+'.json')
  const delta=read('views/'+name+'-161.json')
  const rows={...base.rows,...delta.rows}
  for(const id of delta.remove)delete rows[id]
  fail(direct[section].size===Object.keys(rows).length&&direct[section].size===delta.total,section)
  if(section!=='SI')for(const id of Object.keys(rows))fail(direct[section].has(section+':'+id),id)
 }
 for(const [section,path] of [['SA','salvennor/facts'],['BS','bosove/facts'],['CV','carte-volgari/public'],['CDS','cds/public']]){
  const source=read('views/'+path+'.json'), rows=source.facts||source
  const ids=new Set(rows.map(f=>section+':'+String(f[0]).replace(/^CFP-/,'')))
  fail(ids.size===facts.filter(f=>f[0].startsWith(section+':')).length&&[...ids].every(id=>index.has(id)),section)
 }
 return [facts.length,used.size,Object.fromEntries(Object.entries(direct).map(([k,s])=>[k,s.size]))]
}
console.log('I18 integrity',verify(path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'))))
