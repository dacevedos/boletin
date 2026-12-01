const publicAuthPaths = new Set([
  "/login", "/icon.svg", "/favicon.ico",
  "/api/auth/providers", "/api/auth/session", "/api/auth/csrf",
  "/api/auth/signin", "/api/auth/signout", "/api/auth/error",
  "/api/auth/signin/microsoft-entra-id", "/api/auth/callback/microsoft-entra-id",
]);

/** Lista cerrada: cualquier página, API o archivo nuevo exige sesión por defecto. */
export function isPublicAuthPath(pathname: string) {
  return publicAuthPaths.has(pathname);
}

export function isFrameworkAsset(pathname: string) {
  return pathname.startsWith("/_next/static/") || pathname === "/_next/webpack-hmr";
}

export function isPrivateResource(pathname: string) {
  return pathname === "/assets" || pathname.startsWith("/assets/") || pathname === "/_next/image" || pathname === "/api" || pathname.startsWith("/api/");
}

/** Nunca se acepta una URL externa, una ruta de login o un separador codificado. */
export function safeCallbackPath(value: unknown): string {
  if (typeof value !== "string" || value.length > 4096 || !value.startsWith("/") || value.startsWith("//")) return "/";
  let decoded = value;
  try {
    for (let depth = 0; depth < 4; depth++) {
      if (decoded.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(decoded)) return "/";
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
      if (depth === 3) return "/";
    }
    const url = new URL(value, "https://internal.invalid");
    const decodedPath = new URL(decoded, "https://internal.invalid");
    if (url.origin !== "https://internal.invalid" || decodedPath.origin !== url.origin || isPublicAuthPath(decodedPath.pathname) || decodedPath.pathname === "/api/auth" || decodedPath.pathname.startsWith("/api/auth/")) return "/";
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return "/";
  }
}

export function isAllowedEntraProfile(profile: unknown, provider: string | undefined, tenantId: string) {
  return provider === "microsoft-entra-id" && !!profile && typeof profile === "object" && "tid" in profile && typeof profile.tid === "string" && profile.tid.toLowerCase() === tenantId.toLowerCase();
}

export function isAllowedSession(session: unknown, tenantId: string, now = Date.now()): boolean {
  if (!session || typeof session !== "object") return false;
  const value = session as { user?: { id?: unknown }; tenantId?: unknown; provider?: unknown; expires?: unknown };
  return typeof value.user?.id === "string" && value.user.id.length > 0 &&
    typeof value.tenantId === "string" && value.tenantId.toLowerCase() === tenantId.toLowerCase() &&
    value.provider === "microsoft-entra-id" && typeof value.expires === "string" && Date.parse(value.expires) > now;
}

export const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
  "X-Content-Type-Options": "nosniff",
};
