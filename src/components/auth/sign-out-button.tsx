"use client";

import { useState, type FormEvent } from "react";
import { signOut } from "next-auth/react";
import { signOutOfApplication } from "@/app/auth-actions";

export function SignOutButton({ compact = false, className }: { compact?: boolean; className?: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      // Auth.js envía el POST con CSRF y avisa a las otras pestañas.
      await signOut({ redirect: false, redirectTo: "/login" });
      const response = await fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" });
      if (!response.ok || await response.json()) throw new Error("La sesión sigue activa.");
      try { localStorage.setItem("boletin:logout", String(Date.now())); } catch { /* Almacenamiento opcional. */ }
      // Una navegación completa elimina la caché del router de esta pestaña.
      window.location.replace("/login");
    } catch {
      setError("No pudimos cerrar la sesión. Inténtalo de nuevo.");
      setPending(false);
    }
  }

  return (
    <form action={signOutOfApplication} onSubmit={submit} className={className}>
      <button disabled={pending} type="submit" aria-label="Cerrar sesión" title="Cerrar sesión" className={className ? undefined : "cursor-pointer rounded-md px-2 py-1.5 text-sm text-[#62656b] transition-colors hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202124] disabled:opacity-50"}>
        {compact ? <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5H5v14h4m6-12 5 5-5 5m-7-5h12" /></svg> : <>{pending ? "Cerrando sesión…" : <><span className="sm:hidden">Salir</span><span className="hidden sm:inline">Cerrar sesión</span></>}</>}
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
