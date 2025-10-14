import { useAuthContext } from "@/context/AuthProvider";
import authService from "@/lib/api/auth";
import { LoginPayload, SignupPayload } from "@/types/auth";
import { useState } from "react";

export function useAuth() {
  const { user, isAuthenticated, login: setAuth, logout: clearAuth, isLoading } = useAuthContext();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Login a user with email and password
   * @param credentials Login credentials or token from OAuth
   * @param redirectPath Optional path to redirect to after login
   */
  const login = async (credentials: LoginPayload | string, redirectPath?: string) => {
    setError(null);
    setIsSubmitting(true);
    
    try {
      console.log('Login attempt started, will redirect to:', redirectPath || '/dashboard');
      let response;
      
      // Check if credentials is a string (token from OAuth) or a LoginPayload object
      if (typeof credentials === 'string') {
        // It's a token from OAuth
        console.log('Processing OAuth login token');
        
        // First, retrieve the user profile using this token
        // We'll set the token first
        localStorage.setItem('pulse.token', credentials);
        
        // Then get the user profile
        const userProfile = await authService.getProfile();
        console.log('Retrieved user profile:', userProfile ? 'success' : 'failed');
        
        // Create a response similar to the login response
        response = {
          token: credentials,
          user: userProfile,
          success: true
        };
      } else {
        // Regular email/password login
        console.log('Processing regular email/password login');
        response = await authService.login(credentials);
      }
      
      // Set auth context with user and token
      setAuth(response.user, { token: response.token });
      console.log('Authentication state updated');
      
      // Set authentication cookie for middleware
      document.cookie = `pulse.tokens=true; path=/; max-age=${60 * 60 * 24 * 7}`; // 7 days
      console.log('Auth cookie set');
      
      // Default to dashboard if no redirectPath is provided
      const destination = redirectPath || '/dashboard';
      console.log('Redirecting to:', destination);
      
      // Use a small timeout to ensure all state is updated before navigation
      setTimeout(() => {
        window.location.href = destination;
      }, 100);
      
      return response;
    } catch (err: unknown) {
      const error = err as { message?: string };
      console.error('Login error:', error);
      setError(error.message || 'Failed to login');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Register a new user
   * @param userData User registration data
   * @param redirectToLogin Whether to redirect to login page after registration
   */
  const register = async (userData: SignupPayload, redirectToLogin = true) => {
    setError(null);
    setIsSubmitting(true);
    
    try {
      const response = await authService.register(userData);
      
      // For registration, we'll either redirect to login or automatically log in
      if (redirectToLogin) {
        // Don't set auth state, will redirect to login
        return response;
      } else {
        // Auto-login after registration
        setAuth(response.user, { token: response.token });
        
        // Set authentication cookie for middleware
        document.cookie = `pulse.tokens=true; path=/; max-age=${60 * 60 * 24 * 7}`; // 7 days
        
        return response;
      }
    } catch (err: unknown) {
      const error = err as { message?: string };
      setError(error.message || 'Failed to register');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Logout the current user
   * @param redirectToLogin Whether to redirect to login page after logout
   */
  const logout = (redirectToLogin = true) => {
    authService.logout();
    clearAuth();
    
    // Clear the authentication cookie
    document.cookie = 'pulse.tokens=; path=/; max-age=0';
    
    if (redirectToLogin) {
      window.location.href = '/login';
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    isSubmitting,
    error,
    login,
    register,
    logout,
  };
}
