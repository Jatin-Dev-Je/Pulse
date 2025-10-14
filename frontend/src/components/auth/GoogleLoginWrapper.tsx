'use client';

import React, { useEffect, useState } from 'react';
import GoogleLogin from "@/components/auth/GoogleLogin";
import authService from '@/lib/api/auth';

export function GoogleLoginWrapper() {
  const [isGoogleEnabled, setIsGoogleEnabled] = useState<boolean | null>(null);
  const searchParams = new URLSearchParams(window.location.search);
  const redirectTo = searchParams.get('from') || '/dashboard';
  
  useEffect(() => {
    async function checkGoogleAuth() {
      try {
        const enabled = await authService.isGoogleAuthEnabled();
        setIsGoogleEnabled(enabled);
      } catch (error) {
        console.error('Error checking Google auth status:', error);
        setIsGoogleEnabled(false);
      }
    }
    
    checkGoogleAuth();
  }, []);
  
  if (isGoogleEnabled === null) {
    // Loading state
    return <div className="h-10 flex items-center justify-center">
      <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
    </div>;
  }
  
  if (!isGoogleEnabled) {
    return null; // Don't show anything if Google auth is disabled
  }
  
  return <GoogleLogin className="mb-4" redirectTo={redirectTo} />;
}