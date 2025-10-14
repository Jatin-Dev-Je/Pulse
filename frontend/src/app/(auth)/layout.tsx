"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  // Use a state to control initial loading
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Short timeout to allow browser to stabilize initial render
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 50);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#2D1B55',
      opacity: isLoading ? 0 : 1,
      transition: 'opacity 300ms ease-in-out'
    }}>
      {children}
    </div>
  );
}
