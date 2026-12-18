# PHYSIO X · registro de desarrollo
Repositorio vacío comprobado, sin AGENTS.md. Node 24, npm 11, Chromium y Git disponibles.
Plan por orden de ejecución
1. En desarrollo — base React/TS, rutas hash y PWA local.
2. Pendiente — registro de modelos tipados y validación.
3. Pendiente — currículo prioritario.
4. Pendiente — sistemas complementarios.
5. Pendiente — atlas esquemático y alternativas 2D.
6. Pendiente — estado integrado.
7. Pendiente — estudio, laboratorio, evaluación y progreso.
8. Pendiente — comprobaciones científicas, de interfaz y offline.
9. Pendiente — documentación, CI y publicación según permisos.

Siguiente paso: instalar herramientas y construir el motor independiente de la vista.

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
