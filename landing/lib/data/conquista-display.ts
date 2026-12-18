import data from "./conquista-catalogue.json";
import english from "./conquista-catalogue.en.json";
type LocalRecord = { nombre: string; agente: string; fecha: string; caracter: string; descripcion: string; critica: string; nota_revision?: string; fecha_contenido?: string };
type Comparison = { titulo: string; pregunta: string; estado: string; pasajes: Record<string,string> };
const records: Record<string, LocalRecord> = english.records;
const sourceNotes: Record<string,Record<string,{titulo:string; nota:string}>> = english.sources;
const passageNotes: Record<string,string> = english.passages;
const comparisons: Record<string, Comparison> = english.compar;
const relations: Record<string, { tipo: string; evidencia: string; estado_cotejo: string }> = english.rels;
function entry<T extends { id: string; nombre: string; fuentes: {url:string; titulo:string; nota:string}[] }>(r: T) {
  const translation = records[r.id];
  // Keep bibliographic work titles and archive references in their original languages.
  return { ...r, ...translation, fuentes: r.fuentes.map(s=>({ ...s, ...sourceNotes[r.id]?.[s.url] })), originalName: r.nombre, originalText: r };
}
export const englishCatalogue = {
  ...data,
  records: data.records.map(entry),
  hyp: data.hyp.map(entry),
  rels: data.rels.map(r => ({ ...r, ...relations[r.id] })),
  chron: data.chron.map((r, i) => ({ ...r, evento: english.chron[i] })),
  prints: data.prints.map((r, i) => ({ ...r, evento: english.prints[i] })),
  paragraphs: english.paragraphs,
  passages: data.passages.map(p=>({...p, alcance: passageNotes[p.id]})),
  compar: data.compar.map(d => {
    const en = comparisons[d.id];
    return { ...d, titulo: en.titulo, pregunta: en.pregunta, estado: en.estado,
      pasajes: d.pasajes.map(p => ({ ...p, observacion: en.pasajes[p.id] ?? p.observacion })) };
  }),
};
