import { spawn } from "node:child_process";
import { readdir, readFile, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { privateAssetPath } from "../src/lib/private-assets.ts";

const project = fileURLToPath(new URL("../", import.meta.url));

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

async function main() {
  const options = process.argv.slice(2);
  const modes = options.filter((option) => ["--remote", "--local", "--dry-run"].includes(option));
  if (options.length !== 1 || modes.length !== 1) throw new Error("Usa --remote, --local o --dry-run.");
  const mode = modes[0];
  const config = JSON.parse(await readFile(join(project, "wrangler.jsonc"), "utf8"));
  const bucket = config.r2_buckets.find((item) => item.binding === "PRIVATE_ASSETS")?.bucket_name;
  if (!bucket) throw new Error("Falta el binding PRIVATE_ASSETS en wrangler.jsonc.");
  const files = await listPrivateAssets(join(project, "private/assets"));
  if (!files.length) throw new Error("No se encontraron imágenes ni videos para cargar.");
  const total = files.reduce((sum, file) => sum + file.size, 0);
  console.log(`${files.length} medios · ${(total / 1024 ** 2).toFixed(1)} MiB · bucket ${bucket} · ${mode}`);
  const cli = join(project, "node_modules/wrangler/bin/wrangler.js");
  for (const [index, asset] of files.entries()) {
    console.log(`[${index + 1}/${files.length}] ${asset.key}`);
    if (mode === "--dry-run") continue;
    await new Promise((done, reject) => {
      const child = spawn(process.execPath, [cli, "r2", "object", "put", `${bucket}/${asset.key}`,
        "--file", asset.file, "--content-type", asset.mime, mode], {
        cwd: project, stdio: "inherit", env: { ...process.env, WRANGLER_SEND_METRICS: "false" },
      });
      child.once("error", reject);
      child.once("exit", (code) => code === 0 ? done() : reject(new Error(`Falló la carga de ${asset.key}. Código: ${code}`)));
    });
  }
  console.log(mode === "--dry-run" ? "Revisión terminada; no se subió ningún archivo." : "Carga completa. Se conservaron los demás objetos del bucket.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => { console.error(error.message); process.exitCode = 1; });
}
