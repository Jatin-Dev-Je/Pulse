"use client";

import type { ReactNode } from "react";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { usePathname } from "next/navigation";

export default function MainLayout({ children }: { children: ReactNode }) {
  // Check current page
  const pathname = usePathname();
  const isChatPage = pathname === "/chat";
  const isVideoPage = pathname === "/videos";
  
  return (
    <div className={`h-screen flex flex-col ${isVideoPage ? 'bg-[#12101F] overflow-x-hidden' : 'bg-[#0F111A] overflow-hidden'}`}>
      {/* Only show header if we're not on the chat page */}
      {!isChatPage && <DashboardHeader />}
      <main className={`flex-1 ${isVideoPage ? 'bg-[#12101F]' : 'bg-[#0F111A]'} ${isChatPage ? 'overflow-hidden' : 'overflow-auto'}`}>
        {children}
      </main>
    </div>
  );
}
