import type { AuthTokens, AuthUser } from "@/types/auth";

// Local storage keys
const TOKEN_KEY = 'pulse.tokens';
const USER_KEY = 'pulse.user';

/**
 * Retrieve auth tokens from local storage
 */
export function parseTokensFromStorage(): AuthTokens | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(TOKEN_KEY);
  return raw ? (JSON.parse(raw) as AuthTokens) : null;
}

/**
 * Save auth tokens to local storage
 */
export function persistTokens(tokens: AuthTokens | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!tokens) {
    window.localStorage.removeItem(TOKEN_KEY);
    return;
  }

  window.localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens));
}

/**
 * Get user from local storage
 */
export function getUserFromStorage(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }
  
  const raw = window.localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as AuthUser) : null;
}

/**
 * Save user to local storage
 */
export function persistUser(user: AuthUser | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!user) {
    window.localStorage.removeItem(USER_KEY);
    return;
  }

  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Clear all auth data from local storage
 */
export function clearAuthData() {
  if (typeof window === "undefined") {
    return;
  }
  
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!parseTokensFromStorage();
}

/**
 * Get user display name
 */
export function getUserDisplayName(user: AuthUser | null) {
  if (!user) {
    return "Guest";
  }

  return user.name || user.email;
}
