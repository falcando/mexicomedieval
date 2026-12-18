# Research resources: Spanish and academic English

The original source datasets remain the authoritative records. English is a presentation layer keyed by stable entry and relationship identifiers (and by source URL where appropriate). No record IDs, relation endpoints, uncertainty classifications, source URLs or original quotations have been changed. Published dataset releases and Zenodo DOI deposits are not overwritten.

## Implemented
- Culturas normativas hispánicas: 178 entry titles and descriptions, 95 relationship descriptions, category and validation labels, six timeline periods, research programme and thirteen historiographical debates. Original bibliographic titles, archival shelfmarks and locators are retained. Search recognises both languages; filter values and anchors remain stable.
- Crónicas y documentos de la conquista: 38 records plus two hypothetical nodes, 18 relationships, source annotations, five comparative dossiers, chronology, printing history and the founding document. All six views respond to the global language selector. Selected entry, view, search and filters are retained across language changes. Titles of works, original quotations, bibliography and archival locators remain in their original language.
- Legislation in the Spanish Indies: academic English terminology, date and issuing-authority labels, source display labels and bilingual search. Existing published files retain their release version.
- Silki: role labels distinguish technical codes from display text. Historical names and Sardinian vocabulary are retained. The historical standalone export remains separate from the React atlas.
- Roman invitations: version label aligned with the existing v0.2.1 editorial stage of the 20-case dataset.
- RFPO: existing bilingual resource page and stable ontology identifiers retained.

## Editorial follow-up
- Independently review terminology in specialist legal and diplomatic contexts, especially fuero, amejoramiento, aljama, ius commune, esponsalicio, and relations of textual transmission. Translation does not constitute new source collation.
- Audit original-language archival locators and bibliographical metadata before adding explanatory English glosses; do not translate titles as though they were published translations.
- For Silki, expand the Spanish display dictionary for infrequent role codes and generated collective labels. Audit the standalone r13 export before releasing it in both languages.
- Compare the Roman resource's two language versions line by line for exact semantic parity. The published JSON stays English-first at present.
- Assess RDF multilingual labels and comments in the independent RFPO ontology repository.
- Where downloads need localised metadata, publish a new version and release notes rather than replacing immutable archived versions.

Run `node scripts/localisation/check-resource-translations.mjs` from `landing` to check translation coverage and original hyperlink integrity. Run the site's standard TypeScript, lint and build checks before publication.
