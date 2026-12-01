import { createHash } from "node:crypto";
import { readdir, stat, mkdir, open, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { privateAssetPath } from "../src/lib/private-assets.ts";
import { PRIVATE_ASSET_NAMESPACE } from "../src/lib/worker-assets.mjs";

const project = fileURLToPath(new URL("../", import.meta.url));
export const PRIVATE_CHUNK_SIZE = 24 * 1024 * 1024;

/** Solo medios admitidos por /assets; nunca sigue enlaces simbólicos. */
export async function listPrivateAssets(root) {
  const files = [];
  async function walk(segments) {
    const directory = join(root, ...segments);
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      if (entry.isSymbolicLink()) throw new Error(`Enlace simbólico no permitido: ${entry.name}`);
      const parts = [...segments, entry.name];
      if (entry.isDirectory()) await walk(parts);
      else if (entry.isFile()) {
        const asset = privateAssetPath(parts);
        if (asset) files.push({ ...asset, file: join(root, ...parts), size: (await stat(join(root, ...parts))).size });
      }
    }
  }
  await walk([]);
  return files.sort((a, b) => a.key.localeCompare(b.key));
}

/** Prepara copias exactas desde el checkout de GitHub, sin modificar los originales. */
export async function prepareWorkerAssets({ root = join(project, "private/assets"), output = join(project, ".open-next"), chunkSize = PRIVATE_CHUNK_SIZE } = {}) {
  if (!Number.isSafeInteger(chunkSize) || chunkSize < 1 || chunkSize > PRIVATE_CHUNK_SIZE) throw new Error("Tamaño de fragmento inválido.");
  const files = await listPrivateAssets(root);
  if (!files.length) throw new Error("No se encontraron imágenes ni videos.");
  const destination = join(output, "assets", PRIVATE_ASSET_NAMESPACE);
  await rm(destination, { recursive: true, force: true });
  await mkdir(destination, { recursive: true });
  const manifest = { version: 1, files: {} };
  for (const asset of files) {
    const fullHash = createHash("sha256");
    const chunks = [];
    const file = await open(asset.file, "r");
    try {
      for (let offset = 0; offset < asset.size; offset += chunkSize) {
        const bytes = Buffer.alloc(Math.min(chunkSize, asset.size - offset));
        let filled = 0;
        while (filled < bytes.length) {
          const { bytesRead } = await file.read(bytes, filled, bytes.length - filled, offset + filled);
          if (!bytesRead) throw new Error(`El archivo cambió durante la compilación: ${asset.key}`);
          filled += bytesRead;
        }
        fullHash.update(bytes);
        const name = `${createHash("sha256").update(bytes).digest("hex")}.bin`;
        await writeFile(join(destination, name), bytes);
        chunks.push({ file: name, size: bytes.length });
      }
    } finally { await file.close(); }
    manifest.files[asset.key] = { size: asset.size, etag: fullHash.digest("hex"), chunks };
  }
  await writeFile(join(output, "private-assets.json"), JSON.stringify(manifest, null, 2));
  console.log(`${files.length} medios incluidos desde el repositorio; fragmentos de hasta 24 MiB.`);
  return manifest;
}
