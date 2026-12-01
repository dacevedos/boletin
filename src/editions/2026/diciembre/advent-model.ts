export interface AdventActivity {
  day: number;
  title: string;
  description: string;
  prize?: boolean;
  pending?: boolean;
}

/** Las sorpresas se abren por fecha de Colombia, desde medianoche. */
export function canOpenAdventDay(day: number, currentDate: string) {
  if (!Number.isInteger(day) || day < 1 || day > 24 || !/^\d{4}-\d{2}-\d{2}$/.test(currentDate)) return false;
  const parsed = new Date(`${currentDate}T12:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== currentDate) return false;
  return `2026-12-${String(day).padStart(2, "0")}` <= currentDate;
}

export function revealedAdventActivities(activities: readonly AdventActivity[], currentDate: string) {
  return activities.filter((activity) => canOpenAdventDay(activity.day, currentDate));
}
