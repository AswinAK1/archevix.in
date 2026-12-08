export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-surface">
      <div className="relative h-12 w-12" aria-hidden="true">
        <div className="absolute inset-0 rounded-lg border border-outline-subtle" />
        <div className="absolute inset-0 animate-spin rounded-lg border-2 border-transparent border-t-primary" />
        <span className="absolute inset-0 flex items-center justify-center font-headline text-lg font-semibold text-primary">
          A
        </span>
      </div>
      <p className="font-label text-label-sm uppercase tracking-[2.4px] text-on-surface-muted">
        Loading
      </p>
    </div>
  );
}
