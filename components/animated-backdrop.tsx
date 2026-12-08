export function AnimatedBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 animate-grid-pan bg-grid opacity-60" />
      <div className="absolute -left-24 top-[-30%] h-80 w-80 animate-float-slow rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-16 bottom-[-40%] h-96 w-96 animate-float-slower rounded-full bg-archevix-navy/50 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full bg-primary/10 blur-3xl" />
    </div>
  );
}
