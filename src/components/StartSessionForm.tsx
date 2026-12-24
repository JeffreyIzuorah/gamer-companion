"use client";

import { useActionState } from "react";
import {
  startSessionAction,
  type StartSessionState,
} from "@/app/actions/sessions";
import { MAX_NOTES_LENGTH, MAX_TITLE_LENGTH } from "@/lib/limits";
import { MOODS } from "@/lib/moods";
import { GamepadIcon, PlayIcon } from "./icons";
import { btnPrimary, eyebrow, input, panel } from "./ui";

export function StartSessionForm() {
  const [state, formAction, isPending] = useActionState(
    (prev: StartSessionState, formData: FormData) => {
      formData.set("timeZone", Intl.DateTimeFormat().resolvedOptions().timeZone);
      return startSessionAction(prev, formData);
    },
    {}
  );

  return (
    <section className={`${panel} p-6`}>
      <div className="mb-5">
        <p className={eyebrow}>New session</p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight">Start a session</h2>
      </div>

      <form action={formAction} className="space-y-5">
        <div>
          <label htmlFor="gameTitle" className="mb-1.5 block text-sm font-medium text-zinc-300">
            What are you playing?
          </label>
          <div className="relative">
            <GamepadIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              id="gameTitle"
              name="gameTitle"
              className={`${input} py-3 pl-11 text-base`}
              placeholder="e.g. Elden Ring, Valorant, Stardew Valley"
              maxLength={MAX_TITLE_LENGTH}
              autoComplete="off"
              required
              disabled={isPending}
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-zinc-300">
            How are you feeling? <span className="font-normal text-zinc-500">(optional)</span>
          </legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {MOODS.map((mood) => (
              <label key={mood.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="mood"
                  value={mood.value}
                  className="peer sr-only"
                  disabled={isPending}
                />
                <span className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2.5 text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200 peer-checked:border-violet-400/70 peer-checked:bg-violet-500/15 peer-checked:text-violet-100 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-400">
                  <span className="text-xl leading-none" aria-hidden>
                    {mood.emoji}
                  </span>
                  {mood.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-zinc-300">
            Notes <span className="font-normal text-zinc-500">(optional)</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            className={`${input} resize-none`}
            placeholder="Goals for this session, the boss you're stuck on..."
            maxLength={MAX_NOTES_LENGTH}
            rows={2}
            disabled={isPending}
          />
        </div>

        {state.error && (
          <p
            role="alert"
            className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            {state.error}
          </p>
        )}

        <button type="submit" disabled={isPending} className={`${btnPrimary} w-full py-3 text-base`}>
          <PlayIcon className="h-4 w-4" />
          {isPending ? "Starting..." : "Start session"}
        </button>
      </form>
    </section>
  );
}
