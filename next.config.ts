import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Las imágenes privadas necesitan la cookie del navegador, no un fetch del optimizador.
  images: { unoptimized: true },
  outputFileTracingIncludes: { "/assets/*": ["./private/assets/**/*"] },
};

export default nextConfig;
