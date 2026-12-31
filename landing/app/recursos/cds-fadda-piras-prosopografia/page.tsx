import CdsAtlasPage from "@/views/cds-atlas-page";
import AtlasPublication from "@/components/atlas/AtlasPublication";
import "@/components/atlas/AtlasPublication.css";

const record = {
  "filename": "Atlas_Diplomatario_sardo_2026.pdf",
  "title": "Diplomatario sardo. Atlas prosopográfico de la servidumbre y la sujeción personal en la documentación diplomática sarda",
  "english": "Prosopographical Atlas of Servitude and Personal Bondage in Sardinian Charters",
  "es": "Atlas digital interactivo en español e inglés, publicado en México Medieval. El Diplomatario sardo reúne testimonios del Codex diplomaticus Sardiniae y de las ediciones de Fadda y Piras para estudiar parentesco, dependencia y propiedad. Su cronología distingue la época de los judicados de los testimonios posteriores.",
  "en": "An interactive digital atlas published in Spanish and English by México Medieval. Sardinian Charters draws on the Codex diplomaticus Sardiniae and the editions of Fadda and Piras to examine kinship, dependence and property. The chronology distinguishes the period of the iudicati from later evidence.",
  "url": "https://www.mexicomedieval.org/recursos/cds-fadda-piras-prosopografia",
  "md5": "d8d6aed24ebf937d8cb2272eecda197d",
  "doi": "10.5281/zenodo.25842723",
  "zen": "https://zenodo.org/records/25842723"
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
 title: "Atlas prosopográfico de la servidumbre y la sujeción personal en la documentación diplomática sarda",
 description: "Explora los vínculos de parentesco, dependencia y propiedad en el Codex diplomaticus Sardiniae y las ediciones de Fadda y Piras. La cronología permite distinguir la época de los iudicatos de los testimonios posteriores.",
 alternates: {canonical: "https://www.mexicomedieval.org/recursos/cds-fadda-piras-prosopografia"},
};
export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(work).replace(/</g,"\\u003c")}} />
    <AtlasPublication record={record} />
    <CdsAtlasPage />
  </>;
}
