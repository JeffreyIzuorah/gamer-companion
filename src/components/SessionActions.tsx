"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { deleteSessionAction, endSessionAction } from "@/app/actions/sessions";
import { StopIcon, TrashIcon } from "./icons";
import { btnDanger, btnIcon } from "./ui";

function SubmitButton({
  children,
  pendingLabel,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  pendingLabel: ReactNode;
  className: string;
  ariaLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={className}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export function EndSessionButton({ id }: { id: string }) {
  return (
    <form action={endSessionAction}>
      <input type="hidden" name="id" value={id} />
      <SubmitButton pendingLabel="Ending..." className={`${btnDanger} w-full sm:w-auto`}>
        <StopIcon className="h-4 w-4" />
        End session
      </SubmitButton>
    </form>
  );
}

export function DeleteSessionButton({
  id,
  variant = "icon",
}: {
  id: string;
  variant?: "icon" | "text";
}) {
  return (
    <form
      action={deleteSessionAction}
      onSubmit={(e) => {
        if (!confirm("Delete this session? This can't be undone.")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      {variant === "icon" ? (
        <SubmitButton
          ariaLabel="Delete session"
          pendingLabel={<TrashIcon className="h-4 w-4 animate-pulse" />}
          className={`${btnIcon} hover:!text-rose-300`}
        >
          <TrashIcon className="h-4 w-4" />
        </SubmitButton>
      ) : (
        <SubmitButton
          pendingLabel="Discarding..."
          className="rounded-lg px-2 py-1 text-sm text-zinc-500 transition hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          Discard
        </SubmitButton>
      )}
    </form>
  );
}
