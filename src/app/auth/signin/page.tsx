import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/lib/auth";
import { ArrowLeftIcon, GitHubIcon, Logo } from "@/components/icons";
import { panel } from "@/components/ui";

export default async function SignInPage() {
  const session = await auth();
  if (session) redirect("/dashboard");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className={`${panel} w-full max-w-sm p-8 text-center`}>
        <div className="flex justify-center">
          <Logo withName={false} />
        </div>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Welcome, player</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Sign in to start logging your sessions.
        </p>

        <form
          action={async () => {
            "use server";
            await signIn("github", { redirectTo: "/dashboard" });
          }}
          className="mt-8"
        >
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-lg shadow-black/30 transition hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
          >
            <GitHubIcon />
            Continue with GitHub
          </button>
        </form>
      </div>

      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition hover:text-zinc-300"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
