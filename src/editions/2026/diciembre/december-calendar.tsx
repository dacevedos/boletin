"use client";

import { useEffect, useState } from "react";
import { getCalendarDate } from "@/lib/calendar";
import { decemberCells, eventDateLabel, eventsForDay, type DecemberEvent, type EventKind } from "./calendar-model";

const filters = [
  { id: "todos", label: "Todo el mes" }, { id: "ciudad", label: "En la ciudad" },
  { id: "tradicion", label: "Tradiciones" }, { id: "festivo", label: "Festivos" },
] as const;
const kindNames = { ciudad: "En la ciudad", tradicion: "Tradición", festivo: "Festivo" };

export function DecemberCalendar({ events, today }: { events: readonly DecemberEvent[]; today: string }) {
  const [day, setDay] = useState<number | null>(null);
  const [kind, setKind] = useState<EventKind | "todos">("todos");
  const [currentDate, setCurrentDate] = useState(today);
  useEffect(() => {
    const update = () => setCurrentDate(getCalendarDate(new Date(), "America/Bogota").iso);
    update();
    const timer = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", update); };
  }, []);
  const shown = eventsForDay(events, day, kind);

  return (
    <div className="dec-calendar-layout">
      <div className="dec-calendar">
        <div className="dec-calendar-heading"><h3>Diciembre <span>2026</span></h3><span aria-hidden="true">✳</span></div>
        <div className="dec-weekdays" aria-hidden="true">{["L", "M", "M", "J", "V", "S", "D"].map((name, index) => <span key={index}>{name}</span>)}</div>
        <div className="dec-days" role="group" aria-label="Selecciona un día de diciembre de 2026">
          {decemberCells().map((date, index) => {
            if (date === null) return <span key={`blank-${index}`} />;
            const dateEvents = eventsForDay(events, date, kind);
            const special = dateEvents.some((event) => event.kind !== "ciudad");
            const isToday = currentDate === `2026-12-${String(date).padStart(2, "0")}`;
            return (
              <button type="button" key={date} className={`dec-day${special ? " dec-special" : ""}`} aria-pressed={day === date} aria-current={isToday ? "date" : undefined}
                aria-label={`${date} de diciembre${isToday ? ", hoy" : ""}: ${dateEvents.length} ${dateEvents.length === 1 ? "evento" : "eventos"}`}
                onClick={() => setDay(day === date ? null : date)}>
                <span>{date}</span><span className="dec-day-mark" aria-hidden="true">{special ? "✦" : dateEvents.length > 1 ? "•" : ""}</span>
              </button>
            );
          })}
        </div>
        <p className="dec-calendar-hint"><span aria-hidden="true">✦</span> Selecciona una fecha y encuentra tu plan.</p>
      </div>
      <div className="dec-agenda">
        <div className="dec-filters" role="group" aria-label="Filtrar eventos">{filters.map((filter) => <button type="button" key={filter.id} aria-pressed={kind === filter.id} onClick={() => setKind(filter.id)}>{filter.label}</button>)}</div>
        <div className="dec-agenda-heading">
          <h3>{day ? `${day} de diciembre` : "La agenda del mes"}</h3>
          {day !== null && <button type="button" onClick={() => setDay(null)}>Ver todo el mes</button>}
        </div>
        <p className="dec-sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "evento" : "eventos"}{day ? ` para el ${day} de diciembre` : " en diciembre"}</p>
        <div className="dec-event-list" tabIndex={0} role="region" aria-label="Eventos de la agenda">
          {shown.map((event) => (
            <article className="dec-event" key={event.id}>
              <div className="dec-event-date"><strong>{eventDateLabel(event)}</strong><span>DIC</span></div>
              <div className="dec-event-info"><span className={`dec-event-kind dec-kind-${event.kind}`}>{kindNames[event.kind]}</span><h4>{event.title}</h4><p>{event.location}</p>{event.time && <p className="dec-event-time">{event.time}</p>}{event.href && <a href={event.href} target="_blank" rel="noreferrer">Consultar programación<span className="dec-sr-only"> de {event.title} (abre otra pestaña)</span></a>}</div>
            </article>
          ))}
          {!shown.length && <p className="dec-empty">No hay eventos publicados para esta selección. Prueba otra fecha o categoría.</p>}
        </div>
        <p className="dec-agenda-note">Hora de Colombia. Agenda consultada el 30 de noviembre de 2026; confirma horarios y disponibilidad con el organizador.</p>
      </div>
    </div>
  );
}
