import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Las imágenes privadas necesitan la cookie del navegador, no un fetch del optimizador.
  images: { unoptimized: true },
  // El build de Workers prepara los medios por separado del código JavaScript.
  outputFileTracingExcludes: { "/*": ["./private/**/*", "./reference/**/*", "./Boletin.zip", "./.env*", "./.dev.vars*"] },
};

export default nextConfig;
