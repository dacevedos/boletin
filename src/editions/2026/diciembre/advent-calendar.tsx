"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCalendarDate } from "@/lib/calendar";
import { canOpenAdventDay, type AdventActivity } from "./advent-model";

export function AdventCalendar({ today, activities, preview = false }: { today: string; activities: readonly AdventActivity[]; preview?: boolean }) {
  const router = useRouter();
  const lastOpen = Array.from({ length: 24 }, (_, i) => i + 1).filter((day) => canOpenAdventDay(day, today)).at(-1) ?? null;
  const [selected, setSelected] = useState<number | null>(lastOpen);
  useEffect(() => {
    if (preview) return;
    // Actualiza al cambiar el día sin confiar en el reloj local para revelar sorpresas.
    const update = () => {
      if (!document.hidden && getCalendarDate(new Date(), "America/Bogota").iso !== today) router.refresh();
    };
    const timer = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", update); };
  }, [router, today, preview]);
  const day = selected !== null && canOpenAdventDay(selected, today) ? selected : null;
  const activity = activities.find((item) => item.day === day);

  function renderDay(date: number, isStar = false) {
    const open = canOpenAdventDay(date, today);
    const isToday = today === `2026-12-${String(date).padStart(2, "0")}`;
    return <button key={date} type="button" className={`dec-advent-day${isStar ? " dec-advent-star" : ""}`} disabled={!open} aria-pressed={day === date} aria-current={isToday ? "date" : undefined} aria-controls="dec-advent-detail"
      aria-label={`${date} de diciembre${isStar ? ", estrella de Navidad" : ""}${isToday ? ", hoy" : ""}${open ? ": ver actividad" : ": disponible a partir de esa fecha"}`} onClick={() => { if (open) setSelected(date); }}>
      <span>{date}</span>{!isStar && <span className="dec-advent-day-symbol" aria-hidden="true">{open ? "✦" : "◇"}</span>}
    </button>;
  }

  return <div className="dec-advent-interactive">
    <div className="dec-advent-house" role="group" aria-label="Calendario de adviento: del 1 al 24 de diciembre">
      <div className="dec-advent-roof">{renderDay(24, true)}</div>
      <div className="dec-advent-drawers">
        {Array.from({ length: 23 }, (_, index) => renderDay(index + 1))}
        <span className="dec-advent-gift" aria-hidden="true"><span /></span>
      </div>
    </div>
    <div className="dec-advent-detail" id="dec-advent-detail" role="region" aria-live="polite" aria-atomic="true" aria-label="Actividad del calendario de adviento">
      {day === null ? <><p className="dec-card-eyebrow">UNA SORPRESA CADA DÍA</p><h3>La ilusión también tiene calendario.</h3><p>La primera casilla abre el 1 de diciembre. Después podrás descubrir el día actual y volver a los anteriores.</p></> : <>
        <div className="dec-advent-detail-meta"><p className="dec-card-eyebrow">{day} DE DICIEMBRE{today === `2026-12-${String(day).padStart(2, "0")}` ? " · HOY" : ""}</p>{activity?.prize && <span className="dec-advent-prize">✦ Con premio</span>}</div>
        {!activity && (day === 14 || day === 15) ? <p>Sin actividad asignada por ahora.</p> : <>
          <h3>{activity?.title ?? (day === 24 ? "¡Que llegue la Navidad!" : "Una pausa para compartir")}</h3>
          <p>{activity?.description ?? "Este día no tiene una actividad programada. Puedes volver a las casillas anteriores y revivir los momentos del equipo."}</p>
        </>}
        {activity && <p className="dec-advent-time"><span aria-hidden="true">◷</span> 7:30 a. m. – 8:00 a. m. · Colombia{activity.pending ? " · Por confirmar" : ""}</p>}
      </>}
    </div>
    <p className="dec-advent-hint">Las casillas futuras guardan su sorpresa. Se abren a medianoche, hora de Colombia.</p>
  </div>;
}
