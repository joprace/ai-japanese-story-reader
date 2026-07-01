export function Header() {
  return (
    <header className="flex flex-col items-center gap-3 pt-14 pb-8 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-accent text-xl font-semibold text-white shadow-sm">
        あ
      </div>
      <div className="space-y-1.5">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          AI Japanese Story Reader
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Learn Japanese by reading AI-generated beginner stories.
        </p>
      </div>
    </header>
  );
}
