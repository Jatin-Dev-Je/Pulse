export const APP_NAME = "Pulse";
export const STORAGE_KEYS = {
  tokens: "pulse.tokens",
  theme: "pulse.theme",
} as const;

export const API_ENDPOINTS = {
  auth: "/api/auth",
  quiz: "/api/quiz",
  chat: "/api/chat",
  pdf: "/api/pdf",
  progress: "/api/progress",
} as const;
