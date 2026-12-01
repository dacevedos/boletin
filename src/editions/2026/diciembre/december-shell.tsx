"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { decemberConfig, decemberSlides } from "./config";
import { triggerBuffer } from "./calendar-model";
import { ShootingStar } from "./shooting-star";
import { GtdMark } from "@/components/brand/gtd-mark";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { enterFullscreen, exitFullscreen, fullscreenElement } from "@/lib/fullscreen";

const flakes = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 43 + 7) % 100}%`, size: `${7 + (index * 7) % 17}px`,
  duration: `${15 + (index * 11) % 22}s`, delay: `-${((index * 3.7) % 36).toFixed(1)}s`,
  drift: `${(index % 2 ? -1 : 1) * (20 + (index * 13) % 90)}px`, opacity: `${0.2 + (index % 4) * 0.12}`,
}));
const nav = [{ id: "diciembre-noticias", label: "Navidad" }, { id: "diciembre-proyectos", label: "Proyectos" }, { id: "diciembre-agenda", label: "Agenda" }, { id: "diciembre-adviento", label: "Adviento" }, { id: "diciembre-libros", label: "Libros" }, { id: "diciembre-musica", label: "Música" }, { id: "diciembre-lugares", label: "Lugares" }, { id: "diciembre-peliculas", label: "Películas" }, { id: "diciembre-cumpleanos", label: "Cumpleaños" }, { id: "diciembre-memes", label: "Memes" }];

export function DecemberShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const exit = useRef<HTMLButtonElement>(null);
  const elapsed = useRef(0);
  const previousScroll = useRef(0);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const wasFullscreen = useRef(false);
  const intentionalFullscreenExit = useRef(false);
  const [snow, setSnow] = useState(true);
  const [visible, setVisible] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState("");
  const [fullscreen, setFullscreen] = useState(false);
  const [readingSection, setReadingSection] = useState("diciembre-inicio");

  useEffect(() => {
    if (presenting || !root.current || !("IntersectionObserver" in window)) return;
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("dec-revealed");
        reveal.unobserve(entry.target);
      }
    }, { threshold: .1 });
    const reading = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setReadingSection(entry.target.id);
    }, { rootMargin: "-18% 0px -55% 0px", threshold: 0 });
    root.current.querySelectorAll("[data-dec-reveal]").forEach((element) => reveal.observe(element));
    root.current.querySelectorAll("[data-december-slide]").forEach((element) => reading.observe(element));
    return () => { reveal.disconnect(); reading.disconnect(); };
  }, [presenting]);

  useEffect(() => {
    try { setSnow(localStorage.getItem("december-snow") !== "off"); } catch { /* La nieve funciona sin almacenamiento. */ }
    const visibility = () => setVisible(!document.hidden);
    const full = () => {
      const current = fullscreenElement() === root.current;
      setFullscreen(current);
      if (wasFullscreen.current && !current && !intentionalFullscreenExit.current) setPresenting(false);
      wasFullscreen.current = current;
      intentionalFullscreenExit.current = false;
    };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("fullscreenchange", full);
    document.addEventListener("webkitfullscreenchange", full);
    return () => { document.removeEventListener("visibilitychange", visibility); document.removeEventListener("fullscreenchange", full); document.removeEventListener("webkitfullscreenchange", full); };
  }, []);

  const move = useCallback((offset: number) => {
    elapsed.current = 0;
    setActive((current) => Math.max(0, Math.min(decemberSlides.length - 1, current + offset)));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (fullscreenElement()) {
        intentionalFullscreenExit.current = true;
        await exitFullscreen();
      }
      else if (!root.current || !await enterFullscreen(root.current)) setNotice("La presentación ocupa la ventana. La pantalla completa no está disponible en este navegador.");
    } catch { setNotice("Puedes continuar la presentación en esta ventana."); }
  }, []);

  const finish = useCallback(() => {
    setPresenting(false);
    setNotice("");
    intentionalFullscreenExit.current = true;
    if (fullscreenElement() === root.current) void exitFullscreen().catch(() => {});
  }, []);

  const togglePaused = useCallback(() => {
    if (elapsed.current >= decemberConfig.slideDuration) {
      elapsed.current = 0;
      setActive(0);
      setPaused(false);
    } else setPaused((value) => !value);
  }, []);

  useEffect(() => {
    let buffer = "";
    let lastKey = 0;
    const keyboard = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='textbox']")) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (presenting) {
        if (["ArrowRight", "ArrowDown", "PageDown"].includes(event.key)) { event.preventDefault(); move(1); }
        if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
        if (event.key === "Home") { event.preventDefault(); elapsed.current = 0; setActive(0); }
        if (event.key === "End") { event.preventDefault(); elapsed.current = 0; setActive(decemberSlides.length - 1); }
        if (event.key === " " && !(target instanceof Element && target.closest("button, a, summary"))) { event.preventDefault(); togglePaused(); }
        if (event.key.toLowerCase() === "f") { event.preventDefault(); void toggleFullscreen(); }
        if (event.key === "Escape") { event.preventDefault(); finish(); }
        return;
      }
      if (Date.now() - lastKey > 3500) buffer = "";
      lastKey = Date.now();
      buffer = triggerBuffer(buffer, event.key);
      if (buffer === decemberConfig.trigger) { setUnlocked(true); setNotice("Modo presentación disponible. Pulsa Iniciar presentación."); buffer = ""; }
    };
    document.addEventListener("keydown", keyboard);
    return () => document.removeEventListener("keydown", keyboard);
  }, [presenting, move, toggleFullscreen, togglePaused, finish]);

  useLayoutEffect(() => {
    const sections = root.current?.querySelectorAll<HTMLElement>("[data-december-slide]");
    sections?.forEach((section, index) => {
      section.hidden = presenting && index !== active;
      section.inert = presenting && index !== active;
      if (presenting && index === active) section.scrollTop = 0;
    });
    return () => { sections?.forEach((section) => { section.hidden = false; section.inert = false; }); };
  }, [presenting, active]);

  useEffect(() => {
    if (!presenting) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.current?.querySelector<HTMLElement>("[data-december-slide]:not([hidden]) h1, [data-december-slide]:not([hidden]) h2")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: previousScroll.current, behavior: "instant" });
      (previousFocus.current?.isConnected ? previousFocus.current : launch.current)?.focus({ preventScroll: true });
    };
  }, [presenting]);

  useEffect(() => {
    if (!presenting || paused || !visible) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      elapsed.current = Math.min(decemberConfig.slideDuration, elapsed.current + now - previous);
      previous = now;
      root.current?.style.setProperty("--dec-progress", String(elapsed.current / decemberConfig.slideDuration));
      if (elapsed.current >= decemberConfig.slideDuration) {
        if (active === decemberSlides.length - 1) setPaused(true);
        else move(1);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [presenting, paused, active, visible, move]);

  useEffect(() => { elapsed.current = 0; root.current?.style.setProperty("--dec-progress", "0"); }, [active, presenting]);

  function start() {
    previousScroll.current = window.scrollY;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    elapsed.current = 0;
    setActive(0);
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setNotice("");
    setPresenting(true);
    // La solicitud sale del mismo clic que inicia la presentación.
    if (root.current) void enterFullscreen(root.current).then((enabled) => {
      if (!enabled) setNotice("La presentación ocupa la ventana. Puedes usar las flechas para avanzar.");
    }).catch(() => setNotice("El navegador no permitió pantalla completa. Puedes continuar en esta ventana o pulsar ⛶."));
  }

  function toggleSnow() {
    setSnow((current) => {
      try { localStorage.setItem("december-snow", current ? "off" : "on"); } catch { /* Preferencia solo para esta visita. */ }
      return !current;
    });
  }

  return (
    <div ref={root} className="december-edition" data-edition="2026-diciembre" data-presenting={presenting} data-page-visible={visible}
      onTouchStart={(event) => {
        touch.current = null;
        if (!presenting || event.touches.length !== 1 || (event.target instanceof Element && event.target.closest("button, a, input, select, video"))) return;
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }}
      onTouchEnd={(event) => {
        const start = touch.current;
        touch.current = null;
        if (!presenting || !start || !event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - start.x;
        const dy = event.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
      }}
      onClickCapture={(event) => {
        if (!presenting || !(event.target instanceof Element)) return;
        const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#diciembre-"]');
        if (anchor) {
          const index = decemberSlides.findIndex((slide) => `#${slide.id}` === anchor.getAttribute("href"));
          if (index >= 0) { event.preventDefault(); elapsed.current = 0; setActive(index); }
        }
        if (event.target.closest(".dec-calendar-layout, .dec-advent-interactive, .dec-meme-video")) setPaused(true);
      }}>
      <a className="dec-skip" href="#diciembre-inicio" hidden={presenting}>Ir al contenido</a>
      <ShootingStar onCatch={() => { if (presenting) setPaused(true); }} />
      <div className="dec-snow" aria-hidden="true" hidden={!snow}>
        {flakes.map((flake, index) => <span key={index} className="dec-flake" style={{ left: flake.left, "--dec-size": flake.size, "--dec-duration": flake.duration, "--dec-delay": flake.delay, "--dec-drift": flake.drift, "--dec-opacity": flake.opacity } as CSSProperties}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M12 2v20M3.34 7l17.32 10M3.34 17l17.32-10M9 5l3 3 3-3M9 19l3-3 3 3M4.6 10.3l4.1-1.1-1.1-4.1m11.8 8.6-4.1 1.1 1.1 4.1M7.6 18.9l1.1-4.1-4.1-1.1m11.8-8.6-1.1 4.1 4.1 1.1" /></svg></span>)}
      </div>
      <header className="dec-header" hidden={presenting}>
        <div className="dec-header-inner"><Link href="/" className="dec-brand" aria-label="GTD, volver al catálogo de boletines"><span><GtdMark /></span><span>Boletín<span className="dec-brand-month">Diciembre / 2026</span></span></Link>
          <nav aria-label="Secciones de diciembre">{nav.map((item) => <a href={`#${item.id}`} key={item.id} aria-current={readingSection === item.id || readingSection === `${item.id}-b` ? "location" : undefined}>{item.label}</a>)}</nav>
          <button className="dec-snow-toggle" type="button" aria-pressed={snow} onClick={toggleSnow} aria-label={snow ? "Desactivar nieve" : "Activar nieve"}><span aria-hidden="true">❄</span><span>Nieve {snow ? "activada" : "desactivada"}</span></button>
          <SignOutButton compact className="dec-sign-out" />
        </div>
      </header>
      <main className="dec-main" aria-label={presenting ? "Diapositivas del boletín de diciembre" : "Boletín de diciembre de 2026"}>{children}</main>
      <footer className="dec-footer" hidden={presenting}><Link href="/">Todas las ediciones</Link><p>Gerencia de Transformación Digital</p><span>Diciembre 2026 · Hecho para compartir</span></footer>
      {unlocked && !presenting && <button type="button" ref={launch} className="dec-launch" onClick={start}><span aria-hidden="true">▷</span> Iniciar presentación</button>}
      {presenting && <div className="dec-deck" role="region" aria-label="Controles de presentación">
        <div className="dec-deck-top"><span className="dec-deck-brand"><GtdMark /><span>DIC / 26</span></span><select className="dec-deck-sections" aria-label="Ir a una sección" value={active} onChange={(event) => { elapsed.current = 0; setActive(Number(event.target.value)); }}>{decemberSlides.map((slide, index) => <option key={slide.id} value={index}>{index + 1}. {slide.title}</option>)}</select><p className="dec-sr-only" aria-live="polite" aria-atomic="true">{decemberSlides[active].title}. Diapositiva {active + 1} de {decemberSlides.length}.</p><button ref={exit} type="button" onClick={finish} className="dec-deck-exit">Salir <span aria-hidden="true">×</span></button></div>
        <div className="dec-deck-bottom"><div className="dec-deck-dots" role="group" aria-label="Seleccionar diapositiva">{decemberSlides.map((slide, index) => <button key={slide.id} type="button" aria-label={`Diapositiva ${index + 1}: ${slide.title}`} aria-pressed={active === index} onClick={() => { elapsed.current = 0; setActive(index); }} />)}</div><div className="dec-deck-controls"><span className="dec-deck-count">{String(active + 1).padStart(2, "0")} <span>/ {String(decemberSlides.length).padStart(2, "0")}</span></span>
          <button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label="Diapositiva anterior" title="Anterior: flecha izquierda">‹</button>
          <button type="button" onClick={togglePaused} aria-label={paused ? "Reanudar avance automático" : "Pausar avance automático"} title="Pausar o reanudar"><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span></button>
          <button type="button" onClick={() => move(1)} disabled={active === decemberSlides.length - 1} aria-label="Diapositiva siguiente" title="Siguiente: flecha derecha">›</button>
          <button type="button" onClick={() => void toggleFullscreen()} aria-label={fullscreen ? "Salir de pantalla completa" : "Entrar en pantalla completa"} title="Pantalla completa: F">⛶</button>
          <button className="dec-deck-snow" type="button" onClick={toggleSnow} aria-pressed={snow} aria-label={snow ? "Desactivar nieve" : "Activar nieve"}>❄</button>
        </div></div>
        <div className="dec-deck-progress" role="progressbar" aria-label="Diapositiva actual" aria-valuenow={active + 1} aria-valuemin={1} aria-valuemax={decemberSlides.length}><span /></div>
        <p className="dec-deck-help">Flechas: navegar · Espacio: pausar · F: pantalla completa · Esc: salir</p>
      </div>}
      <div className="dec-notice" role="status" aria-live="polite" hidden={!notice}>{notice}{notice && <button type="button" aria-label="Cerrar aviso" onClick={() => setNotice("")}>×</button>}</div>
    </div>
  );
}
