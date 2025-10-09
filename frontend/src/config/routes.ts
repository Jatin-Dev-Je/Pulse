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
  chat: "/chat", // Updated to use the root chat route which has no header
  progress: "/progress",
  videos: "/videos", // Added for video recommendations page
  settings: "/settings", // Added for settings page
} as const;

export const routeGroups = {
  auth: "/(auth)",
  main: "/(main)",
} as const;
