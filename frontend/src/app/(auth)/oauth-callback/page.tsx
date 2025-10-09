'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function OAuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  
  useEffect(() => {
    const processOAuthCallback = async () => {
      try {
        // Get token from URL
        const token = searchParams.get('token');
        const error = searchParams.get('error');
        
        if (error) {
          console.error('OAuth authentication failed:', error);
          router.replace('/login?error=oauth_failed');
          return;
        }
        
        if (!token) {
          console.error('No token received from OAuth provider');
          router.replace('/login?error=no_token');
          return;
        }
        
        // Store token and navigate to dashboard
        await login(token);
        router.replace('/dashboard');
      } catch (error) {
        console.error('Error processing OAuth callback:', error);
        router.replace('/login?error=callback_error');
      }
    };
    
    processOAuthCallback();
  }, [searchParams, login, router]);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            Processing login...
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Please wait while we complete your authentication
          </p>
        </div>
        <div className="flex justify-center mt-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    </div>
  );
}