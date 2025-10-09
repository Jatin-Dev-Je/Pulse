"use client";

import React, { useState } from "react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp?: string;
  name?: string;
}

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isTyping?: boolean;
}

export default function ChatWindow({ messages, onSendMessage, isTyping = false }: ChatWindowProps) {
  const [inputValue, setInputValue] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#121130] relative">
      {/* Header */}
      <div className="h-[60px] px-6 flex items-center justify-between border-b border-gray-800/50">
        <h1 className="text-2xl font-medium text-white">Chat 1</h1>
        <button className="px-5 py-2 bg-indigo-900/40 text-indigo-300 rounded-lg text-sm hover:bg-indigo-900/60 transition-colors">
          Rename
        </button>
      </div>
      
      {/* Message list */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.sender === "user" ? "" : ""}`}
          >
            {/* Avatar */}
            {message.sender === "assistant" && (
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center overflow-hidden">
                  <img 
                    src="/ai-avatar.png" 
                    alt="AI Tutor"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%225%22%2F%3E%3Cpath%20d%3D%22M20%2021a8%208%200%200%200-16%200%22%2F%3E%3C%2Fsvg%3E";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            
            {/* Message content for AI */}
            {message.sender === "assistant" && (
              <div className="flex flex-col max-w-[85%]">
                <div className="flex items-center mb-1">
                  <span className="font-medium text-sm text-white">AI Tutor</span>
                </div>
                <div className="bg-gray-800 text-gray-200 rounded-xl px-4 py-3">
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            )}
            
            {/* User message with avatar on right */}
            {message.sender === "user" && (
              <>
                <div className="flex flex-col max-w-[85%] ml-auto mr-3">
                  <div className="flex items-center justify-end mb-1">
                    <span className="font-medium text-sm text-white">You</span>
                  </div>
                  <div className="bg-indigo-600/20 text-gray-200 rounded-xl px-4 py-3">
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center overflow-hidden">
                    <img 
                      src="/user-avatar.png" 
                      alt="You"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%225%22%2F%3E%3Cpath%20d%3D%22M20%2021a8%208%200%200%200-16%200%22%2F%3E%3C%2Fsvg%3E";
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center overflow-hidden">
                <img 
                  src="/ai-avatar.png" 
                  alt="AI Tutor"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%225%22%2F%3E%3Cpath%20d%3D%22M20%2021a8%208%200%200%200-16%200%22%2F%3E%3C%2Fsvg%3E";
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col max-w-[85%]">
              <div className="flex items-center mb-1">
                <span className="font-medium text-sm text-white">AI Tutor</span>
              </div>
              <div className="bg-gray-800 text-gray-200 rounded-xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Message input */}
      <div className="p-6 mt-auto">
        <div className="w-full bg-[#161838] rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} className="flex gap-3 items-center p-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="w-full bg-transparent text-white px-4 py-3 focus:outline-none text-sm"
              />
            </div>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="bg-indigo-500 text-white rounded-lg px-5 py-2 text-sm font-medium hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}