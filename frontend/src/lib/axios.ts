export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiRequestConfig = {
  url: string;
  method?: HttpMethod;
  data?: unknown;
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
};

export async function request<T = unknown>({ url, method = "GET", data, params, headers }: ApiRequestConfig): Promise<T> {
  const query = params
    ? `?${new URLSearchParams(
        Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
          if (value === undefined || value === null) {
            return acc;
          }

          acc[key] = String(value);
          return acc;
        }, {})
      ).toString()}`
    : "";
  const response = await fetch(`${url}${query}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
    },
    body: method === "GET" ? undefined : JSON.stringify(data ?? {}),
  });

  if (!response.ok) {
    throw new Error(`Request to ${url} failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
