"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "@/components/i18n/LocaleProvider";

const atlas = "/atlas/silki/r13/index.html";

export default function SilkiAtlasPage() {
  const { locale } = useTranslations();
  const en = locale === "en";
  const [ready, setReady] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch(atlas, { method: "HEAD", cache: "no-store" })
      .then((res) => { if (active) setReady(res.ok && (res.headers.get("content-type") || "").includes("text/html")); })
      .catch(() => { if (active) setReady(false); });
    return () => { active = false; };
  }, []);

  const title = en ? "Silki: a relational prosopographic atlas" : "Silki: atlas prosopográfico relacional";
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-8 lg:px-12">
      <Link href="/papers#research-resources" className="text-sm font-medium text-primary underline underline-offset-4">
        {en ? "Papers and resources" : "Papers y recursos"}
      </Link>
      <header className="mt-6 border-b border-outline-variant/40 pb-8">
        <p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">
          {en ? "Research database · Medieval Sardinia" : "Base de datos de investigación · Cerdeña medieval"}
        </p>
        <h1 className="mt-3 font-headline text-4xl font-bold leading-tight text-primary md:text-5xl">{title}</h1>
        <p className="mt-3 font-headline text-xl italic text-on-surface-variant">Condaghe di San Pietro di Silki</p>
        <p className="mt-4 text-sm text-on-surface-variant">Hervin Fernández Aceves · R13 · {en ? "December 2026" : "diciembre de 2026"}</p>
        <p className="mt-5 max-w-4xl leading-relaxed text-on-surface-variant">
          {en ? "Explore the documentary evidence for servos, ankillas and their social contexts through named and unnamed actors, kinship, dependency, litigation and other recorded relationships. The atlas distinguishes documentary occurrences from relational claims and preserves alternative identifications." : "Explore la evidencia documental sobre servos, ankillas y sus contextos sociales mediante actores nominales y anónimos, parentesco, dependencia, litigios y otras relaciones documentadas. El atlas distingue las presencias documentales de las afirmaciones relacionales y conserva las identificaciones alternativas."}
        </p>
      </header>
      <h2 className="mt-8 font-headline text-xl font-bold text-primary">{en ? "Scope of the complete R13 research database" : "Alcance de la base de investigación R13 completa"}</h2>
      <dl className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          [445, en ? "Documentary entries" : "Entradas documentales"],
          [3193, en ? "Working dossiers" : "Expedientes de trabajo"],
          [4078, en ? "Reference positions" : "Posiciones de referencia"],
          [1149, en ? "Binary assertions" : "Afirmaciones binarias"],
        ].map(([n,label]) => <div key={String(label)} className="border border-outline-variant/30 bg-white p-4"><dd className="font-headline text-3xl font-bold text-primary">{Number(n).toLocaleString(en ? "en-GB" : "es-MX")}</dd><dt className="mt-1 text-sm text-on-surface-variant">{label}</dt></div>)}
      </dl>
      <p className="mb-6 max-w-4xl text-sm text-on-surface-variant">
        {en ? "Dossiers do not correspond to unique individuals or a census of dependent people. Assertions may include allegations, negations and alternative readings." : "Los expedientes no equivalen a personas únicas ni constituyen un censo de dependientes. Las afirmaciones pueden incluir alegaciones, negaciones y lecturas alternativas."}
      </p>
      <section aria-labelledby="atlas-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 id="atlas-heading" className="font-headline text-2xl font-bold text-primary">{en ? "Explore the public selection" : "Explorar la selección pública"}</h2>
          {ready && <a className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-on-primary" href={atlas}>{en ? "Open full screen" : "Abrir a pantalla completa"}</a>}
        </div>
        <p className="mb-4 border-l-2 border-primary pl-4 text-sm text-on-surface-variant">{en ? "Interactive public selection: entries 442 and 243. The full research database, bulk exports and internal materials remain restricted. The explorer is currently in Spanish." : "Selección pública interactiva: entradas 442 y 243. La base completa, las exportaciones masivas y los materiales internos permanecen restringidos."}</p>
        {ready === true ? <>
          <nav className="mb-4 flex flex-wrap gap-4 text-sm text-primary" aria-label={en ? "Direct atlas links" : "Accesos directos al atlas"}>
            {[
              ["doc=442&view=red",en ? "Genealogy" : "Genealogía"],
              ["doc=243&view=red",en ? "Litigation and kinship" : "Litigio y parentesco"],
              ["doc=442&view=presencias",en ? "Documentary occurrences" : "Presencias documentales"],
              ["doc=442&view=fichas",en ? "Dossiers" : "Expedientes"],
              ["doc=442&view=docs",en ? "Document and time" : "Documento y tiempo"]
            ].map(([hash,label]) => <a key={hash} href={atlas+"#"+hash} className="underline underline-offset-4">{label}</a>)}
          </nav>
          <iframe src={atlas} title={title} className="h-[85vh] min-h-[620px] w-full border border-outline-variant/30 bg-white" />
        </> : <p role="status" className="border border-outline-variant/30 bg-white p-6 text-on-surface-variant">
          {ready === null ? (en ? "Checking atlas availability…" : "Comprobando disponibilidad del atlas…") : (en ? "The web distribution is awaiting installation. The catalogue record and methodology are available below." : "La distribución web está pendiente de instalación. La ficha y la metodología se encuentran disponibles a continuación.")}
        </p>}
      </section>
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="border border-outline-variant/30 bg-white p-6">
          <h2 className="font-headline text-2xl font-bold text-primary">{en ? "Method and scope" : "Método y alcance"}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">{en ? "The default scenario preserves conservative documentary identities. Binary assertions are distinct from co-occurrences in documents. The atlas retains roles, direction, polarity, alternative readings and source locators; the record's order is not automatically the chronology of the acts." : "El escenario predeterminado conserva las identidades documentales según el criterio conservador. Las afirmaciones binarias se distinguen de las coapariciones en documentos. El modelo de investigación conserva papeles, dirección, polaridad, lecturas alternativas y localizadores; el orden de registro no equivale automáticamente a la cronología de los actos."}</p>
          <p className="mt-3 text-sm text-on-surface-variant">{en ? "The web distribution excludes complete transcriptions, translations and editorial notes. No independent manuscript collation is claimed." : "La distribución web excluye transcripciones completas, traducciones y notas editoriales. No se afirma haber realizado un cotejo manuscrito independiente."}</p>
        </article>
        <article className="border border-outline-variant/30 bg-white p-6">
          <h2 className="font-headline text-2xl font-bold text-primary">{en ? "Citation and provenance" : "Citación y procedencia"}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">Fernández Aceves, Hervin. (2026). <em>{title}.</em> R13. México Medieval.</p>
          <p className="mt-3 text-sm"><a className="break-all text-primary underline" href="https://www.mexicomedieval.org/recursos/silki-prosopografia">https://www.mexicomedieval.org/recursos/silki-prosopografia</a></p>
          <p className="mt-4 text-sm text-on-surface-variant">{en ? "Source edition:" : "Edición de referencia:"} Metcalfe, Fernández Aceves and Virdis, <em>Vernacular Documents of Medieval Sardinia</em> (Brill, 2026), pp. 129–371. <a className="text-primary underline" href="https://doi.org/10.1163/9789004750951_004">DOI</a>.</p>
          <p className="mt-3 text-sm text-on-surface-variant">{en ? "The dataset DOI is not yet assigned. The source edition DOI above is not the dataset DOI." : "El DOI de la base de datos aún no se ha asignado. El DOI de la edición de referencia no corresponde a la base."}</p>
        </article>
      </section>
    </main>
  );
}
