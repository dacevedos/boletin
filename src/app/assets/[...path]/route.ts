import { Readable } from "node:stream";
import { getAppSession } from "@/lib/session";
import { privateHeaders } from "@/lib/auth-policy";
import { openPrivateAsset, parseByteRange } from "@/lib/private-assets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ path: string[] }> };

async function serve(request: Request, context: Context, head: boolean) {
  // El endpoint comprueba la sesión aunque se llegue sin pasar por el proxy.
  if (!await getAppSession()) return new Response(null, { status: 401, headers: privateHeaders });
  const { path } = await context.params;
  const asset = await openPrivateAsset(path);
  if (!asset) return new Response(null, { status: 404, headers: privateHeaders });
  const range = parseByteRange(request.headers.get("range"), asset.size);
  const headers = new Headers({
    ...privateHeaders,
    "Content-Type": asset.mime,
    "Accept-Ranges": "bytes",
    "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(asset.name)}`,
  });
  if (!range) {
    await asset.handle.close();
    headers.set("Content-Range", `bytes */${asset.size}`);
    return new Response(null, { status: 416, headers });
  }
  const length = Math.max(0, range.end - range.start + 1);
  headers.set("Content-Length", String(length));
  if (range.partial) headers.set("Content-Range", `bytes ${range.start}-${range.end}/${asset.size}`);
  const status = range.partial ? 206 : 200;
  if (head || !length) {
    await asset.handle.close();
    return new Response(null, { status, headers });
  }
  const stream = asset.handle.createReadStream({ start: range.start, end: range.end, autoClose: true });
  return new Response(Readable.toWeb(stream) as ReadableStream<Uint8Array>, { status, headers });
}

export function GET(request: Request, context: Context) { return serve(request, context, false); }
export function HEAD(request: Request, context: Context) { return serve(request, context, true); }
