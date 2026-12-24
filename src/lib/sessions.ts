// Read-only queries for server components. Mutations live in src/app/actions/sessions.ts.
import { prisma } from "@/lib/prisma";
import { DEFAULT_TIME_ZONE, currentStreak, minutesBetween } from "@/lib/time";

export async function getUserTimeZone(userId: string): Promise<string> {
  const preference = await prisma.userPreference.findUnique({
    where: { userId },
    select: { timezone: true },
  });
  return preference?.timezone ?? DEFAULT_TIME_ZONE;
}

export async function getRecentSessions(userId: string, take = 20) {
  const sessions = await prisma.gameSession.findMany({
    where: { userId },
    include: { game: { select: { title: true } } },
    orderBy: { startedAt: "desc" },
    take,
  });

  return sessions.map((s) => ({
    ...s,
    durationMinutes: s.endedAt ? minutesBetween(s.startedAt, s.endedAt) : null,
  }));
}

export type RecentSession = Awaited<ReturnType<typeof getRecentSessions>>[number];

export async function getStats(userId: string, timeZone: string) {
  const sessions = await prisma.gameSession.findMany({
    where: { userId },
    select: { startedAt: true, endedAt: true },
  });

  const totalMinutes = sessions.reduce(
    (sum, s) => sum + (s.endedAt ? minutesBetween(s.startedAt, s.endedAt) : 0),
    0
  );

  return {
    totalSessions: sessions.length,
    totalMinutes,
    hasActiveSession: sessions.some((s) => s.endedAt === null),
    currentStreak: currentStreak(
      sessions.map((s) => s.startedAt),
      timeZone
    ),
  };
}
