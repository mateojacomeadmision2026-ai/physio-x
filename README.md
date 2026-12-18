# PHYSIO X · Human Physiology Lab

**Comprende la vida desde su funcionamiento.** Laboratorio en español para estudiar mecanismos fisiológicos con parámetros sintéticos. Ajusta el radio de un vaso, observa cómo cambia la resistencia, formula una hipótesis y guarda los resultados para compararlos con un segundo ensayo. Todo el cálculo ocurre en el navegador.

![Panel de PHYSIO X con explorador anatómico, monitor y progreso](docs/dashboard.webp)

[Vista móvil](docs/mobile.webp) · [Instalación y despliegue](docs/DEPLOYMENT.md) · [Registro de modelos](docs/REGISTRY.md) · [Estado del desarrollo](DEVELOPMENT_STATUS.md)

## Primeros pasos

Con Node 24 y npm, desde una copia del repositorio

```sh
npm ci
npm run dev
```

Para probar la PWA usar `npm run build` seguido de `npm run preview`. La caché offline se habilita en producción, bajo HTTPS o en localhost. No hacen falta cuentas de estudiante, claves externas ni servidor de datos.

1. En **Inicio** toca una estructura o selecciona **Explorar en 3D**. Gira la figura, elige un órgano y abre su sistema.
2. En **Sistemas** empieza por las lecciones de fundamentos. Marca las completadas, anota dudas y guarda favoritos.
3. En **Physio Lab** elige **Gasto cardíaco**. Con 75 lpm y 70 mL se obtienen 5,25 L/min. En modo guiado fija el eje en frecuencia y súbela a 100 lpm. Con el mismo volumen se obtienen 7 L/min. Para cambiar la pendiente de la recta varía el volumen en modo libre.
4. Registra predicción, observaciones y conclusión. En **Cuaderno** restaura el ensayo, compáralo con otro del mismo modelo y eje, descarga CSV o imprime. Prueba también **Ciclo y bucle presión-volumen → Animar ciclo 3D**.
5. En **Organismo en vivo** pasa de reposo a ejercicio moderado. Observa gasto y ventilación, pausa, avanza 10 segundos y guarda la serie. Regresa a reposo para estudiar la recuperación.
6. Evalúate por área o de forma acumulativa, practica con tarjetas y consulta el tutor por palabras clave. Usa **Ajustes** para alternar tema, ajustar calidad y exportar o importar tu respaldo JSON.

## Alcance de la primera versión

| Recurso | Contenido |
|---|---|
| 15 áreas | Cardiovascular, respiratoria, celular, renal, nerviosa, muscular, digestiva, endocrina, hematológica, reproductiva, inmunológica, metabolismo, termorregulación, integración y sensorial |
| 71 lecciones breves y 71 prácticas | Una lección por modelo con controles, fórmula, ejemplo, curva e interpretación. La introducción y el caso se comparten dentro de cada área |
| 2 simuladores adicionales | Axón de Hodgkin-Huxley en worker y organismo en vivo con 13 escenarios y 16 magnitudes observables |
| 16 escenas 3D | Esquemas originales seleccionables con comparación y alternativa 2D |
| 120 preguntas | 71 cálculos derivados de los modelos, 15 casos ficticios, 15 interpretaciones de curvas, 4 con ilustraciones y 15 ejercicios de razonamiento |
| 120 tarjetas | 71 fórmulas y 49 adaptaciones de ejercicios para repaso espaciado |

Las vistas de laboratorio y calculadora comparten ecuaciones. Las tarjetas no representan 120 conceptos adicionales. El tutor busca contenido local. La interfaz principal y las lecciones están en español, con opción de navegación en inglés y términos bilingües en el glosario.

**Uso exclusivamente educativo.** Las simulaciones conceptuales muestran tendencias bajo reglas explícitas. Los resultados no están calibrados para pacientes. No introducir datos reales ni usar el programa para diagnóstico, tratamiento o decisiones sanitarias. El contenido necesita revisión académica antes de emplearse como material docente validado.

## Desarrollo

React 19, TypeScript estricto, Vite, CSS, Three.js, SVG, Web Workers, IndexedDB, Zod, Vitest, Playwright y GitHub Actions. No se utiliza IA durante la ejecución.

- [Arquitectura, persistencia y repaso](docs/ARCHITECTURE.md)
- [Métodos y supuestos](docs/SCIENTIFIC_MODELS.md) y [bibliografía](docs/REFERENCES.md)
- [Procedencia y licencias](docs/ASSET_LICENSES.md)
- [Pruebas y rendimiento](docs/TESTING.md)
- [Publicación e instalación en iPad y teléfono](docs/DEPLOYMENT.md)

Ejecutar `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` y `npm run e2e` antes de publicar. Para dar formato usar `npm run format`. El proyecto continúa en desarrollo. La revisión de fuentes, la ampliación del currículo y las pruebas físicas están pendientes.
