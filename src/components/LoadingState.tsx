export function LoadingState() {
  return (
    <div className="pt-14" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading weather…</span>

      <div className="animate-pulse">
        <div className="mx-auto h-4 w-28 rounded bg-white/[0.06]" />
        <div className="mx-auto mt-2 h-3 w-40 rounded bg-white/[0.04]" />
        <div className="mx-auto mt-10 h-28 w-56 rounded bg-white/[0.06] sm:h-36 sm:w-72" />
        <div className="mx-auto mt-6 h-4 w-32 rounded bg-white/[0.05]" />
        <div className="mx-auto mt-3 h-3 w-44 rounded bg-white/[0.04]" />

        <div className="mt-14 flex gap-2 overflow-hidden rounded-2xl border border-white/[0.04] bg-white/[0.02] p-1.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 w-[68px] shrink-0 rounded-xl bg-white/[0.04]" />
          ))}
        </div>
      </div>
    </div>
  );
}