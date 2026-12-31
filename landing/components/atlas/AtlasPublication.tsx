"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "@/components/i18n/LocaleProvider";

export type Publication = {
  title: string; english: string; url: string; doi: string; zen: string;
  filename: string; md5: string; es: string; en: string;
};

const orcid = "https://orcid.org/0000-0002-9800-5277";
const licence = "https://creativecommons.org/licenses/by-nc-sa/4.0/";

export default function AtlasPublication({ record: r }: { record: Publication }) {
  const { locale } = useTranslations();
  const en = locale === "en";
  const t = (a: string,b: string) => en ? b : a;
  const [notice, setNotice] = useState("");
  const [manual, setManual] = useState("");
  const panel = useRef<HTMLDetailsElement>(null);
  const address = r.url + "#registro";
  const doi = "https://doi.org/" + r.doi;
  const title = t(r.title,r.english);
  const kind = t("Atlas digital interactivo","Interactive digital atlas");
  const citation = "Fernández Aceves, Hervin (2026). " + title + " [" + kind + "]. México Medieval. " + doi;
  const evidence = [r.title,r.english,"Fernández Aceves, Hervin",orcid,"2026","México Medieval",kind,"Zenodo · v1 · CC BY-NC-SA 4.0",r.doi,doi,r.zen,address,t(r.es,r.en)].join("\n");
  const pdf = r.zen + "/files/" + encodeURIComponent(r.filename) + "?download=1";
  useEffect(() => {
    const reveal = () => {
      if (location.hash === "#registro" && panel.current) {
        panel.current.open = true;
        panel.current.scrollIntoView({block:"start"});
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  useEffect(()=>{setNotice("");setManual("")},[locale]);
  async function copy(value: string, message: string) {
    try {
      await navigator.clipboard.writeText(value);
      setManual(""); setNotice(message);
    } catch {
      setManual(value); setNotice(t("Selecciona y copia el texto.","Select and copy the text."));
    }
  }
  function download(format: "ris"|"bib") {
    const text = format==="ris" ? [
      "TY  - ELEC","AU  - Fernández Aceves, Hervin","TI  - "+r.title,"TT  - "+r.english,
      "PY  - 2026","PB  - México Medieval","DO  - "+r.doi,"UR  - "+r.url,
      "L2  - "+r.zen,"LA  - Spanish","LA  - English","M3  - "+kind,"ER  - ",""
    ].join("\r\n") : [
      "@misc{FernandezAceves2026"+r.doi.split(".").pop()+",",
      "  author = {Fernández Aceves, Hervin},","  title = {{"+r.title+"}},",
      "  year = {2026},","  publisher = {México Medieval},","  doi = {"+r.doi+"},",
      "  url = {"+r.url+"},","  note = {"+kind+" · ES / EN}","}",""
    ].join("\n");
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
    link.download=r.filename.replace(/\.pdf$/, "."+format);
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),3000);
  }
  return <details ref={panel} id="registro" className="mm-record" lang={en?"en":"es"}>
    <summary>
      <span>{t("Ficha de publicación y cita","Publication record and citation")}</span>
      <span className="mm-doi">DOI · {r.doi}</span>
    </summary>
    <div className="mm-content">
      <p className="mm-type">{kind} · México Medieval · 2026 · ES / EN</p>
      <h2 className="font-headline">{title}</h2>
      <p lang={en?"es":"en"}>{t(r.english,r.title)}</p>
      <p><a href={orcid}>Hervin Fernández Aceves</a> · ORCID 0000-0002-9800-5277</p>
      <p>{t(r.es,r.en)}</p>
      <h3>{t("Cómo citar","How to cite")}</h3>
      <blockquote>{citation}</blockquote>
      <div className="mm-actions">
        <button type="button" onClick={()=>copy(citation,t("Cita copiada","Citation copied"))}>{t("Copiar cita","Copy citation")}</button>
        <button type="button" onClick={()=>copy(r.doi,t("DOI copiado","DOI copied"))}>{t("Copiar DOI","Copy DOI")}</button>
        <button type="button" onClick={()=>copy(address,t("Enlace copiado","Link copied"))}>{t("Copiar enlace a la ficha","Copy record link")}</button>
        <button type="button" onClick={()=>copy(evidence,t("Ficha copiada","Record copied"))}>{t("Copiar ficha","Copy record")}</button>
        <button type="button" onClick={()=>download("ris")}>RIS</button>
        <button type="button" onClick={()=>download("bib")}>BibTeX</button>
        <button type="button" onClick={()=>window.print()}>{t("Imprimir ficha / PDF","Print record / PDF")}</button>
      </div>
      <div role="status" aria-live="polite">{notice}</div>
      {manual && <textarea readOnly value={manual} aria-label={t("Texto para copiar","Text to copy")} onFocus={e=>e.currentTarget.select()} />}
      <h3>{t("Verificación documental","Documentary verification")}</h3>
      <dl>
        <dt>DOI</dt><dd><a href={doi}>{doi}</a></dd>
        <dt>{t("Registro","Record")}</dt><dd><a href={r.zen}>{r.zen}</a> · {t("Publicación / Otra","Publication / Other")} · v1</dd>
        <dt>{t("Atlas en línea","Online atlas")}</dt><dd><a href={r.url}>{r.url}</a></dd>
        <dt>{t("Presentación bilingüe","Bilingual overview")}</dt><dd><a href={pdf}>{r.filename}</a></dd>
        <dt>{t("Huella del PDF","PDF checksum")}</dt><dd><code>MD5 · {r.md5}</code></dd>
        <dt>{t("Licencia","Licence")}</dt><dd><a href={licence}>CC BY-NC-SA 4.0</a></dd>
      </dl>
      <p>{t("La ficha de Zenodo permite cotejar autoría, año, título, método y archivo depositado. La huella corresponde al PDF. El atlas interactivo se consulta en México Medieval.","The Zenodo record documents authorship, year, title, method and the deposited file. The checksum identifies the PDF. México Medieval hosts the interactive atlas.")}</p>
      <h3>{t("Método y trazabilidad","Method and traceability")}</h3>
      <p>{t("A partir del modelo de ","Building on the factoid model of ")}<a href="https://doi.org/10.1093/llc/fqi022">John Bradley {t("y","and")} Harold Short</a>{t(", Hervin Fernández Aceves distingue el factoide atribucional del relacional. El primero registra lo que un testimonio atribuye a un referente. El segundo precisa a quiénes vincula la fuente, de qué forma y en qué circunstancias. Para comprobar una afirmación, localiza su ficha y coteja el identificador, el pasaje y la datación. ",", Hervin Fernández Aceves distinguishes attributional from relational factoids. The former record what a source attributes to a referent. The latter identify whom it connects, how and under what circumstances. To verify a claim, locate its record and check the identifier, passage and dating. ")}<a href="https://www.mexicomedieval.org/recursos/ontologia-relacional-factoids">RFPO</a></p>
    </div>
  </details>;
}
