import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";
import { auth } from "@/auth";
import type { NextAuthRequest } from "next-auth";
import { getAuthSettings } from "@/lib/auth-settings";
import { isAllowedSession, isFrameworkAsset, isPrivateResource, isPublicAuthPath, privateHeaders, safeCallbackPath } from "@/lib/auth-policy";

function denied(request: NextRequest, configured: boolean) {
  if (isPrivateResource(request.nextUrl.pathname)) {
    return NextResponse.json(
      { error: configured ? "unauthenticated" : "authentication_unavailable" },
      { status: configured ? 401 : 503, headers: privateHeaders },
    );
  }
  const settings = getAuthSettings();
  const url = new URL("/login", settings?.origin ?? request.url);
  url.searchParams.set("callbackUrl", safeCallbackPath(request.nextUrl.pathname + request.nextUrl.search));
  return NextResponse.redirect(url, { headers: privateHeaders });
}

const authenticatedProxy = auth((request: NextAuthRequest, _event: NextFetchEvent) => {
  const settings = getAuthSettings();
  if (!settings || !isAllowedSession(request.auth, settings.tenantId)) return denied(request, !!settings);
  // Las imágenes privadas se sirven directamente con la cookie de la sesión.
  if (request.nextUrl.pathname === "/_next/image") return new NextResponse(null, { status: 404, headers: privateHeaders });
  return NextResponse.next({ headers: privateHeaders });
});

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname;
  if (isFrameworkAsset(pathname)) return NextResponse.next();
  if (isPublicAuthPath(pathname)) return NextResponse.next({ headers: privateHeaders });
  if (!getAuthSettings()) return denied(request, false);
  try {
    // Auth.js puede inicializar este wrapper de forma asíncrona con configuración lazy.
    const handler = await authenticatedProxy;
    const response = await handler(request, event);
    if (!response) return denied(request, true);
    // La comprobación es de solo lectura. Renovar aquí la cookie puede restaurar
    // la sesión que una Server Action o una petición concurrente acaba de cerrar.
    response.headers.delete("set-cookie");
    response.headers.delete("x-middleware-set-cookie");
    return response;
  } catch {
    return denied(request, true);
  }
}

// Incluye rutas con extensiones, APIs, recursos y peticiones RSC/prefetch.
export const config = { matcher: ["/:path*"] };
