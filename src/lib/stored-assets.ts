import { privateHeaders } from "./auth-policy.ts";
import { parseByteRange, privateAssetPath } from "./private-assets.ts";

/** Medios privados incluidos en el despliegue y verificables sin servicios externos. */
export interface PrivateAssetsStore {
  head(key: string): Promise<{ size: number; etag: string } | null>;
  get(key: string, options: {
    range?: { offset: number; length: number };
    onlyIf: { etagMatches: string };
  }): Promise<{ body?: ReadableStream<Uint8Array> } | null>;
}

export async function serveStoredAsset(request: Request, segments: string[], store: PrivateAssetsStore) {
  const path = privateAssetPath(segments);
  if (!path) return new Response(null, { status: 404, headers: privateHeaders });
  const asset = await store.head(path.key);
  if (!asset) return new Response(null, { status: 404, headers: privateHeaders });
  // La aplicación decide el tipo; los metadatos del objeto no pueden publicar HTML.
  const etag = `"${asset.etag}"`;
  const ifRange = request.headers.get("if-range");
  const range = parseByteRange(ifRange && ifRange !== etag ? null : request.headers.get("range"), asset.size);
  const headers = new Headers({
    ...privateHeaders,
    "Content-Type": path.mime,
    "Accept-Ranges": "bytes",
    "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(path.name)}`,
    ETag: etag,
  });
  if (!range) {
    headers.set("Content-Range", `bytes */${asset.size}`);
    return new Response(null, { status: 416, headers });
  }
  const length = Math.max(0, range.end - range.start + 1);
  headers.set("Content-Length", String(length));
  if (range.partial) headers.set("Content-Range", `bytes ${range.start}-${range.end}/${asset.size}`);
  const status = range.partial ? 206 : 200;
  if (request.method === "HEAD" || !length) return new Response(null, { status, headers });
  const object = await store.get(path.key, {
    ...(range.partial ? { range: { offset: range.start, length } } : {}),
    // Evita responder con tamaño o rango de una versión reemplazada durante la lectura.
    onlyIf: { etagMatches: asset.etag },
  });
  if (!object) return new Response(null, { status: 404, headers: privateHeaders });
  if (!object.body) return new Response(null, { status: 412, headers: privateHeaders });
  return new Response(object.body, { status, headers });
}
