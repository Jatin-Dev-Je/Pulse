export default function ReaderPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Reader</h1>
        <p className="text-muted-foreground">Open a document to start highlighting and annotating.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-lg border border-dashed border-border p-6">PDF viewer placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Notes panel placeholder</div>
      </div>
    </section>
  );
}
