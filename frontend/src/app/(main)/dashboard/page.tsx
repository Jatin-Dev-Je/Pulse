export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">High-level overview of your learning activity.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-dashed border-border p-6">Stats widget placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Activity widget placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Milestones widget placeholder</div>
      </div>
    </section>
  );
}
