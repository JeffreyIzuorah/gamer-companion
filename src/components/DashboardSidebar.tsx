import type { Stats } from "@/lib/sessions";
import { formatDuration } from "@/lib/time";
import { GameAvatar } from "./GameAvatar";
import { eyebrow, panel } from "./ui";

export function WeeklyActivity({ week, weekMinutes }: Pick<Stats, "week" | "weekMinutes">) {
  const max = Math.max(...week.map((d) => d.minutes), 1);

  return (
    <section className={`${panel} p-6`}>
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <p className={eyebrow}>Last 7 days</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">Activity</h2>
        </div>
        <span className="font-mono text-sm tabular-nums text-zinc-400">
          {formatDuration(weekMinutes)}
        </span>
      </div>

      <ol className="flex h-40 items-end gap-2" aria-label="Minutes played per day">
        {week.map((day, i) => {
          const isToday = i === week.length - 1;
          const height = day.minutes > 0 ? Math.max(6, (day.minutes / max) * 100) : 0;
          return (
            <li key={day.key} className="flex h-full flex-1 flex-col items-center gap-2">
              <div
                className="relative flex w-full flex-1 items-end"
                title={`${day.label}: ${formatDuration(day.minutes)}`}
              >
                <div className="absolute inset-x-0 bottom-0 h-full rounded-lg bg-white/[0.03]" />
                <div
                  className={`relative w-full rounded-lg bg-gradient-to-t transition-all ${
                    isToday
                      ? "from-violet-600 to-cyan-400 shadow-lg shadow-violet-500/30"
                      : "from-violet-700/80 to-violet-400/80"
                  }`}
                  style={{ height: `${height}%` }}
                />
                <span className="sr-only">
                  {day.label}: {formatDuration(day.minutes)}
                </span>
              </div>
              <span className={`text-xs ${isToday ? "font-semibold text-zinc-200" : "text-zinc-500"}`}>
                {day.label}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function TopGames({ games }: { games: Stats["topGames"] }) {
  const max = Math.max(...games.map((g) => g.minutes), 1);

  return (
    <section className={`${panel} p-6`}>
      <div className="mb-5">
        <p className={eyebrow}>All time</p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight">Top games</h2>
      </div>

      {games.length === 0 ? (
        <p className="text-sm text-zinc-500">Your most-played games will appear here.</p>
      ) : (
        <ol className="space-y-4">
          {games.map((game, i) => (
            <li key={game.title} className="flex items-center gap-3">
              <span className="w-4 text-center font-mono text-xs text-zinc-500">{i + 1}</span>
              <GameAvatar title={game.title} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-medium text-zinc-100">{game.title}</span>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-zinc-400">
                    {formatDuration(game.minutes)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                    style={{ width: `${Math.max(4, (game.minutes / max) * 100)}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  {game.sessions} {game.sessions === 1 ? "session" : "sessions"}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
