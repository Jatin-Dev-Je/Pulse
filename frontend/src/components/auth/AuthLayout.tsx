"use client";

import * as React from "react";
import { useEffect, useState } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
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

      <div className="relative z-10 w-full max-w-md mx-auto">
        <div 
          className={`bg-[#1a1b3a]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl ${
            mounted ? 'opacity-100 transform translate-y-0 transition-all duration-500' : 'opacity-0 transform translate-y-4'
          }`}
        >
          {/* Header */}
          <div className="text-center mb-7">
            <h1 className={`text-xl md:text-2xl font-semibold text-white ${mounted ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 delay-200`}>
              {title}
            </h1>
            {subtitle && (
              <p className={`text-gray-400 text-sm mt-1 ${mounted ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 delay-300`}>
                {subtitle}
              </p>
            )}
          </div>

          {/* Form Content */}
          <div className="animate-fade-in-up delay-400">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}