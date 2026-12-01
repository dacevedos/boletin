import type { NextRequest } from "next/server";
import { handlers } from "@/auth";
import { getAuthSettings } from "@/lib/auth-settings";
import { privateHeaders } from "@/lib/auth-policy";

function unavailable() {
  return Response.json({ error: "authentication_unavailable" }, { status: 503, headers: privateHeaders });
}

export async function GET(request: NextRequest) {
  return getAuthSettings() ? handlers.GET(request) : unavailable();
}

export async function POST(request: NextRequest) {
  return getAuthSettings() ? handlers.POST(request) : unavailable();
}
