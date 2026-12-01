"use client";

import { useEffect, useState } from "react";
import { getCountdown } from "@/lib/calendar";
import { decemberConfig } from "./config";

export function ChristmasCountdown({ initialNow }: { initialNow: number }) {
  const [now, setNow] = useState(initialNow);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const countdown = getCountdown(decemberConfig.christmas, now);
  if (countdown.remaining === 0) return <div className="dec-christmas-greeting"><span aria-hidden="true">✦</span><p>{now < Date.parse("2027-01-01T00:00:00-05:00") ? "¡Feliz Navidad! Que lo mejor sea compartir." : "Un diciembre para recordar. Gracias por compartirlo."}</p></div>;

  return (
    <div className="dec-countdown" aria-label="Cuenta regresiva para Navidad">
      <span className="dec-countdown-label">La ilusión<br /><strong>ya se siente.</strong></span>
      <div className="dec-countdown-digits" role="timer" aria-live="off">{[
        [countdown.days, "días"], [countdown.hours, "horas"], [countdown.minutes, "min"], [countdown.seconds, "seg"],
      ].map(([value, label]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}</div>
      <span className="dec-countdown-end">25 de diciembre<br />00:00 · Colombia</span>
    </div>
  );
}
