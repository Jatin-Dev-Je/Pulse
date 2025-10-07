import type { AuthTokens, AuthUser } from "@/types/auth";

export type AuthStoreState = {
  user: AuthUser | null;
  tokens: AuthTokens | null;
};

const state: AuthStoreState = {
  user: null,
  tokens: null,
};

export function getAuthState() {
  return state;
}

export function setAuthState(partial: Partial<AuthStoreState>) {
  Object.assign(state, partial);
}

export function resetAuthState() {
  state.user = null;
  state.tokens = null;
}
