import NextAuth from "next-auth";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import { ENTRA_PROVIDER, getAuthSettings, SESSION_MAX_AGE, sessionCookieName } from "@/lib/auth-settings";
import { isAllowedEntraProfile, safeCallbackPath } from "@/lib/auth-policy";

export const { handlers, auth, signIn, signOut } = NextAuth(() => {
  const settings = getAuthSettings();
  if (!settings) throw new Error("La autenticación de Microsoft Entra ID no está configurada.");

  return {
    secret: settings.secret,
    trustHost: true,
    basePath: "/api/auth",
    pages: { signIn: "/login", error: "/login" },
    session: { strategy: "jwt", maxAge: SESSION_MAX_AGE },
    useSecureCookies: settings.secureCookies,
    cookies: {
      sessionToken: {
        name: sessionCookieName(settings.secureCookies),
        options: { httpOnly: true, sameSite: "lax", path: "/", secure: settings.secureCookies },
      },
    },
    providers: [
      MicrosoftEntraID({
        clientId: settings.clientId,
        clientSecret: settings.clientSecret,
        issuer: settings.issuer,
        checks: ["pkce", "state", "nonce"],
        authorization: { params: { scope: "openid profile email" } },
        // Para iniciar sesión basta el ID token; no se consultan fotos de Graph.
        profile(profile) {
          return {
            id: profile.oid ?? profile.sub,
            name: profile.name ?? null,
            email: profile.email ?? profile.preferred_username ?? null,
            image: null,
          };
        },
      }),
    ],
    callbacks: {
      signIn({ account, profile }) {
        return isAllowedEntraProfile(profile, account?.provider, settings.tenantId);
      },
      jwt({ token, account, profile }) {
        if (account) {
          if (!isAllowedEntraProfile(profile, account.provider, settings.tenantId)) return null;
          token.tenantId = settings.tenantId;
          token.provider = ENTRA_PROVIDER;
          token.sessionExpiresAt = Date.now() + SESSION_MAX_AGE * 1000;
        }
        if (!token.sub || token.provider !== ENTRA_PROVIDER || token.tenantId !== settings.tenantId ||
          typeof token.sessionExpiresAt !== "number" || token.sessionExpiresAt <= Date.now()) return null;
        return token;
      },
      session({ session, token }) {
        if (!token.sub || typeof token.tenantId !== "string" || typeof token.provider !== "string" || typeof token.sessionExpiresAt !== "number") {
          throw new Error("Invalid session claims");
        }
        return {
          ...session,
          user: { ...session.user, id: token.sub },
          tenantId: token.tenantId,
          provider: token.provider,
          expires: new Date(Math.min(Date.parse(String(session.expires)), token.sessionExpiresAt)).toISOString(),
        };
      },
      redirect({ url }) {
        try {
          const target = new URL(url, settings.origin);
          if (target.origin !== settings.origin) return `${settings.origin}/`;
          if (target.pathname === "/login") return `${settings.origin}/login`;
          return `${settings.origin}${safeCallbackPath(target.pathname + target.search + target.hash)}`;
        } catch {
          return `${settings.origin}/`;
        }
      },
    },
  };
});
