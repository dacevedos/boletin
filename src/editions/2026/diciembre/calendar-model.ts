export type EventKind = "ciudad" | "tradicion" | "festivo";

export interface DecemberEvent {
  id: string;
  title: string;
  start: number;
  end?: number;
  time?: string;
  location: string;
  kind: EventKind;
  href?: string;
}

export function eventsForDay(events: readonly DecemberEvent[], day: number | null, kind: EventKind | "todos" = "todos") {
  return events.filter((event) =>
    (kind === "todos" || event.kind === kind) &&
    (day === null || (day >= event.start && day <= (event.end ?? event.start))),
  );
}

export function decemberCells() {
  // Diciembre de 2026 empieza el martes; las semanas empiezan el lunes.
  const offset = (new Date(Date.UTC(2026, 11, 1)).getUTCDay() + 6) % 7;
  return Array.from({ length: Math.ceil((offset + 31) / 7) * 7 }, (_, index) => {
    const day = index - offset + 1;
    return day >= 1 && day <= 31 ? day : null;
  });
}

export function eventDateLabel(event: DecemberEvent) {
  return event.end && event.end !== event.start ? `${event.start}–${event.end}` : String(event.start).padStart(2, "0");
}

export function triggerBuffer(buffer: string, key: string) {
  if (!/^[a-z]$/i.test(key)) return "";
  return (buffer + key.toLowerCase()).slice(-7);
}
