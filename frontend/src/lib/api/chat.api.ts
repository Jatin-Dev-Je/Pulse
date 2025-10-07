import { request } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import type { ChatCompletionPayload, ChatMessage } from "@/types/chat";

export async function sendChatMessage(payload: ChatCompletionPayload) {
  return request<ChatMessage[]>({
    url: `${API_ENDPOINTS.chat}/messages`,
    method: "POST",
    data: payload,
  });
}
