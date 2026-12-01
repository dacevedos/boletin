export interface CalendarDate {
  year: number;
  month: number;
  day: number;
  iso: string;
}

/** Una vista previa pertenece al mes y año de la edición y debe ser una fecha real. */
export function getDatePreview(value: string | null, year: number, month: number) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(`${value}T12:00:00Z`);
  if (
    y !== year || m !== month ||
    date.getUTCFullYear() !== y || date.getUTCMonth() + 1 !== m || date.getUTCDate() !== d
  ) return null;
  return value;
}

export function getCalendarDate(now: Date, timeZone: string, preview: string | null = null): CalendarDate {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const iso = preview ?? `${parts.year}-${parts.month}-${parts.day}`;
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day, iso };
}

export function isEditionBirthday(day: number, current: CalendarDate, edition: { year: number; month: number }) {
  return current.year === edition.year && current.month === edition.month && current.day === day;
}

export function getCountdown(deadline: string, now: number) {
  const remaining = Math.max(0, Math.ceil((Date.parse(deadline) - now) / 1000));
  return {
    remaining,
    days: Math.floor(remaining / 86400),
    hours: Math.floor(remaining / 3600) % 24,
    minutes: Math.floor(remaining / 60) % 60,
    seconds: remaining % 60,
  };
}
