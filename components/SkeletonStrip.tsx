export function SkeletonStrip() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="glass overflow-hidden rounded-3xl">
          <div className="aspect-[16/10] animate-pulse bg-white/[0.05]" />
          <div className="space-y-4 p-6">
            <div className="h-3 w-24 animate-pulse rounded-full bg-white/[0.06]" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-white/[0.06]" />
            <div className="h-16 animate-pulse rounded-2xl bg-white/[0.04]" />
          </div>
        </div>
      ))}
    </div>
  );
}
