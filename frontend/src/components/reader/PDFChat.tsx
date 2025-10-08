"use client";

import React, { useState } from "react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function PDFChat() {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hey there! How can I help you with this chapter?"
    },
    {
      id: "2",
      role: "user",
      content: "Summarize the key concepts in this section."
    },
    {
      id: "3",
      role: "assistant",
      content: "This section primarily discusses the principles of quantum entanglement, focusing on how two or more particles can become linked in such a way that they share the same fate, even when separated by large distances. It also touches upon the experimental evidence supporting this phenomenon and its implications for quantum computing and communication."
    }
  ]);
  
  // Track chat container ref to enable scrolling to bottom
  const chatContainerRef = React.useRef<HTMLDivElement>(null);

  const handleSendMessage = () => {
    if (inputValue.trim() === "") return;
    
    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    };
    
    setMessages([...messages, newUserMessage]);
    setInputValue("");
    
    // In a real app, we would send this message to an API and get a response
    setTimeout(() => {
      const newAssistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'm analyzing the content of this section to provide a helpful response...",
      };
      setMessages(prev => [...prev, newAssistantMessage]);
      
      // Scroll to bottom after new message
      scrollToBottom();
    }, 1000);
  };
  
  // Scroll chat to bottom
  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };
  
  // Scroll to bottom when messages change
  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full max-h-full overflow-hidden">
      {/* Chat messages - styling exactly matching the reference UI */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto py-2 px-3 space-y-2.5 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
      >
        {messages.map((message) => (
          <div 
            key={message.id}
            className={`flex items-start gap-2 ${message.role === "assistant" ? "" : "justify-end"} animate-fade-in`}
          >
            {/* We no longer need to show the assistant avatar as it's in the header now */}
            {/* Each message is displayed in the exact style from the reference UI */}
            <div 
              className={`px-3 py-2 rounded-2xl max-w-[85%] ${
                message.role === "assistant" 
                  ? "bg-[#252644] text-white" 
                  : "bg-[#6366F1] text-white ml-auto"
              }`}
            >
              <p className="text-xs">{message.content}</p>
            </div>
            
            {message.role === "user" && (
              <div className="w-7 h-7 rounded-full overflow-hidden bg-[#6366F1] flex-shrink-0 flex items-center justify-center text-white">
                <span className="text-xs">S</span>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Quick action buttons - exact match to reference UI */}
      <div className="py-1 px-3 flex flex-wrap gap-1.5 mt-auto">
        <button className="px-3 py-1 bg-[#6366F1]/20 text-[#A5B4FC] rounded-full text-xs hover:bg-[#6366F1]/30 transition-colors">
          Summarize
        </button>
        <button className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs whitespace-nowrap hover:bg-gray-700 transition-colors">
          Explain Like I&apos;m 5
        </button>
        <button className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs hover:bg-gray-700 transition-colors">
          Generate Quiz
        </button>
      </div>
      
      {/* Input area - exact match to reference UI */}
      <div className="p-2 border-t border-gray-700 bg-[#141625]">
        <div className="relative flex items-center bg-[#252644] rounded-full border border-gray-700">
          <div className="flex-1 flex items-center">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Pulse 🧠"
              className="w-full bg-transparent px-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
          <div className="flex items-center pr-1.5">
            <button className="text-gray-400 hover:text-white p-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </button>
            <button 
              onClick={handleSendMessage}
              className="ml-1 flex items-center justify-center h-7 w-7 bg-[#6366F1] hover:bg-[#4F46E5] transition-colors rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={inputValue.trim() === ""}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}