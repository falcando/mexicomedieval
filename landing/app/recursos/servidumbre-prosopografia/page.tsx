import ServidumbreAtlasPage from "@/views/servidumbre-atlas-page";

import AtlasPublication from "@/components/atlas/AtlasPublication";
import "@/components/atlas/AtlasPublication.css";

const record = {
  "filename": "Atlas_Servidumbre_I18_2026.pdf",
  "title": "Atlas prosopográfico de la servidumbre y la sujeción personal en la Cerdeña medieval",
  "english": "Prosopographical Atlas of Servitude and Personal Dependence in Medieval Sardinia",
  "es": "Atlas digital interactivo en español e inglés, publicado en México Medieval. La I18 integra 44.638 factoides de 1.498 asientos de Silki, Bonarcado, Trullas, Salvennor, Bosove, las Carte volgari de Cálari y el Diplomatario sardo. Cada ficha distingue procedencia documental, contexto territorial y localización concreta. La inclusión en el atlas no determina por sí sola la condición servil.",
  "en": "An interactive digital atlas published in Spanish and English by México Medieval. I18 integrates 44,638 factoids from 1,498 entries across seven corpora. Records distinguish documentary provenance, territorial setting and specific location. Inclusion in the atlas does not in itself establish unfree status.",
  "url": "https://www.mexicomedieval.org/recursos/servidumbre-prosopografia",
  "md5": "c069f19de6634f1b24b9a6c35595754d",
  "doi": "10.5281/zenodo.25842725",
  "zen": "https://zenodo.org/records/25842725"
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
  title: "Atlas prosopográfico de la servidumbre y la sujeción personal en la Cerdeña medieval",
  description: "Explora los vínculos de parentesco, las prestaciones y las disputas por la libertad en la Cerdeña medieval. Cada expediente reúne los testimonios sobre una persona y permite consultar la procedencia y la cronología de cada afirmación.",
  alternates: { canonical: "https://www.mexicomedieval.org/recursos/servidumbre-prosopografia" },
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(work).replace(/</g,"\\u003c")}} />
    <AtlasPublication record={record} />
    <ServidumbreAtlasPage />
  </>;
}
