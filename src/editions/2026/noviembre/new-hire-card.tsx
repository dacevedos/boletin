"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { NewHire } from "./data";

export function NewHireCard({ person }: { person: NewHire }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (!image.current?.complete) return;
    const available = image.current.naturalWidth > 0;
    setLoaded(available);
    setFailed(!available);
  }, []);
  return (
    <article className="new-hire">
      <div className="new-hire-photo-slot" style={{ "--avatar-bg": person.background, "--avatar-clothes": person.shirt } as CSSProperties}>
        <svg viewBox="0 0 150 175" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
          <circle cx="114" cy="28" r="45" fill="#fff" fillOpacity=".22" />
          <path d="M-10 173C5 123 34 109 75 109c48 0 79 23 88 64v12H-10Z" className="avatar-shirt" />
          <path d="M51 107q24 25 49 0l-8-26H59Z" fill="#dbaf98" />
          <ellipse cx="75" cy="66" rx="31" ry="38" fill="#f2c6ab" />
          <path d="M43 76c-4-38 12-59 35-58 27 0 38 23 32 49-4-16-13-28-25-31-11 12-26 18-42 17Z" fill="#2a2639" />
          <path d="M67 91q8 5 17 0" stroke="#b27770" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
        {!loaded && <><span className="new-hire-initials" aria-hidden="true">{person.initials}</span><span className="new-hire-photo-label">ILUSTRACIÓN TEMPORAL</span></>}
        <img
          ref={image}
          className="new-hire-photo"
          src={person.photo}
          alt={`Fotografía de ${person.name}`}
          loading="eager"
          hidden={failed}
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={(event) => setLoaded(event.currentTarget.naturalWidth > 0)}
          onError={() => { setFailed(true); setLoaded(false); }}
        />
      </div>
      <div className="new-hire-copy">
        <span className="new-hire-hi">✳ BIENVENIDO/A</span>
        <strong>{person.name}</strong>
        <small>{person.area}</small>
      </div>
    </article>
  );
}
