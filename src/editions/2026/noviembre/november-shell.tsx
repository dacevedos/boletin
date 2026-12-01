"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { mountNovemberEdition } from "./runtime";

export function NovemberShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    return mountNovemberEdition(root.current);
  }, []);

  return (
    <div ref={root} className="november-edition" data-edition="2026-noviembre">
      <div className="edition-backbar">
        <Link href="/" className="edition-back-link">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><rect x="1" y="1" width="5" height="5" rx="1" /><rect x="10" y="1" width="5" height="5" rx="1" /><rect x="1" y="10" width="5" height="5" rx="1" /><rect x="10" y="10" width="5" height="5" rx="1" /></svg>
          Todas las ediciones
        </Link>
        <span>Noviembre 2026</span>
      </div>
      {children}
    </div>
  );
}
