"use client";
import { createElement } from "react";
import Link from "next/link";
import Script from "next/script";
import { useTranslations } from "@/components/i18n/LocaleProvider";

export default function BonarcadoAtlasPage() {
 const {locale} = useTranslations();
 const t = (es:string,en:string) => locale === "en" ? en : es;
 return <main className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 lg:px-12">
 <Link href="/papers#research-resources" className="text-sm text-primary underline">{t("Papers y recursos","Papers and resources")}</Link>
 <header className="mt-5 border-b border-outline-variant/40 pb-6"><p className="font-label text-xs font-bold uppercase tracking-widest text-tertiary-fixed-dim">{t("Prosopografía relacional basada en factoides · Cerdeña medieval","Relational factoid prosopography · Medieval Sardinia")}</p><h1 className="mt-3 max-w-5xl font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">{t("Atlas prosopográfico de la servidumbre y la sujeción personal en Bonarcado","Prosopographical Atlas of Servitude and Personal Bondage in Bonarcado")}</h1><p className="mt-2 text-xl italic">Condaghe di Santa Maria di Bonarcado</p><p className="mt-3 text-sm">Hervin Fernández Aceves · 2026</p><p className="mt-4 max-w-4xl">{t("Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los asientos del Condaghe di Santa Maria di Bonarcado. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.","Explore servitude and relations of personal bondage in medieval Sardinia through the entries of the Condaghe di Santa Maria di Bonarcado. Relational factoid prosopography offers a way to study actions, familial and social ties, and the scope for agency under conditions of constrained autonomy.")}</p></header>
 {createElement("bonarcado-atlas",{lang: locale},t("Cargando el atlas…","Loading the atlas…"))}
 <Script src="/atlas/bonarcado/r16/view.js" strategy="afterInteractive" />
 </main>;
}
