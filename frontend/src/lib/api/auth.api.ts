import { request } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import type { AuthTokens, AuthUser, LoginPayload, SignupPayload } from "@/types/auth";

export async function login(payload: LoginPayload) {
  return request<AuthTokens>({
    url: `${API_ENDPOINTS.auth}/login`,
    method: "POST",
    data: payload,
  });
}

export async function signup(payload: SignupPayload) {
  return request<AuthTokens>({
    url: `${API_ENDPOINTS.auth}/signup`,
    method: "POST",
    data: payload,
  });
}

export async function currentUser() {
  return request<AuthUser>({
    url: `${API_ENDPOINTS.auth}/me`,
    method: "GET",
  });
}
