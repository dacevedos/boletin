import type { NextRequest } from "next/server";
import { handlers } from "@/auth";
import { getAuthSettings } from "@/lib/auth-settings";
import { privateHeaders } from "@/lib/auth-policy";

function unavailable() {
  return Response.json({ error: "authentication_unavailable" }, { status: 503, headers: privateHeaders });
}

export async function GET(request: NextRequest) {
  if (!getAuthSettings()) return unavailable();
  const response = await handlers.GET(request);
  // Consultar la sesión (foco, otras pestañas) no debe reponer una cookie
  // después de que otra petición haya completado el cierre de sesión.
  if (request.nextUrl.pathname === "/api/auth/session") response.headers.delete("set-cookie");
  return response;
}

export async function POST(request: NextRequest) {
  return getAuthSettings() ? handlers.POST(request) : unavailable();
}
