import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, symlink, rm, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { listPrivateAssets, prepareWorkerAssets } from "../scripts/prepare-worker-assets.mjs";

test("la preparación de medios conserva las rutas y excluye fuentes, configuración y enlaces simbólicos", async () => {
  const root = await mkdtemp(join(tmpdir(), "boletin-worker-assets-"));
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

test("la compilación divide medios conservando exactamente los bytes del archivo original", async () => {
  const directory = await mkdtemp(join(tmpdir(), "boletin-media-build-"));
  try {
    const root = join(directory, "source"), output = join(directory, "output");
    await mkdir(root);
    const original = Buffer.from("0123456789");
    await writeFile(join(root, "clip.mp4"), original);
    const manifest = await prepareWorkerAssets({ root, output, chunkSize: 4 });
    const asset = manifest.files["clip.mp4"];
    assert.deepEqual(asset.chunks.map((chunk: { size: number }) => chunk.size), [4, 4, 2]);
    const parts = await Promise.all(asset.chunks.map((chunk: { file: string }) => readFile(join(output, "assets/__boletin_private", chunk.file))));
    assert.deepEqual(Buffer.concat(parts), original);
    assert.equal(asset.etag, createHash("sha256").update(original).digest("hex"));
    assert.deepEqual(await readFile(join(root, "clip.mp4")), original);
    await assert.rejects(prepareWorkerAssets({ root, output, chunkSize: 25 * 1024 * 1024 }), /fragmento inválido/);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
