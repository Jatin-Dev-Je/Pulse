import { request } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import type { ExtractHighlightsPayload, Highlight } from "@/types/pdf";

export async function extractPdfHighlights(payload: ExtractHighlightsPayload) {
  return request<Highlight[]>({
    url: `${API_ENDPOINTS.pdf}/highlights`,
    method: "POST",
    data: payload,
  });
}
