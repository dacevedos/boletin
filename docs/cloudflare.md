# Publicar en Cloudflare Workers, sin buckets

GitHub guarda el código y los medios originales. Cloudflare descarga ese repositorio,
compila el boletín e incluye todas las fotos y videos en el mismo despliegue.
Workers ejecuta el sitio y verifica el inicio de sesión con Microsoft.

No hay que activar R2, crear buckets, configurar claves de GitHub en la aplicación
ni subir las imágenes manualmente. El proyecto anterior de Pages no es el destino;
esta aplicación necesita un Worker para su autenticación y páginas dinámicas.

## 1. Crear el Worker desde GitHub

En **Workers & Pages**, crea una aplicación **Workers** e importa el repositorio
`dacevedos/boletin`. Puedes usar la conexión de GitHub que ya autorizaste.

| Campo | Valor |
| --- | --- |
| Nombre del Worker | `boletingtd` |
| Rama de producción | `main` |
| Directorio raíz | Raíz del repositorio (`/` o campo vacío) |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Variable de compilación `NODE_VERSION` | `22` |

Pulsa para desplegar. Cloudflare instala las dependencias y prepara automáticamente
las fotos y videos del repositorio. El primer despliegue puede mostrar **El acceso aún
no está habilitado** hasta que completes los datos de Microsoft.

El archivo `wrangler.jsonc` ya declara el binding `ASSETS`, la entrada del Worker y
`PRIVATE_ASSETS_BACKEND=worker-assets`. Conserva también `assets.run_worker_first=true`:
el Worker necesita comprobar las rutas antes de entregar archivos.

Si ya habías seguido una configuración anterior con R2, este despliegue sustituye
esa integración. No agregues un binding R2 ni ejecutes comandos de carga de medios.

## 2. Configurar las cinco variables de Microsoft

Abre tu Worker y entra en **Settings → Variables and Secrets**. Configúralas como
variables de ejecución; las variables de Build son una sección diferente.

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `AUTH_URL` | Text | URL HTTPS real del boletín, sin rutas. |
| `AUTH_SECRET` | Secret | Secreto aleatorio de al menos 32 caracteres. |
| `AUTH_MICROSOFT_ENTRA_ID_ID` | Text | Application / Client ID de tu aplicación de Microsoft. |
| `AUTH_MICROSOFT_ENTRA_ID_TENANT_ID` | Text | Directory / Tenant ID de tu organización. |
| `AUTH_MICROSOFT_ENTRA_ID_SECRET` | Secret | **Valor** del secreto del cliente de Microsoft. |

Puedes usar los datos de Microsoft con los que ya funciona el proyecto en tu Mac.
Para generar `AUTH_SECRET`, ejecuta en Terminal y copia el resultado directamente
al campo Secret de Cloudflare:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Para `AUTH_URL`, usa el dominio de producción `https://boletingtd.velez.global`.
La dirección `https://boletingtd.fbaquero.workers.dev` es la dirección técnica del Worker.
Mantén el mismo dominio de producción en `AUTH_URL` y en la URI de retorno de Microsoft.
No subas `.env` a GitHub.

En el panel selecciona **Workers & Pages → boletingtd → Settings**, con el entorno
**Production** si aparece un selector. El nombre no lleva guion. Si aparece el aviso
de que el Worker solo tiene archivos estáticos, comprueba que estás en `boletingtd`,
que el último despliegue de `main` esté activo y recarga la página. Los logs de un
despliegue completo muestran `Worker Startup Time`, los bindings y `Deployed boletingtd`.

Los secretos reales no son necesarios en la compilación. El paquete se comprueba
antes del despliegue para excluir archivos `.env` y valores de autenticación locales.
Las variables de texto del panel se conservan mediante `keep_vars`.

## 3. Registrar el retorno en Microsoft Entra ID

1. Abre **Microsoft Entra ID → App registrations** y elige tu aplicación.
2. Entra en **Authentication** y agrega una URI de retorno de plataforma **Web**.
3. Escribe el mismo dominio de `AUTH_URL`, seguido de esta ruta:

```text
https://TU-DOMINIO/api/auth/callback/microsoft-entra-id
```

Para la URL del despliegue actual, registra:

```text
https://boletingtd.velez.global/api/auth/callback/microsoft-entra-id
```

Guarda. Conserva la URI de localhost si seguirás desarrollando en tu Mac. Cada vez
que cambies de dominio debes actualizar tanto `AUTH_URL` como el retorno de Microsoft.

## 4. Volver a desplegar y comprobar

Guarda las variables y vuelve a desplegar desde Cloudflare. Después:

1. Abre la URL del Worker en una ventana privada: debe pedir acceso con Microsoft.
2. Inicia sesión con una cuenta autorizada del tenant configurado.
3. Abre noviembre y diciembre y comprueba fotos, cumpleaños, películas y memes.
4. Reproduce un video y mueve la barra de tiempo a diferentes puntos.
5. Cierra sesión: páginas y medios privados deben volver a quedar bloqueados.

## Publicar cambios después

Agrega código, fotos o videos a este repositorio, haz commit y push a `main`.
Cloudflare volverá a compilar y desplegar todo automáticamente. No hay otra carga
ni sincronización de imágenes que debas ejecutar.

Los medios se sirven desde el despliegue de Cloudflare, sin consultar GitHub en cada
visita y sin exponer tokens de repositorio al navegador. La compilación toma los
archivos de `private/assets`, omite metadatos y conserva exactamente sus bytes.
Los archivos grandes se separan automáticamente en partes de hasta 24 MiB y se
reconstruyen mediante streaming. El original del repositorio no se modifica.

## Si algo falla

| Síntoma | Qué revisar |
| --- | --- |
| El acceso aún no está habilitado | Falta alguna de las cinco variables, se guardó solo en Build o el secreto tiene menos de 32 caracteres. |
| Microsoft muestra `AADSTS50011` | La URI Web de retorno no coincide exactamente con `AUTH_URL`. |
| Una imagen devuelve 404 | El archivo debe existir en `private/assets` y estar incluido en el último commit desplegado. |
| Los medios devuelven 503 después del login | Comprueba que se desplegó la configuración actual con `PRIVATE_ASSETS_BACKEND=worker-assets` y el binding `ASSETS`. |

## Comprobaciones de desarrollo

```sh
npm test
npm run build:cloudflare
npm run typecheck
npm run test:auth
npm run test:cloudflare
```

Las pruebas de Workers usan el despliegue local completo, sin servicios externos.
Comprueban las sesiones, las imágenes, los rangos de video que cruzan fragmentos y el
bloqueo de las rutas internas, incluso con nombres codificados y con una sesión válida.
Para una vista previa manual, compila y ejecuta `npm run preview:cloudflare`, usando
la configuración de autenticación local correspondiente a su URL.

OpenNext considera experimental el soporte de `proxy.ts` en Next.js 16. Las pruebas
locales verifican la autorización; el login real de Microsoft debe probarse después
de configurar el dominio en producción.

Referencias: [OpenNext para Workers](https://opennext.js.org/cloudflare/get-started),
[archivos estáticos y bindings](https://developers.cloudflare.com/workers/static-assets/binding/),
[límites de Cloudflare](https://developers.cloudflare.com/workers/platform/limits/),
[URI de retorno de Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri).
