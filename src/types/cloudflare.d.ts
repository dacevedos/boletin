import type { PrivateAssetsStore } from "../lib/stored-assets";

declare global {
  interface CloudflareEnv {
    PRIVATE_ASSETS?: PrivateAssetsStore;
  }
}
