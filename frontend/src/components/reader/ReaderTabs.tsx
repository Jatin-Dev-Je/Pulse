"use client";

import React from "react";

interface ReaderTabsProps {
  activeTab: "chat" | "quiz" | "notes" | "videos";
  onTabChange: (tab: "chat" | "quiz" | "notes" | "videos") => void;
}

export default function ReaderTabs({ activeTab, onTabChange }: ReaderTabsProps) {
  const tabs = [
    { id: "chat" as const, label: "Chat" },
    { id: "quiz" as const, label: "Quiz" },
    { id: "notes" as const, label: "Notes" },
    { id: "videos" as const, label: "Videos" },
  ];

  // Tab icons
  const tabIcons = {
    chat: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
      </svg>
    ),
    quiz: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
      </svg>
    ),
    notes: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
      </svg>
    ),
    videos: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
      </svg>
    )
  };

  return (
    <div className="flex flex-col bg-[#0F111A] rounded-t-xl">
      {/* Tabs navigation - matching the reference UI exactly */}
      <div className="flex border-b border-gray-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 py-1 text-center font-medium transition-all flex items-center justify-center gap-0.5 ${
              activeTab === tab.id 
                ? "text-[#6366F1] border-b border-[#6366F1] bg-gray-900/30" 
                : "text-gray-400 hover:text-white hover:bg-gray-800/30"
            }`}
          >
            <span className="text-[10px] flex items-center gap-0.5">
              <span className="w-2.5 h-2.5">{tabIcons[tab.id]}</span>
              {tab.label}
            </span>
            {tab.id === "chat" && (
              <span className="w-1 h-1 rounded-full bg-[#6366F1] ml-0.5"></span>
            )}
          </button>
        ))}
      </div>
      
      {/* Profile header only shown in chat tab - matching reference UI exactly */}
      {activeTab === "chat" && (
        <div className="flex items-center gap-2 p-3 bg-[#141625]">
          <div className="w-8 h-8 rounded-full bg-[#6366F1] flex items-center justify-center flex-shrink-0">
            <span className="font-medium text-white text-sm">P</span>
          </div>
          <div className="text-white text-xs font-medium">
            Pulse
          </div>
        </div>
      )}
    </div>
  );
}