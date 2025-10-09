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
   */
  const login = async (credentials: LoginPayload) => {
    setError(null);
    setIsSubmitting(true);
    
    try {
      const response = await authService.login(credentials);
      setAuth(response.user, { token: response.token });
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to login');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Register a new user
   */
  const register = async (userData: SignupPayload) => {
    setError(null);
    setIsSubmitting(true);
    
    try {
      const response = await authService.register(userData);
      setAuth(response.user, { token: response.token });
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to register');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Logout the current user
   */
  const logout = () => {
    authService.logout();
    clearAuth();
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
