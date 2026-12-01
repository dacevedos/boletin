export const ENTRA_PROVIDER = "microsoft-entra-id";
export const SESSION_MAX_AGE = 8 * 60 * 60;

export interface AuthSettings {
  clientId: string;
  clientSecret: string;
  tenantId: string;
  issuer: string;
  secret: string;
  origin: string;
  secureCookies: boolean;
}

const guid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** La autenticación permanece cerrada hasta tener una configuración completa. */
export function getAuthSettings(env: Record<string, string | undefined> = process.env): AuthSettings | null {
  const clientId = env.AUTH_MICROSOFT_ENTRA_ID_ID?.trim();
  const tenantId = env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID?.trim().toLowerCase();
  const clientSecret = env.AUTH_MICROSOFT_ENTRA_ID_SECRET?.trim();
  const secret = env.AUTH_SECRET?.trim();
  const appUrl = env.AUTH_URL?.trim();
  if (!clientId || !guid.test(clientId) || !tenantId || !guid.test(tenantId) || !clientSecret || !secret || secret.length < 32 || !appUrl) return null;

  try {
    const url = new URL(appUrl);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.username || url.password || url.search || url.hash || url.pathname !== "/") return null;
    if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) return null;
    return {
      clientId, clientSecret, tenantId, secret,
      origin: url.origin,
      issuer: `https://login.microsoftonline.com/${tenantId}/v2.0`,
      secureCookies: url.protocol === "https:",
    };
  } catch {
    return null;
  }
}

export function sessionCookieName(secure: boolean) {
  return `${secure ? "__Secure-" : ""}authjs.session-token`;
}
