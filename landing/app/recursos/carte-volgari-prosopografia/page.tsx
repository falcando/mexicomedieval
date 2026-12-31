import CarteAtlasPage from "@/views/carte-atlas-page";

import AtlasPublication from "@/components/atlas/AtlasPublication";
import "@/components/atlas/AtlasPublication.css";

const record = {
  "filename": "Atlas_Carte_volgari_2026.pdf",
  "title": "Atlas prosopográfico de la servidumbre y la sujeción personal en las Carte volgari de Cálari",
  "english": "Prosopographical Atlas of Servitude and Personal Bondage in the Carte volgari of Cálari",
  "es": "Atlas digital interactivo en español e inglés, publicado en México Medieval. Prosopografía de las 21 cartas y los ocho suplementos de las Carte volgari de Cálari. Permite reconstruir vínculos de parentesco, dependencia y propiedad, distinguiendo la fecha de las actuaciones de la historia de los documentos.",
  "en": "An interactive digital atlas published in Spanish and English by México Medieval. A prosopography of the 21 charters and eight supplements of the Carte volgari of Cálari. It traces kinship, dependence and property while distinguishing the dating of acts from the history of the documents.",
  "url": "https://www.mexicomedieval.org/recursos/carte-volgari-prosopografia",
  "md5": "95f93066d7fabe2f633d791ff39387c6",
  "doi": "10.5281/zenodo.25842658",
  "zen": "https://zenodo.org/records/25842658"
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
  title: "Atlas prosopográfico de la servidumbre y la sujeción personal en las Carte volgari de Cálari",
  description: "Explora la servidumbre y las relaciones de sujeción personal en la Cerdeña medieval a través de las 21 cartas y los ocho suplementos de las Carte volgari de Cálari. El modelo de prosopografía relacional basada en factoides permite estudiar las actuaciones, los vínculos familiares y sociales, y los márgenes de agencia de las personas en situaciones de autonomía limitada.",
  alternates: { canonical: "https://www.mexicomedieval.org/recursos/carte-volgari-prosopografia" },
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(work).replace(/</g,"\\u003c")}} />
    <AtlasPublication record={record} />
    <CarteAtlasPage />
  </>;
}
