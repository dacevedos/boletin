import worker from "../.open-next/worker.js";
import manifest from "../.open-next/private-assets.json" with { type: "json" };
import { createPrivateAssetsStore, isPrivateAssetRequest } from "../src/lib/worker-assets.mjs";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "../.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    // Los fragmentos internos nunca son accesibles directamente, tampoco con sesión.
    if (isPrivateAssetRequest(request)) {
      return new Response(null, { status: 404, headers: { "Cache-Control": "private, no-store" } });
    }
    return worker.fetch(request, {
      ...env,
      PRIVATE_ASSETS: createPrivateAssetsStore(env.ASSETS, manifest),
    }, ctx);
  },
};
