import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Las páginas autenticadas son dinámicas y no necesitan caché incremental.
export default defineCloudflareConfig({});
