"use client";

import { useEffect, useRef, useState } from "react";

const wishes = [
  "Que esta Navidad nos encuentre cerca de quienes hacen brillar nuestros días.",
  "La magia de la Navidad empieza con un pequeño gesto de gratitud.",
  "El mejor regalo de esta Navidad es el tiempo que compartimos.",
  "Que nunca nos falten motivos para agradecer, reír y volver a encontrarnos.",
  "Una luz pequeña también puede iluminar la Navidad de alguien.",
  "Que la ilusión de diciembre nos acompañe durante todo el año.",
];

export function ShootingStar({ onCatch }: { onCatch: () => void }) {
  const star = useRef<HTMLButtonElement>(null);
  const flight = useRef<Animation | null>(null);
  const captured = useRef(false);
  const focused = useRef(false);
  const lastWish = useRef(-1);
  const [wish, setWish] = useState("");
  const closeWish = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = star.current;
    if (!button) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let timer: number | undefined;
    function hide() { button!.style.visibility = "hidden"; button!.tabIndex = -1; }
    function stop() { window.clearTimeout(timer); flight.current?.cancel(); flight.current = null; hide(); }
    function schedule(delay = 22_000 + Math.random() * 23_000) {
      if (!disposed && !document.hidden) timer = window.setTimeout(fly, delay);
    }
    function fly() {
      if (disposed || document.hidden) return;
      captured.current = false;
      button!.tabIndex = 0;
      button!.style.visibility = "visible";
      if (motion.matches || typeof button!.animate !== "function") {
        button!.style.transform = `translate3d(${Math.max(12, innerWidth - 90)}px, 145px, 0)`;
        return; // La sorpresa sigue siendo accesible sin movimiento.
      }
      const startY = Math.min(170, innerHeight * .18) + Math.random() * Math.max(40, innerHeight * .32);
      flight.current = button!.animate([
        { transform: `translate3d(-72px, ${startY}px, 0) rotate(12deg)` },
        { transform: `translate3d(${innerWidth + 72}px, ${Math.min(innerHeight - 170, startY + innerHeight * .18)}px, 0) rotate(12deg)` },
      ], { duration: 3600, easing: "linear", fill: "both" });
      flight.current.onfinish = () => { hide(); flight.current?.cancel(); flight.current = null; schedule(); };
      if (focused.current) flight.current.pause();
    }
    function visibility() {
      if (document.hidden) { window.clearTimeout(timer); flight.current?.pause(); }
      else if (!captured.current && flight.current?.playState === "paused" && !focused.current) flight.current.play();
      else if (!flight.current && button!.style.visibility !== "visible") schedule(3000);
    }
    function preference() { stop(); schedule(1000); }
    schedule(6000);
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", preference);
    return () => { disposed = true; stop(); document.removeEventListener("visibilitychange", visibility); motion.removeEventListener("change", preference); };
  }, []);

  useEffect(() => {
    if (!wish) return;
    closeWish.current?.focus({ preventScroll: true });
  }, [wish]);

  function catchStar() {
    if (captured.current) return;
    captured.current = true;
    const index = lastWish.current < 0 ? Math.floor(Math.random() * wishes.length) : (lastWish.current + 1 + Math.floor(Math.random() * (wishes.length - 1))) % wishes.length;
    lastWish.current = index;
    setWish(wishes[index]);
    onCatch();
  }

  function dismissWish() { setWish(""); captured.current = false; }

  return <div className="dec-shooting-sky">
    <button ref={star} type="button" className="dec-shooting-star" tabIndex={-1} aria-label="Atrapa la estrella fugaz y descubre un deseo navideño" onClick={catchStar}
      onFocus={() => { focused.current = true; flight.current?.pause(); }}
      onBlur={() => { focused.current = false; if (!document.hidden) flight.current?.play(); }}>
      <span aria-hidden="true">✦</span>
    </button>
    {wish && <div className="dec-star-wish" role="status" aria-live="polite" onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); dismissWish(); } }}><span aria-hidden="true">✦</span><div><p className="dec-card-eyebrow">UN DESEO PARA TU NAVIDAD</p><p>{wish}</p></div><button ref={closeWish} type="button" aria-label="Cerrar deseo navideño" onClick={dismissWish}>×</button></div>}
  </div>;
}
