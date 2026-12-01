export const PRIVATE_ASSET_NAMESPACE = "__boletin_private";

/** Se ejecuta antes de OpenNext y de cualquier resolución de archivos estáticos. */
export function isPrivateAssetRequest(request) {
  let path = new URL(request.url).pathname;
  for (let depth = 0; depth < 5; depth++) {
    if (path.split(/[\\/]/).includes(PRIVATE_ASSET_NAMESPACE)) return true;
    try {
      const decoded = decodeURIComponent(path);
      if (decoded === path) return false;
      path = decoded;
    } catch { return true; }
  }
  return true;
}

/** Une solo los fragmentos necesarios para el rango solicitado, con backpressure. */
async function* readChunks(fetcher, asset, offset, length) {
  let position = 0;
  const end = offset + length;
  for (const chunk of asset.chunks) {
    const chunkEnd = position + chunk.size;
    if (chunkEnd <= offset) { position = chunkEnd; continue; }
    if (position >= end) break;
    const start = Math.max(0, offset - position);
    const count = Math.min(chunk.size, end - position) - start;
    const partial = start !== 0 || count !== chunk.size;
    const response = await fetcher.fetch(new Request(`https://private-assets.invalid/${PRIVATE_ASSET_NAMESPACE}/${chunk.file}`, {
      headers: partial ? { Range: `bytes=${start}-${start + count - 1}` } : {},
    }));
    if (![200, 206].includes(response.status) || !response.body) throw new Error("No se pudo leer un fragmento privado.");
    if (response.status === 206 && response.headers.get("content-range") !== `bytes ${start}-${start + count - 1}/${chunk.size}`) {
      await response.body.cancel();
      throw new Error("El fragmento privado devolvió un rango inesperado.");
    }
    // También admite servicios que ignoran Range, descartando bytes mediante streaming.
    let skip = response.status === 206 ? 0 : start;
    let remaining = count;
    const reader = response.body.getReader();
    try {
      while (remaining > 0) {
        const { value, done } = await reader.read();
        if (done) throw new Error("Fragmento privado incompleto.");
        if (skip >= value.byteLength) { skip -= value.byteLength; continue; }
        const bytes = value.subarray(skip, skip + remaining);
        skip = 0;
        remaining -= bytes.byteLength;
        yield bytes;
      }
    } finally {
      try { await reader.cancel(); } finally { reader.releaseLock(); }
    }
    position = chunkEnd;
  }
}

export function createPrivateAssetsStore(fetcher, manifest) {
  const find = (key) => Object.hasOwn(manifest.files, key) ? manifest.files[key] : null;
  return {
    async head(key) {
      const asset = find(key);
      return asset ? { size: asset.size, etag: asset.etag } : null;
    },
    async get(key, options) {
      const asset = find(key);
      if (!asset) return null;
      if (options.onlyIf.etagMatches !== asset.etag) return {};
      const { offset, length } = options.range ?? { offset: 0, length: asset.size };
      const iterator = readChunks(fetcher, asset, offset, length);
      return {
        body: new ReadableStream({
          async pull(controller) {
            try {
              const item = await iterator.next();
              if (item.done) controller.close(); else controller.enqueue(item.value);
            } catch (error) { controller.error(error); }
          },
          async cancel() { await iterator.return(); },
        }),
      };
    },
  };
}
