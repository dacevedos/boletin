"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { createSantaRoute } from "./flight-path";
import spriteSheet from "./santa-flight-sheet.webp";
import styles from "./santa-flight.module.css";

export function SantaFlight() {
  const pathname = usePathname();
  const [host, setHost] = useState<HTMLElement | null>(null);
  const sky = useRef<HTMLDivElement>(null);
  const carrier = useRef<HTMLDivElement>(null);
  const sprite = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const chooseHost = () => {
      const page = document.querySelector<HTMLElement>("[data-santa-host], [data-edition], .catalogue") ?? document.body;
      const fullscreen = document.fullscreenElement;
      setHost(fullscreen instanceof HTMLElement && fullscreen !== document.documentElement && !["VIDEO", "IFRAME"].includes(fullscreen.tagName) ? fullscreen : page);
    };
    chooseHost();
    document.addEventListener("fullscreenchange", chooseHost);
    return () => document.removeEventListener("fullscreenchange", chooseHost);
  }, [pathname]);

  useEffect(() => {
    const element = carrier.current;
    const layer = sky.current;
    const frame = sprite.current;
    if (!element || !layer || !frame || typeof element.animate !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce), (prefers-contrast: more)");
    let disposed = false;
    let loaded = false;
    let animation: Animation | null = null;
    let timer: number | undefined;
    let resizeTimer: number | undefined;

    function clearTimer() { window.clearTimeout(timer); timer = undefined; }
    function cancelFlight() {
      clearTimer();
      if (animation) { animation.onfinish = null; animation.cancel(); animation = null; }
      element!.style.visibility = "hidden";
    }
    function allowed() { return !disposed && loaded && !motion.matches && !document.hidden; }

    function fly() {
      if (!allowed()) return;
      clearTimer();
      const box = element!.getBoundingClientRect();
      const route = createSantaRoute({ width: window.innerWidth, height: window.innerHeight, spriteWidth: box.width, spriteHeight: box.height });
      frame!.dataset.direction = route.direction;
      layer!.dataset.paused = "false";
      element!.style.visibility = "visible";
      animation = element!.animate(route.points.map((point) => ({
        transform: `translate3d(${point.x}px, ${point.y}px, 0) rotate(${point.tilt}deg)`,
        offset: point.offset,
      })), { duration: route.duration, easing: "linear", fill: "both" });
      animation.onfinish = () => {
        if (disposed) return;
        animation?.cancel();
        animation = null;
        element!.style.visibility = "hidden";
        timer = window.setTimeout(fly, route.gap);
      };
    }

    function visibility() {
      const paused = motion.matches || document.hidden;
      layer!.dataset.paused = String(paused);
      if (motion.matches) { cancelFlight(); return; }
      if (document.hidden) { clearTimer(); animation?.pause(); return; }
      if (!loaded || disposed) return;
      if (animation?.playState === "paused") animation.play();
      else if (!animation && timer === undefined) fly();
    }

    function resize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { cancelFlight(); if (allowed()) fly(); }, 150);
    }

    const image = new window.Image();
    image.src = spriteSheet.src;
    void image.decode().then(() => {
      if (disposed) return;
      loaded = true;
      if (allowed()) timer = window.setTimeout(fly, 400);
    }).catch(() => { /* El acceso sigue disponible si el recurso decorativo no carga. */ });

    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", visibility);
    window.addEventListener("resize", resize);
    return () => {
      disposed = true;
      cancelFlight();
      window.clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", visibility);
      window.removeEventListener("resize", resize);
    };
  }, [host]);

  if (!host) return null;
  return createPortal(<div ref={sky} className={styles.sky} aria-hidden="true" data-santa-flight data-paused="false" style={{ "--santa-sprite": `url("${spriteSheet.src}")` } as CSSProperties}>
    <div ref={carrier} className={styles.carrier}><span ref={sprite} className={styles.sprite} data-direction="right" /></div>
  </div>, host);
}
