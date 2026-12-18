# Instalación y publicación

## En el ordenador

Usar Node.js 24 con npm. Ejecutar desde la raíz del repositorio

```sh
npm ci
npm run dev
```

Para probar la versión instalable, ejecutar `npm run build` y después `npm run preview`. Abrir la dirección indicada por Vite en el mismo equipo. Usar HTTPS para cualquier acceso desde otros dispositivos. No abrir index.html con file://.

## GitHub Pages

1. En [Settings → Pages del repositorio](https://github.com/mateojacomeadmision2026-ai/physio-x/settings/pages) seleccionar **GitHub Actions** en **Build and deployment → Source**. Se necesita permiso para administrar Pages.
2. Abrir [Verificar y publicar PHYSIO X](https://github.com/mateojacomeadmision2026-ai/physio-x/actions/workflows/pages.yml). Pulsar **Run workflow**, elegir **main** y ejecutar. Si se requiere revisión del entorno github-pages, completarla en GitHub.
3. Esperar los trabajos quality y pages. Abrir la URL que muestre el despliegue correcto. Comprobar el título, recargar la ruta con fragmento #lab/gc, revisar que se vea 5,25 L/min y esperar la confirmación offline. Desconectar y probar otra ruta como #atlas.

El flujo prueba cada push a main y cada pull request. Para main se empaqueta dist y se comprueba la propiedad has_pages. Si está desactivada se omite el despliegue y se conservan las instrucciones en el resumen. Un check verde de quality por sí solo no demuestra publicación. No se requiere token de usuario ni secreto en el código.

## Alojamiento estático alternativo

Servir el contenido de dist en una carpeta HTTPS conservando rutas y tipos MIME. Incluir la barra final en la ruta base. Vite usa base relativa y se ha comprobado localmente el subdirectorio /physio-x/. Evitar caché inmutable para sw.js e index.html. Cualquier cambio de origen crea un almacén local diferente.

## PWA y datos

La primera visita en línea prepara una caché con versión derivada de los recursos, incluyendo fuentes, ilustraciones, licencias, JavaScript de las vistas y worker del axón. El indicador se activa tras comprobar todas las entradas. No hay descargas de modelos HD separadas. Los enlaces bibliográficos son externos. En una actualización se instala la caché siguiente, se espera al cierre de los clientes anteriores y se retiran las versiones antiguas de esa misma aplicación. Cerrar todas las pestañas y volver a abrir con conexión para recoger la versión nueva.

En iPhone y iPad abrir con Safari, usar **Compartir → Añadir a pantalla de inicio**. En Chromium de escritorio usar **Instalar aplicación** si está disponible. Si el navegador elimina la caché, exportar las notas y el progreso desde Ajustes antes de limpiar almacenamiento o reinstalar. Instalar en la pantalla de inicio puede crear un contexto de almacenamiento separado.

## Entorno de desarrollo en la nube

El borrador del entorno de Codex guarda instalación y arranque para futuras tareas. En la configuración del entorno, revisar y guardar esos campos y publicar el entorno para crear una instantánea. Esta operación es independiente de la publicación del sitio web.
