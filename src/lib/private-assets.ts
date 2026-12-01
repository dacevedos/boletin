import { constants } from "node:fs";
import { open, realpath } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const mediaTypes: Record<string, string> = {
  ".avif": "image/avif", ".gif": "image/gif", ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".mp4": "video/mp4", ".webm": "video/webm",
};

/** La misma clave relativa se utiliza en el disco local y en los medios del despliegue. */
export function privateAssetPath(segments: string[]) {
  if (!segments.length || segments.some((part) => !part || part.startsWith(".") || /[\\/%\u0000-\u001f\u007f]/.test(part))) return null;
  const mime = mediaTypes[extname(segments[segments.length - 1]).toLowerCase()];
  if (!mime) return null;
  return { key: segments.join("/"), mime, name: segments[segments.length - 1] };
}

export async function openPrivateAsset(segments: string[], root = resolve(process.cwd(), "private/assets")) {
  const assetPath = privateAssetPath(segments);
  if (!assetPath) return null;
  try {
    const rootPath = await realpath(root);
    const path = await realpath(resolve(rootPath, ...segments));
    if (!path.startsWith(rootPath + sep)) return null;
    const handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW);
    try {
      const stat = await handle.stat();
      if (!stat.isFile()) { await handle.close(); return null; }
      return { handle, size: stat.size, mime: assetPath.mime, name: assetPath.name };
    } catch (error) {
      await handle.close();
      throw error;
    }
  } catch {
    return null;
  }
}

/** Soporta las peticiones parciales usadas por los reproductores de video. */
export function parseByteRange(header: string | null, size: number): { start: number; end: number; partial: boolean } | null {
  if (!Number.isSafeInteger(size) || size < 0) return null;
  if (!header) return { start: 0, end: size - 1, partial: false };
  if (!size) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  const first = match[1] ? Number(match[1]) : null;
  const last = match[2] ? Number(match[2]) : null;
  if ((first !== null && !Number.isSafeInteger(first)) || (last !== null && !Number.isSafeInteger(last))) return null;
  if (first === null) {
    if (!last || last < 0) return null;
    return { start: Math.max(0, size - last), end: size - 1, partial: true };
  }
  if (first < 0 || first >= size || (last !== null && last < first)) return null;
  return { start: first, end: Math.min(last ?? size - 1, size - 1), partial: true };
}
