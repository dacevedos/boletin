import assert from "node:assert/strict";
import test from "node:test";
import { createPrivateAssetsStore, isPrivateAssetRequest } from "../src/lib/worker-assets.mjs";

function fixture(ignoreRanges = false) {
  const reads: string[] = [];
  const chunks = { "one.bin": "0123", "two.bin": "4567", "three.bin": "89" };
  const manifest = { files: { "clip.mp4": { size: 10, etag: "version", chunks: Object.entries(chunks).map(([file, text]) => ({ file, size: text.length })) } } };
  const fetcher = {
    async fetch(request: Request) {
      const file = new URL(request.url).pathname.split("/").pop()!;
      reads.push(file);
      const text = chunks[file as keyof typeof chunks];
      if (text === undefined) return new Response(null, { status: 404 });
      const match = !ignoreRanges && request.headers.get("range")?.match(/^bytes=(\d+)-(\d+)$/);
      if (!match) return new Response(text);
      const start = Number(match[1]), end = Number(match[2]);
      return new Response(text.slice(start, end + 1), { status: 206, headers: { "Content-Range": `bytes ${start}-${end}/${text.length}` } });
    },
  };
  return { store: createPrivateAssetsStore(fetcher, manifest), fetcher, manifest, reads };
}

test("los medios del despliegue unen rangos que atraviesan fragmentos", async () => {
  const { store, reads } = fixture();
  assert.deepEqual(await store.head("clip.mp4"), { size: 10, etag: "version" });
  assert.equal(reads.length, 0);
  for (const [offset, length, expected] of [[0, 10, "0123456789"], [3, 4, "3456"], [8, 2, "89"]] as const) {
    const object = await store.get("clip.mp4", { onlyIf: { etagMatches: "version" }, range: { offset, length } });
    assert.equal(await new Response(object!.body).text(), expected);
  }
  assert.equal(await store.head("__proto__"), null);
  assert.equal(await store.get("missing.mp4", { onlyIf: { etagMatches: "version" } }), null);
  assert.deepEqual(await store.get("clip.mp4", { onlyIf: { etagMatches: "other-version" } }), {});
});

test("los rangos siguen siendo exactos si el binding devuelve un fragmento completo", async () => {
  const { store } = fixture(true);
  const object = await store.get("clip.mp4", { onlyIf: { etagMatches: "version" }, range: { offset: 3, length: 4 } });
  assert.equal(await new Response(object!.body).text(), "3456");
});

test("los fragmentos ausentes o con rangos incorrectos no producen contenido incorrecto", async () => {
  const { manifest } = fixture();
  for (const response of [new Response(null, { status: 404 }), new Response("wrong", { status: 206, headers: { "Content-Range": "bytes 9-10/20" } }), new Response("x")]) {
    const store = createPrivateAssetsStore({ async fetch() { return response; } }, manifest);
    const object = await store.get("clip.mp4", { onlyIf: { etagMatches: "version" }, range: { offset: 1, length: 3 } });
    await assert.rejects(new Response(object!.body).text(), /fragmento|Fragmento/);
  }
});

test("el Worker bloquea el espacio privado incluso con separadores y nombres codificados", () => {
  for (const path of ["/__boletin_private/file.bin", "/%5f%5fboletin_private/file.bin", "/%255f%255fboletin_private/file.bin", "/foo%2f__boletin_private/file.bin", "/_next/static/__boletin_private/file.bin", "//__boletin_private/file.bin"]) {
    assert.equal(isPrivateAssetRequest(new Request(`https://boletin.example${path}`)), true, path);
  }
  for (const path of ["/", "/login", "/assets/2026/photo.webp", "/_next/static/chunk.js"]) {
    assert.equal(isPrivateAssetRequest(new Request(`https://boletin.example${path}`)), false, path);
  }
});
