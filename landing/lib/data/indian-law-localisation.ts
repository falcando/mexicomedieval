const authorities: Record<string,string> = {
  "Reyes Católicos":"Catholic Monarchs", "Corona":"Crown", "Fernando el Católico":"Ferdinand the Catholic",
  "Corona / práctica de expediciones":"Crown / expeditionary practice", "Carlos V":"Charles V",
  "Virrey Antonio de Mendoza":"Viceroy Antonio de Mendoza", "Encargo regio; elaboración por Vasco de Puga":"Royal commission; compiled by Vasco de Puga",
  "Felipe II":"Philip II", "Felipe II / Consejo de Indias":"Philip II / Council of the Indies", "Consejo de Indias":"Council of the Indies",
  "Alonso de Zorita":"Alonso de Zorita", "Consejo de Indias; trabajo de Diego de Encinas":"Council of the Indies; work by Diego de Encinas", "Carlos II":"Charles II"
};
const months: Record<string,string> = {
 "dic.":"Dec.","jul.":"July","nov.":"Nov.","ago.":"Aug.","feb.":"Feb.","jun.":"June","oct.":"Oct.","abr.":"Apr.","mar.":"Mar.","sep.":"Sept."
};
export const authorityLabel = (value: string, locale: string) => locale === "en" ? authorities[value] ?? value : value;
export const dateLabel = (value: string, locale: string) => locale === "en" ? value.replace(/[a-z]+\./g, word => months[word] ?? word) : value;

/** Bibliographic titles are left in the language of publication. */
const sources: Record<string,string> = {
 burgos_pares:"PARES: ordinances concerning the treatment of Indigenous people (copy of the Laws of Burgos), AGI, INDIFERENTE,419,L.4,F.83R-96V",
 valladolid_pares:"PARES: documents of 1513 concerning proper treatment; AGI, PATRONATO,174,R.1",
 burgos_bne:"BNE: facsimile and study of the Laws of Burgos (1512) and Valladolid (1513)",
 burgos_revision:"José Sánchez-Arcilla Bernal, legal-historical reassessment of the Laws of Burgos (UCM)",
 ovando_pares:"PARES: Juan de Ovando, authority record and career in the Council of the Indies",
 rah_docleg_5:"Real Academia de la Historia, Colección de documentos inéditos, Documentos legislativos I (digitised historical edition)",
 inah_1500:"INAH: study with AGI references and editions of the cédula of 20 June 1500",
 requerimiento_pares:"PARES: authority record for the Requerimiento (1512–1542)",
 requerimiento_cervantes:"Biblioteca Virtual Miguel de Cervantes: transcription of the Requerimiento in versions for New Spain, Tierra Firme and Peru",
 requerimiento_hist:"Fernando Méndez Sánchez, legal-historical analysis of the Requerimiento (Hipogrifo)",
 consejo_ministerio:"Ministry of Culture: Council of the Indies, functions and institutional chronology",
 rah_docleg_9:"Real Academia de la Historia, Colección de documentos inéditos, Documentos legislativos II: provisions of 1526",
 rah_docleg_10:"Real Academia de la Historia, Colección de documentos inéditos, Documentos legislativos III: cédulas and provisions of 1530–1534",
 leyes_nuevas_pares:"PARES: New Laws (1542), royal provision of 20 November 1542",
 leyes_nuevas_doc:"PARES: royal provision of the New Laws, AGI, INDIFERENTE,423,L.20,F.606V-615R",
 malinas_unm:"Finding aid for AGI, Indiferente General, 427, L.30: provisions from Mechelen, 20 October 1545",
 malinas_unam:"UNAM: edition/study reproducing the cédula from Mechelen of 20 October 1545",
 mendoza_ministerio:"Ministry of Culture, Legislación Histórica: compilations and ordinances of Antonio de Mendoza (1548)",
 mendoza_cdiex:"CDIEx: record and facsimile of Ordenanzas y copilación de leyes by Antonio de Mendoza (Mexico, 1548)",
 instituciones_boe:"BOE, Estudios de Instituciones Hispano-Indianas, vol. I",
 servicio_1549_somoza:"Colección Somoza: cédula of 1 June 1549 against the use of Indigenous people as porters (with AGI reference)",
 servicio_zavala:"Silvio Zavala, El servicio personal de los indios en la Nueva España: 1550-1575 (open-access edition on JSTOR)",
 puga_muro:"Antonio Muro Orejón, study of the Cedulario of Vasco de Puga (UNAM)",
 nueva_recop_boe:"BOE: Nueva Recopilación de las Leyes de Castilla, digital reprint with study",
 junta_uned:"UNED: research on Ovando's visitation and the Junta Magna of 1568",
 ordenanzas_1571_open:"Open Library / Internet Archive: Ordenanzas reales del Consejo de las Indias, text of 1571 in an old edition",
 ordenanzas_1571_csic:"Anuario de Estudios Americanos: study of the Council's ordinances of 1571",
 descripciones_cvc:"CVC / Archivo General de Indias: ordinances for the description of the Indies, 3 July 1573, AGI, INDIFERENTE,427,L.29,F.5V-66V",
 poblacion_bne:"BNE: facsimile transcription of the ordinances of discovery, new settlement and pacification of 13 July 1573",
 ovando_scielo:"Estudios de Historia Novohispana: Ovando's reforms and their territorial application",
 encinas_boe:"BOE: Cedulario Indiano by Diego de Encinas, four books and study by García-Gallo",
 encinas_estudio:"Alfonso García-Gallo, study and indexes of Encinas's Cedulario (BOE)",
 zorita_rb:"Real Biblioteca Digital: manuscript by Alonso de Zorita, Leyes y ordenanças reales de las Indias del mar océano (1574)",
 zorita_contexto:"Real Biblioteca Digital: context of the legislative corpus of the Audiencias and Zorita's manuscript",
 nuevo_cuaderno_cervantes:"Biblioteca Virtual Miguel de Cervantes: digital edition of Nuevas leyes y ordenanzas de minas (1585; ordinances of 1584)",
 nuevo_cuaderno_hist:"Antonio Dougnac Rodríguez, study of the Ordenanzas del Nuevo Cuaderno (Universidad de Chile)",
 tierras_scielo:"Estudios de Historia Novohispana: regularisation of land titles (composiciones) and cédulas of 1591–1595",
 tierras_jurado:"María Carolina Jurado, reception of the royal cédulas of 1591 in Peru (Revista Complutense)",
 recop1680_loc:"Library of Congress: first official printed edition of the Recopilación de leyes de los reinos de las Indias (Madrid, 1681)",
 recop1680_boe:"BOE: digital edition of the Recopilación de leyes de los reinos de las Indias",
 recop1680_hist:"Concepción García-Gallo, study of the Recopilación of 1680 (AHDE / BOE)"
};
export const sourceLabel = (id: string, original: string, locale: string) => locale === "en" ? sources[id] ?? original : original;
