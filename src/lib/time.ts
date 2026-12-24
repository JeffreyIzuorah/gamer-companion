export const DEFAULT_TIME_ZONE = "UTC";

export function isValidTimeZone(timeZone: string): boolean {
  if (!timeZone) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

/** The calendar day a moment falls on in the given time zone, as YYYY-MM-DD. */
export function dayKey(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function previousDayKey(key: string): string {
  const date = new Date(`${key}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

/**
 * Consecutive days with at least one session, counting back from today.
 * A streak still counts if the last session was yesterday (today isn't over yet).
 */
export function currentStreak(
  sessionStarts: Date[],
  timeZone: string,
  now: Date = new Date()
): number {
  const days = new Set(sessionStarts.map((d) => dayKey(d, timeZone)));
  let day = dayKey(now, timeZone);
  if (!days.has(day)) day = previousDayKey(day);

  let streak = 0;
  while (days.has(day)) {
    streak++;
    day = previousDayKey(day);
  }
  return streak;
}

export function minutesBetween(start: Date, end: Date): number {
  return Math.max(0, Math.floor((end.getTime() - start.getTime()) / 60000));
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

export function formatDateTime(date: Date, timeZone: string): string {
  return date.toLocaleString("en-US", {
    timeZone,
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatTime(date: Date, timeZone: string): string {
  return date.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
}

/** "Today", "Yesterday", or e.g. "Mon, Dec 21" for a YYYY-MM-DD day key. */
export function dayLabel(key: string, timeZone: string, now: Date = new Date()): string {
  const today = dayKey(now, timeZone);
  if (key === today) return "Today";
  if (key === previousDayKey(today)) return "Yesterday";
  return new Date(`${key}T12:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** Short weekday ("Mon") for a YYYY-MM-DD day key. */
export function weekdayLabel(key: string): string {
  return new Date(`${key}T12:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: "short",
  });
}

export function greeting(timeZone: string, now: Date = new Date()): string {
  const hour =
    Number(
      new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).format(now)
    ) % 24;
  if (hour < 5) return "Late night session";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
