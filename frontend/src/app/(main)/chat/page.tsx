export default function ChatPage() {
  return (
    <section className="flex h-full flex-col gap-4">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">AI Chat</h1>
        <p className="text-muted-foreground">Discuss topics or ask questions in real time.</p>
      </header>
      <div className="flex flex-1 flex-col gap-4 rounded-lg border border-dashed border-border p-6">
        <div className="flex-1 rounded-md border border-border/60 p-4">Message list placeholder</div>
        <div className="rounded-md border border-border/60 p-4">Composer placeholder</div>
      </div>
    </section>
  );
}
