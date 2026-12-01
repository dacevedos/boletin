# Recursos de diciembre de 2026

- `portada.svg`: ilustración vectorial original creada para esta edición.
- `libros/ender.jpg`: portada del editor, https://images.penguinrandomhouse.com/cover/9788490707890
- `libros/ladrona.jpg`: portada del editor, https://images.penguinrandomhouse.com/cover/9788499088075
- `libros/siberiano.jpg`: portada de la edición ISBN 9789875453289, https://covers.openlibrary.org/b/isbn/9789875453289-L.jpg?default=false

Las portadas identifican los libros recomendados. Se almacenan fuera de `public`
y se sirven por el endpoint de recursos que exige una sesión.
Las fuentes de noticias, eventos y fichas de libros están junto a los datos de
la edición en `src/editions/2026/diciembre/data.ts`.

## Fotografías de la edición

Las 15 imágenes de noticias, música y lugares se sirven como WebP locales.
`image-sources.json` conserva las URLs originales y el enlace de procedencia.
Las noticias utilizan material de EPM y la Alcaldía; las canciones, miniaturas
de sus videos oficiales. Las fotografías de lugares se acreditan en sus tarjetas.
El render de Alumbrados EPM se identifica como visualización en su texto alternativo.

La carpeta `memes/` contiene el primer video entregado por el equipo y su miniatura;
su procedencia queda registrada en `memes/sources.json`.

`cumpleanos/` contiene las siete fotografías entregadas por el usuario, convertidas
a WebP sin metadatos. Se conservan completas y se encuadran dentro de los avatares
mediante CSS. `cumpleanos/sources.json` registra su procedencia.

`adviento/calendario.webp` se conserva como referencia de la fotografía entregada;
ya no se muestra en el boletín. `peliculas/*-poster.webp` contiene las carátulas
originales en alta resolución, sin recortar. Sus fuentes se registran en
`peliculas/sources.json`; los primeros recortes de la captura quedan como respaldo.
