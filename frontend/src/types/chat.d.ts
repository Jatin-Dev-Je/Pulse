export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
}

export interface ChatCompletionPayload {
  conversationId?: string;
  message: string;
  context?: Record<string, unknown>;
}
