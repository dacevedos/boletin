import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, symlink, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { openPrivateAsset, parseByteRange } from "../src/lib/private-assets.ts";

test("los rangos de video incluyen inicio, final abierto y sufijos", () => {
  assert.deepEqual(parseByteRange(null, 100), { start: 0, end: 99, partial: false });
  assert.deepEqual(parseByteRange("bytes=10-19", 100), { start: 10, end: 19, partial: true });
  assert.deepEqual(parseByteRange("bytes=50-", 100), { start: 50, end: 99, partial: true });
  assert.deepEqual(parseByteRange("bytes=-10", 100), { start: 90, end: 99, partial: true });
  assert.deepEqual(parseByteRange("bytes=0-500", 100), { start: 0, end: 99, partial: true });
  for (const header of ["bytes=100-", "bytes=20-10", "bytes=-0", "bytes=-", "bytes=0-2,4-6", "items=0-5", "bytes=999999999999999999999-"]) {
    assert.equal(parseByteRange(header, 100), null, header);
  }
  assert.equal(parseByteRange("bytes=0-1", 0), null);
});

test("el endpoint solo abre medios dentro de su carpeta privada", async () => {
  const directory = await mkdtemp(join(tmpdir(), "boletin-assets-"));
  const root = join(directory, "assets");
  await mkdir(root);
  await writeFile(join(root, "photo.png"), "test-image");
  await writeFile(join(root, "secret.txt"), "private-text");
  await writeFile(join(directory, "outside.png"), "outside");
  await symlink(join(directory, "outside.png"), join(root, "escape.png"));
  try {
    const asset = await openPrivateAsset(["photo.png"], root);
    assert.equal(asset?.mime, "image/png");
    assert.equal(asset?.size, 10);
    await asset?.handle.close();
    for (const segments of [[], ["..", "outside.png"], ["../outside.png"], ["%2e%2e", "outside.png"], ["a\\photo.png"], [".hidden.png"], ["escape.png"], ["secret.txt"], ["missing.jpg"]]) {
      assert.equal(await openPrivateAsset(segments, root), null, segments.join("/"));
    }
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
