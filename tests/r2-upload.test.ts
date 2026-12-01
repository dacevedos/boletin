import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, symlink, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { listPrivateAssets } from "../scripts/upload-r2-assets.mjs";

test("la carga a R2 conserva las rutas y excluye fuentes, configuración y enlaces simbólicos", async () => {
  const root = await mkdtemp(join(tmpdir(), "boletin-r2-upload-"));
  try {
    await mkdir(join(root, "2026"));
    for (const file of ["photo.webp", "movie.mp4", "sources.json", ".env", "README.md"]) {
      await writeFile(join(root, "2026", file), "fixture");
    }
    const files = await listPrivateAssets(root);
    assert.deepEqual(files.map((file: { key: string }) => file.key), ["2026/movie.mp4", "2026/photo.webp"]);
    assert.equal(files[0].mime, "video/mp4");
    await symlink(join(root, "2026", "photo.webp"), join(root, "external.webp"));
    await assert.rejects(listPrivateAssets(root), /Enlace simbólico no permitido/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
