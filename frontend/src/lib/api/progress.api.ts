import { request } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import type { ProgressOverview } from "@/types/progress";

export async function fetchProgressOverview(userId: string) {
  return request<ProgressOverview>({
    url: `${API_ENDPOINTS.progress}/overview`,
    method: "GET",
    params: { userId },
  });
}
