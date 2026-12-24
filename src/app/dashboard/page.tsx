import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AppHeader } from "@/components/AppHeader";
import { TopGames, WeeklyActivity } from "@/components/DashboardSidebar";
import { CalendarIcon, ClockIcon, FlameIcon, GamepadIcon } from "@/components/icons";
import { NowPlaying } from "@/components/NowPlaying";
import { SessionsList } from "@/components/SessionsList";
import { StartSessionForm } from "@/components/StartSessionForm";
import { panel } from "@/components/ui";
import {
  getActiveSession,
  getRecentSessions,
  getStats,
  getUserTimeZone,
} from "@/lib/sessions";
import { formatDuration, greeting } from "@/lib/time";

function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  accent: string;
}) {
  return (
    <div className={`${panel} p-5`}>
      <div className="flex items-center gap-3">
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${accent}`}>{icon}</span>
        <span className="text-sm text-zinc-400">{label}</span>
      </div>
      <p className="mt-4 font-mono text-3xl font-semibold tracking-tight tabular-nums text-white">
        {value}
      </p>
    </div>
  );
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/auth/signin");

  const userId = session.user.id;
  const timeZone = await getUserTimeZone(userId);
  const [stats, sessions, active] = await Promise.all([
    getStats(userId, timeZone),
    getRecentSessions(userId),
    getActiveSession(userId),
  ]);

  const firstName = session.user.name?.split(" ")[0] ?? "player";

  return (
    <div className="min-h-screen">
      <AppHeader name={session.user.name} image={session.user.image} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {greeting(timeZone)}, <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">{firstName}</span>
          </h1>
          <p className="mt-2 text-zinc-400">
            {active
              ? "You're mid-session. Have fun, and remember to end it when you're done."
              : stats.currentStreak > 0
                ? `You're on a ${stats.currentStreak}-day streak. Keep it going.`
                : "Log a session to start building your streak."}
          </p>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            label="Sessions"
            value={stats.totalSessions}
            icon={<GamepadIcon className="h-5 w-5 text-violet-300" />}
            accent="bg-violet-500/15"
          />
          <StatCard
            label="Time played"
            value={formatDuration(stats.totalMinutes)}
            icon={<ClockIcon className="h-5 w-5 text-cyan-300" />}
            accent="bg-cyan-500/15"
          />
          <StatCard
            label="Current streak"
            value={
              <>
                {stats.currentStreak}
                <span className="ml-1.5 font-sans text-base font-normal text-zinc-500">
                  {stats.currentStreak === 1 ? "day" : "days"}
                </span>
              </>
            }
            icon={<FlameIcon className="h-5 w-5 text-orange-300" />}
            accent="bg-orange-500/15"
          />
          <StatCard
            label="This week"
            value={formatDuration(stats.weekMinutes)}
            icon={<CalendarIcon className="h-5 w-5 text-emerald-300" />}
            accent="bg-emerald-500/15"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-3">
            {active ? <NowPlaying session={active} timeZone={timeZone} /> : <StartSessionForm />}
            <SessionsList sessions={sessions} timeZone={timeZone} />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <WeeklyActivity week={stats.week} weekMinutes={stats.weekMinutes} />
            <TopGames games={stats.topGames} />
          </div>
        </div>
      </main>
    </div>
  );
}
