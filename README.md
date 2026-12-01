# Boletines GTD

Next.js con App Router, React, TypeScript, Tailwind CSS 4 y HeroUI 3.
El catálogo tiene una identidad minimalista independiente. Cada edición puede
definir sus propios componentes, colores, tipografía y animaciones.
Los comandos usan Webpack, compatible con el entorno local de desarrollo.

Para publicar en Cloudflare, sigue la [guía paso a paso de Workers](docs/cloudflare.md).
El repositorio incluye OpenNext y Wrangler. La compilación prepara las fotos y videos
directamente desde el checkout de GitHub y los incluye en el despliegue sin buckets.

## Ejecutar

Requiere Node.js 22.13 o posterior y npm.

```sh
npm ci
# Completa .env con los datos de la aplicación registrada en Entra ID.
npm run dev
```

Abre http://localhost:3000. Para producción:

```sh
npm run build
npm start
```

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Catálogo de ediciones publicadas, agrupadas por año y ordenadas por fecha descendente. |
| `/boletines/2026/noviembre` | Edición de noviembre de 2026. |
| `/boletines/2026/diciembre` | Edición navideña de diciembre de 2026. |
| `/boletines/[anio]/[mes]` | Ruta dinámica de cada publicación. |

Todas las páginas de contenido requieren sesión. Las ediciones inexistentes o
sin publicar devuelven 404 después de autenticar al visitante. `/home` no forma
parte del proyecto. Los enlaces directos conservan su destino al iniciar sesión.
Las páginas se renderizan en el servidor y no se comparten por caché pública.
Al agregar una edición hay que compilar y desplegar de nuevo.

## Microsoft Entra ID

La integración utiliza el proveedor oficial Microsoft Entra ID de Auth.js 5,
fijado en `next-auth@5.0.0-beta.32`, compatible con Next.js 16. No requiere base
de datos: la sesión se guarda cifrada en una cookie HttpOnly. Se exige un tenant
concreto y se valida el claim `tid` de Microsoft; el correo no se usa como control
de acceso.

### Variables de entorno

Se incluye `.env.example`. Copia ese archivo a `.env`, que está ignorado por Git,
y genera un `AUTH_SECRET` para tu entorno. Completa:

```dotenv
AUTH_URL=http://localhost:3000
AUTH_SECRET=<secreto-aleatorio-de-al-menos-32-caracteres>
AUTH_MICROSOFT_ENTRA_ID_ID=<Application-client-ID>
AUTH_MICROSOFT_ENTRA_ID_TENANT_ID=<Directory-tenant-ID>
AUTH_MICROSOFT_ENTRA_ID_SECRET=<valor-del-secreto-del-cliente>
```

`AUTH_URL` es el origen de la app, sin rutas. En producción debe usar HTTPS.
El secreto del cliente es su **valor**, no su identificador. Mantén todos estos
valores en el servidor, sin prefijo `NEXT_PUBLIC_`. Reinicia Next.js después de
modificar `.env`. En despliegues con varios servidores, todos deben usar el mismo
`AUTH_SECRET`. Cambiarlo invalida las sesiones existentes.

### Configurar la aplicación registrada

En **Authentication → Add a platform → Web**, registra esta URI de retorno:

```text
http://localhost:3000/api/auth/callback/microsoft-entra-id
```

Para producción agrega también:

```text
https://TU-DOMINIO/api/auth/callback/microsoft-entra-id
```

Usa la plataforma **Web**, porque el intercambio del código y el secreto ocurre
en el servidor. El flujo es Authorization Code con PKCE, state y nonce; no
necesita activar implicit grant ni public client flows. Los permisos `openid`,
`profile` y `email` de la aplicación sirven para iniciar sesión. `User.Read`
puede permanecer concedido, pero la app no lo solicita ni consulta Microsoft
Graph para autenticar. La cuenta debe pertenecer al tenant configurado y tener
acceso a la aplicación en Entra ID, incluidas las reglas de asignación que
defina el administrador.

### Cobertura y sesiones

- `/login` permite iniciar sesión con Microsoft y muestra errores sin revelar
  detalles del proveedor ni valores de configuración.
- `src/proxy.ts` exige una sesión válida para páginas, APIs, recursos, rutas con
  extensiones y peticiones RSC/prefetch. No basta con que exista una cookie.
  La lista de excepciones de autenticación es explícita: las rutas nuevas quedan
  protegidas por defecto, incluso dentro de `/api/auth`.
- El layout y las páginas protegidas vuelven a comprobar la sesión en servidor.
  Los endpoints nuevos deben reutilizar `getAppSession()` o `requireSession()`.
- Las fotos y videos se guardan fuera de `public`, en `private/assets`. El build de
  Workers los incorpora como archivos del despliegue con rutas internas bloqueadas.
  Se sirven por `/assets/[...path]` con verificación de sesión, caché privada y sin
  traversal de archivos. Los videos conservan soporte de rangos HTTP para avanzar,
  incluso cuando se dividen en fragmentos de hasta 24 MiB. El código JavaScript no
  incorpora los bytes multimedia ni archivos `.env`. No se usa almacenamiento externo.
- Las imágenes privadas se cargan directamente con la cookie de sesión; se
  desactiva el optimizador público de Next.js.
- Solo son públicas las rutas de autenticación, el icono y los archivos de
  JavaScript/CSS necesarios para mostrar el login. Los datos personales del
  boletín se renderizan desde el servidor y no se importan en el runtime cliente.
- La sesión tiene un límite absoluto de ocho horas. **Cerrar sesión** elimina
  la cookie de esta aplicación; la sesión corporativa de Microsoft se administra
  por separado. No se guardan access tokens ni refresh tokens en el navegador.
  La verificación del proxy y las consultas de sesión no renuevan cookies, para
  no restaurarlas después de la salida. El formulario funciona también sin JavaScript;
  con JavaScript se comprueba la eliminación y se hace una navegación completa.
  Las pestañas se sincronizan y una página restaurada con Atrás vuelve a consultar
  al servidor antes de mostrar contenido. Hay salida en catálogo y ambas ediciones.
- Sin variables completas o con valores inválidos, las páginas van al login y
  los recursos/APIs quedan cerrados. No existe modo de acceso anónimo o bypass.

La verificación real del inicio de sesión de Microsoft requiere los datos de la
app y las URI de retorno configuradas en tu tenant.

## Organización

```text
src/
  app/
    (protected)/page.tsx               # Catálogo en /
    (protected)/layout.tsx             # Comprobación de sesión en servidor
    globals.css                        # Tailwind, HeroUI y estilos neutros
    not-found.tsx                      # Página 404
    (protected)/boletines/[anio]/[mes]/page.tsx
    login/page.tsx                     # Acceso con cuenta corporativa
    api/auth/[...nextauth]/route.ts    # Handlers OIDC de Auth.js
    assets/[...path]/route.ts          # Multimedia privada y streaming
  auth.ts                             # Microsoft Entra ID y sesión
  proxy.ts                            # Protección global de solicitudes
  components/catalogue/edition-card.tsx
  content/editions.ts                  # Metadatos y estado de publicación
  editions/
    index.ts                          # Registro de componentes de ediciones
    2026/noviembre/
      november-edition.tsx            # Composición de las 16 secciones
      november-shell.tsx              # Ciclo de vida de interacciones
      november.css                    # Estilos aislados
      data.ts                         # Personas, recomendaciones y fechas
      runtime.js                      # Presentación, relojes y multimedia
      sections/                       # Contenido en componentes React
  lib/calendar.ts                     # Fechas y cuentas regresivas
private/assets/2026/11-noviembre/       # Imágenes y videos protegidos
reference/noviembre-2026.html           # HTML original de referencia
tests/                                # Calendario, publicaciones y recursos
```

React renderiza el contenido sin cargar el HTML original en un iframe.
`runtime.js` adapta las interacciones existentes al contenedor de noviembre y
limpia listeners, temporizadores, observadores, videos y animaciones al salir.

## Agregar una edición con diseño propio

1. Crea `src/editions/2026/diciembre/` y un componente que exporte por defecto
   la nueva edición. Puede tener cualquier composición de secciones.
2. Coloca sus recursos en `private/assets/2026/12-diciembre/`. Usa URLs que
   empiecen por `/assets/`, sin `private` y sin rutas relativas. No guardes
   contenido de los boletines en `public/`.
3. Define una clase raíz única, como `.december-edition`, y limita a ella todos
   los selectores CSS. Usa nombres únicos para los `@keyframes`. Mantén los
   colores y las fuentes dentro de esa clase. Importa sus estilos desde la edición
   y evita modificar `html`, `body` o `:root` desde una publicación.
4. Agrega su cargador en `src/editions/index.ts`:

   ```ts
   "2026-diciembre": () => import("./2026/diciembre/december-edition"),
   ```

5. Agrega los metadatos en `src/content/editions.ts`:

   ```ts
   {
     id: "2026-diciembre",
     year: 2026,
     month: 12,
     slug: "diciembre",
     monthName: "Diciembre",
     title: "Título de la edición",
     description: "Descripción breve para el catálogo.",
     cover: "/assets/2026/12-diciembre/portada.webp",
     coverAlt: "Descripción de la portada.",
     sectionCount: 12, // Ajustar a las secciones reales.
     themeColor: "#fafafa", // Opcional: color de la interfaz del navegador.
     published: true,
   }
   ```

6. Ejecuta las comprobaciones y vuelve a compilar. La tarjeta aparecerá en `/`
   y su contenido estará en `/boletines/2026/diciembre`.

En Cloudflare basta con subir los cambios a GitHub: el mismo despliegue incluye
el código y los medios de `private/assets`. No hay una carga manual adicional.

Los registros con `published: false` quedan fuera del catálogo y de las rutas
publicadas. Las carpetas vacías no generan ediciones.

## Funciones de noviembre

- Menú móvil, navegación entre secciones y progreso de lectura.
- Relojes y fechas en `America/Bogota`.
- Cumpleaños, celebraciones y confeti limitado a su sección.
- Cuenta regresiva de Navidad vinculada a su fecha de vencimiento.
- Fotos e imágenes de respaldo.
- Videos locales con controles, reproducción según visibilidad y barra de avance.
- Modo presentación con 16 secciones, avance automático y pantalla completa.

Para revelar el botón de presentación, escribe `Alejo` fuera de campos de texto
y pulsa **Iniciar presentación**. Usa flechas para cambiar de sección, espacio
para pausar/reanudar, `F` para pantalla completa y `Esc` para salir. En móvil
se conserva el desplazamiento horizontal entre diapositivas.

Para comprobar fechas, abre por ejemplo
`/boletines/2026/noviembre?fecha=2026-11-11`. La vista previa solo admite fechas
reales del mes y año de la edición. El reloj conserva la hora real de Bogotá.
Los cumpleaños de esta edición no se reactivan en años posteriores.

## Funciones de diciembre

### Ambientación compartida

`/login` conserva las esferas navideñas y la nieve. Santa en su trineo con tres
renos está montado una sola vez desde el layout raíz y aparece en todas las
pantallas de la aplicación: acceso, catálogo, ediciones y página 404. Su tamaño
es un 10 % menor que la versión inicial, también en móvil. El atlas transparente contiene ocho fotogramas y se
reproduce a ocho fotogramas por segundo. El recurso optimizado se importa como
un archivo estático del framework, sin modificar las reglas de autenticación.

Santa entra por un borde, cruza a una altura y velocidad elegidas al azar y sale
por el borde contrario. Las pasadas se repiten indefinidamente en ambas
direcciones, por detrás de los textos y del formulario. La capa no recibe clics.
Al ocultar la pestaña se pausa. Al navegar o cambiar a pantalla completa se
adapta al nuevo contenedor, limpiando las animaciones, temporizadores y listeners
anteriores. Se oculta con movimiento reducido o contraste alto.

El atlas PNG, los ocho sprites individuales y el prompt de generación se guardan
en `src/components/auth/santa/`, junto al componente y el generador de trayectorias.

### Boletín

La edición de diciembre tiene su propio diseño en verde pino, vino y dorado,
una portada SVG original y catorce diapositivas: portada, noticias, cierre de proyectos, agenda,
adviento, libros, dos selecciones musicales, dos selecciones de lugares,
películas, cumpleaños, memes y cierre.
Las noticias, las canciones y los lugares incluyen imágenes locales optimizadas
y protegidas por sesión. Los créditos y las fuentes se conservan junto a los
recursos. La edición añade luces cálidas, entrada suave de tarjetas y navegación
que destaca la sección de lectura actual.

La colección `decemberMemes` admite imágenes y videos. Incluye el primer video
entregado por el equipo, con miniatura, controles y transcripción del texto del
meme. Se pausa al salir de pantalla o al ocultar la pestaña. Cuando la colección
está vacía, la sección muestra “Próximamente”.
Los diez cumpleaños de diciembre están registrados por fecha en
`src/editions/2026/diciembre/data.ts`. Ocho tarjetas utilizan fotografías privadas
con encuadre por CSS, incluida Damarys; Brayan y Mary Luz tienen los emojis solicitados.

- Nieve en ciclos infinitos a lo largo de toda la edición, con un control para
  desactivarla y recordar la preferencia en el navegador. Se reduce la cantidad
  en móvil y se oculta con movimiento reducido o contraste elevado.
- Calendario de diciembre de 2026, con selección por día y filtros para eventos
  de ciudad, tradiciones y festivos. Cada evento enlaza su fuente cuando aplica.
  La programación se consultó el 30 de noviembre de 2026 y no se actualiza sola.
- Cuenta regresiva al 25 de diciembre a medianoche de Colombia, que cambia a un
  saludo al vencer y a un mensaje de archivo después de terminar el año.
- Tres libros, seis canciones y seis lugares recomendados por el equipo.
- Cuatro películas después de los lugares, con carátulas originales en alta
  resolución y enlaces a las fichas de los estudios.
- Adviento del 1 al 23 en cajones de colores y el 24 en la estrella del techo.
  La casita es interactiva y no muestra la fotografía original. Las actividades
  se revelan desde medianoche de Colombia, solo para el presente y el pasado;
  las futuras no se serializan al cliente. El calendario solicita una actualización
  al detectar un cambio de día. Horario: 7:30–8:00 a. m.; actividades actualizadas
  con la programación del equipo, incluidos Premios navideños GTD el 21 y Santa
  Secreto GTD el 23. Los días 14 y 15 quedan sin actividad asignada por ahora.
  Los días sin actividad enviada muestran una pausa sin inventar
  programación.
- Una estrella fugaz cruza rápidamente a intervalos aleatorios. Al atraparla
  aparece uno de seis deseos navideños originales. El teclado pausa la estrella
  al enfocarla; con movimiento reducido aparece fija. Atrapar la estrella o
  interactuar con adviento pausa el avance automático de la presentación.

Escribe **navidad** fuera de campos de texto para revelar **Iniciar presentación**.
Las flechas navegan, espacio pausa/reanuda, `F` alterna pantalla completa y `Esc`
regresa a la lectura. También hay controles visibles. El avance automático usa
20 segundos por diapositiva y se detiene al terminar; con movimiento reducido
empieza pausado. Se pausa el tiempo mientras la pestaña está oculta.
Al salir se restauran el desplazamiento y el foco anteriores.
Ambas ediciones incluyen un selector para ir directamente a una sección. Diciembre
también admite Inicio/Fin y deslizamiento horizontal en móviles. El botón de inicio
solicita pantalla completa desde el clic del usuario, con compatibilidad WebKit;
si el navegador la impide, los controles siguen funcionando dentro de la ventana.

Durante `npm run dev`, prueba adviento con
`/boletines/2026/diciembre?fecha=2026-12-24#diciembre-adviento`.
La fecha debe existir y pertenecer a diciembre de 2026. Una banda identifica la
simulación y permite volver a la fecha real. El parámetro solo afecta adviento;
los relojes y la cuenta regresiva conservan la hora real. En producción se ignora
el parámetro y las casillas futuras siguen bloqueadas.

Los nombres de quienes recomiendan se renderizan en el servidor y no se incluyen
en los archivos JavaScript públicos. Las portadas siguen protegidas por sesión.

## Comprobaciones

```sh
npm test
npm run typecheck
npm run build
npm run test:auth
npm run build:cloudflare
npm run test:cloudflare
```

Las pruebas cubren el cambio de día en Colombia, fechas inválidas, cumpleaños
de ediciones archivadas, vencimiento de cuentas regresivas, publicaciones,
borradores, orden del catálogo y existencia de recursos. También cubren la
configuración cerrada por defecto, tenants, expiración de sesión, redirecciones,
rangos de video y traversal/symlinks de archivos.

`npm run test:auth` requiere una compilación previa. Inicia servidores temporales
con configuración y sesiones de prueba locales, sin contactar a Microsoft ni
utilizar tus secretos. Comprueba páginas, APIs, RSC, imágenes, videos, cookies
inválidas, sesiones expiradas, salida desde el formulario real, cierre con CSRF,
rechazo sin CSRF, cookies HTTPS fragmentadas y ausencia de configuración. Tras salir
se vuelven a comprobar catálogo, ediciones, RSC, APIs, fotografías y videos.

## Identidad y cierre de proyectos

El monograma propio GTD, inspirado en el contraste de serifas y las letras
entrelazadas de VZ, aparece en login, catálogo, cabeceras, presentación e icono.
El SVG contiene trazados y no necesita fuentes del dispositivo. Los PNG exportados
están en `output/brand/`. El VZ original permanece como referencia de identidad.

Diciembre incluye «Cierre de Proyectos 2026», agrupado en cuatro gerencias: once
proyectos, seis terminados y cinco pendientes de finalizar este año. Los estados
se muestran mediante iconos, texto y color, y la sección forma parte de la
navegación y de las catorce diapositivas de presentación. Los datos se mantienen
en el renderizado del servidor, protegidos por la sesión.
