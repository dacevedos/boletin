"use server";

import { AuthError } from "next-auth";
import { redirect, RedirectType } from "next/navigation";
import { revalidatePath } from "next/cache";
import { signIn, signOut } from "@/auth";
import { ENTRA_PROVIDER, getAuthSettings } from "@/lib/auth-settings";
import { safeCallbackPath } from "@/lib/auth-policy";

export async function signInWithMicrosoft(formData: FormData) {
  if (!getAuthSettings()) redirect("/login?error=Configuration");
  const callbackUrl = safeCallbackPath(formData.get("callbackUrl"));
  try {
    await signIn(ENTRA_PROVIDER, { redirectTo: callbackUrl });
  } catch (error) {
    if (error instanceof AuthError) redirect(`/login?error=Signin&callbackUrl=${encodeURIComponent(callbackUrl)}`);
    throw error; // Next.js implementa las redirecciones mediante una excepción.
  }
}

export async function signOutOfApplication() {
  if (!getAuthSettings()) redirect("/login");
  await signOut({ redirect: false, redirectTo: "/login" });
  revalidatePath("/", "layout");
  redirect("/login", RedirectType.replace);
}
