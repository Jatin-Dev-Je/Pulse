'use client';

import { FcGoogle } from 'react-icons/fc';
import authService from '@/lib/api/auth';

interface GoogleLoginProps {
  className?: string;
  buttonText?: string;
  redirectTo?: string;
}

export default function GoogleLogin({ 
  className = '', 
  buttonText = 'Continue with Google',
  redirectTo = '/dashboard'
}: GoogleLoginProps) {
  const handleGoogleLogin = () => {
    // Add the redirectTo parameter to the OAuth URL
    const baseUrl = authService.getGoogleAuthUrl();
    const url = new URL(baseUrl, window.location.origin);
    url.searchParams.set('redirectTo', redirectTo);
    
    console.log('Redirecting to Google OAuth with redirectTo:', redirectTo);
    
    // Redirect to the Google OAuth endpoint
    window.location.href = url.toString();
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      className={`flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${className}`}
    >
      <FcGoogle className="w-5 h-5 mr-2" />
      {buttonText}
    </button>
  );
}