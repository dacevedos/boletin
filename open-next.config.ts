import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Las páginas autenticadas son dinámicas y no necesitan caché incremental en R2.
export default defineCloudflareConfig({});
