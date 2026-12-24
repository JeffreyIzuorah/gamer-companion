import { panel } from "@/components/ui";

function Block({ className }: { className: string }) {
  return <div className={`${panel} animate-pulse ${className}`} />;
}

export default function DashboardLoading() {
  return (
    <div className="min-h-screen">
      <div className="h-16 border-b border-white/[0.06]" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10" aria-busy>
        <div className="mb-8 space-y-3">
          <div className="h-9 w-72 animate-pulse rounded-lg bg-white/5" />
          <div className="h-5 w-96 max-w-full animate-pulse rounded-lg bg-white/5" />
        </div>
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Block key={i} className="h-[118px]" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-3">
            <Block className="h-96" />
            <Block className="h-80" />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <Block className="h-64" />
            <Block className="h-72" />
          </div>
        </div>
      </main>
    </div>
  );
}
