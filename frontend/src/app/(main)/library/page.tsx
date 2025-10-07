export default function LibraryPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Library</h1>
        <p className="text-muted-foreground">Browse your saved documents and study materials.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-lg border border-dashed border-border p-6">PDF card placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Note card placeholder</div>
        <div className="rounded-lg border border-dashed border-border p-6">Bookmark card placeholder</div>
      </div>
    </section>
  );
}
