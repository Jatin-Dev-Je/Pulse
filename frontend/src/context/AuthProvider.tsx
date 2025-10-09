'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AuthTokens, AuthUser } from "@/types/auth";
import { clearAuthData, getUserFromStorage, parseTokensFromStorage, persistTokens, persistUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

type AuthContextValue = {
  user: AuthUser | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  setTokens: (tokens: AuthTokens | null) => void;
  login: (user: AuthUser, tokens: AuthTokens) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedUser = getUserFromStorage();
    const storedTokens = parseTokensFromStorage();
    
    if (storedTokens && storedUser) {
      setUser(storedUser);
      setTokens(storedTokens);
    }
    
    setIsLoading(false);
  }, []);

  // Login function - store user and tokens
  const login = useCallback((newUser: AuthUser, newTokens: AuthTokens) => {
    setUser(newUser);
    setTokens(newTokens);
    persistUser(newUser);
    persistTokens(newTokens);
  }, []);

  // Logout function - clear user and tokens
  const logout = useCallback(() => {
    setUser(null);
    setTokens(null);
    clearAuthData();
    router.push('/login');
  }, [router]);

  // Context value
  const value = useMemo<AuthContextValue>(() => ({
    user,
    tokens,
    isAuthenticated: !!tokens?.token && !!user,
    isLoading,
    setUser,
    setTokens,
    login,
    logout
  }), [user, tokens, isLoading, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }

  return context;
}
