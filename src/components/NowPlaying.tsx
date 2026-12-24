import type { ActiveSession } from "@/lib/sessions";
import { moodInfo } from "@/lib/moods";
import { formatTime } from "@/lib/time";
import { GameAvatar } from "./GameAvatar";
import { LiveTimer } from "./LiveTimer";
import { DeleteSessionButton, EndSessionButton } from "./SessionActions";
import { eyebrow } from "./ui";

export function NowPlaying({ session, timeZone }: { session: ActiveSession; timeZone: string }) {
  const mood = moodInfo(session.mood);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/15 via-ink-900/80 to-cyan-500/10 p-6 shadow-2xl shadow-violet-900/30">
      <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative">
        <div className="mb-5 flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className={`${eyebrow} !text-emerald-300`}>Now playing</span>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <GameAvatar title={session.game.title} size="lg" />
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-semibold tracking-tight">{session.game.title}</h2>
              <p className="mt-1 text-sm text-zinc-400">
                Started at {formatTime(session.startedAt, timeZone)}
                {mood && (
                  <span className="ml-2 text-zinc-300">
                    · {mood.emoji} {mood.label}
                  </span>
                )}
              </p>
            </div>
          </div>

          <LiveTimer
            startedAt={session.startedAt.toISOString()}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          />
        </div>

        {session.notes && (
          <p className="mt-5 whitespace-pre-line break-words rounded-xl border border-white/5 bg-black/20 px-4 py-3 text-sm text-zinc-300">
            {session.notes}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
          <DeleteSessionButton id={session.id} variant="text" />
          <EndSessionButton id={session.id} />
        </div>
      </div>
    </section>
  );
}
