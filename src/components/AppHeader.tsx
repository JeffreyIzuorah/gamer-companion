import Image from "next/image";
import Link from "next/link";
import { signOut } from "@/lib/auth";
import { LogOutIcon, Logo } from "./icons";
import { btnIcon } from "./ui";

export function AppHeader({ name, image }: { name?: string | null; image?: string | null }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/dashboard" className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
          <Logo />
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] p-1 sm:pr-3">
            {image ? (
              <Image
                src={image}
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 rounded-full"
              />
            ) : (
              <span className="grid h-7 w-7 place-items-center rounded-full bg-violet-500/30 text-xs font-semibold">
                {(name ?? "?").slice(0, 1).toUpperCase()}
              </span>
            )}
            <span className="hidden max-w-[10rem] truncate text-sm text-zinc-300 sm:inline">{name ?? "Player"}</span>
          </div>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button type="submit" className={btnIcon} aria-label="Sign out" title="Sign out">
              <LogOutIcon className="h-[18px] w-[18px]" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
