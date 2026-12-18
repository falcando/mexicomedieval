"use client";
import { useEffect, useRef } from "react";
import PageContainer from "@/components/layout/PageContainer";
import { useTranslations } from "@/components/i18n/LocaleProvider";
import data from "@/lib/data/conquista-catalogue.json";
import { englishCatalogue } from "@/lib/data/conquista-display";
import { mountCatalogue } from "@/lib/conquista-catalogue-engine";
import "./conquista-catalogue.css";

export function ConquistaCataloguePage() {
  const { locale } = useTranslations();
  const root = useRef<HTMLDivElement>(null);
  const state = useRef({});
  useEffect(() => { if (root.current) return mountCatalogue(root.current, locale === "en" ? englishCatalogue : data, locale, state.current); }, [locale]);
  return (
    <PageContainer
      pretitle={locale === "es" ? "Catálogo de investigación" : "Research catalogue"}
      title={locale === "es" ? "Crónicas y documentos de la conquista de México" : "Chronicles and documents of the conquest of Mexico"}
      subtitle={locale === "es" ? "Catálogo cronológico y relacional de fuentes históricas textuales." : "A chronological and relational catalogue of historical textual sources."}
    >
      {locale === "en" && <p className="mb-6 text-sm text-on-surface-variant">The catalogue entries, chronology and recorded relationships are available in English. Original work titles, quotations, archive locators and provenance references are retained in their source languages.</p>}
      <div ref={root} className="conquista-catalogue" lang={locale}>
        <div className="stats" id="stats" />
        <nav className="cc-tabs" id="nav" aria-label={locale === "es" ? "Secciones del catálogo" : "Catalogue sections"} />
        <div id="main" />
        <p className="cc-footer">{locale === "es" ? "Los enlaces externos no son copias locales." : "External links are not local copies."}</p>
      </div>
    </PageContainer>
  );
}
