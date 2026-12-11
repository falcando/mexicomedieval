"use client";

import { useEffect, useState } from "react";
import LegalTrajectories from "./legal-trajectories";
import PageHeader from "@/components/layout/PageHeader";
import PageContainer from "@/components/layout/PageContainer";
import { useTranslations } from "@/components/i18n/LocaleProvider";
import data from "@/lib/data/hispanias.json";
import "./medieval-law.css";

const { rows, relations } = data;
const titles = new Map(rows.map(r => [r.id, r.title]));
const groups = [...new Set(rows.map(r => r.group))];
const areas = [...new Set(rows.map(r => r.area))].sort();
const kinds = [...new Set(rows.map(r => r.kind))].sort();
const dimensions: Record<string, string> = {
  D1: "Identificación", D2: "Afirmación documental", D3: "Interpretación historiográfica",
  D4: "Relaciones", D5: "Reutilización",
};
const normal = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Entry({ row }: { row: typeof rows[number] }) {
  const links = relations.filter(link => link.a === row.id || link.b === row.id);
  return <div className="mm-event">
    <details id={row.id} className="mm-card">
      <summary><span className="mm-date">{row.date}</span><strong>{row.title}</strong><small>{row.kind} · {row.area}</small></summary>
      <div className="mm-description">
        <p>{row.scope}</p><p>{row.check} · <a href={row.url}>{row.locator || "Consultar la fuente"}</a></p>
        <details><summary>Cinco dimensiones de validación</summary><ul>{row.controls.map(c =>
          <li key={c.dim}>{dimensions[c.dim]} · {[c.answer,c.state].filter(Boolean).join(" · ")}</li>
        )}</ul></details>
        {links.length > 0 && <details><summary>Relaciones ({links.length})</summary><ul>{links.map(link =>
          <li key={link.id}><a href={"#"+link.a}>{titles.get(link.a)}</a> · {link.verb} · <a href={"#"+link.b}>{titles.get(link.b)}</a><br/>{link.state}. {link.scope} {link.url && <a href={link.url}>{link.loc || "Referencia"}</a>}</li>
        )}</ul></details>}
        <p><a href={"#"+row.id}>Enlace a la ficha {row.id}</a></p>
      </div>
    </details>
  </div>;
}

export default function MedievalLawPage() {
  const { locale } = useTranslations();
  const es = locale === "es";
  const [query,setQuery] = useState("");
  const [area,setArea] = useState("");
  const [kind,setKind] = useState("");
  const terms = normal(query).trim().split(/\s+/);
  const matching = rows.filter(r => (!area || r.area===area) && (!kind || r.kind===kind)
    && terms.every(t => normal([r.id,r.title,r.date,r.kind,r.area,r.scope].join(" ")).includes(t)));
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
    subtitle={es ? "Atlas de reinos, jurisdicciones y culturas jurídicas." : "An atlas of kingdoms, jurisdictions and legal cultures. Entries in Spanish."} /></div>}>
    <div className="mm-law">
      <div id="introduccion" lang="es" className="mx-auto mb-3 grid max-w-6xl gap-x-8 lg:grid-cols-2">
        <p>En 1011, el juez barcelonés Bonsom terminó de copiar su adaptación de un libro de leyes de los reyes visigodos. ¿Qué había perdurado, para entonces, del derecho que recogía aquel <a href="#H-BO">códice</a>? Podemos seguir la transmisión de sus disposiciones de un manuscrito a otro. Saber quién podía invocarlas ante un juez, y con qué efectos, exige otros testimonios.</p>
        <p>Los fueros de un concejo, las ordenanzas de una aljama o las actas de un litigio permiten seguir a las comunidades medievales allí donde defendían una costumbre, disputaban una jurisdicción o reconocían la autoridad de un juez. Reconstruir las continuidades y las rupturas en esas relaciones ayuda a explicar cómo se articularon los reinos y las coronas, y por qué la formación de monarquías territoriales como la Hispánica pudo dar cabida a ordenamientos distintos.</p>
      </div>
      <nav className="mm-bar" aria-label={es ? "Secciones del recurso" : "Resource sections"}>
        <a href="#trayectorias">{es ? "Cronología" : "Timeline"}</a><a href="#catalogo" onClick={()=>{const el=document.querySelector<HTMLDetailsElement>(".mm-index");if(el)el.open=true;}}>{es ? "Catálogo completo" : "Full catalogue"}</a><a href="#programa">{es ? "Programa" : "Research programme"}</a><a href="#debates">{es ? "Historiografía" : "Historiography"}</a>
      </nav>
      <LegalTrajectories/>
      <details className="mm-index" id="catalogo"><summary>{es ? "Explorar el catálogo completo" : "Explore the full catalogue"} · {rows.length}</summary>
        <h2>{es ? "Consultar las fichas" : "Browse entries"}</h2>
        <p lang="es">Cada fecha corresponde a la entidad descrita: acto, compilación, copia, edición u otro testimonio. Las horquillas se sitúan por su inicio. Las referencias posteriores a 1516 y las dataciones abiertas se consultan al final.</p>
        <div className="mm-filters">
          <label>{es ? "Buscar en el catálogo" : "Search the catalogue"}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} /></label>
          <label>{es ? "Área" : "Area"}<select value={area} onChange={e=>setArea(e.target.value)}><option value="">{es?"Todas":"All"}</option>{areas.map(a=><option key={a}>{a}</option>)}</select></label>
          <label>{es ? "Tipo de entidad" : "Entry type"}<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">{es?"Todos":"All"}</option>{kinds.map(k=><option key={k}>{k}</option>)}</select></label>
        </div>
        <div className="mm-status"><span aria-live="polite">{matching.length} / {rows.length} {es?"fichas":"entries"}</span><button onClick={reset}>{es?"Restablecer filtros":"Reset filters"}</button></div>
        <div className="mm-timeline" lang="es">
          <aside><nav aria-label="Saltar a un periodo">{groups.map((g,i)=>matching.some(r=>r.group===g) && <a key={g} href={"#periodo-"+i}>{g}</a>)}</nav></aside>
          <div>{groups.map((g,i)=><section key={g} id={"periodo-"+i} hidden={!matching.some(r=>r.group===g)}>
            <h3>{g}</h3><ol>{rows.filter(r=>r.group===g).map(r=><li key={r.id} hidden={!matches.has(r.id)}><Entry row={r}/></li>)}</ol>
          </section>)}</div>
        </div>
      </details>
      <section id="programa" className="mm-reading" lang="es" dangerouslySetInnerHTML={{__html:data.program}}/>
      <section id="debates" className="mm-reading" lang="es" dangerouslySetInnerHTML={{__html:data.debates}}/>
      <p className="mm-version">rc2 · 11 de diciembre de 2026</p>
    </div>
  </PageContainer>;
}
