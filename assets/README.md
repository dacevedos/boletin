# Recursos del boletín

Organiza las imágenes por año, mes de la edición y sección:

```text
assets/
└── 2026/
    ├── 01-enero/
    ├── 02-febrero/
    ├── 03-marzo/
    ├── 04-abril/
    ├── 05-mayo/
    ├── 06-junio/
    ├── 07-julio/
    ├── 08-agosto/
    ├── 09-septiembre/
    ├── 10-octubre/
    ├── 11-noviembre/
    │   ├── cumpleanos/
    │   ├── especial-gta-vi/
    │   ├── ingresos/
    │   ├── juegos/
    │   ├── lugares/
    │   ├── memes/
    │   ├── mision/
    │   ├── musica/
    │   └── peliculas/
    └── 12-diciembre/
```

Las carpetas vacías contienen un `.gitkeep` para conservarse en el repositorio.
Al preparar una edición, guarda sus imágenes en el mes correspondiente, crea las
subcarpetas de las secciones necesarias y actualiza sus rutas en `index.html`.
Por ejemplo: `./assets/2026/11-noviembre/mision/Mis1.avif`.

Usa la extensión que corresponda al formato real de cada archivo y evita espacios
y tildes en los nombres de carpetas. Para un año nuevo, crea otra carpeta de año
con la misma estructura mensual.

La edición de noviembre incluye 24 imágenes de contenido y una imagen de respaldo
para la misión. La fotografía duplicada de Diana se unificó en
`cumpleanos/diana-cristina.png`. Los archivos conservaron su contenido original;
solo se corrigieron las extensiones que no correspondían a su formato.

El HTML carga las imágenes desde estas rutas relativas. Los videos `Mem2.mp4` y `Sol1.mp4` se incluyen en la raíz del proyecto y se
cargan mediante rutas relativas en `LOCAL_VIDEOS`, sin depender de SharePoint.
