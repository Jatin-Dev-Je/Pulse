"use client";

import React from "react";

interface ChatSidebarProps {
  chats: { id: string; name: string; active: boolean }[];
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
}

export default function ChatSidebar({ chats, onNewChat, onSelectChat }: ChatSidebarProps) {
  return (
    <div className="w-[260px] h-full bg-[#0C0D21] border-r border-gray-800/50 flex flex-col">
      {/* Logo */}
      <div className="p-5 flex items-center">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="6" fill="#4B50CF" fillOpacity="0.1"/>
          <path d="M9 10.6667H23M9 16H23M9 21.3333H23" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <span className="ml-2 text-xl font-bold text-white">Pulse</span>
      </div>
      
      {/* New chat button */}
      <div className="px-4 py-2">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center gap-2 hover:bg-gray-800/50 text-white rounded-md py-2 px-3 transition-colors"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-sm font-medium">New Chat</span>
        </button>
      </div>
      
      {/* Chat list */}
      <div className="flex-1 overflow-y-auto py-1 space-y-1 px-4">
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`w-full flex items-center gap-3 rounded-md py-3 px-4 text-left ${
              chat.active 
                ? "bg-indigo-600/20 text-white" 
                : "hover:bg-gray-800/50 text-gray-400"
            }`}
          >
            <svg 
                className={`h-5 w-5 ${chat.active ? "text-indigo-400" : "text-gray-500"}`} 
                viewBox="0 0 24 24"
                fill="none"
            >
              <rect width="24" height="24" rx="12" fill="currentColor" fillOpacity="0.1"/>
              <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm truncate">{chat.name}</span>
          </button>
        ))}
      </div>
      
      {/* Settings button */}
      <div className="p-4 border-t border-gray-800/50">
        <button className="w-full flex items-center gap-3 hover:bg-gray-800/50 text-gray-400 rounded-md py-3 px-4 transition-colors">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
            <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm">Settings</span>
        </button>
      </div>
    </div>
  );
}