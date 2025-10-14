"use client";

import * as React from "react";
import { useEffect, useState } from "react";

interface SimpleAuthLayoutProps {
  children: React.ReactNode;
}

export function SimpleAuthLayout({ children }: SimpleAuthLayoutProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#4A3B77] to-[#2D1B55] p-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className={`absolute top-1/4 right-1/4 w-4 h-4 bg-blue-400/30 rounded-full ${mounted ? 'animate-bounce delay-500' : ''}`}></div>
        <div className={`absolute bottom-1/4 left-1/4 w-3 h-3 bg-purple-400/30 rounded-full ${mounted ? 'animate-bounce delay-700' : ''}`}></div>
        <div className={`absolute top-1/3 left-1/3 w-2 h-2 bg-yellow-400/40 rounded-full ${mounted ? 'animate-ping delay-300' : ''}`}></div>
      </div>

      <div className="relative z-10 w-full max-w-sm mx-auto">
        <div className={mounted ? 'opacity-100 transform translate-y-0 transition-all duration-500' : 'opacity-0 transform translate-y-4'}>
          {children}
        </div>
      </div>
    </div>
  );
}