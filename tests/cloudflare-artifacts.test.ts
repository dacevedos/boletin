import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readFile, writeFile, rm, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "node:test";

const execute = promisify(execFile);
const script = fileURLToPath(new URL("../scripts/cloudflare-artifacts.mjs", import.meta.url));

test("el despliegue rechaza secretos incrustados y archivos privados del adaptador", async () => {
  const root = await mkdtemp(join(tmpdir(), "boletin-artifacts-"));
  const secret = "test-only-secret-that-must-never-be-deployed";
  const env = { ...process.env, AUTH_SECRET: secret };
  try {
    await mkdir(join(root, ".open-next/cloudflare"), { recursive: true });
    await mkdir(join(root, ".open-next/server-functions/default"), { recursive: true });
    await writeFile(join(root, ".open-next/private-assets.json"), JSON.stringify({ version: 1, files: {} }));
    await writeFile(join(root, ".env"), `AUTH_SECRET=${secret}\n`);
    await writeFile(join(root, ".open-next/cloudflare/next-env.mjs"), `export const production = { AUTH_SECRET: '${secret}' };`);
    await writeFile(join(root, ".open-next/server-functions/default/.env"), `AUTH_SECRET=${secret}`);
    await writeFile(join(root, ".open-next/worker.js"), "export default {};");
    await assert.rejects(execute(process.execPath, [script], { cwd: root, env }), /Ejecuta npm run build:cloudflare/);
    await execute(process.execPath, [script, "--sanitize"], { cwd: root, env });
    await assert.rejects(access(join(root, ".open-next/server-functions/default/.env")));
    assert.ok(!(await readFile(join(root, ".open-next/cloudflare/next-env.mjs"), "utf8")).includes(secret));
    await writeFile(join(root, ".open-next/worker.js"), `export const leaked = '${secret}';`);
    await assert.rejects(execute(process.execPath, [script], { cwd: root, env }), (error: any) => {
      assert.match(error.stderr, /Se detectó un secreto/);
      assert.ok(!error.stderr.includes(secret));
      return true;
    });
    await writeFile(join(root, ".open-next/worker.js"), "export default {};");
    await mkdir(join(root, ".open-next/private/assets"), { recursive: true });
    await writeFile(join(root, ".open-next/private/assets/photo.jpg"), "private");
    await assert.rejects(execute(process.execPath, [script], { cwd: root, env }), /Archivo privado en el paquete/);
  } finally { await rm(root, { recursive: true, force: true }); }
});
