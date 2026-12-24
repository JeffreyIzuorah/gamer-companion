// Shared class names so buttons, inputs and panels look the same everywhere.

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950";

const buttonBase = `inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`;

export const btnPrimary = `${buttonBase} bg-violet-500 px-5 py-2.5 text-white shadow-lg shadow-violet-500/25 hover:bg-violet-400`;

export const btnSecondary = `${buttonBase} border border-white/10 bg-white/5 px-5 py-2.5 text-zinc-100 hover:bg-white/10`;

export const btnDanger = `${buttonBase} border border-rose-500/30 bg-rose-500/15 px-5 py-2.5 text-rose-200 hover:bg-rose-500/25`;

export const btnIcon = `${buttonBase} h-9 w-9 text-zinc-400 hover:bg-white/5 hover:text-zinc-100`;

export const input =
  "w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30 disabled:opacity-50";

export const panel =
  "rounded-2xl border border-white/[0.07] bg-ink-900/70 shadow-xl shadow-black/20 backdrop-blur-sm";

export const eyebrow = "text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500";
