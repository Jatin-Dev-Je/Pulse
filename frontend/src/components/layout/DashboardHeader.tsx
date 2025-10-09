"use client";

import * as React from "react";
import { PulseLogo } from "@/components/common/PulseLogo";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between px-6 py-2 bg-[#0F111A] border-b border-transparent">
      {/* Logo */}
      <div className="flex items-center w-[140px]">
        <PulseLogo size="sm" />
        <span className="text-lg font-semibold text-white ml-2">Pulse</span>
      </div>
      
      {/* Navigation - Centered */}
      <nav className="flex items-center space-x-10 absolute left-1/2 transform -translate-x-1/2">
        <a href="#" className="text-gray-300 hover:text-white">Home</a>
        <a href="#" className="text-gray-300 hover:text-white">Learn</a>
        <a href="#" className="text-gray-300 hover:text-white">Practice</a>
        <a href="#" className="text-gray-300 hover:text-white">Assess</a>
        <a href="#" className="text-indigo-400 font-medium">Library</a>
        <a href="/videos" className="text-gray-300 hover:text-white">Videos</a>
      </nav>

      {/* Right side - Icons */}
      <div className="flex items-center gap-4">
        {/* Help Icon */}
        <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M12 21a9 9 0 110-18 9 9 0 010 18z" />
          </svg>
        </button>
        
        {/* User Profile Icon */}
        <button className="h-8 w-8 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white font-medium text-sm border-2 border-teal-400">
          J
        </button>
      </div>
    </header>
  );
}