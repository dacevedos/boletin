import type { PrivateAssetsBucket } from "../lib/r2-assets";

declare global {
  interface CloudflareEnv {
    PRIVATE_ASSETS?: PrivateAssetsBucket;
  }
}
