"use client";

import { btnPrimary, panel } from "@/components/ui";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className={`${panel} max-w-md p-8 text-center`}>
        <p className="font-mono text-sm text-rose-300">ERROR</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-zinc-400">The page couldn&apos;t load. This is usually temporary.</p>
        <button onClick={reset} className={`${btnPrimary} mt-6`}>
          Try again
        </button>
      </div>
    </div>
  );
}
