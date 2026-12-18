# Validación

En el directorio del proyecto, con Node 24 y npm, ejecutar

```sh
npm ci
npx playwright install --with-deps chromium
npm run lint
npm run typecheck
npm test
npm run build
npm run e2e
```

La instalación de Chromium y dependencias del sistema solo es necesaria si no hay navegador compatible. Fuera de CI se usa /usr/bin/chromium si existe. Los tests arrancan Vite Preview o reutilizan la instancia de producción en el puerto 4173. No usar un servidor de desarrollo en ese puerto. En caso de fallo Playwright conserva trazas en test-results. Para repetir un recorrido usar `npm run e2e -- -g "paquete offline"`.

## Resultados locales

- Instalación limpia con npm ci, ESLint, TypeScript estricto y build de producción correctos. Vitest ejecutó 120 pruebas sin fallos, sin omisiones. Playwright completó 15 recorridos en Chromium.
- Las pruebas recorren todos los ejes y rechazan valores no finitos y fuera del dominio. Incluyen referencias puntuales, dimensionalidad, comportamiento de Poiseuille, reducción de GHK a Nernst, retención de agua y dirección de los efectos. Los valores generados en el catálogo sirven para detectar cambios. No constituyen una referencia científica independiente.
- Para el axón se contrasta el pico a dos pasos de integración con tolerancia de 1 mV y se comprueba reposo sin corriente. Para los 13 escenarios se comparan las salidas a 120 segundos usando pasos de 0,25 y 0,125 s. Se exige diferencia absoluta menor de 0,1 en las respectivas unidades. También se comprueban la reacción al ejercicio, la altitud, la hipoventilación y la independencia de los módulos adicionales.
- Se han probado guardado real en IndexedDB y su sustituto en Vitest, restauración de experimentos, CSV, notas, examen, lección, tema, repaso, tiempos y JSON. Los recorridos abren 15 áreas, 71 lecciones y 16 escenas. Se verifica el movimiento manual del corazón y su lectura numérica. Se capturan errores de página, consola y respuestas HTTP de error.
- El modo offline se prueba desde una caché nueva: esperar el estado confirmado, cortar la red, recargar y abrir búsqueda, cálculo en worker, 3D y proyección vectorial. Otra prueba elimina un icono de órgano en un contexto aislado y confirma que desaparezca la marca de disponibilidad. Una prueba manual adicional confirmó el cálculo de 5,25 L/min desconectado.
- Anchos comprobados en píxeles CSS de 320, 390, 820, 1024 y 1440. Revisión visual de escritorio y móvil en Chromium. Los tamaños no reproducen el hardware ni el motor de Safari. Queda probar instalación y actualización en dispositivos reales, lectores de pantalla y administración de memoria del navegador.

## Rendimiento

Objetivos de la primera versión: menos de 3 MiB en dist y menos de 175 KiB gzip por cada módulo principal de JavaScript. Se midieron unos 1,9 MiB en dist, 134 kB gzip para el principal y 147 kB gzip para el atlas diferido. Vite avisa del tamaño sin comprimir de este último (577 kB). Falta medir fotogramas, memoria y arranque en iPad A16 e iPhone 16. OrbitControls y geometrías se liberan al cambiar de escena, el dibujo se suspende fuera de vista y el reloj deja de avanzar con la página oculta. Los avisos de pausa de GPU de SwiftShader durante las capturas no son mediciones de una GPU física.
