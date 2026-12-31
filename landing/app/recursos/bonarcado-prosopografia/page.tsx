import BonarcadoAtlasPage from "@/views/bonarcado-atlas-page";

import AtlasPublication from "@/components/atlas/AtlasPublication";
import "@/components/atlas/AtlasPublication.css";

const record = {
  "filename": "Atlas_Bonarcado_2026.pdf",
  "title": "Atlas prosopográfico de la servidumbre y la sujeción personal en Bonárcado",
  "english": "Prosopographical Atlas of Servitude and Personal Bondage in Bonarcado",
  "es": "Atlas digital interactivo en español e inglés, publicado en México Medieval. Esta prosopografía reúne las afirmaciones sobre personas, grupos e instituciones en el condaghe de Santa Maria di Bonarcado. Las fichas permiten estudiar el parentesco, la servidumbre y la sujeción personal a partir de los testimonios documentales, su cronología y las relaciones entre sus protagonistas.",
  "en": "An interactive digital atlas published in Spanish and English by México Medieval. This prosopography brings together assertions about people, groups and institutions in the condaghe of Santa Maria di Bonarcado. The dossiers connect documentary evidence and chronology to the study of kinship, servitude and personal bondage.",
  "url": "https://www.mexicomedieval.org/recursos/bonarcado-prosopografia",
  "md5": "6b093cafa7cb9004101fb9d6b7470ad0",
  "doi": "10.5281/zenodo.25842703",
  "zen": "https://zenodo.org/records/25842703"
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
  title: "Atlas prosopográfico de la servidumbre y la sujeción personal en Bonárcado",
  description: "Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de los asientos del Condaghe de Sancta Maria de Bonárcado (Condaghe di Santa Maria di Bonarcado). El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.",
  alternates: { canonical: "https://www.mexicomedieval.org/recursos/bonarcado-prosopografia" },
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(work).replace(/</g,"\\u003c")}} />
    <AtlasPublication record={record} />
    <BonarcadoAtlasPage />
  </>;
}
