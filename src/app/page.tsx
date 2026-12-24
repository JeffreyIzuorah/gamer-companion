import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  ArrowRightIcon,
  ChartIcon,
  FlameIcon,
  Logo,
  PenIcon,
  PlayIcon,
} from "@/components/icons";
import { btnPrimary, btnSecondary, eyebrow, panel } from "@/components/ui";

const FEATURES: { icon: ReactNode; title: string; body: string; accent: string }[] = [
  {
    icon: <PlayIcon className="h-5 w-5 text-violet-300" />,
    title: "One-tap sessions",
    body: "Start a timer when you pick up the controller and stop it when you're done.",
    accent: "bg-violet-500/15",
  },
  {
    icon: <ChartIcon className="h-5 w-5 text-cyan-300" />,
    title: "See where time goes",
    body: "Daily activity, total playtime and your most-played games at a glance.",
    accent: "bg-cyan-500/15",
  },
  {
    icon: <FlameIcon className="h-5 w-5 text-orange-300" />,
    title: "Keep the streak alive",
    body: "Build a daily streak, counted in your own time zone.",
    accent: "bg-orange-500/15",
  },
  {
    icon: <PenIcon className="h-5 w-5 text-emerald-300" />,
    title: "Mood and notes",
    body: "Remember how a session felt and what you were working towards.",
    accent: "bg-emerald-500/15",
  },
];

/** Decorative mock of the dashboard for the hero. */
function DashboardPreview() {
  const bars = [35, 60, 20, 80, 45, 95, 70];
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-600/30 to-cyan-500/20 blur-2xl" />
      <div className={`${panel} relative space-y-4 p-5`}>
        <div className="rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 p-4">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Now playing
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 font-bold">
                HK
              </span>
              <div>
                <p className="font-semibold">Hollow Knight</p>
                <p className="text-xs text-zinc-400">🎯 Focused</p>
              </div>
            </div>
            <span className="font-mono text-2xl font-semibold tabular-nums">01:24:07</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["Streak", "12d"],
            ["This week", "9h 40m"],
            ["Sessions", "148"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
              <p className="text-[11px] text-zinc-500">{label}</p>
              <p className="mt-1 font-mono text-lg font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
          <div className="flex h-24 items-end gap-2">
            {bars.map((h, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <div
                  className={`w-full rounded-md bg-gradient-to-t ${
                    i === 5 ? "from-violet-600 to-cyan-400" : "from-violet-700/70 to-violet-400/70"
                  }`}
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-zinc-500">{days[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const session = await auth();
  if (session) redirect("/dashboard");

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <Link href="/auth/signin" className={`${btnSecondary} px-4 py-2`}>
          Sign in
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="grid items-center gap-16 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
              Your personal play log
            </span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Know where your <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                game time
              </span>{" "}
              goes.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400">
              Gaming Companion tracks your sessions, shows how much you play each day, and keeps
              your streak going. No spreadsheets, just press start.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link href="/auth/signin" className={`${btnPrimary} px-6 py-3 text-base`}>
                Start tracking
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a href="#features" className={`${btnSecondary} px-6 py-3 text-base`}>
                See features
              </a>
            </div>
          </div>

          <DashboardPreview />
        </section>

        <section id="features" className="scroll-mt-8 pb-24">
          <p className={`${eyebrow} text-center`}>Features</p>
          <h2 className="mt-2 text-center text-3xl font-semibold tracking-tight">
            Everything you need, nothing you don&apos;t
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className={`${panel} p-6 transition hover:border-white/15`}>
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${f.accent}`}>
                  {f.icon}
                </span>
                <h3 className="mt-5 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-zinc-500 sm:flex-row sm:px-6">
          <span>Gaming Companion</span>
          <span>Built with Next.js, Prisma and Auth.js</span>
        </div>
      </footer>
    </div>
  );
}
