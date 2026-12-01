import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getAuthSettings } from "@/lib/auth-settings";
import { isAllowedSession, safeCallbackPath } from "@/lib/auth-policy";

export const getAppSession = cache(async () => {
  const settings = getAuthSettings();
  if (!settings) return null;
  const session = await auth();
  return isAllowedSession(session, settings.tenantId) ? session : null;
});

export async function requireSession(callbackPath = "/") {
  const session = await getAppSession();
  if (!session) redirect(`/login?callbackUrl=${encodeURIComponent(safeCallbackPath(callbackPath))}`);
  return session;
}
