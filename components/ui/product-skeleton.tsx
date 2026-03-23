export function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-gold-700/40 bg-zinc-950 p-3">
      <div className="h-44 rounded-xl bg-zinc-900" />
      <div className="mt-3 h-4 w-2/3 rounded bg-zinc-900" />
      <div className="mt-2 h-3 w-1/3 rounded bg-zinc-900" />
      <div className="mt-3 h-9 rounded-lg bg-zinc-900" />
    </div>
  );
}
