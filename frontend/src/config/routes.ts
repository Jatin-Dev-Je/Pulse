export const publicRoutes = {
  landing: "/",
  login: "/login",
  signup: "/signup",
} as const;

export const protectedRoutes = {
  dashboard: "/dashboard",
  library: "/library",
  reader: "/reader",
  quiz: "/quiz",
  chat: "/chat",
  progress: "/progress",
} as const;

export const routeGroups = {
  auth: "/(auth)",
  main: "/(main)",
} as const;
