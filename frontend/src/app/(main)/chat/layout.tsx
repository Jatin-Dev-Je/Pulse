import type { ReactNode } from "react";

// This layout should completely override the parent layout for the chat route
export default function ChatPageLayout({ children }: { children: ReactNode }) {
  return (
    // No DashboardHeader included here - full height and width for chat interface
    <div className="h-screen w-full overflow-hidden bg-[#121130] text-white">
      {children}
    </div>
  );
}