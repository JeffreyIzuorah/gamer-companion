"use client";

import { useActionState } from "react";
import {
  startSessionAction,
  type StartSessionState,
} from "@/app/actions/sessions";
import { MAX_NOTES_LENGTH, MAX_TITLE_LENGTH } from "@/lib/limits";

const inputClass =
  "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100";

export function StartSessionForm({ hasActiveSession }: { hasActiveSession: boolean }) {
  const [state, formAction, isPending] = useActionState(
    (prev: StartSessionState, formData: FormData) => {
      formData.set("timeZone", Intl.DateTimeFormat().resolvedOptions().timeZone);
      return startSessionAction(prev, formData);
    },
    {}
  );

  const disabled = hasActiveSession || isPending;

  return (
    <form action={formAction} className="space-y-4">
      {hasActiveSession && (
        <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800">
          You have a session in progress. End it below to start a new one.
        </p>
      )}

      <div>
        <label htmlFor="gameTitle" className="block text-sm font-medium mb-1">
          Game Title *
        </label>
        <input
          type="text"
          id="gameTitle"
          name="gameTitle"
          className={inputClass}
          placeholder="e.g. Valorant, League of Legends"
          maxLength={MAX_TITLE_LENGTH}
          required
          disabled={disabled}
        />
      </div>

      <div>
        <label htmlFor="mood" className="block text-sm font-medium mb-1">
          Mood (optional)
        </label>
        <select id="mood" name="mood" className={inputClass} disabled={disabled}>
          <option value="">Select mood...</option>
          <option value="HAPPY">Happy</option>
          <option value="EXCITED">Excited</option>
          <option value="FOCUSED">Focused</option>
          <option value="NEUTRAL">Neutral</option>
          <option value="FRUSTRATED">Frustrated</option>
          <option value="TIRED">Tired</option>
        </select>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium mb-1">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          className={inputClass}
          placeholder="Any thoughts about this session?"
          maxLength={MAX_NOTES_LENGTH}
          rows={3}
          disabled={disabled}
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={disabled}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        {isPending ? "Starting..." : "Start Gaming Session"}
      </button>
    </form>
  );
}
