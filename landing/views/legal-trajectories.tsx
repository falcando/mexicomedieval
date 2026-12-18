import en from "@/lib/data/hispanias.en.json";
import { lawLabel } from "@/lib/data/hispanias-labels";
type Evidence = [string, string, string];
type Branch = { space: string; evidence: Evidence[]; note?: string; source?: [string,string] };
type Period = { span: string; title: string; change: string; branches: Branch[] };

const periods: Period[] = [
  { span:"ca. 350–710", title:"De la legislación imperial a las compilaciones visigodas", change:"La selección de leyes romanas en el Breviario de 506 y la promulgación del Liber en 654 permiten seguir dos intervenciones de la realeza visigoda.", branches:[
    {space:"Hispania en el Imperio romano",evidence:[["399","H-MA","Constitución dirigida a Macrobio y Procliano"],["438","H-TH","Código Teodosiano"]]},
    {space:"Monarquía visigoda",note:"El Breviario selecciona derecho romano. El Liber permite examinar otra intervención regia en la compilación de leyes.",evidence:[["506","H-BR","Breviario de Alarico"],["633","H-IVT","IV Concilio de Toledo"],["654","H-LI","Liber Iudiciorum"]]},
    {space:"Derecho romano de Oriente",note:"La compilación justinianea constituye una línea contemporánea cuya recepción medieval puede seguirse por separado.",evidence:[["Siglo VI","H-D1","Digesto, fragmento de Ulpiano"],["Siglo VI","H-II2","Instituciones de Justiniano"]]}
  ]},
  { span:"711–999", title:"Al-Ándalus y los poderes cristianos del norte", change:"La conquista de 711 reconfiguró el mapa peninsular. El emirato omeya de Córdoba y el reino asturiano ofrecen dos escalas de autoridad documentadas de manera desigual.", branches:[
    {space:"Al-Ándalus",note:"Tras la conquista de 711, el gobierno provincial dio paso al emirato omeya independiente en 756 y al califato en 929.",source:["Contexto político omeya","https://www.metmuseum.org/es/essays/the-art-of-the-umayyad-period-in-spain-711-1031"],evidence:[]},
    {space:"Reino asturiano",note:"El diploma de Silo ofrece una entrada a la práctica regia del siglo VIII. Su tradición diplomática sigue abierta en la ficha.",evidence:[["775","H-SI","Diploma de Silo"]]}
  ]},
  { span:"1000–1199", title:"Jurisdicciones locales y nuevas uniones dinásticas", change:"En 1137 se vincularon Aragón y la casa de Barcelona. En 1157 la sucesión de Alfonso VII separó León y Castilla.", branches:[
    {space:"León y Castilla",note:"La sucesión de 1157 separó los reinos. El fuero de Benavente sitúa una concesión local bajo Fernando II de León.",source:["Fueros locales del reino de León","https://www.boe.es/biblioteca_juridica/pdf/PUB-LH-2018-61.pdf#page=124"],evidence:[["1017, fecha discutida","H-FL","Fuero de León"],["1164","H-B4","Fuero de Benavente"],["1188","H-L1188","Decreta de León"]]},
    {space:"Condado de Barcelona y reino de Aragón",note:"El códice de Bonushomo pertenece al ámbito condal anterior al acuerdo dinástico de 1137. Este vinculó al rey de Aragón y a la casa de Barcelona.",source:["Archivo de la Corona de Aragón · documento de 1137","https://www.cultura.gob.es/archivos-aca/dam/jcr%3Ad5a2f1fb-b3b4-40b4-846c-a81113df7bd8/expo-700-dossier-cas.pdf#page=4"],evidence:[["1011","H-BO","Códice de Bonushomo"],["Finales del XI–primera mitad del XII, propuesta","H-US","Usatges de Barcelona"]]},
    {space:"Al-Ándalus",note:"Tras la disolución del califato en 1031, las consultas conservadas permiten descender de la escala dinástica a la actuación de los juristas.",source:["Córdoba omeya hasta 1031","https://www.metmuseum.org/es/essays/the-art-of-the-umayyad-period-in-spain-711-1031"],evidence:[["456/1064","N-FAT","Consulta sobre dos casas y una cornisa"]]},
    {space:"Navarra y el ámbito local",evidence:[["1164, referencia editorial","H-EN","Fuero de Estella"]]},
    {space:"Derecho canónico de circulación supraterritorial",evidence:[["Ca. 1140","H-DG","Decretum de Graciano"]]}
  ]},
  { span:"1200–1349", title:"Coronas compuestas y derechos territoriales", change:"León y Castilla compartieron soberano desde 1230. En el ámbito aragonés coexistieron derechos territoriales y Mallorca tuvo una dinastía privativa desde 1276 hasta la reincorporación insular de 1343.", branches:[
    {space:"Galicia, León y Castilla",note:"La concesión a A Coruña precede a la reunión de León y Castilla bajo Fernando III en 1230. El mandato para Córdoba documenta después una decisión concreta de traducción.",source:["Fernando III y la reunión de los reinos","https://revistas.usal.es/uno/index.php/Studia_H_Historia_Medieval/article/download/4438/4454/0#page=13"],evidence:[["1208","N-GAL2","Concesión a A Coruña"],["1241","H-CO","Mandato para Córdoba"],["Siglo XIII","H-SP","Siete Partidas"],["1348","H-AL","Ordenamiento de Alcalá"]]},
    {space:"Corona de Aragón · Aragón, Cataluña y Valencia",note:"Las compilaciones y costumbres corresponden a jurisdicciones diferenciadas. El estatuto de 1319 permite documentar el vínculo político entre Aragón, Valencia y el condado de Barcelona.",source:["Archivo de la Corona de Aragón · estatuto de 1319","https://www.cultura.gob.es/archivos-aca/actividades/documentos-para-la-historia-de-europa/union-reinos.html"],evidence:[["1247 · Aragón","H-HU","Compilación de Huesca"],["1261 · Valencia","H-V6","Furs"],["1272 · Tortosa","H-CT","Costums, fase redaccional"]]},
    {space:"Ámbito de la Corona de Aragón · reino de Mallorca",note:"La partición sucesoria de 1276 dio origen a la dinastía privativa mallorquina. El Llibre dels Reis precede a la reincorporación insular de 1343.",source:["Legislación histórica mallorquina","https://www.boe.es/biblioteca_juridica/publicacion.php?id=PUB-LH-2018-85"],evidence:[["1334–ca. 1341","H-LR","Llibre dels Reis"]]},
    {space:"Reino de Portugal",evidence:[["1220","H-IQ","Pesquisa de Fonte Má y Fão"]]},
    {space:"Reino de Navarra",evidence:[["1330","H-N3","Primer amejoramiento"]]},
    {space:"Comunidades judías · circulación de consultas",evidence:[["Ca. 1270–1310","H-RS","Responsa de Shlomo ibn Adret"]]}
  ]},
  { span:"1350–1499", title:"Ordenamientos territoriales y unión de las coronas", change:"La unión dinástica de Castilla y Aragón en 1479 y la entrega de Granada en 1492 modificaron el poder político por vías diferentes.", branches:[
    {space:"Corona de Aragón · reino de Valencia",evidence:[["1379","H-GB","Acuerdo con la aljama de Gaibiel"],["1488","H-OR","Capítulos de la corte de Orihuela"]]},
    {space:"Reino de Navarra",evidence:[["1418","H-N4","Segundo amejoramiento"]]},
    {space:"Corona de Castilla · aljamas judías",evidence:[["1432","H-TA","Taqqanot de Valladolid"]]},
    {space:"Reino de Portugal",evidence:[["Siglo XV","H-AF","Ordenações Afonsinas"]]},
    {space:"Castilla y Aragón · unión dinástica",note:"En 1479, la sucesión de Fernando en Aragón reunió ambas coronas bajo los Reyes Católicos. Cada una conservó sus leyes e instituciones.",source:["Estudios de Historia del Derecho","https://boe.es/biblioteca_juridica/pdf/PUB-DH-2016-35.pdf#page=24"],evidence:[]},
    {space:"Granada y Castilla",note:"La capitulación para la entrega de Granada en 1491 y su confirmación regia se conservan como actos distintos. La datación de la confirmación se discute en el catálogo.",evidence:[["1491","H-GN","Capitulación de Granada"],["Datación discutida","H-GP","Privilegio de confirmación"]]}
  ]},
  { span:"1500–1516", title:"Ordenamientos vigentes bajo soberanías distintas o compartidas", change:"La incorporación de Navarra a la Corona de Castilla en 1515 preservó su ordenamiento. Portugal emprendió su propia recopilación regia.", branches:[
    {space:"Corona de Castilla",evidence:[["1505","H-TO","Leyes de Toro"]]},
    {space:"Reino de Portugal",evidence:[["1512–1514","H-M1","Ordenações Manuelinas, primera fase impresa"]]},
    {space:"Navarra y la Corona de Castilla",note:"La conquista de 1512 y la incorporación acordada en las Cortes castellanas en 1515 fueron actos diferentes. Navarra conservó sus fueros e instituciones.",source:["Historia de Navarra · la incorporación","https://www.educacion.navarra.es/documents/713364/714655/histnav.pdf/924ba97d-b8b1-48cc-ba01-ce6b6002e793#page=116"],evidence:[]}
  ]}
];

const dates: Record<string,string> = {
  "1017, fecha discutida": "1017, dating disputed",
  "Finales del XI–primera mitad del XII, propuesta": "Late 11th–first half of 12th century, proposed",
  "1272 · Tortosa": "1272 · Tortosa", "Datación discutida":"Dating disputed"
};
const titles: Record<string,{title:string}> = en.rows;
export default function LegalTrajectories({ es }: { es: boolean }) {
  return <section id="trayectorias" className="mm-ages" lang={es ? "es" : "en"}>
    <h2>{es ? "Cronología de los ordenamientos" : "Timeline of legal orders"}</h2>
    <p>{es ? "Recorra los periodos de arriba abajo. Abra un ámbito para consultar sus textos y los documentos sobre los cambios de jurisdicción." : "Follow the periods from top to bottom. Expand a region to consult its texts and the documents concerning jurisdictional change."}</p>
    <ol>{periods.map((period,i)=><li key={period.span}>
      <header><small>{period.span}</small><h3>{es ? period.title : en.periods[i].title}</h3><p>{es ? period.change : en.periods[i].change}</p></header>
      <div className="mm-forks">{period.branches.map((branch,j)=><details key={es ? branch.space : en.periods[i].branches[j].space}>
        <summary>{es ? branch.space : en.periods[i].branches[j].space}</summary>
        {branch.note && <p>{es ? branch.note : en.periods[i].branches[j].note}</p>}
        {branch.evidence.length>0 && <ul>{branch.evidence.map(([date,id,title])=><li key={id}><span>{es ? date : dates[date] ?? lawLabel(date, false)}</span> <a href={"#"+id}>{es ? title : titles[id]?.title ?? title}</a></li>)}</ul>}
        {branch.source && <p><a href={branch.source[1]}>{es ? branch.source[0] : en.periods[i].branches[j].source}</a></p>}
      </details>)}</div>
    </li>)}</ol>
  </section>;
}
