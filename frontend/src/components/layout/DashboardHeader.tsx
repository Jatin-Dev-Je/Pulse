"use client";

import * as React from "react";
import { PulseLogo } from "@/components/common/PulseLogo";
import { usePathname } from "next/navigation";

export function DashboardHeader() {
  const pathname = usePathname();
  const isVideosPage = pathname === "/videos";

  return (
    <header className={`flex items-center justify-between px-6 py-2 ${isVideosPage ? 'bg-[#12101F]' : 'bg-[#0F111A]'} border-b ${isVideosPage ? 'border-gray-800/50' : 'border-transparent'}`}>
      {/* Logo */}
      <div className="flex items-center w-[140px]">
        <PulseLogo size="sm" />
        <span className="text-lg font-semibold text-white ml-2">Pulse</span>
      </div>
      
      {/* Navigation - Centered - Hide on videos page */}
      {!isVideosPage && (
        <nav className="flex items-center space-x-10 absolute left-1/2 transform -translate-x-1/2">
          <a href="#" className="text-gray-300 hover:text-white">Home</a>
          <a href="#" className="text-gray-300 hover:text-white">Learn</a>
          <a href="#" className="text-gray-300 hover:text-white">Practice</a>
          <a href="#" className="text-gray-300 hover:text-white">Assess</a>
          <a href="#" className="text-indigo-400 font-medium">Library</a>
          <a href="/videos" className="text-gray-300 hover:text-white">Videos</a>
        </nav>
      )}

      {/* Right side - Icons */}
      <div className="flex items-center gap-4">
        {isVideosPage ? (
          <>
            {/* Notification bell */}
            <button className="p-1.5 text-gray-300 hover:text-white transition-colors">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            
            {/* User Profile Icon - amber for videos page */}
            <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center overflow-hidden border-2 border-amber-400">
              <img 
                src="/profile-avatar.jpg" 
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%225%22%2F%3E%3Cpath%20d%3D%22M20%2021a8%208%200%200%200-16%200%22%2F%3E%3C%2Fsvg%3E";
                }}
              />
            </div>
          </>
        ) : (
          <>
            {/* Help Icon */}
            <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M12 21a9 9 0 110-18 9 9 0 010 18z" />
              </svg>
            </button>
            
            {/* User Profile Icon - teal for regular pages */}
            <a href="/settings" className="h-8 w-8 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white font-medium text-sm border-2 border-teal-400">
              J
            </a>
          </>
        )}
      </div>
    </header>
  );
}