import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { parseEnv } from "node:util";
import { createHash } from "node:crypto";
import { PRIVATE_ASSET_NAMESPACE } from "../src/lib/worker-assets.mjs";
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
  const manifest = JSON.parse(await readFile(join(root, "private-assets.json"), "utf8"));
  if (manifest.version !== 1 || !manifest.files) throw new Error("Manifiesto de medios inválido.");
  const checked = new Set();
  for (const asset of Object.values(manifest.files)) {
    if (!Number.isSafeInteger(asset.size) || asset.size < 0 || !Array.isArray(asset.chunks) || asset.chunks.reduce((sum, chunk) => sum + chunk.size, 0) !== asset.size) throw new Error("Tamaño de medio inconsistente.");
    const hash = createHash("sha256");
    for (const chunk of asset.chunks) {
      if (!/^[a-f0-9]{64}\.bin$/.test(chunk.file) || chunk.size > 25 * 1024 ** 2 || chunk.size < 1) throw new Error("Fragmento de medio inválido.");
      const bytes = await readFile(join(root, "assets", PRIVATE_ASSET_NAMESPACE, chunk.file));
      if (bytes.length !== chunk.size || `${createHash("sha256").update(bytes).digest("hex")}.bin` !== chunk.file) throw new Error("Fragmento de medio incompleto.");
      hash.update(bytes);
      checked.add(chunk.file);
    }
    if (hash.digest("hex") !== asset.etag) throw new Error("El medio del despliegue no coincide con el original.");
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
  console.log(`Paquete verificado: ${files.length} archivos, ${checked.size} fragmentos privados; sin .env ni secretos locales.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    if (process.argv.includes("--sanitize")) await sanitizeWorkerOutput();
    await checkWorkerOutput();
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
