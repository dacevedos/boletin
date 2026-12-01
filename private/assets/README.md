# Recursos de los boletines

Esta carpeta se sirve desde `/assets/` mediante un endpoint con autenticación.
Conserva la organización por año, mes y sección.

Ejemplo: `private/assets/2026/11-noviembre/mision/Mis1.avif` se referencia
como `/assets/2026/11-noviembre/mision/Mis1.avif`. Usa siempre rutas absolutas
para que funcionen al abrir o recargar una edición directamente.

Los videos de noviembre están en `2026/11-noviembre/videos/`.
Las fotos, personas, recomendaciones y fechas se editan en
`src/editions/2026/noviembre/data.ts`. El catálogo se mantiene en
`src/content/editions.ts`.

Las carpetas vacías con `.gitkeep` no representan publicaciones. Consulta el
README de la raíz para agregar un mes con un diseño independiente.
