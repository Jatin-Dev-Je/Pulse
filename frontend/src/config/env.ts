type EnvKey = "NEXT_PUBLIC_API_BASE_URL";

type EnvConfig = {
  apiBaseUrl: string;
};

function readEnv(key: EnvKey, fallback: string) {
  const value = process.env[key];

  if (!value) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[env] Falling back to default value for ${key}`);
    }

    return fallback;
  }

  return value;
}

export const env: EnvConfig = {
  apiBaseUrl: readEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:4000"),
};
