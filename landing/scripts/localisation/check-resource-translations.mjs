import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (name) => JSON.parse(readFileSync(new URL("../../lib/data/"+name+".json",import.meta.url),"utf8"));
const conquest=read("conquista-catalogue"), en=read("conquista-catalogue.en");
const entries=[...conquest.records,...conquest.hyp];
assert.deepEqual(Object.keys(en.records).sort(),entries.map(x=>x.id).sort());
assert.deepEqual(Object.keys(en.rels).sort(),conquest.rels.map(x=>x.id).sort());
for(const r of entries){
  assert.ok(en.records[r.id].descripcion && en.records[r.id].nombre,r.id);
  if(r.critica) assert.ok(en.records[r.id].critica,r.id);
  if(r.nota_revision) assert.ok(en.records[r.id].nota_revision,r.id);
  for(const src of r.fuentes.filter(s=>s.categoria!=="procedencia")){
    assert.ok(en.sources[r.id][src.url]?.nota,r.id+" "+src.url);
  }
}
for(const k of ["chron","prints","paragraphs"]) assert.equal(en[k].length,conquest[k].length,k);
assert.deepEqual(Object.keys(en.compar).sort(),conquest.compar.map(x=>x.id).sort());
for(const d of conquest.compar)for(const p of d.pasajes)assert.ok(en.compar[d.id].pasajes[p.id],d.id+" "+p.id);
assert.deepEqual(Object.keys(en.passages).sort(),conquest.passages.map(x=>x.id).sort());
const law=read("hispanias"), lawEn=read("hispanias.en");
assert.deepEqual(Object.keys(lawEn.rows).sort(),law.rows.map(x=>x.id).sort());
assert.deepEqual(Object.keys(lawEn.relations).sort(),law.relations.map(x=>x.id).sort());
for(const r of law.rows)assert.ok(lawEn.rows[r.id].title&&lawEn.rows[r.id].scope,r.id);
for(const r of law.relations)assert.ok(lawEn.relations[r.id].scope,r.id);
const links=s=>[...s.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
for(const k of ["program","debates"])assert.deepEqual(links(lawEn[k]),links(law[k]),k);
assert.equal((lawEn.debates.match(/<summary>/g)||[]).length,13);
assert.equal(lawEn.periods.length,6);
console.log("Translation integrity passed: "+entries.length+" conquest entries, "+conquest.rels.length+" conquest relationships, "+law.rows.length+" normative entries, "+law.relations.length+" normative relationships.");
