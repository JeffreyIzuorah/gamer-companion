"use client";

import { useEffect, useState } from "react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Elapsed time since `startedAt`, ticking every second. */
export function LiveTimer({ startedAt, className }: { startedAt: string; className?: string }) {
  const start = new Date(startedAt).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, Math.floor((now - start) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;

  return (
    <span suppressHydrationWarning className={`font-mono tabular-nums ${className ?? ""}`}>
      {pad(h)}:{pad(m)}:{pad(s)}
    </span>
  );
}
