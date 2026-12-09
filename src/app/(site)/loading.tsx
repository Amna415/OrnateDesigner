export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-bone">
      <div className="flex flex-col items-center gap-5">
        <span className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border border-ink/10 border-t-teal" />
          <span className="h-2 w-2 rounded-full bg-teal" />
        </span>
        <p className="text-[0.6rem] tracking-[0.32em] text-ink/40 uppercase">Ornate Designs</p>
      </div>
    </div>
  );
}
