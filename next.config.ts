import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Las imágenes privadas necesitan la cookie del navegador, no un fetch del optimizador.
  images: { unoptimized: true },
  // En Workers estos archivos se leen desde R2; nunca forman parte del bundle.
  outputFileTracingExcludes: { "/*": ["./private/**/*", "./reference/**/*", "./Boletin.zip", "./.env*", "./.dev.vars*"] },
};

export default nextConfig;
