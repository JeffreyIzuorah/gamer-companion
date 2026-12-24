import type { RecentSession } from "@/lib/sessions";
import { moodInfo } from "@/lib/moods";
import { dayKey, dayLabel, formatDuration, formatTime } from "@/lib/time";
import { GameAvatar } from "./GameAvatar";
import { ClockIcon } from "./icons";
import { DeleteSessionButton } from "./SessionActions";
import { eyebrow, panel } from "./ui";

function groupByDay(sessions: RecentSession[], timeZone: string) {
  const groups: { key: string; sessions: RecentSession[]; minutes: number }[] = [];
  for (const session of sessions) {
    const key = dayKey(session.startedAt, timeZone);
    let group = groups.at(-1);
    if (!group || group.key !== key) {
      group = { key, sessions: [], minutes: 0 };
      groups.push(group);
    }
    group.sessions.push(session);
    group.minutes += session.durationMinutes;
  }
  return groups;
}

export function SessionsList({
  sessions,
  timeZone,
}: {
  sessions: RecentSession[];
  timeZone: string;
}) {
  return (
    <section className={`${panel} p-6`}>
      <div className="mb-5 flex items-baseline justify-between">
        <div>
          <p className={eyebrow}>History</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">Recent sessions</h2>
        </div>
        {sessions.length > 0 && (
          <span className="text-xs text-zinc-500">Last {sessions.length}</span>
        )}
      </div>

      {sessions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 px-6 py-12 text-center">
          <ClockIcon className="mx-auto mb-3 h-8 w-8 text-zinc-600" />
          <p className="font-medium text-zinc-300">No sessions yet</p>
          <p className="mt-1 text-sm text-zinc-500">
            Finished sessions show up here, grouped by day.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupByDay(sessions, timeZone).map((group) => (
            <div key={group.key}>
              <div className="mb-2 flex items-center justify-between px-1 text-xs font-medium text-zinc-500">
                <span>{dayLabel(group.key, timeZone)}</span>
                <span className="font-mono tabular-nums">{formatDuration(group.minutes)}</span>
              </div>
              <ul className="divide-y divide-white/[0.05] overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
                {group.sessions.map((session) => {
                  const mood = moodInfo(session.mood);
                  return (
                    <li
                      key={session.id}
                      className="group flex items-start gap-3 px-3 py-3.5 transition hover:bg-white/[0.03] sm:gap-4 sm:px-4"
                    >
                      <GameAvatar title={session.game.title} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="truncate font-medium text-zinc-100">{session.game.title}</h3>
                          <span className="shrink-0 rounded-lg bg-white/[0.04] px-2.5 py-0.5 font-mono text-sm tabular-nums text-zinc-200">
                            {formatDuration(session.durationMinutes)}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500">
                          <span className="whitespace-nowrap">
                            {formatTime(session.startedAt, timeZone)} –{" "}
                            {formatTime(session.endedAt, timeZone)}
                          </span>
                          {mood && (
                            <span
                              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-xs text-zinc-300"
                              title={mood.label}
                            >
                              {mood.emoji} {mood.label}
                            </span>
                          )}
                        </div>
                        {session.notes && (
                          <p className="mt-1.5 line-clamp-2 whitespace-pre-line break-words text-sm text-zinc-400">
                            {session.notes}
                          </p>
                        )}
                      </div>
                      <div className="-my-1 shrink-0 transition sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
                        <DeleteSessionButton id={session.id} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
