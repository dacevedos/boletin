"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Refuerza la UI; la autorización real siempre se comprueba en el servidor. */
export function SessionBoundary({ children, expiresAt }: { children: ReactNode; expiresAt: number }) {
  const content = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const controller = new AbortController();
    let checking = false;
    let leaving = false;
    const conceal = () => { if (content.current) content.current.hidden = true; };
    const leave = () => {
      if (leaving) return;
      leaving = true;
      conceal();
      window.location.replace("/login");
    };
    const check = async () => {
      if (checking || leaving || document.hidden) return;
      checking = true;
      try {
        const response = await fetch("/api/auth/session", {
          credentials: "same-origin", cache: "no-store", signal: controller.signal,
        });
        if (response.status === 401 || response.status === 503 || (response.ok && !await response.json())) leave();
      } catch { /* Sin conexión, el servidor sigue bloqueando cualquier petición privada. */ }
      finally { checking = false; }
    };
    const restore = (event: PageTransitionEvent) => {
      // Atrás/adelante puede restaurar HTML sin hacer ninguna petición al servidor.
      if (event.persisted) { conceal(); window.location.reload(); }
    };
    const storage = (event: StorageEvent) => { if (event.key === "boletin:logout") void check(); };
    const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("next-auth") : null;
    channel?.addEventListener("message", check);
    window.addEventListener("storage", storage);
    window.addEventListener("focus", check);
    window.addEventListener("pagehide", conceal);
    window.addEventListener("pageshow", restore);
    document.addEventListener("visibilitychange", check);
    const expiry = window.setTimeout(leave, Math.max(0, expiresAt - Date.now()));
    const interval = window.setInterval(check, 60_000);
    void check();
    return () => {
      controller.abort();
      channel?.close();
      window.clearTimeout(expiry);
      window.clearInterval(interval);
      window.removeEventListener("storage", storage);
      window.removeEventListener("focus", check);
      window.removeEventListener("pagehide", conceal);
      window.removeEventListener("pageshow", restore);
      document.removeEventListener("visibilitychange", check);
    };
  }, [pathname, expiresAt]);

  return <div ref={content} data-session-content>{children}</div>;
}
