export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
        Project setup — Phase 1
      </span>
      <h1 className="text-3xl font-semibold tracking-tight">
        AI Japanese Story Reader
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Learn Japanese by reading AI-generated beginner stories. The full
        interface (level selector, story generator, clickable reader, and AI
        tutor) is built in the next phases.
      </p>
    </main>
  );
}
