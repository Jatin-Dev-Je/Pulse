import type { ChatMessage } from "@/types/chat";

export type ChatStoreState = {
  messages: ChatMessage[];
  isStreaming: boolean;
};

const state: ChatStoreState = {
  messages: [],
  isStreaming: false,
};

export function getChatState() {
  return state;
}

export function appendMessage(message: ChatMessage) {
  state.messages = [...state.messages, message];
}

export function setStreaming(value: boolean) {
  state.isStreaming = value;
}

export function resetChatState() {
  state.messages = [];
  state.isStreaming = false;
}
