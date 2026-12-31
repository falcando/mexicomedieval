import SalvennorAtlasPage from "@/views/salvennor-atlas-page";

import AtlasPublication from "@/components/atlas/AtlasPublication";
import "@/components/atlas/AtlasPublication.css";

const record = {
  "filename": "Atlas_Salvennor_2026.pdf",
  "title": "Atlas prosopográfico de la servidumbre y la sujeción personal en Salvennor",
  "english": "Prosopographical Atlas of Servitude and Personal Bondage in Salvennor",
  "es": "Atlas digital interactivo en español e inglés, publicado en México Medieval. Esta prosopografía reúne las afirmaciones sobre personas, grupos e instituciones en el condaghe de San Michele di Salvennor. Las fichas permiten estudiar el parentesco, la servidumbre y la sujeción personal a partir de los testimonios documentales, su cronología y las relaciones entre sus protagonistas.",
  "en": "An interactive digital atlas published in Spanish and English by México Medieval. This prosopography brings together assertions about people, groups and institutions in the condaghe of San Michele di Salvennor. The dossiers connect documentary evidence and chronology to the study of kinship, servitude and personal bondage.",
  "url": "https://www.mexicomedieval.org/recursos/salvennor-prosopografia",
  "md5": "13571e29e100718aa7d5ef233a8e3749",
  "doi": "10.5281/zenodo.25842640",
  "zen": "https://zenodo.org/records/25842640"
};
const work = {
  "@context": "https://schema.org", "@type": "CreativeWork",
  "@id": "https://doi.org/"+record.doi, identifier: record.doi,
  name: record.title, alternateName: record.english, description: record.es,
  author: { "@type": "Person", name: "Hervin Fernández Aceves", "@id": "https://orcid.org/0000-0002-9800-5277" },
  datePublished: "2026", publisher: { "@type": "Organization", name: "México Medieval" },
  inLanguage: ["es","en"], genre: "Atlas digital interactivo", url: record.url,
  mainEntityOfPage: record.url, sameAs: record.zen,
  license: "https://creativecommons.org/licenses/by-nc-sa/4.0/"
};

export const metadata = {
  other: {
    citation_title: record.title, citation_author: "Fernández Aceves, Hervin",
    citation_publication_date: "2026", citation_doi: record.doi,
    citation_publisher: "México Medieval", citation_public_url: record.url,
    "DC.type": "InteractiveResource", "DC.identifier": "https://doi.org/"+record.doi,
    "DC.title": record.title, "DC.creator": "Fernández Aceves, Hervin", "DC.date": "2026"
  },
  title: "Atlas prosopográfico de la servidumbre y la sujeción personal en Salvennor",
  description: "Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de las entradas del Condaghe de Sanctu Michal de Salvennor (Condaghe di San Michele di Salvennor). El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.",
  alternates: { canonical: "https://www.mexicomedieval.org/recursos/salvennor-prosopografia" },
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(work).replace(/</g,"\\u003c")}} />
    <AtlasPublication record={record} />
    <SalvennorAtlasPage />
  </>;
}
