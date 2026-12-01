import assert from "node:assert/strict";
import test from "node:test";
import { serveStoredAsset, type PrivateAssetsStore } from "../src/lib/stored-assets.ts";

const content = new TextEncoder().encode("0123456789");
function fixture() {
  const reads: unknown[] = [];
  const store: PrivateAssetsStore = {
    async head(key) { reads.push(["head", key]); return { size: content.length, etag: "version-1" }; },
    async get(key, options) {
      reads.push(["get", key, options]);
      const bytes = options.range ? content.slice(options.range.offset, options.range.offset + options.range.length) : content;
      return { body: new ReadableStream({ start(controller) { controller.enqueue(bytes); controller.close(); } }) };
    },
  };
  return { reads, store };
}
const path = ["2026", "12-diciembre", "photo.webp"];
const request = (headers = {}, method = "GET") => new Request("https://boletin.example/assets/photo.webp", { method, headers });

test("el almacén privado responde con el medio privado y vincula la lectura a la versión consultada", async () => {
  const { reads, store } = fixture();
  const response = await serveStoredAsset(request(), path, store);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "0123456789");
  assert.equal(response.headers.get("content-type"), "image/webp");
  assert.equal(response.headers.get("content-length"), "10");
  assert.equal(response.headers.get("etag"), '"version-1"');
  assert.match(response.headers.get("cache-control")!, /private.*no-store/);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.deepEqual(reads, [["head", path.join("/")], ["get", path.join("/"), { onlyIf: { etagMatches: "version-1" } }]]);
});

test("el almacén privado sirve rangos abiertos, cerrados y sufijos sin descargar el video completo", async () => {
  for (const [header, expected, offset, length] of [["bytes=2-4", "234", 2, 3], ["bytes=7-", "789", 7, 3], ["bytes=-2", "89", 8, 2]] as const) {
    const { reads, store } = fixture();
    const response = await serveStoredAsset(request({ Range: header }), ["movie.mp4"], store);
    assert.equal(response.status, 206);
    assert.equal(await response.text(), expected);
    assert.equal(response.headers.get("content-range"), `bytes ${offset}-${offset + length - 1}/10`);
    assert.deepEqual(reads[1], ["get", "movie.mp4", { range: { offset, length }, onlyIf: { etagMatches: "version-1" } }]);
  }
});

test("HEAD y rangos inválidos consultan solo metadatos del almacén privado", async () => {
  const { reads, store } = fixture();
  const head = await serveStoredAsset(request({}, "HEAD"), path, store);
  assert.equal(head.status, 200);
  assert.equal(head.body, null);
  const invalid = await serveStoredAsset(request({ Range: "bytes=10-" }), path, store);
  assert.equal(invalid.status, 416);
  assert.equal(invalid.headers.get("content-range"), "bytes */10");
  assert.equal(reads.length, 2);
  const empty = await serveStoredAsset(request(), path, { ...store, async head() { return { size: 0, etag: "empty" }; } });
  assert.equal(empty.status, 200);
  assert.equal(empty.body, null);
  assert.equal(reads.length, 2);
});

test("el almacén privado rechaza traversal, archivos de configuración y recursos inexistentes", async () => {
  const { reads, store } = fixture();
  for (const segments of [[], ["..", "photo.webp"], ["%2e%2e", "photo.webp"], ["a/b.webp"], ["a\\b.webp"], [".env"], ["sources.json"], ["README.md"]]) {
    assert.equal((await serveStoredAsset(request(), segments, store)).status, 404);
  }
  assert.equal(reads.length, 0);
  assert.equal((await serveStoredAsset(request(), path, { ...store, async head() { return null; } })).status, 404);
});

test("el almacén privado evita mezclar versiones y respeta If-Range", async () => {
  const { store } = fixture();
  const changed = await serveStoredAsset(request(), path, { ...store, async get() { return {}; } });
  assert.equal(changed.status, 412);
  assert.match(changed.headers.get("cache-control")!, /no-store/);
  assert.equal((await serveStoredAsset(request(), path, { ...store, async get() { return null; } })).status, 404);
  const complete = await serveStoredAsset(request({ Range: "bytes=2-4", "If-Range": '"old-version"' }), path, store);
  assert.equal(complete.status, 200);
  assert.equal(await complete.text(), "0123456789");
  const partial = await serveStoredAsset(request({ Range: "bytes=2-4", "If-Range": '"version-1"' }), path, store);
  assert.equal(partial.status, 206);
  assert.equal(await partial.text(), "234");
});
