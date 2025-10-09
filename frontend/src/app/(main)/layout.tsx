"use client";

import type { ReactNode } from "react";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { usePathname } from "next/navigation";

export default function MainLayout({ children }: { children: ReactNode }) {
  // Check if we're on the chat page
  const pathname = usePathname();
  const isChatPage = pathname === "/chat";
  
  return (
    <div className="h-screen bg-[#0F111A] flex flex-col overflow-hidden">
      {/* Only show header if we're not on the chat page */}
      {!isChatPage && <DashboardHeader />}
      <main className={`flex-1 bg-[#0F111A] ${isChatPage ? 'overflow-hidden' : 'overflow-auto'}`}>
        {children}
      </main>
    </div>
  );
}
