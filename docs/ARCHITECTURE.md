# Arquitectura

Aplicación de una página sin backend, sin cuentas, sin telemetría y sin API de IA. React y TypeScript estricto con Vite. La navegación por fragmentos conserva enlaces como `#lab/pv` al alojar la aplicación en un subdirectorio sin reglas de redirección. Los módulos secundarios se importan bajo demanda. El service worker descarga los archivos de producción completos para permitir usarlos sin red.

| Componente | Responsabilidad |
|---|---|
| src/main.tsx | Rutas, contexto del perfil, navegación bilingüe, temas, recuperación y estado de caché |
| src/Home.tsx y src/ui.tsx | Panel, ilustración frontal, gráficos SVG, selección de área y componentes comunes |
| src/science/core.ts, models.ts y workings.ts | Ecuaciones puras, validación, dominios, barridos y pasos explicativos |
| src/science/hh.ts y worker.ts | Integración del axón en segundo plano |
| src/science/live.ts y Live.tsx | Estado del organismo, avance, historial y presentación |
| src/atlas/geometry.ts y Atlas.tsx | Geometrías paramétricas, proyección SVG, Three.js y controles orbitales |
| src/Lab.tsx | Lección, calculadora, hipótesis, apuntes, registro y comparación |
| src/study | Currículo, bibliografía, preguntas, tarjetas, índice textual, evaluación y progreso |
| src/locales/en.ts | Correspondencias de los modelos en inglés |
| src/store.ts | Esquema de importación Zod, persistencia IndexedDB mediante idb, corrección e intervalos |
| vite.config.ts y sw.js | Rutas relativas, lista de recursos y versión por hash SHA-256 truncado |

## Decisiones

- CSS nativo con variables, media queries y consultas de contenedor. Contexto de React para el perfil y estado efímero por pantalla para gráficas, reloj y controles. La simulación no escribe en la base a cada paso.
- Three.js directo facilita seleccionar mallas y compartir geometría con la proyección 2D. Las primitivas locales evitan descargar GLB clínicos de licencia incierta. No se ofrecen texturas HD, cortes anatómicos ni marcadores de precisión quirúrgica. La alternativa 2D conserva la selección por nombre, con geometría simplificada. El modelo inicial de orientación es una ilustración estática con puntos de acceso. El botón Explorar en 3D abre la escena 3D.
- Gráficas SVG con puntero y control de rango para teclado. Las ecuaciones se escriben en texto legible sin interpretar expresiones introducidas por el usuario. Son suficientes para el tamaño del catálogo y evitan bibliotecas adicionales de gráficas y maquetación matemática.
- Toda recuperación del tutor es textual y local, con normalización de acentos, términos científicos y preguntas. No existe generación de texto médico ni razonamiento clínico automatizado. El inglés se limita a navegación y términos.
- IndexedDB almacena un perfil por origen y navegador en physiox/user/v1. Es preferible editar en una sola pestaña. El borrado de datos del navegador o una cuota agotada pueden provocar pérdida de información. Exportar JSON antes de cambiar de origen o dispositivo. La importación se valida y requiere confirmación. El tiempo se estima con pulsos de un minuto estando la página visible.
- Las 120 tarjetas adaptan 71 fórmulas, 15 casos y 34 ejercicios aplicados. Otra vez programa 10 minutos. Difícil programa 1 día. Bien programa 3 días o duplica el intervalo anterior hasta 365 días. Se cuenta como dominada una tarjeta con intervalo de al menos 6 días. Se ofrecen tarjetas vencidas y nuevas, priorizando entre las nuevas los errores de la última evaluación. El historial guarda marca de tiempo y grado. La práctica muestra la justificación en cada pregunta y el examen la reserva para el final. Los resultados numéricos admiten coma o punto decimal y un error máximo de 1 % o 0,005, el mayor de ambos.
- El banco mezcla las preguntas al iniciar cada sesión. Esa aleatoriedad se usa solo para el orden y selección educativa. Ninguna ecuación emplea ruido o muestras aleatorias.

## Ampliar

Añadir el modelo en src/science/models.ts con identificador único, definir términos y contexto, y probar unidades, dirección de cambio y límites. Si cambia su semántica, versionar las configuraciones guardadas y programar la migración. Actualizar la ficha con `UPDATE_CATALOG=1 npm test` y revisar las diferencias en docs/REGISTRY.md. Revisar también las preguntas generadas, los conteos en E2E y el área asociada. Ejecutar todas las comprobaciones descritas en TESTING.md.
