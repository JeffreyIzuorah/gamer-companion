"use client";

import { useFormStatus } from "react-dom";
import { deleteSessionAction, endSessionAction } from "@/app/actions/sessions";

function SubmitButton({
  label,
  pendingLabel,
  className,
}: {
  label: string;
  pendingLabel: string;
  className: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className} disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

export function EndSessionButton({ id }: { id: string }) {
  return (
    <form action={endSessionAction}>
      <input type="hidden" name="id" value={id} />
      <SubmitButton
        label="End Session"
        pendingLabel="Ending..."
        className="mt-2 block bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm transition-colors"
      />
    </form>
  );
}

export function DeleteSessionButton({ id }: { id: string }) {
  return (
    <form
      action={deleteSessionAction}
      onSubmit={(e) => {
        if (!confirm("Delete this session? This can't be undone.")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <SubmitButton
        label="Delete"
        pendingLabel="Deleting..."
        className="mt-2 block ml-auto text-xs text-gray-500 hover:text-red-600"
      />
    </form>
  );
}
