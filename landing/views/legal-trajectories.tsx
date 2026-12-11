import { useState } from "react";

const paths = [
  { name:"Asturias, León y Galicia", marks:[["775","H-SI","Diploma de Silo"],["1017, datación discutida","H-FL","Fuero de León"],["1188","H-L1188","Decreta de León"],["1208","N-GAL2","Concesión foral de A Coruña"]] },
  { name:"Castilla y León", marks:[["1241","H-CO","Mandato para Córdoba"],["Siglo XIII","H-SP","Siete Partidas"],["1348","H-AL","Ordenamiento de Alcalá"],["1505","H-TO","Leyes de Toro"]] },
  { name:"Navarra", marks:[["Tradición medieval","H-FN","Fuero General de Navarra"],["1330","H-N3","Primer amejoramiento"],["1418","H-N4","Segundo amejoramiento"]] },
  { name:"Aragón", marks:[["Tradición medieval","H-JA","Fuero de Jaca"],["1247","H-HU","Compilación de Huesca"],["Siglo XIII","H-VM","Vidal Mayor"],["1428","H-TE","Encargo de las Cortes de Teruel"]] },
  { name:"Condados catalanes y Cataluña", marks:[["1011","H-BO","Códice de Bonushomo"],["Finales del XI–primera mitad del XII, propuesta","H-US","Usatges de Barcelona"],["1272, fase redaccional","H-CT","Costums de Tortosa"]] },
  { name:"Valencia", marks:[["Antes de 1261","H-CV","Costum de València"],["1261","H-V6","Furs de València"],["1488","H-OR","Capítulos de Orihuela"]] },
  { name:"Mallorca", marks:[["1334–ca. 1341","H-LR","Llibre dels Reis"],["Datación abierta","H-BZ","Códice Burgues-Zaforteza"]] },
  { name:"Portugal", marks:[["1220","H-IQ","Pesquisa de Fonte Má y Fão"],["Siglo XV","H-AF","Ordenações Afonsinas"],["1512–1514","H-M1","Ordenações Manuelinas"]] },
  { name:"Al-Ándalus y Granada", marks:[["456/1064","N-FAT","Consulta sobre dos casas y una cornisa"],["Siglo XIV","H-SM","Formulario de Ibn Salmūn"],["1491","H-GN","Capitulación de Granada"]] },
  { name:"Comunidades judías", marks:[["Ca. 1270–1310","H-RS","Responsa de Shlomo ibn Adret"],["1432","H-TA","Taqqanot de Valladolid"],["1492","H-DE","Decreto regio de expulsión"]] },
  { name:"Derechos romano y canónico", marks:[["Siglo VI","H-II2","Instituciones de Justiniano"],["633","H-IVT","IV Concilio de Toledo"],["Ca. 1140","H-DG","Decretum de Graciano"],["1234","H-LX","Liber Extra"]] },
];
const nodes = [
  ["438","H-TH","Código Teodosiano"],["506","H-BR","Breviario de Alarico"],["654","H-LI","Liber Iudiciorum"],
];
function Sequence({ marks }: { marks: string[][] }) {
  return <ol className="mm-sequence">{marks.map(([date,id,title])=><li key={id}><small>{date}</small><a href={"#"+id}>{title}</a></li>)}</ol>;
}
export default function LegalTrajectories() {
  const [active,setActive]=useState(1);
  const path=paths[active];
  return <section id="trayectorias" className="mm-atlas" lang="es">
    <h2>Trayectorias normativas</h2>
    <p>Dos obras permiten seguir problemas distintos: cómo se traduce y transmite un libro de leyes y cómo se articula el derecho en una compilación regia.</p>
    <div className="mm-focus">
      <article><small>Transmisión y traducción</small><h3><a href="#H-JU">Fuero Juzgo</a></h3><p>Del <i>Liber Iudiciorum</i> a sus versiones romances. El mandato de traducción para Córdoba de 1241 ofrece un punto de comparación fechado.</p></article>
      <article><small>Compilación alfonsí</small><h3><a href="#H-SP">Siete Partidas</a></h3><p>La obra de Alfonso X se consulta junto a sus testimonios manuscritos y al problema de su recepción en el ordenamiento castellano.</p></article>
    </div>
    <h3>Hispania romana y monarquía visigoda</h3><Sequence marks={nodes}/>
    <div className="mm-reception"><strong>Dos testimonios de la transmisión del <i>Liber</i></strong><ul><li>Barcelona · <a href="#H-BO">Copia del juez Bonushomo, 1011</a></li><li>Córdoba · <a href="#H-CO">Mandato de traducción, 1241</a></li></ul></div>
    <h3>Trayectorias medievales</h3>
    <p>Elija una rama para recorrer sus hitos. Las ramas reúnen fuentes por ámbito de producción o aplicación. Las comunidades y los derechos de circulación supraterritorial atraviesan varios reinos.</p>
    <div className="mm-branches"><div className="mm-paths" aria-label="Ámbitos de consulta">{paths.map((p,i)=><button type="button" key={p.name} aria-pressed={i===active} onClick={()=>setActive(i)}>{p.name}</button>)}</div>
    <div className="mm-path" aria-live="polite"><h3>{path.name}</h3><Sequence marks={path.marks}/></div></div>
    <h3>La unión de las coronas</h3>
    <div className="mm-join"><div><span>Corona de Castilla</span><span>Corona de Aragón</span></div><p><strong>1479 · Unión dinástica</strong><br/>La sucesión de Fernando en Aragón enlazó ambas coronas bajo los Reyes Católicos. Cada corona conservó sus leyes e instituciones. Portugal siguió una trayectoria propia.</p></div>
    <p><a href="https://boe.es/biblioteca_juridica/pdf/PUB-DH-2016-35.pdf#page=24">Estudio sobre la unión de las coronas</a></p>
    <details><summary>Criterio de selección</summary><p>Se destacan obras que permiten seguir una compilación, su transmisión o un cambio de jurisdicción. La selección es editorial y revisable. La posición de una ficha en la pantalla es independiente de sus cinco controles documentales. Las líneas indican recorridos de lectura. Cada ficha identifica por separado sus relaciones y la evidencia que las sustenta.</p></details>
  </section>;
}
