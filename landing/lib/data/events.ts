import type { Locale } from "@/lib/i18n-config";

import type {
  EventsPageResponse,
  SiteEvent,
  SiteEventCtaIcon,
} from "@/lib/types/event";

type EventInformation = {
  title: string;
  description: string;
  institution?: string;
  category: string;
  format?: string;
  footerNote?: string;
  ctaLabel?: string;
};

type EventSource = {
  catalogId: string;
  spotlightImage?: string;
  spotlightImageAlt?: string;
  images?: string[];
  originalImages?: string[];
  date?: string;
  endDate?: string;
  startsAt?: string;
  endsAt?: string;
  active?: boolean;
  confirmed?: boolean;
  ctaIcon?: SiteEventCtaIcon;
  ctaKey: string;
  href?: string;
  information: Record<Locale, EventInformation>;
};

export const EVENTS: EventSource[] = [
  {
    catalogId: "carlos-acosta-libro-de-horas-2027",
    date: "2027-01-20",
    startsAt: "2027-01-20T18:00:00-06:00",
    confirmed: true,
    active: false,
    images: ["/images/carlos-acosta-libro-de-horas-2027.webp"],
    originalImages: ["/images/carlos-acosta-libro-de-horas-2027.webp"],
    ctaKey: "",
    information: {
      es: {
        title: "Las muy ricas horas del duque de Berry: ¿Cómo era un libro de horas medieval?",
        category: "Masterclass · Evento recomendado",
        format: "En línea por Zoom · modalidad grabada",
        institution: "Prof. Carlos Acosta",
        description: "Una actividad que recomiendo de mi colega y amigo Carlos Acosta: una masterclass sobre los libros de horas medievales a partir de uno de sus ejemplos más célebres, Las muy ricas horas del duque de Berry. Informes: 55 71 82 78 11.",
        footerNote: "Miércoles 20 de enero de 2027 · 18:00 h (hora del centro de México)",
      },
      en: {
        title: "The Very Rich Hours of the Duke of Berry: What was a medieval book of hours like?",
        category: "Masterclass · Recommended event",
        format: "Online via Zoom · recorded option",
        institution: "Prof. Carlos Acosta",
        description: "A recommended event by my colleague and friend Carlos Acosta: a masterclass on medieval books of hours through one of their most celebrated examples, the Très Riches Heures of the Duke of Berry. Enquiries: +52 55 71 82 78 11.",
        footerNote: "Wednesday 20 January 2027 · 18:00 (Central Mexico time)",
      },
    },
  },
  {
    catalogId: "laboratorio-microhistorias-2027",
    date: "2027-02-17",
    endDate: "2027-06-09",
    startsAt: "2027-02-17T17:00:00-06:00",
    endsAt: "2027-06-09T18:30:00-06:00",
    confirmed: true,
    active: false,
    ctaIcon: "arrow",
    ctaKey: "",
    href: "https://coljal.mx/wp-content/uploads/2026/12/Laboratorio-de-microhistorias-1.pdf",
    images: ["/images/laboratorio-microhistorias-2027.webp"],
    information: {
      es: {
        title: "Laboratorio de Microhistorias – primer ciclo 2027",
        category: "Laboratorio de investigación",
        format: "Presencial · seis sesiones",
        institution: "El Colegio de Jalisco",
        description: "Dirigido a historiadores y estudiantes de Historia y coordinado por el Dr. Hervin Fernández Aceves, el Laboratorio examina la microhistoria como práctica concreta de investigación histórica, más allá de sus declaraciones programáticas. Se discutirán obras de Carlo Ginzburg, Luis González y González, Natalie Zemon Davis, Giovanni Levi, Edoardo Grendi y Simona Cerutti, atendiendo a sus fuentes, estrategias de análisis, escalas de observación, alcances y límites. Lectura compartida y discusión abierta, sin ponencias. Convocatoria abierta con registro previo: hefernandez@up.edu.mx.",
        footerNote: "17 de febrero, 10 de marzo, 7 y 28 de abril, 19 de mayo y 9 de junio de 2027 · miércoles, 17:00–18:30 h · El Colegio de Jalisco, Zapopan",
        ctaLabel: "Consultar programa (PDF)",
      },
      en: {
        title: "Microhistories Laboratory – first cycle 2027",
        category: "Research workshop",
        format: "In person · six sessions",
        institution: "El Colegio de Jalisco",
        description: "Aimed at historians and History students and coordinated by Dr Hervin Fernández Aceves, the Laboratory examines microhistory as a concrete practice of historical research, beyond programmatic statements. Shared readings and open discussion of works by Carlo Ginzburg, Luis González y González, Natalie Zemon Davis, Giovanni Levi, Edoardo Grendi and Simona Cerutti focus on sources, analytical strategies, scales of observation, explanatory scope and limitations. Open registration: hefernandez@up.edu.mx.",
        footerNote: "17 February, 10 March, 7 and 28 April, 19 May and 9 June 2027 · Wednesdays, 17:00–18:30 · El Colegio de Jalisco, Zapopan",
        ctaLabel: "View programme (PDF, Spanish)",
      },
    },
  },
  {
    catalogId: "vernacular-sardinia-fil-up-2026",
    date: "2026-11-29",
    startsAt: "2026-11-29T16:00:00-06:00",
    endsAt: "2026-11-29T17:15:00-06:00",
    active: false,
    confirmed: true,
    images: ["/images/vernacular-sardinia-up-2026.webp"],
    originalImages: ["/images/vernacular-sardinia-up-2026-original.png"],
    ctaKey: "",
    information: {
      es: {
        title: "Presentación de Vernacular Documents of Medieval Sardinia en la FIL Guadalajara – Universidad Panamericana",
        category: "Presentación de libro",
        format: "Presencial",
        institution: "Universidad Panamericana · FIL Guadalajara 2026",
        description: "Presentación del libro Vernacular Documents of Medieval Sardinia: Editions and English Translations of the Carte volgari, the Condaghes of Silki and Bonárcado, and the Carta de Logu of Arborea. Participan el autor, Dr. Hervin Fernández Aceves, y los presentadores Dr. Aristarco Regalado Pinedo y Lic. David Contreras Sánchez. Modera la Dra. Luz María Álvarez Villalobos. Lugar: estand I28 de la Universidad Panamericana, área nacional de la Feria Internacional del Libro de Guadalajara.",
        footerNote: "Domingo 29 de noviembre de 2026 · 16:00–17:15 h · FIL Guadalajara, estand I28 de la Universidad Panamericana (área nacional)",
      },
      en: {
        title: "Vernacular Documents of Medieval Sardinia – Book launch at the Guadalajara International Book Fair (Universidad Panamericana)",
        category: "Book launch",
        format: "In person",
        institution: "Universidad Panamericana · Guadalajara International Book Fair 2026",
        description: "Presentation of Vernacular Documents of Medieval Sardinia: Editions and English Translations of the Carte volgari, the Condaghes of Silki and Bonárcado, and the Carta de Logu of Arborea. Featuring author Dr Hervin Fernández Aceves and discussants Dr Aristarco Regalado Pinedo and David Contreras Sánchez; chaired by Dr Luz María Álvarez Villalobos. Venue: Universidad Panamericana stand I28, national exhibition area, Guadalajara International Book Fair.",
        footerNote: "Sunday 29 November 2026 · 16:00–17:15 · Guadalajara International Book Fair, stand I28 (national area)",
      },
    },
  },
  {
    catalogId: "vernacular-sardinia-colegio-jalisco-2026",
    date: "2026-12-04",
    startsAt: "2026-12-04T13:00:00-06:00",
    active: false,
    confirmed: true,
    images: ["/images/vernacular-sardinia-coljal-2026.webp"],
    originalImages: ["/images/vernacular-sardinia-coljal-2026-original.jpg"],
    ctaKey: "",
    information: {
      es: {
        title: "Presentación de Vernacular Documents of Medieval Sardinia en la FIL Guadalajara – Derecho a Saber, de El Colegio de Jalisco",
        category: "Presentación de libro",
        format: "Presencial",
        institution: "Derecho a Saber, de El Colegio de Jalisco · FIL Guadalajara 2026",
        description: "Presentación del libro Vernacular Documents of Medieval Sardinia, de Alex Metcalfe, Hervin Fernández Aceves y Maurizio Virdis. Participan David Contreras Sánchez, Cristóbal Margarito Durán Moncada y Hervin Fernández Aceves. Modera Ixchel Nacdul Ruiz Anguiano. Lugar: estand L46 de Derecho a Saber, de El Colegio de Jalisco, área de editoriales universitarias de la Feria Internacional del Libro de Guadalajara.",
        footerNote: "Viernes 4 de diciembre de 2026 · 13:00 h · FIL Guadalajara, estand L46 de Derecho a Saber, de El Colegio de Jalisco (área de editoriales universitarias)",
      },
      en: {
        title: "Vernacular Documents of Medieval Sardinia – Book launch at the Guadalajara International Book Fair (Derecho a Saber, de El Colegio de Jalisco)",
        category: "Book launch",
        format: "In person",
        institution: "Derecho a Saber, de El Colegio de Jalisco · Guadalajara International Book Fair 2026",
        description: "Presentation of Vernacular Documents of Medieval Sardinia, by Alex Metcalfe, Hervin Fernández Aceves and Maurizio Virdis. With David Contreras Sánchez, Cristóbal Margarito Durán Moncada and Hervin Fernández Aceves; chaired by Ixchel Nacdul Ruiz Anguiano. Venue: stand L46, Derecho a Saber, de El Colegio de Jalisco, university publishers' area, Guadalajara International Book Fair.",
        footerNote: "Friday 4 December 2026 · 13:00 · Guadalajara International Book Fair, stand L46, Derecho a Saber, de El Colegio de Jalisco (university publishers' area)",
      },
    },
  },
  {
    catalogId: "masterclass-pensar-maquinas-2026",
    date: "2026-11-26",
    startsAt: "2026-11-26T18:00:00-06:00",
    endsAt: "2026-11-26T19:30:00-06:00",
    active: true,
    confirmed: true,
    ctaIcon: "arrow",
    information: {
      es: {
        title: "Pensar con, sin y a pesar de las máquinas: el giro digital en las humanidades y los desafíos de la inteligencia artificial",
        category: "Masterclass",
        format: "Modalidad virtual",
        description:
          "Masterclass impartida por el Dr. Hervin Fernández Aceves en el marco de Educación Continua de El Colegio de Jalisco. Una reflexión crítica sobre el giro digital en las humanidades, los desafíos de la inteligencia artificial para la investigación y la producción de conocimiento, y lo que significa pensar con, sin y a pesar de las máquinas.",
        institution: "El Colegio de Jalisco · Educación Continua",
        footerNote: "26 de noviembre de 2026 · 18:00 h",
        ctaLabel: "Ver presentación",
      },
      en: {
        title: "Thinking with, without and despite machines: the digital turn in the humanities and the challenges of artificial intelligence",
        category: "Masterclass",
        format: "Online",
        description:
          "A masterclass delivered by Dr Hervin Fernández Aceves as part of El Colegio de Jalisco's Continuing Education programme. A critical reflection on the digital turn in the humanities, the challenges artificial intelligence poses for research and the production of knowledge, and what it means to think with, without and despite machines.",
        institution: "El Colegio de Jalisco · Continuing Education",
        footerNote: "26 November 2026 · 18:00",
        ctaLabel: "View presentation",
      },
    },
    ctaKey: "",
    href: "/presentations/humanidades-digitales-e-inteligencia-artificial-2026.pdf",
  },
  {
    catalogId: "las-cruzadas-divulgacion-2026",
    active: true,
    confirmed: true,
    ctaIcon: "arrow",
    information: {
      es: {
        title: "Las Cruzadas, 1095–1291",
        category: "Charla de divulgación",
        format: "Conversación histórica",
        description:
          "Una conversación en un encuentro privado para recorrer las cruzadas más allá de sus tópicos: por qué comenzaron, quiénes participaron, cómo se construyeron los estados cruzados y por qué su memoria sigue pesando sobre nuestra imagen de la Edad Media. Una tarde de mapas, crónicas y castillos para hablar de guerra, fe, política y encuentros entre mundos.",
        footerNote: "5 de octubre de 2026 — por la tarde",
        ctaLabel: "Ver presentación",
      },
      en: {
        title: "The Crusades, 1095–1291",
        category: "Public history talk",
        format: "Historical conversation",
        description:
          "A conversation at a private gathering that moves beyond familiar clichés about the Crusades: why they began, who took part, how the Crusader states were built, and why their memory still shapes our image of the Middle Ages. An afternoon of maps, chronicles, and castles exploring war, faith, politics, and encounters between worlds.",
        footerNote: "5 October 2026 — afternoon",
        ctaLabel: "View presentation",
      },
    },
    ctaKey: "",
    href: "https://drive.google.com/file/d/1VHrzFdzLsXEN_BXnLKAw6ZxbU7Dqk4Ky/view",
  },
  {
    catalogId: "jornadas-iberoamericanas-redes-trasatlanticas-2026",
    confirmed: true,
    images: [
      "/images/jornadas-iberoamericanas-2026-general.webp",
      "/images/jornadas-iberoamericanas-2026-dia-5.webp",
      "/images/jornadas-iberoamericanas-2026-dia-9.webp",
    ],
    active: true,
    information: {
      es: {
        title: "III Jornadas Iberoamericanas: S. XVI, XVII y XVIII. Redes trasatlánticas y mecanismos de poder",
        category: "Jornadas académicas",
        format: "Modalidad virtual",
        description: 'Encuentro académico organizado por la Dra. Adriana Espinoza Saucedo en El Colegio de Morelos, dedicado al estudio de redes trasatlánticas, circulación, comercio y mecanismos de poder en los siglos XVI, XVII y XVIII. Hervin Fernández Aceves participa en la sesión inaugural del 5 de octubre con la ponencia "El archivo fantasma del Cabildo de Guadalajara: reconstrucción documental y escalas de autoridad en la Nueva Galicia del siglo XVI".',
        institution: "El Colegio de Morelos",
        footerNote: "5 y 9 de octubre de 2026 — 11:00 h",
      },
      en: {
        title: "III Ibero-American Conference: Sixteenth, Seventeenth and Eighteenth Centuries. Transatlantic Networks and Mechanisms of Power",
        category: "Academic conference",
        format: "Online",
        description: "An academic meeting organised by Dr Adriana Espinoza Saucedo at El Colegio de Morelos, devoted to transatlantic networks, circulation, trade, and mechanisms of power in the sixteenth, seventeenth, and eighteenth centuries. Hervin Fernández Aceves will take part in the opening session on 5 October with the paper “The Phantom Archive of the Guadalajara Cabildo: Documentary Reconstruction and Scales of Authority in Sixteenth-Century Nueva Galicia”.",
        institution: "El Colegio de Morelos",
        footerNote: "5 and 9 October 2026 — 11:00",
      },
    },
    ctaKey: "",
    href: "https://www.youtube.com/@ElColegiodeMorelos",
  },
  {
    catalogId: "festival-libro-medieval-2026",
    date: "2026-12-12",
    endDate: "2026-12-20",
    confirmed: true,
    active: false,
    images: [
      "/images/festival-12-2026.webp",
      "/images/festival-13-2026.webp",
      "/images/festival-19-2026.webp",
      "/images/festival-20-2026.webp",
      "/images/festival-12-13-2026.webp",
      "/images/festival-19-20-2026.webp",
    ],
    originalImages: [
      "/images/festival-12-2026.webp",
      "/images/festival-13-2026.webp",
      "/images/festival-19-2026.webp",
      "/images/festival-20-2026.webp",
      "/images/festival-12-13-2026.webp",
      "/images/festival-19-20-2026.webp",
    ],
    ctaKey: "",
    information: {
      es: {
        title: "Festival del Libro Medieval 2026",
        category: "Festival",
        format: "Programa del 12, 13, 19 y 20 de diciembre",
        institution: "Fondo de Cultura Económica / ARDEMAC / Librería Rosario Castellanos",
        description: "Encuentro dedicado a los libros, las fuentes y la cultura medieval, organizado por el Fondo de Cultura Económica y ARDEMAC. Incluye presentaciones editoriales, charlas públicas, conferencias, talleres de caligrafía, lecturas, música y actividades de recreación histórica. Consulta los programas de los cuatro días: selecciona cada cartel para abrirlo con su resolución completa. Entre las actividades del 19 de diciembre se encuentran la presentación de Vernacular Documents of Medieval Sardinia, la charla Desmitificando a los vikingos y la presentación sobre los libros de historia medieval de Akal.",
        footerNote: "12, 13, 19 y 20 de diciembre de 2026 · Librería Rosario Castellanos, Centro Cultural Bella Época · Tamaulipas 202, esquina Benjamín Hill, colonia Condesa, Ciudad de México",
      },
      en: {
        title: "Medieval Book Festival 2026",
        category: "Festival",
        format: "12, 13, 19 and 20 December programme",
        institution: "Fondo de Cultura Económica / ARDEMAC / Librería Rosario Castellanos",
        description: "Organised by the Fondo de Cultura Económica and ARDEMAC, this festival brings together medieval books and manuscripts, publishing events, public talks, calligraphy workshops, poetry, music and historical reenactment. Select each poster to view the full-resolution programme for the four festival days. Events on 19 December include the launch of Vernacular Documents of Medieval Sardinia, a public talk debunking Viking myths and a presentation about Akal's medieval history collections.",
        footerNote: "12, 13, 19 and 20 December 2026 · Librería Rosario Castellanos, Centro Cultural Bella Época · Tamaulipas 202, Condesa, Mexico City",
      },
    },
  },
  {
    catalogId: "vernacular-sardinia-festival-medieval-2026",
    date: "2026-12-19",
    startsAt: "2026-12-19T16:00:00-06:00",
    confirmed: true,
    active: false,
    images: ["/images/festival-sardinia-2026.webp"],
    originalImages: ["/images/festival-sardinia-2026.webp"],
    ctaKey: "",
    information: {
      es: {
        title: "Presentación de Vernacular Documents of Medieval Sardinia – Festival del Libro Medieval",
        category: "Presentación de libro",
        format: "Presencial",
        institution: "Fondo de Cultura Económica / ARDEMAC · Librería Rosario Castellanos",
        description: "Presentación de Vernacular Documents of Medieval Sardinia, de Alex Metcalfe, Hervin Fernández Aceves y Maurizio Virdis (Brill). Comentan Aristarco Regalado Pinedo y Adrián Rodríguez Avila. Actividad del Festival del Libro Medieval 2026.",
        footerNote: "Sábado 19 de diciembre de 2026 · 16:00 h · Librería Rosario Castellanos, Ciudad de México",
      },
      en: {
        title: "Vernacular Documents of Medieval Sardinia – Medieval Book Festival launch",
        category: "Book launch",
        format: "In person",
        institution: "Fondo de Cultura Económica / ARDEMAC · Librería Rosario Castellanos",
        description: "Launch of Vernacular Documents of Medieval Sardinia by Alex Metcalfe, Hervin Fernández Aceves and Maurizio Virdis (Brill). With contributions from Aristarco Regalado Pinedo and Adrián Rodríguez Avila. Part of the 2026 Medieval Book Festival.",
        footerNote: "Saturday 19 December 2026 · 16:00 · Librería Rosario Castellanos, Mexico City",
      },
    },
  },
  {
    catalogId: "vikingos-adrian-rodriguez-festival-2026",
    date: "2026-12-19",
    startsAt: "2026-12-19T18:00:00-06:00",
    confirmed: true,
    active: false,
    images: ["/images/festival-vikingos-corregido-2026.webp"],
    originalImages: ["/images/festival-vikingos-corregido-2026.webp"],
    ctaKey: "",
    information: {
      es: {
        title: "Desmitificando a los vikingos – charla pública",
        category: "Charla pública",
        format: "Presencial",
        institution: "Fondo de Cultura Económica / ARDEMAC · Librería Rosario Castellanos",
        description: "Charla pública con Adrián Rodríguez Avila, especialista en la historia intelectual y cultural de la Escandinavia medieval. Modera Hervin Fernández Aceves. Actividad del Festival del Libro Medieval 2026.",
        footerNote: "Sábado 19 de diciembre de 2026 · 18:00 h · Librería Rosario Castellanos, Ciudad de México",
      },
      en: {
        title: "Debunking Viking myths – public talk",
        category: "Public talk",
        format: "In person",
        institution: "Fondo de Cultura Económica / ARDEMAC · Librería Rosario Castellanos",
        description: "A public talk with Adrián Rodríguez Avila on historical myths about the Vikings and medieval Scandinavia. Chaired by Hervin Fernández Aceves. Part of the 2026 Medieval Book Festival.",
        footerNote: "Saturday 19 December 2026 · 18:00 · Librería Rosario Castellanos, Mexico City",
      },
    },
  },
  {
    catalogId: "camino-valhalla-anabasis-festival-2026",
    date: "2026-12-20",
    startsAt: "2026-12-20T16:00:00-06:00",
    confirmed: true,
    active: false,
    images: ["/images/festival-anabasis-2026.webp"],
    originalImages: ["/images/festival-anabasis-2026.webp"],
    ctaKey: "",
    information: {
      es: {
        title: "Camino al Valhalla – presentación editorial de Anabasis Project",
        category: "Presentación editorial",
        format: "Presencial",
        institution: "Anabasis Project · Fondo de Cultura Económica / ARDEMAC",
        description: "Presentación de Camino al Valhalla, de Jorge L. Estrada, una publicación de Anabasis Project. Presentan Aristarco Regalado Pinedo, director del proyecto, y Hervin Fernández Aceves. Actividad del Festival del Libro Medieval 2026.",
        footerNote: "Domingo 20 de diciembre de 2026 · 16:00 h · Librería Rosario Castellanos, Ciudad de México",
      },
      en: {
        title: "Camino al Valhalla – Anabasis Project book presentation",
        category: "Book presentation",
        format: "In person",
        institution: "Anabasis Project · Fondo de Cultura Económica / ARDEMAC",
        description: "Presentation of Camino al Valhalla by Jorge L. Estrada, published by Anabasis Project. Presented by Aristarco Regalado Pinedo, the project director, and Hervin Fernández Aceves. Part of the 2026 Medieval Book Festival.",
        footerNote: "Sunday 20 December 2026 · 16:00 · Librería Rosario Castellanos, Mexico City",
      },
    },
  },
  {
    catalogId: "cultura-poder-edad-media",
    active: true,
    ctaIcon: "arrow",
    information: {
      es: {
        title: "Cultura y poder en la Edad Media: Claves para una historia medieval conectada",
        category: "Curso",
        format: "Modalidad híbrida",
        description: "Curso híbrido que propone una visión crítica y accesible de la Edad Media como civilización diversa y conectada. A través de módulos sobre Antigüedad tardía, Mediterráneo, mundos nórdicos y eslavos, siglo XII, paralelos globales, reinos medievales y usos contemporáneos de la Edad Media, el curso busca desmontar estereotipos y ofrecer herramientas para comprender el periodo con rigor histórico.",
        institution: "El Colegio de Jalisco",
      },
      en: {
        title: "Culture and Power in the Middle Ages: Keys to a Connected Medieval History",
        category: "Course",
        format: "Hybrid format",
        description: "A hybrid course offering a critical and accessible view of the Middle Ages as a diverse and connected civilization. Through modules on late antiquity, the Mediterranean, Nordic and Slavic worlds, the twelfth century, global parallels, medieval kingdoms, and contemporary uses of the Middle Ages, the course seeks to challenge stereotypes and provide tools for understanding the period with historical rigour.",
        institution: "El Colegio de Jalisco",
      },
    },
    ctaKey: "events.ctaViewCourse",
    href: "https://coljal.mx/curso-cultura-y-poder-en-la-edad-media-claves-para-una-historia-medieval-conectada/",
  },
  {
    catalogId: "alejandro-magno-curso",
    active: true,
    information: {
      es: {
        title: "Alejandro Magno (o de cómo se cambia el mundo)",
        category: "Curso asincrónico",
        format: "En línea",
        description: "Curso asincrónico de acceso abierto sobre Alejandro Magno, su mundo y su legado histórico. Propone una entrada accesible a la figura del rey macedonio, sus campañas, la expansión helenística y la manera en que su memoria siguió transformando la cultura política e histórica durante siglos.",
        institution: "Universidad CNCI / Plataforma Incurso",
      },
      en: {
        title: "Alexander the Great, or How the World Changes",
        category: "Async course",
        format: "Online",
        description: "An open-access asynchronous course on Alexander the Great, his world, and his historical legacy. It offers an accessible introduction to the Macedonian king, his campaigns, Hellenistic expansion, and the ways in which his memory continued to shape political and historical culture for centuries.",
        institution: "Universidad CNCI / Incurso Platform",
      },
    },
    ctaKey: "events.ctaViewCourse",
    href: "https://incurso-cnci.com/course/162/alejandro-magno-o-de-como-se-cambia-el-mundo",
  },
  {
    catalogId: "festival-libro-medieval-2025",
    active: true,
    ctaIcon: "external",
    information: {
      es: {
        title: "VI Festival del Libro Medieval 2025",
        category: "Festival",
        format: "VI edición",
        description: 'Celebrado del 11 al 14 de diciembre de 2025 en la Librería Rosario Castellanos (Ciudad de México), el VI Festival del Libro Medieval fue organizado por el Fondo de Cultura Económica y ARDEMAC. Hervin Fernández Aceves participó en tres actividades: "Mundos y mentalidades medievales en papel", sobre la colección de clásicos medievales de Akal (11 de diciembre, con Verónica Hernández Landa); la mesa "¿Todavía somos medievales?" (13 de diciembre, con Pedro Morales Prado); y el duelo de identidades entre un vikingo y un normando (14 de diciembre, con Daniel Villegas Trejo).',
        institution: "Fondo de Cultura Económica / ARDEMAC / Librería Rosario Castellanos",
        footerNote: "CDMX – 11–14 de diciembre de 2025",
        ctaLabel: "Consultar programa",
      },
      en: {
        title: "Sixth Medieval Book Festival 2025",
        category: "Festival",
        format: "Sixth edition",
        description: 'Held from 11 to 14 December 2025 at the Fondo de Cultura Económica’s Librería Rosario Castellanos in Mexico City, the sixth Medieval Book Festival was organised by the FCE and ARDEMAC. Hervin Fernández Aceves took part in three events: "Medieval worlds and mindsets on paper", a discussion of Akal’s collection of medieval classics (11 December, with Verónica Hernández Landa); "Are we still medieval?" (13 December, with Pedro Morales Prado); and "A Viking and a Norman", a staged historical encounter (14 December, with Daniel Villegas Trejo).',
        institution: "Fondo de Cultura Económica / ARDEMAC / Librería Rosario Castellanos",
        footerNote: "Mexico City – 11–14 December 2025",
        ctaLabel: "View programme",
      },
    },
    ctaKey: "",
    href: "https://regeneracion.mx/ya-viene-vi-festival-del-libro-medieval-en-el-fce/",
  },
  {
    catalogId: "festival-libro-medieval-2023",
    active: true,
    ctaIcon: "external",
    information: {
      es: {
        title: "Festival del Libro Medieval 2023",
        category: "Festival",
        format: "Programa 2023",
        description: "El Festival del Libro Medieval 2023 se realizó del 18 al 22 de octubre en la Librería Rosario Castellanos del Fondo de Cultura Económica. El programa reunió charlas, talleres, demostraciones, mesas redondas, presentaciones de libros, actividades de recreación histórica y conversaciones públicas sobre la Edad Media.",
        institution: "Fondo de Cultura Económica / Librería Rosario Castellanos",
        footerNote: "CDMX — 18–22 de octubre de 2023",
      },
      en: {
        title: "Medieval Book Festival 2023",
        category: "Festival",
        format: "2023 programme",
        description: "The 2023 Medieval Book Festival took place from 18 to 22 October at the Fondo de Cultura Económica’s Librería Rosario Castellanos. The programme brought together talks, workshops, demonstrations, roundtables, book presentations, historical reenactment activities, and public conversations on the Middle Ages.",
        institution: "Fondo de Cultura Económica / Librería Rosario Castellanos",
        footerNote: "Mexico City — 18–22 October 2023",
      },
    },
    ctaKey: "events.ctaDetails",
    href: "https://www.fondodeculturaeconomica.com/storage/img/carruselmain/Programa%20Medieval%202023_.pdf",
  },
];

/** All events are returned in one catalogue so date ordering and sections stay consistent. */
export function getEventsTotalPages(): number {
  return 1;
}

export function getEventsPagePayload(
  page: number,
  language: Locale,
): EventsPageResponse | null {
  if (page !== 1) return null;

  const events: SiteEvent[] = EVENTS.map((item) => {
    const { information, active: activeFlag, ctaIcon, catalogId, ...rest } = item;
    const info = information[language];
    return {
      ...rest,
      active: activeFlag !== false,
      ctaIcon,
      ctaLabel: info.ctaLabel,
      title: info.title,
      description: info.description,
      institution: info.institution,
      category: info.category,
      format: info.format,
      footerNote: info.footerNote,
    };
  });

  return {
    events,
    pagination: { total: events.length },
  };
}
