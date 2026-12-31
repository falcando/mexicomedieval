export type LocalizedText = {
  es: string;
  en: string;
};

export type ResearchResource = {
  slug: string;
  href: string;
  icon: string;
  kicker: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  references?: { href: string; label: LocalizedText }[];
};

export const RESEARCH_RESOURCES: ResearchResource[] = [
  {
    slug: "silki-prosopografia",
    href: "/recursos/silki-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en Silki", en: "Prosopographical Atlas of Servitude and Personal Bondage in Silki" },
    description: {
      es: "Exploración de la servidumbre, la sujeción personal y los márgenes de agencia en condiciones de autonomía limitada mediante prosopografía relacional basada en factoides. Expedientes, redes, genealogías, cronologías y composición del Condaghe de Sanctu Petru de Silki (Condaghe di San Pietro di Silki).",
      en: "Explore servitude, personal bondage and the scope for agency under conditions of constrained autonomy through relational factoid prosopography. Dossiers, networks, genealogies, chronologies and the composition of the Condaghe de Sanctu Petru de Silki (Condaghe di San Pietro di Silki).",
    },
  },
  {
    slug: "bonarcado-prosopografia",
    href: "/recursos/bonarcado-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en Bonárcado", en: "Prosopographical Atlas of Servitude and Personal Bondage in Bonarcado" },
    description: {
      es: "Exploración de la servidumbre, la sujeción personal y los márgenes de agencia en condiciones de autonomía limitada mediante prosopografía relacional basada en factoides. Expedientes, redes, genealogías, cronologías y composición del Condaghe de Sancta Maria de Bonárcado (Condaghe di Santa Maria di Bonarcado).",
      en: "Explore servitude, personal bondage and the scope for agency under conditions of constrained autonomy through relational factoid prosopography. Dossiers, networks, genealogies, chronologies and the composition of the Condaghe de Sancta Maria de Bonarcado (Condaghe di Santa Maria di Bonarcado).",
    },
  },
  {
    slug: "trullas-prosopografia",
    href: "/recursos/trullas-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en Trullas", en: "Prosopographical Atlas of Servitude and Personal Bondage in Trullas" },
    description: {
      es: "Exploración de la servidumbre, la sujeción personal y los márgenes de agencia en condiciones de autonomía limitada mediante prosopografía relacional basada en factoides. Expedientes, redes, genealogías, cronologías y composición del Condaghe de Sanctu Nicola de Trullas (Condaghe di San Nicola di Trullas).",
      en: "Explore servitude, personal bondage and the scope for agency under conditions of constrained autonomy through relational factoid prosopography. Dossiers, networks, genealogies, chronologies and the composition of the Condaghe de Sanctu Nicola de Trullas (Condaghe di San Nicola di Trullas).",
    },
  },
  {
    slug: "salvennor-prosopografia",
    href: "/recursos/salvennor-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en Salvennor", en: "Prosopographical Atlas of Servitude and Personal Bondage in Salvennor" },
    description: {
      es: "Exploración de la servidumbre, la sujeción personal y los márgenes de agencia en condiciones de autonomía limitada mediante prosopografía relacional basada en factoides. Expedientes, redes, genealogías, cronologías y composición del Condaghe de Sanctu Michal de Salvennor (Condaghe di San Michele di Salvennor).",
      en: "Explore servitude, personal bondage and the scope for agency under conditions of constrained autonomy through relational factoid prosopography. Dossiers, networks, genealogies, chronologies and the composition of the Condaghe de Sanctu Michal de Salvennor (Condaghe di San Michele di Salvennor).",
    },
  },
  {
    slug: "bosove-prosopografia",
    href: "/recursos/bosove-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en Bosove", en: "Prosopographical Atlas of Servitude and Personal Bondage in Bosove" },
    description: {
      es: "Exploración de la servidumbre, la sujeción personal y los márgenes de agencia en condiciones de autonomía limitada mediante prosopografía relacional basada en factoides. Expedientes, redes, genealogías, cronologías y composición del Condaghe de Bosove (Condaghe di Barisone II di Torres).",
      en: "Explore servitude, personal bondage and the scope for agency under conditions of constrained autonomy through relational factoid prosopography. Dossiers, networks, genealogies, chronologies and the composition of the Condaghe de Bosove (Condaghe di Barisone II di Torres).",
    },
  },
  {
    slug: "carte-volgari-prosopografia",
    href: "/recursos/carte-volgari-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en las Carte volgari de Cálari", en: "Prosopographical Atlas of Servitude and Personal Bondage in the Carte volgari of Cálari" },
    description: {
      es: "Explora las relaciones de parentesco, dependencia y propiedad en las 21 cartas y los ocho suplementos de las Carte volgari de Cálari. Los expedientes, las redes y la cronología permiten distinguir las actuaciones de las personas de la historia de los documentos que las atestiguan.",
      en: "Explore kinship, dependency and property across the 21 charters and eight supplements of the Carte volgari of Cálari. Dossiers, networks and a timeline distinguish the actions of individuals from the history of the documents that record them.",
    },
  },
  {
    slug: "cds-fadda-piras-prosopografia",
    href: "/recursos/cds-fadda-piras-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en la documentación diplomática sarda", en: "Prosopographical Atlas of Servitude and Personal Bondage in Sardinian Charters" },
    description: { es: "Explora los vínculos de parentesco, dependencia y propiedad en el Codex diplomaticus Sardiniae y las ediciones de Fadda y Piras. La cronología permite distinguir la época de los iudicatos de los testimonios posteriores.", en: "Explore kinship, dependency and property in the Codex diplomaticus Sardiniae and the editions of Fadda and Piras. The timeline distinguishes the period of the iudicati from later evidence." },
  },
  {
    slug: "servidumbre-prosopografia",
    href: "/recursos/servidumbre-prosopografia",
    icon: "hub",
    kicker: { es: "Base de datos de investigación", en: "Research database" },
    title: { es: "Atlas prosopográfico de la servidumbre y la sujeción personal en la Cerdeña medieval", en: "Prosopographical Atlas of Servitude and Personal Dependence in Medieval Sardinia" },
    description: { es: "Explora los vínculos de parentesco, las prestaciones y las disputas por la libertad en la Cerdeña medieval. Cada expediente reúne los testimonios sobre una persona y permite consultar la procedencia y la cronología de cada afirmación.", en: "Explore kinship, service obligations and disputes over freedom in medieval Sardinia. Each dossier brings together the evidence for an individual and traces each assertion to its source and chronological context." },
  },
  {
    slug: "cronicas-conquista",
    href: "/recursos/cronicas-conquista",
    icon: "account_tree",
    kicker: { es: "Catálogo de investigación", en: "Research catalogue" },
    title: { es: "Crónicas y documentos de la conquista de México", en: "Chronicles and documents of the conquest of Mexico" },
    description: {
      es: "Catálogo cronológico y relacional de fuentes históricas textuales de la conquista de México, con fichas documentales, cronologías, grafos de relaciones, confrontación de testimonios y bibliografía.",
      en: "A chronological and relational catalogue of historical textual sources for the conquest of Mexico, with documentary entries, timelines, relationship graphs, comparative readings and bibliography. Research content currently in Spanish.",
    },
  },
  {
    slug: "culturas-normativas-hispanicas",
    href: "/recursos/culturas-normativas-hispanicas",
    icon: "menu_book",
    kicker: { es: "Catálogo de investigación", en: "Research catalogue" },
    title: {
      es: "Ley, fuero y costumbre",
      en: "Law, fueros and custom",
    },
    description: {
      es: "Atlas de los ordenamientos y las culturas jurídicas de las Hispanias, ca. 350–1516. Recorra seis periodos y consulte los ordenamientos de cada espacio político. Cada ficha indica qué afirmaciones sustenta la evidencia y permite seguir las relaciones con otros textos, testimonios y ediciones.",
      en: "An atlas of legal orders and cultures in the Hispanias, c. 350–1516. Follow six periods and explore the legal orders of each political setting. Entries identify the evidence for individual claims and trace links between texts, witnesses and editions.",
    },
  },
  {
    slug: "invasores-o-invitados",
    href: "/recursos/invasores-o-invitados",
    icon: "history_edu",
    kicker: {
      es: "Recurso documental e historiográfico",
      en: "Documentary and historiographical resource",
    },
    title: {
      es: "¿Invasores o invitados?",
      en: "Invaders or Invitees?",
    },
    description: {
      es: "Cronología crítica sobre la intervención de las autoridades romanas en la entrada, el desplazamiento y la presencia de pueblos extranjeros, ejércitos “bárbaros” y foederati dentro del Imperio. Incluye testimonios antiguos, bibliografía y controversias historiográficas.",
      en: "A source-critical chronology of Roman decisions concerning the entry, movement and presence of foreign peoples, ‘barbarian’ armies and foederati within the Empire, with ancient testimony and historiographical debate.",
    },
  },

  {
    slug: "legislacion-indiana",
    href: "/recursos/legislacion-indiana",
    icon: "account_balance",
    kicker: {
      es: "Recurso documental e historiográfico",
      en: "Documentary and historiographical resource",
    },
    title: {
      es: "Legislación y cultura normativa en las Indias hispánicas del siglo XVI",
      en: "Legislation and normative culture in the sixteenth-century Spanish Indies",
    },
    description: {
      es: "Línea del tiempo interactiva para distinguir normas promulgadas, legislación territorial, cedularios, proyectos recopiladores y recopilaciones sancionadas, con fuentes primarias e historiografía enlazadas.",
      en: "An interactive timeline distinguishing enacted royal norms, territorial legislation, cedularies, compilation projects, and sanctioned compilations, with linked primary sources and historiography.",
    },
  },
  {
    slug: "ontologia-relacional-factoids",
    href: "/recursos/ontologia-relacional-factoids",
    icon: "account_tree",
    kicker: {
      es: "Recurso metodológico de humanidades digitales",
      en: "Digital humanities research resource",
    },
    title: {
      es: "Ontología de Prosopografía Relacional basada en Factoids (RFPO)",
      en: "Relational Factoid Prosopography Ontology (RFPO)",
    },
    description: {
      es: "La Relational Factoid Prosopography Ontology (RFPO) formaliza en RDF/OWL el modelo de prosopografía relacional desarrollado por Hervin Fernández Aceves a partir de la FPO de John Bradley. Sus antecedentes están documentados en un artículo de EPOCH (2020) y en presentaciones académicas enlazadas. Versión de trabajo 0.1.",
      en: "The Relational Factoid Prosopography Ontology (RFPO) formalises Hervin Fernández Aceves's model of relational prosopography in RDF/OWL as an extension of John Bradley's FPO. Its background is documented in an EPOCH article (2020) and linked academic presentations. Working version 0.1.",
    },
    references: [
      { href: "https://www.epoch-magazine.com/post/what-can-we-learn-from-the-semantic-web-to-revamp-our-historical-research", label: { es: "Artículo en EPOCH (2020)", en: "EPOCH article (2020)" } },
      { href: "https://www.academia.edu/24429003/The_Uncharted_Networks_of_a_Chartered_Territory_Diplomatic_Evidence_and_Relational_Sociology_for_the_Norman_Kingdom_of_Sicily", label: { es: "Presentación del modelo relacional", en: "Relational model presentation" } },
      { href: "https://www.dissinet.cz/news/events-calendar/616919u-online-lecture-an-adapted-ontology-for-a-prosopography-of-medieval-sardinia-rdf-schemes-owl-and-an-open-linked-database", label: { es: "Conferencia sobre la ontología (2022)", en: "Ontology lecture (2022)" } },
    ],
  },

];

export function getResearchResource(slug: string): ResearchResource | undefined {
  return RESEARCH_RESOURCES.find((resource) => resource.slug === slug);
}
