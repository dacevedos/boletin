# Publicar el boletín en Cloudflare, paso a paso

Workers ejecuta el boletín y comprueba el inicio de sesión. R2 es la bodega de
fotos y videos. GitHub guarda el código. El proyecto usa OpenNext para ejecutar
la compilación de Next.js en Workers.

Esta guía configura **un Worker**, llamado `boletin-gtd`, y **un bucket R2 privado**,
llamado `boletin-assets`. La aplicación no necesita base de datos, KV, Cloudflare
Images ni un bucket adicional de caché.

## 1. Crear la bodega de archivos

1. Entra en tu cuenta de Cloudflare y abre **R2 Object Storage**.
2. Activa R2 si es la primera vez que lo usas.
3. Pulsa **Create bucket** y escribe exactamente `boletin-assets`.
4. Conserva el bucket privado: no actives `r2.dev` ni un dominio público para él.

Las fotografías solo se entregan después de comprobar la sesión de Microsoft.
El nombre del bucket ya está escrito en `wrangler.jsonc`.

## 2. Cargar todas las fotos y videos

Abre Terminal en tu Mac y ejecuta, en este orden:

```sh
cd /Users/flujosautomatizados/Documents/Desarrollos/Boletin
npm ci
npx wrangler login
npm run r2:upload
```

`wrangler login` abre el navegador: autoriza la misma cuenta de Cloudflare donde
creaste el bucket. El último comando carga todos los medios de `private/assets`,
incluidos cumpleaños, películas, memes y videos. Espera a que diga **Carga completa**.
El video más grande puede tardar varios minutos.

En R2 deben aparecer carpetas que empiezan por `2026/`, por ejemplo:

```text
2026/12-diciembre/cumpleanos/damarys-gallo.webp
```

No debe haber un prefijo `private/assets/` delante. El script ya organiza esto;
no tienes que arrastrar archivos uno por uno. No borra otros objetos del bucket
y puedes repetirlo para actualizar los medios. Omite README, JSON, archivos ocultos
y cualquier archivo que la aplicación no sirva como imagen o video.

Para ver qué archivos se cargarían sin subir nada:

```sh
npm run r2:check
```

## 3. Conectar el código a Workers

En **Workers & Pages**, crea una aplicación **Workers** e importa el repositorio
de GitHub `dacevedos/boletin`. La conexión de GitHub que ya autorizaste sirve.
El proyecto Pages anterior no es el destino de este despliegue.

Introduce estos valores:

| Campo | Valor |
| --- | --- |
| Nombre del Worker | `boletin-gtd` |
| Rama de producción | `main` |
| Directorio raíz | Raíz del repositorio (`/` o el campo vacío) |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Variable de compilación `NODE_VERSION` | `22` |

Cloudflare instala las dependencias desde `package-lock.json`. No selecciones
exportación HTML estática ni un directorio `out`. Wrangler ya conoce los archivos
que tiene que desplegar, la compatibilidad de Node y el binding de R2.

Pulsa para desplegar. Si todavía no has configurado Microsoft, el primer despliegue
puede mostrar **El acceso aún no está habilitado**. Se resuelve en los pasos siguientes.

## 4. Comprobar la conexión entre el Worker y R2

Abre el Worker `boletin-gtd` y busca **Bindings**. Debe existir:

| Tipo | Nombre de variable / binding | Recurso |
| --- | --- | --- |
| R2 bucket | `PRIVATE_ASSETS` | `boletin-assets` |

Se crea desde `wrangler.jsonc`; no necesita claves S3 ni tokens de R2 en la app.
Si no aparece, comprueba que el bucket existe en la misma cuenta y que se está
desplegando la versión actual del repositorio.

## 5. Configurar el inicio de sesión

En el Worker, abre **Settings → Variables and Secrets**. Esta es la configuración
de la aplicación en ejecución, distinta de **Build variables and secrets**.

| Nombre | Tipo | Qué debes introducir |
| --- | --- | --- |
| `AUTH_URL` | Text | URL final del boletín, empezando por `https://`, sin rutas. |
| `AUTH_SECRET` | Secret | Un secreto aleatorio de al menos 32 caracteres. |
| `AUTH_MICROSOFT_ENTRA_ID_ID` | Text | Application / Client ID de tu aplicación de Microsoft. |
| `AUTH_MICROSOFT_ENTRA_ID_TENANT_ID` | Text | Directory / Tenant ID de tu organización. |
| `AUTH_MICROSOFT_ENTRA_ID_SECRET` | Secret | **Valor** del secreto de cliente de Microsoft. |

Puedes usar los datos de la aplicación Entra ID con la que ya pruebas el boletín
localmente. No copies `.env` a GitHub. Para generar un nuevo `AUTH_SECRET`, ejecuta
esto en tu Terminal y copia el resultado directamente al campo Secret de Cloudflare:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Inicialmente puedes usar la URL que Cloudflare te dé, por ejemplo
`https://boletin-gtd.TU-SUBDOMINIO.workers.dev`. Copia tu URL real, no este ejemplo.
Si ya tienes un dominio propio, conéctalo al Worker y usa ese dominio como `AUTH_URL`.

`PRIVATE_ASSETS_BACKEND=r2` ya está definido en el archivo de despliegue. Consérvalo.
Las variables de autenticación se leen durante las peticiones; esta aplicación
no necesita los secretos reales en el paso de compilación. `keep_vars` evita que
el siguiente despliegue elimine las variables de texto guardadas en el panel.

## 6. Registrar la dirección de retorno en Microsoft

1. Abre **Microsoft Entra ID → App registrations** y elige tu aplicación.
2. Abre **Authentication** y agrega una URI de retorno de plataforma **Web**.
3. Escribe tu dominio real seguido de `/api/auth/callback/microsoft-entra-id`:

```text
https://TU-DOMINIO/api/auth/callback/microsoft-entra-id
```

Por ejemplo, si `AUTH_URL` es `https://boletin-gtd.mi-equipo.workers.dev`, registra:

```text
https://boletin-gtd.mi-equipo.workers.dev/api/auth/callback/microsoft-entra-id
```

Guarda. Debe coincidir exactamente con el dominio de `AUTH_URL`. Conserva la URI
de localhost si vas a seguir desarrollando en tu Mac. Si cambias el dominio después,
actualiza tanto `AUTH_URL` como la URI en Microsoft.

## 7. Volver a desplegar y probar

Guarda la configuración y vuelve a desplegar desde Cloudflare. Después:

1. Abre la URL del Worker en una ventana privada. Debe pedir acceso con Microsoft.
2. Inicia sesión con una cuenta autorizada del tenant configurado.
3. Abre noviembre y diciembre. Revisa fotos, cumpleaños y películas.
4. Reproduce un video y mueve la barra de tiempo. Debe poder avanzar.
5. Cierra sesión. Las páginas y los medios privados deben volver a quedar bloqueados.

Cada push a `main` actualizará el código mediante Workers Builds. Cuando haya fotos
o videos nuevos o reemplazados, repite `npm run r2:upload` desde tu Mac antes de
publicar el código que los utiliza.

## Si algo falla

| Síntoma | Qué revisar |
| --- | --- |
| El acceso aún no está habilitado | Falta alguna de las cinco variables, se guardó solo en Build o el secreto tiene menos de 32 caracteres. |
| Microsoft muestra `AADSTS50011` | La URI Web de retorno no coincide con el dominio publicado. |
| El login funciona pero una imagen devuelve 404 | Falta el objeto en R2 o tiene una carpeta inicial incorrecta. Repite la carga. |
| El login funciona pero los medios devuelven 503 | Revisa el binding `PRIVATE_ASSETS` y el acceso al bucket. |
| El build no encuentra el bucket | Crea `boletin-assets` en la misma cuenta donde creaste el Worker. |

## Comprobaciones para desarrollo

```sh
npm test
npm run build:cloudflare
npm run typecheck
npm run test:auth
npm run test:cloudflare
```

`test:cloudflare` usa el runtime local de Workers y un R2 local temporal con
credenciales de prueba. No contacta a Microsoft, no lee tus secretos locales y no
carga archivos a tu cuenta de Cloudflare. Verifica login, autorización, streaming,
rangos, fotos de cumpleaños y cierre de sesión. Los archivos temporales se eliminan.
Para una vista previa manual, carga primero `npm run r2:upload:local` y ejecuta
`npm run preview:cloudflare`; configura en tu entorno local la URL de esa vista previa.

OpenNext considera experimental su soporte de `proxy.ts` en Next.js 16. Las pruebas
locales verifican la protección de las rutas; el inicio de sesión real con Microsoft
debe comprobarse después de configurar el dominio y la URI de retorno en producción.

Referencias: [OpenNext para Workers](https://opennext.js.org/cloudflare/get-started),
[variables de ejecución](https://opennext.js.org/cloudflare/howtos/env-vars),
[bindings de R2](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/),
[URI de retorno de Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri).
