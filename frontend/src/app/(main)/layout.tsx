import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1">
        <aside className="hidden w-64 border-r border-border bg-muted/40 p-6 lg:block">
          Sidebar placeholder
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
