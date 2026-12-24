import Link from "next/link";
import { btnPrimary, panel } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className={`${panel} max-w-md p-8 text-center`}>
        <p className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text font-mono text-6xl font-bold text-transparent">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Level not found</h1>
        <p className="mt-2 text-zinc-400">This page doesn&apos;t exist.</p>
        <Link href="/" className={`${btnPrimary} mt-6`}>
          Back to home
        </Link>
      </div>
    </div>
  );
}
