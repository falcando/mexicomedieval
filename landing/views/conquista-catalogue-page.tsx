"use client";
import { useEffect, useRef } from "react";
import PageContainer from "@/components/layout/PageContainer";
import { useTranslations } from "@/components/i18n/LocaleProvider";
import data from "@/lib/data/conquista-catalogue.json";
import { mountCatalogue } from "@/lib/conquista-catalogue-engine";
import "./conquista-catalogue.css";

export function ConquistaCataloguePage() {
  const { locale } = useTranslations();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { if (root.current) mountCatalogue(root.current, data); }, []);
  return (
    <PageContainer
      pretitle={locale === "es" ? "Catálogo de investigación · v0.2.0" : "Research catalogue · v0.2.0"}
      title={locale === "es" ? "Crónicas y documentos de la conquista de México" : "Chronicles and documents of the conquest of Mexico"}
      subtitle={locale === "es" ? "Catálogo crítico, cronológico y relacional de fuentes históricas." : "A critical, chronological and relational catalogue of historical sources."}
    >
      {locale === "en" && <p className="mb-6 text-sm text-on-surface-variant">The research catalogue and its source descriptions are currently available in Spanish.</p>}
      <div ref={root} className="conquista-catalogue" lang="es">
        <div className="stats" id="stats" />
        <nav className="cc-tabs" id="nav" aria-label="Secciones del catálogo" />
        <div id="main" />
        <p className="cc-footer">Versión preliminar de investigación · 12 de diciembre de 2026 · Los enlaces externos no son copias locales. Sin DOI.</p>
      </div>
    </PageContainer>
  );
}
