# Crónicas y documentos de la conquista de México

Rama de investigación. Captura base: 66c8ef90ea965b61b86e33017fe9d70e6af8c4ce (2026-12-13). No es una edición con DOI ni una publicación validada. Se preservan los 38 registros, 2 hipótesis, 18 relaciones y 5 expedientes originales. Las propuestas de alcance no sustituyen las decisiones del autor.

Datos de trabajo: dataset.json y data/*.csv (UTF-8; campos complejos serializados como JSON en CSV). Identificadores CC y HX conservados. Los OB y TS son identificadores de normalización provisional, no identificaciones archivísticas verificadas automáticamente. Los derechos de terceros no se transfieren. No redistribuir reproducciones ni presumir una licencia de datos aún no aprobada.

## Resultados de esta ejecución

- M0: parcial. Inventario del JSON fijado, dos documentos rectores recuperados, discrepancias señaladas; falta cotejo íntegro y otras versiones.
- M1: parcial. 38 decisiones de alcance argumentadas; pendientes aprobación y búsqueda sistemática de ausencias.
- M2: parcial. Desglose inicial de obras y unidades, seis testimonios identificados; falta normalización exhaustiva.
- M3: parcial. Seis pasajes registrados (cuatro revisados, dos nuevos); recursos y estados revisados de manera selectiva.
- M4: parcial. Ocho referencias adicionales y recuperación selectiva de bibliografía del rector.
- M5: parcial. Se revisaron relaciones de Veracruz, Bernal/Gómara, Sahagún y Motolinía; falta cotejo de pares.
- M6: parcial. D01 y D02 avanzados; D03–D05 pendientes.
- M7: parcial. Tablas JSON y CSV de trabajo generadas; normalización no definitiva.
- M8: parcial. 20 comprobaciones programáticas; 0 fallos. Revisión histórica y URL exhaustiva pendiente.
- M9: parcial. README y metodología operativa, diccionario inicial generado.
- M10: bloqueado. No depositar sin cerrar I004 e I011; no se ha reservado ni publicado DOI.
- M11: bloqueado. No desplegar esta rama de trabajo; producción no modificada.

## Acceso

La base de datos de la interfaz se conserva en landing/lib/data/conquista-catalogue.json dentro de esta rama. El historial Git conserva el estado anterior. Para continuar, consultar data/incidencias.csv y data/tareas.csv. La producción y Zenodo quedan sin cambios hasta el cierre crítico.

## Segunda pasada

Dos candidatos documentados, doce ejes historiográficos mapeados, Terraciano normalizado, tres volúmenes del Florentino y descripción de Glasgow. validate.mjs incluido (no ejecutado en Node; comprobaciones equivalentes registradas en CSV). No publicar todavía.

## Tercera pasada

# Auditoría de tercera pasada

Fecha 2026-12-13; base 3feda682bc4892bbd841ecb95d5911f0b529b0ba.

Correcciones documentales: AHP Sevilla 2230P frente a portal Huelva; Azcatitlan 2012 impreso/2015 electrónico; Battcock 2025 DOI; explícita recepción de Tovar en Acosta VI.1; nombramiento de 1522 reserva derechos; Itinerario inicio 1518; Cervantes de Salazar libro I; distinción de originales y copias del Lienzo; identificación JCB y Phillipps; edición 1585 de Sahagún. Nuevos estudios de Rajagopalan, Inoue y Noguez. El plan de 1795 sigue no identificado de manera inequívoca; no se confunde con títulos 94/222 ni copia de 1794.

- M0 [parcial]: Discrepancias B19 y B38 resueltas; control de revisiones y enunciados heredados por campo. Falta recuperar/cotejar todas las versiones.
- M1 [parcial]: 38 fichas evaluadas; 4 candidatos/unidades separados, clasificación provisional conservada.
- M2 [parcial]: 15 registros materiales, 7 unidades/redacciones, agentes, instituciones y fechas desglosados. Identificaciones restantes pendientes.
- M3 [parcial]: 10 pasajes registrados; 17 comprobaciones selectivas de acceso; no colación integral.
- M4 [parcial]: 66 referencias, 12 ejes; recuperación de estudios acolhuas, Tovar, Sahagún, Azcatitlan y contexto tardío; no revisión exhaustiva.
- M5 [parcial]: 20 vínculos y 780 pares inventariados; dirección explícita. Registro de pares no significa cotejo.
- M6 [parcial]: 6 expedientes con resultados parciales; sexto expediente jurídico. Falta confrontación exhaustiva de los textos.
- M7 [parcial]: 30 tablas regeneradas; normalización de trabajo y exportación CSV/JSON, no esquema definitivo.
- M8 [parcial]: 57 comprobaciones estructurales en ejecución JS, 1 fallos. Cotejo histórico y URLs no agotados.
- M9 [parcial]: Metodología y diccionario extendidos; falta cierre científico y revisión del autor.
- M10 [bloqueado]: Inventario de derechos y metadatos de borrador; no depositar mientras I004 e I011 permanezcan abiertas.
- M11 [bloqueado]: No desplegar rama de investigación; no publicar versión o DOI inexistentes.

- OK: unicidad fichas (38 registros)
- OK: unicidad obras (48 registros)
- OK: unicidad testimonios (15 registros)
- OK: unicidad recursos (87 registros)
- OK: unicidad afirmaciones (20 registros)
- OK: unicidad pasajes (10 registros)
- OK: unicidad relaciones (20 registros)
- OK: unicidad bibliografia (66 registros)
- OK: unicidad confrontaciones (6 registros)
- OK: unicidad procedencia (12 registros)
- OK: unicidad incidencias (16 registros)
- OK: unicidad candidatos_nuevos (4 registros)
- OK: unicidad ejes_historiograficos (12 registros)
- OK: unicidad redacciones (7 registros)
- OK: unicidad ediciones (44 registros)
- OK: unicidad agentes (35 registros)
- OK: unicidad instituciones (9 registros)
- OK: unicidad fechas (39 registros)
- OK: unicidad acontecimientos (9 registros)
- OK: unicidad pares (780 registros)
- OK: unicidad enunciados_heredados (153 registros)
- FALLO: unicidad revisiones (16 registros)
- OK: relación origen
- OK: relación destino
- OK: bibliografía de relaciones
- OK: pasajes de relaciones
- OK: documentos de pasajes
- OK: afirmación ficha
- OK: afirmación evidencia
- OK: afirmación bibliografía
- OK: testimonios fichas
- OK: testimonios padre
- OK: testimonios instituciones
- OK: ediciones recursos
- OK: redacciones testimonios
- OK: redacciones fichas
- OK: redacciones bibliografía
- OK: vínculos agente
- OK: vínculos ficha
- OK: proveniencia recurso
- OK: recursos ficha
- OK: ejes referencias
- OK: candidatos referencias
- OK: pares vínculos
- OK: derechos recurso
- OK: inventario enlaces
- OK: expediente evidencias
- OK: expediente referencias
- OK: cronología documentos
- OK: impresiones documentos
- OK: 780 pares sin duplicados (780 pares; 703 entre fichas documentales)
- OK: todas las relaciones en registro de pares
- OK: direccionalidad explícita
- OK: candidatos originales conservados
- OK: consistencia de estadísticas
- OK: derechos inventariados
- OK: sin evidencia inexistente en expediente de interfaz

El registro de todos los pares es un inventario de posibilidades, no una inferencia de relaciones. La consulta de descripciones no constituye colación. No se ha publicado en Zenodo ni desplegado la rama.

## Corrección de integridad

La primera ejecución de la tercera pasada detectó una colisión: el campo id repetía el identificador de la entidad revisada. Se renombró a entidad_afectada y se empleó el identificador persistente de revisión como clave primaria. La prueba volvió a ejecutarse y pasó. Resultado acumulado: 57 comprobaciones, 0 fallos estructurales registrados. La primera ejecución y el fallo siguen documentados en el historial Git.

## Investigación documental posterior

Véanse EJECUCION_DOCUMENTAL.md, data/auditoria_documental.csv y data/solicitudes_adquisicion.csv. Se amplió el cotejo selectivo y se documentaron bloqueos reales.
