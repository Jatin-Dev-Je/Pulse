export default function ProgressPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Progress Tracking</h1>
        <p className="text-muted-foreground">Visualize your learning streaks and mastery levels.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-lg border border-dashed border-border p-6">Progress chart placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Leaderboard placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Goals placeholder</div>
      </div>
    </section>
  );
}
