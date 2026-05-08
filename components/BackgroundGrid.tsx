export function BackgroundGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-grid bg-[size:56px_56px] opacity-[0.08]" />
      <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-blue-500/10 to-transparent" />
    </div>
  );
}
