"use client";

import { useEffect, useState } from "react";
import LegalTrajectories from "./legal-trajectories";
import PageHeader from "@/components/layout/PageHeader";
import PageContainer from "@/components/layout/PageContainer";
import { useTranslations } from "@/components/i18n/LocaleProvider";
import data from "@/lib/data/hispanias.json";
import translations from "@/lib/data/hispanias.en.json";
import { lawLabel } from "@/lib/data/hispanias-labels";
import "./medieval-law.css";

const { rows, relations } = data;
type Row = typeof rows[number];
const enRows: Record<string, { title: string; scope: string }> = translations.rows;
const enRelations: Record<string, { scope: string }> = translations.relations;
const titles = new Map(rows.map(r => [r.id, r.title]));
const titleFor = (id: string, es: boolean) => es ? titles.get(id) : enRows[id]?.title ?? titles.get(id);
const groups = [...new Set(rows.map(r => r.group))];
const areas = [...new Set(rows.map(r => r.area))].sort();
const kinds = [...new Set(rows.map(r => r.kind))].sort();
const dimensions: Record<string, string> = {
  D1: "Identificación", D2: "Afirmación documental", D3: "Interpretación historiográfica",
  D4: "Relaciones", D5: "Reutilización",
};
const normal = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Entry({ row, es }: { row: Row; es: boolean }) {
  const l = (value: string) => lawLabel(value, es);
  const translation = enRows[row.id];
  const labels: Record<string,string> = { D1:"Identification", D2:"Documentary assertion", D3:"Historiographical interpretation", D4:"Relationships", D5:"Reuse" };
  const links = relations.filter(link => link.a === row.id || link.b === row.id);
  return <div className="mm-event">
    <details id={row.id} className="mm-card">
      <summary><span className="mm-date">{l(row.date)}</span><strong>{titleFor(row.id, es)}</strong><small>{l(row.kind)} · {l(row.area)}</small></summary>
      <div className="mm-description">
        <p>{es ? row.scope : translation.scope}</p><p>{l(row.check)} · <a href={row.url}>{row.locator || (es ? "Consultar la fuente" : "Consult the source")}</a></p>
        <details><summary>{es ? "Cinco dimensiones de validación" : "Five dimensions of validation"}</summary><ul>{row.controls.map(c =>
          <li key={c.dim}>{(es ? dimensions : labels)[c.dim]} · {[c.answer,c.state].filter(Boolean).map(l).join(" · ")}</li>
        )}</ul></details>
        {links.length > 0 && <details><summary>{es ? "Relaciones" : "Relationships"} ({links.length})</summary><ul>{links.map(link =>
          <li key={link.id}><a href={"#"+link.a}>{titleFor(link.a, es)}</a> · {l(link.verb)} · <a href={"#"+link.b}>{titleFor(link.b, es)}</a><br/>{l(link.state)}. {es ? link.scope : enRelations[link.id].scope} {link.url && <a href={link.url}>{link.loc || (es ? "Referencia" : "Reference")}</a>}</li>
        )}</ul></details>}
        <p><a href={"#"+row.id}>{es ? "Enlace a la ficha" : "Link to entry"} {row.id}</a></p>
      </div>
    </details>
  </div>;
}

export default function MedievalLawPage() {
  const { locale } = useTranslations();
  const es = locale === "es";
  const l = (value: string) => lawLabel(value, es);
  const [query,setQuery] = useState("");
  const [area,setArea] = useState("");
  const [kind,setKind] = useState("");
  const terms = normal(query).trim().split(/\s+/);
  const matching = rows.filter(r => (!area || r.area===area) && (!kind || r.kind===kind)
    && terms.every(t => normal([r.id,r.title,r.date,r.kind,r.area,r.scope,enRows[r.id]?.title,enRows[r.id]?.scope,l(r.kind),l(r.area),l(r.date)].join(" ")).includes(t)));
  const matches = new Set(matching.map(r=>r.id));
  function reset() { setQuery(""); setArea(""); setKind(""); }
  useEffect(() => {
    function openEntry() {
      const entry = document.getElementById(location.hash.slice(1));
      if (entry?.classList.contains("mm-index") && entry instanceof HTMLDetailsElement) entry.open = true;
      const parentIndex = entry?.closest<HTMLDetailsElement>(".mm-index");
      if (parentIndex) parentIndex.open = true;
      if (!(entry instanceof HTMLDetailsElement) || !entry.classList.contains("mm-card")) return;
      if (entry.closest("[hidden]")) reset();
      entry.open = true;
      requestAnimationFrame(()=>entry.scrollIntoView({block:"start"}));
    }
    function onClick(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if(a?.getAttribute("href") === location.hash) openEntry();
    }
    openEntry();
    window.addEventListener("hashchange",openEntry); document.addEventListener("click",onClick);
    return ()=>{window.removeEventListener("hashchange",openEntry); document.removeEventListener("click",onClick);};
  },[]);
  return <PageContainer customHeader={<div className="[&>header]:mb-4 [&_h1]:mb-2 [&>[data-testid=section-separator]]:mb-3"><PageHeader
    pretitle={es ? "Catálogo cronológico de fuentes · ca. 350–1516" : "Chronological source catalogue · c. 350–1516"}
    title={es ? "Ley, fuero y costumbre" : "Law, fueros and custom"}
    subtitle={es ? "Atlas de reinos, jurisdicciones y culturas jurídicas." : "An atlas of kingdoms, jurisdictions and legal cultures."} /></div>}>
    <div className="mm-law">
      <div id="introduccion" lang={locale} className="mx-auto mb-3 grid max-w-6xl gap-x-8 lg:grid-cols-2">
        {es ? <><p>En 1011, el juez barcelonés Bonsom terminó de copiar su adaptación de un libro de leyes de los reyes visigodos. ¿Qué había perdurado, para entonces, del derecho que recogía aquel <a href="#H-BO">códice</a>? Podemos seguir la transmisión de sus disposiciones de un manuscrito a otro. Saber quién podía invocarlas ante un juez, y con qué efectos, exige otros testimonios.</p>
        <p>¿Ante quién podía un concejo defender su fuero o una aljama reclamar el respeto de sus ordenanzas? En la Castilla bajomedieval, un pleito iniciado ante un juez señorial podía llegar en apelación a la <a href="https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/50776">Audiencia del rey</a>. Las peticiones presentadas en Cortes, las decisiones del rey y su Consejo y los actos de las cortes nobiliarias permiten seguir esas disputas desde otras instancias de poder. Reconstruir las continuidades y rupturas en las relaciones entre comunidades, señores y reyes ayuda a explicar cómo se articularon los reinos y las coronas y cómo llegaron a coexistir distintos ordenamientos en la Monarquía Hispánica.</p></> : <><p>In 1011, the Barcelona judge Bonsom finished copying his adaptation of a book of laws of the Visigothic kings. What remained by then of the law contained in that <a href="#H-BO">codex</a>? We can trace the transmission of its provisions from one manuscript to another. Establishing who could invoke them before a judge, and with what effects, requires other evidence.</p>
        <p>Before whom could a town council defend its fuero, or an aljama demand respect for its ordinances? In late medieval Castile, a lawsuit initiated before a seigneurial judge could reach the king’s <a href="https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/50776">Audiencia</a> on appeal. Petitions to the Cortes, decisions of the king and his Council, and acts of aristocratic courts allow us to trace these disputes through other seats of power. Reconstructing continuities and ruptures in the relationships between communities, lords and kings helps explain how kingdoms and crowns were organised and how different legal orders came to coexist within the Hispanic Monarchy.</p></>}
      </div>
      <nav className="mm-bar" aria-label={es ? "Secciones del recurso" : "Resource sections"}>
        <a href="#trayectorias">{es ? "Cronología" : "Timeline"}</a><a href="#catalogo" onClick={()=>{const el=document.querySelector<HTMLDetailsElement>(".mm-index");if(el)el.open=true;}}>{es ? "Catálogo completo" : "Full catalogue"}</a><a href="#programa">{es ? "Programa" : "Research programme"}</a><a href="#debates">{es ? "Historiografía" : "Historiography"}</a>
      </nav>
      <LegalTrajectories es={es}/>
      <details className="mm-index" id="catalogo"><summary>{es ? "Explorar el catálogo completo" : "Explore the full catalogue"} · {rows.length}</summary>
        <h2>{es ? "Consultar las fichas" : "Browse entries"}</h2>
        <p>{es ? "Cada fecha corresponde a la entidad descrita: acto, compilación, copia, edición u otro testimonio. Las horquillas se sitúan por su inicio. Las referencias posteriores a 1516 y las dataciones abiertas se consultan al final." : "Each date refers to the entity described: act, compilation, copy, edition or other witness. Date ranges are placed by their starting point. References after 1516 and open dates appear at the end."}</p>
        <div className="mm-filters">
          <label>{es ? "Buscar en el catálogo" : "Search the catalogue"}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} /></label>
          <label>{es ? "Área" : "Area"}<select value={area} onChange={e=>setArea(e.target.value)}><option value="">{es?"Todas":"All"}</option>{areas.map(a=><option key={a} value={a}>{l(a)}</option>)}</select></label>
          <label>{es ? "Tipo de entidad" : "Entry type"}<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">{es?"Todos":"All"}</option>{kinds.map(k=><option key={k} value={k}>{l(k)}</option>)}</select></label>
        </div>
        <div className="mm-status"><span aria-live="polite">{matching.length} / {rows.length} {es?"fichas":"entries"}</span><button onClick={reset}>{es?"Restablecer filtros":"Reset filters"}</button></div>
        <div className="mm-timeline" lang={locale}>
          <aside><nav aria-label={es ? "Saltar a un periodo" : "Jump to a period"}>{groups.map((g,i)=>matching.some(r=>r.group===g) && <a key={g} href={"#periodo-"+i}>{l(g)}</a>)}</nav></aside>
          <div>{groups.map((g,i)=><section key={g} id={"periodo-"+i} hidden={!matching.some(r=>r.group===g)}>
            <h3>{l(g)}</h3><ol>{rows.filter(r=>r.group===g).map(r=><li key={r.id} hidden={!matches.has(r.id)}><Entry row={r} es={es}/></li>)}</ol>
          </section>)}</div>
        </div>
      </details>
      <section id="programa" className="mm-reading" lang={locale} dangerouslySetInnerHTML={{__html:es ? data.program : translations.program}}/>
      <section id="debates" className="mm-reading" lang={locale} dangerouslySetInnerHTML={{__html:es ? data.debates : translations.debates}}/>
      <p className="mm-version">rc2 · {es ? "11 de diciembre de 2026" : "11 December 2026"}</p>
    </div>
  </PageContainer>;
}
