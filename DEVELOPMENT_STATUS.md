# PHYSIO X · Estado del desarrollo

Primera entrega funcional, alcance parcial. Los apartados históricos de abajo corresponden a hitos y no sustituyen este resumen. Al retomar, revisar git status -sb, git log y los últimos resultados de Actions. No reiniciar el proyecto.

| Fase | Estado | Evidencia y pendientes |
|---|---|---|
| 1. Fundaciones | Validada en Chromium | Rutas, instalación de dependencias, caché e IndexedDB. Pendiente instalación física en Safari |
| 2. Motor | Implementada | 71 modelos de barrido, axón y organismo. Pruebas numéricas, sin validación biomédica |
| 3. Sistemas prioritarios | En desarrollo | Seis áreas con práctica y evaluación. Ampliar lecciones autónomas y especificidad de casos |
| 4. Complementarios | En desarrollo | Nueve áreas adicionales. Faltan simuladores específicos como hemostasia, compatibilidad sanguínea y regulación reproductiva completa |
| 5. Atlas | Implementada | 16 escenas esquemáticas, alternativa vectorial y selección desde Inicio. Pendientes vistas de corte y mayor detalle anatómico |
| 6. Integración | En desarrollo | 13 escenarios. Bucle hemodinámico, ventilación, temperatura y dos experimentos aislados. Faltan homeostasis iónica e integración renal sostenida |
| 7. Aprendizaje | En desarrollo | 71 lecciones/prácticas, 15 casos, 120 preguntas y 120 tarjetas. Objetivos futuros 600 y 300, revisión por docentes e inglés completo |
| 8. Calidad | Validada para el alcance local | Instalación limpia, tipos, lint, build, 120 pruebas Vitest y 15 Playwright aprobadas. Falta revisión académica, accesibilidad asistida y dispositivos físicos |
| 9. Entrega | En desarrollo | Repositorio público main y workflow. El sitio sigue sin publicar. Código de la primera ejecución aprobado en GitHub Actions y artefacto creado. Falta habilitar Pages |

**Siguiente acción externa.** La integración devuelve HTTP 403 al intentar activar Pages. El primer intento de deploy recibió HTTP 404. En Settings → Pages elegir GitHub Actions y ejecutar el flujo manualmente en main. Verificar la dirección emitida según docs/DEPLOYMENT.md. El flujo actualizado consulta has_pages para omitir el despliegue mientras el sitio esté desactivado.

**Siguiente acción de desarrollo.** Verificar en las publicaciones originales las fuentes de docs/REFERENCES.md y ampliar las unidades de hematología con objetivos, evaluación y supuestos revisados. Los enlaces externos a OpenStax, PMC y Crossref no se pudieron validar en esta red. Conservar la separación entre parámetros sintéticos, modelos dinámicos y analogías.

**Última prueba manual local.** Producción servida bajo /physio-x/ en un servidor estático, caché preparada, red desconectada y recarga en 390 px. Se seleccionó Corazón en el modelo 3D del panel, se abrió la lección de gasto cardíaco y se obtuvo 5,25 L/min. Las capturas actualizadas están en docs. El borrador de configuración de nube espera revisión y publicación separadas.

## Historial de ejecución

## Base
Manifiesto, iconos, configuración de Vite, TypeScript, lint y service worker escritos. GitHub permite lectura y push en seco. Falta validar build y activación. Siguiente: probar ecuaciones y sus límites.

## Motor científico
51 fichas de cálculo y barrido, axón HH en worker y 10 escenarios de integración conceptual en src/science. Vitest 89/89, incluidos GC 5,25 y convergencia a dos pasos. Se corrigió la conversión de R y su referencia de prueba (891267681 Pa·s/m³ dividido por 133,322 y 60 000). La verificación numérica no es validación clínica. Siguiente: conectar currículo, registro y vistas.

## Currículo y panel
15 introducciones con correlaciones y casos, 51 lecciones de modelo en preparación. Esquema local de IndexedDB, estado y rutas montados. Bibliografía identificada, HTTP 403 del proxy a OpenStax y PMC, lectura externa no verificada. Faltan los módulos de ruta y comprobar la interfaz. Siguiente: laboratorio y organismo.

## Experimentos
Conectados los controles de cálculo, gráficas, superposición y exportación. Organismo integrado con historial de entradas por segundo y límite de 1800 s. Pendiente comprobar en navegador y reproducir. Siguiente: herramientas de estudio y atlas.

## Estudio
Exámenes, práctica, casos, 66 tarjetas con mazo personal, búsqueda textual, favoritos, respaldo, progreso y cuaderno implementados sin cuentas. Inglés parcial en navegación. Siguiente: incorporar atlas y validar todo en producción.

## Atlas
16 escenas paramétricas, selección por rayo y lista, movimiento y alternativa vectorial. Build inicial validado, inspección en Chromium de inicio, organismo, laboratorio y atlas. Corregida rotura de líneas de etiquetas y ruta local de Inter. Siguiente: validación E2E, documentación y publicación.

## Verificación
Pruebas de navegación, restauración, atlas y anchos 320–1440 pasaron. La prueba offline detectó Vary: Origin en JS y CSS, se corrigió la consulta por URL local y se volvió a validar sin red. Añadidas las licencias de ejecución. La integración devuelve 403 en el POST de Pages y en Crossref. Siguiente: completar pasada integral y preparar publicación.

### Hito en main
La primera versión pasada por Chromium (11/11) se envió a main en 574e6bd. Pages sigue deshabilitado por un 403 de la integración. Se incorporaron 34 preguntas de aplicación (15 gráficas, 4 imágenes y 15 de razonamiento) y tarjetas derivadas. 93 pruebas Vitest pasan. Siguiente: sincronización cardíaca y ampliar mecanismos específicos antes de la validación final.

## Segunda ampliación
71 prácticas en el registro con ejemplos y 120 preguntas / 120 tarjetas, contando las adaptaciones entre formatos. Se sincronizó P-V con fase y válvulas, y la ventilación con cadencia y amplitud. Pruebas nuevas para rampas de volumen, retroalimentación y respaldo. Siguiente: verificar los 13 recorridos y documentar el registro completo.

## Motor 1.1
Añadidas perturbaciones de contractilidad, Kf y glucosa con migración de entradas 1.0 y validación de versión. Las últimas dos pruebas son aisladas. Pasaron 119 pruebas locales tras usar una tolerancia de 10⁻¹² para el cierre del bucle (error de seno de π de unos 5 × 10⁻¹⁵). Los 13 recorridos pasaron antes de esta ampliación. Próximo paso: nueva instalación, documentación y validación integral final.

## Registro y validación
Instalación reproducida con npm ci en Node 24. Pasan lint, tipos, compilación, 120 pruebas Vitest y 14 de Chromium, incluida la pérdida de un recurso de caché. Las 71 fichas y términos ingleses se comprueban contra el código. Configuración de nube guardada como borrador (install_script y start_skill). Próximo paso: completar manuales y comprobar permisos del workflow.
