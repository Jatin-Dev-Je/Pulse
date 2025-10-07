import type { AuthTokens, AuthUser } from "@/types/auth";

export function parseTokensFromStorage(): AuthTokens | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem("pulse.tokens");
  return raw ? (JSON.parse(raw) as AuthTokens) : null;
}

export function persistTokens(tokens: AuthTokens | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!tokens) {
    window.localStorage.removeItem("pulse.tokens");
    return;
  }

  window.localStorage.setItem("pulse.tokens", JSON.stringify(tokens));
}

export function getUserDisplayName(user: AuthUser | null) {
  if (!user) {
    return "Guest";
  }

  return user.name || user.email;
}
