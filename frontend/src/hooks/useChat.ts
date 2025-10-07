import { useCallback, useState } from "react";
import type { ChatMessage } from "@/types/chat";

function createMessageId() {
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return Math.random().toString(36).slice(2);
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const sendMessage = useCallback((content: string) => {
    const id = createMessageId();

    setMessages((prev) => [...prev, { id, role: "user", content }]);
    setIsStreaming(true);

    // Placeholder assistant response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId(),
          role: "assistant",
          content: "AI response placeholder. Replace with actual API call.",
        },
      ]);
      setIsStreaming(false);
    }, 600);
  }, []);

  return { messages, isStreaming, sendMessage };
}
