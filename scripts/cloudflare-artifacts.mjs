import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { parseEnv } from "node:util";
import { pathToFileURL } from "node:url";

const root = resolve(".open-next");
const runtimeOnlyEnv = "export const production = {};\nexport const development = {};\nexport const test = {};\n";
const isEnv = (file) => /^\.env(?:\.|$)|^\.dev\.vars(?:\.|$)/.test(basename(file));
async function allFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await allFiles(file));
    else if (entry.isFile()) files.push(file);
  }
  return files;
}

/** La app obtiene su configuración del Worker, nunca de una copia del .env local. */
export async function sanitizeWorkerOutput() {
  for (const file of await allFiles(root)) if (isEnv(file)) await rm(file);
  await writeFile(join(root, "cloudflare/next-env.mjs"), runtimeOnlyEnv);
}

export async function checkWorkerOutput() {
  if (await readFile(join(root, "cloudflare/next-env.mjs"), "utf8") !== runtimeOnlyEnv) {
    throw new Error("Ejecuta npm run build:cloudflare para preparar variables de ejecución sin archivos .env.");
  }
  const knownSecrets = new Set();
  for (const [key, value] of Object.entries(process.env)) if (/^AUTH_.*SECRET$/.test(key) && value?.length >= 20) knownSecrets.add(value);
  // La comprobación no muestra valores secretos en los errores ni los logs.
  for (const file of await readdir(".")) {
    if (!isEnv(file) || /example/.test(file)) continue;
    const values = parseEnv(await readFile(file, "utf8"));
    for (const [key, value] of Object.entries(values)) if (/^AUTH_.*SECRET$/.test(key) && value.length >= 20) knownSecrets.add(value);
  }
  const files = await allFiles(root);
  for (const file of files) {
    if (isEnv(file) || /[/\\]private[/\\]assets[/\\]|[/\\]reference[/\\]|[/\\]Boletin\.zip$/.test(file)) {
      throw new Error(`Archivo privado en el paquete: ${file}`);
    }
    const content = await readFile(file);
    for (const secret of knownSecrets) if (content.includes(Buffer.from(secret))) throw new Error(`Se detectó un secreto de autenticación en ${file}`);
  }
  console.log(`Paquete verificado: ${files.length} archivos; sin .env, medios privados ni secretos locales.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    if (process.argv.includes("--sanitize")) await sanitizeWorkerOutput();
    await checkWorkerOutput();
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
