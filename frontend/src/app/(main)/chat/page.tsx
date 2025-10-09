"use client";

import ChatLayout from '@/components/chat/ChatLayout';

export default function ChatPage() {
  // Directly render the ChatLayout without any wrapper
  // This ensures no additional elements that might affect the layout
  return <ChatLayout />;
}
