// Read-only queries for server components. Mutations live in src/app/actions/sessions.ts.
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_TIME_ZONE,
  currentStreak,
  dayKey,
  minutesBetween,
  previousDayKey,
  weekdayLabel,
} from "@/lib/time";

export async function getUserTimeZone(userId: string): Promise<string> {
  const preference = await prisma.userPreference.findUnique({
    where: { userId },
    select: { timezone: true },
  });
  return preference?.timezone ?? DEFAULT_TIME_ZONE;
}

export async function getActiveSession(userId: string) {
  return prisma.gameSession.findFirst({
    where: { userId, endedAt: null },
    include: { game: { select: { title: true } } },
  });
}

export type ActiveSession = NonNullable<Awaited<ReturnType<typeof getActiveSession>>>;

/** Most recent completed sessions. */
export async function getRecentSessions(userId: string, take = 20) {
  const sessions = await prisma.gameSession.findMany({
    where: { userId, endedAt: { not: null } },
    include: { game: { select: { title: true } } },
    orderBy: { startedAt: "desc" },
    take,
  });

  return sessions.map((s) => ({
    ...s,
    endedAt: s.endedAt!,
    durationMinutes: minutesBetween(s.startedAt, s.endedAt!),
  }));
}

export type RecentSession = Awaited<ReturnType<typeof getRecentSessions>>[number];

export async function getStats(userId: string, timeZone: string, now: Date = new Date()) {
  const sessions = await prisma.gameSession.findMany({
    where: { userId },
    select: { startedAt: true, endedAt: true, game: { select: { title: true } } },
  });

  // The last 7 days in the user's time zone, oldest first.
  const days: string[] = [dayKey(now, timeZone)];
  while (days.length < 7) days.unshift(previousDayKey(days[0]));
  const minutesByDay = new Map(days.map((d) => [d, 0]));

  const byGame = new Map<string, { title: string; minutes: number; sessions: number }>();
  let totalMinutes = 0;

  for (const s of sessions) {
    const minutes = s.endedAt ? minutesBetween(s.startedAt, s.endedAt) : 0;
    totalMinutes += minutes;

    const day = dayKey(s.startedAt, timeZone);
    if (minutesByDay.has(day)) minutesByDay.set(day, minutesByDay.get(day)! + minutes);

    const game = byGame.get(s.game.title) ?? { title: s.game.title, minutes: 0, sessions: 0 };
    game.minutes += minutes;
    game.sessions += 1;
    byGame.set(s.game.title, game);
  }

  const week = days.map((key) => ({
    key,
    label: weekdayLabel(key),
    minutes: minutesByDay.get(key)!,
  }));

  return {
    totalSessions: sessions.length,
    totalMinutes,
    currentStreak: currentStreak(
      sessions.map((s) => s.startedAt),
      timeZone,
      now
    ),
    week,
    weekMinutes: week.reduce((sum, d) => sum + d.minutes, 0),
    topGames: [...byGame.values()]
      .sort((a, b) => b.minutes - a.minutes || b.sessions - a.sessions)
      .slice(0, 5),
  };
}

export type Stats = Awaited<ReturnType<typeof getStats>>;
