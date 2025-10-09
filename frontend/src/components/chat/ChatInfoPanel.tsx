"use client";

import React from "react";

interface Citation {
  id: string;
  title: string;
  year?: number;
  page?: number;
  text?: string;
}

interface RelatedTopic {
  id: string;
  title: string;
}

interface ChatInfoPanelProps {
  citations: Citation[];
  relatedTopics: RelatedTopic[];
  onTopicClick: (id: string) => void;
}

export default function ChatInfoPanel({ citations, relatedTopics, onTopicClick }: ChatInfoPanelProps) {
  return (
    <div className="w-[300px] h-full bg-[#0C0D21] border-l border-gray-800/50 flex flex-col overflow-hidden">
      {/* Citations */}
      <div className="p-6 border-b border-gray-800/50">
        <h3 className="text-white text-lg font-medium mb-4">Citations</h3>
        <div className="space-y-3">
          {citations.map((citation) => (
            <div key={citation.id} className="flex items-start gap-3">
              <div className="p-2 bg-indigo-900/30 rounded-lg">
                <svg className="w-6 h-6 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm text-white font-medium">{citation.title}</h4>
                <div className="text-xs text-gray-400">{citation.year || "2021"}</div>
              </div>
            </div>
          ))}
          {citations.length === 0 && (
            <div className="text-sm text-gray-500 italic">No citations available</div>
          )}
        </div>
      </div>
      
      {/* Related topics */}
      <div className="p-6 flex-1 overflow-y-auto">
        <h3 className="text-white text-lg font-medium mb-4">Related Topics</h3>
        <div className="space-y-2">
          {relatedTopics.map((topic) => (
            <div
              key={topic.id}
              className="flex items-center gap-3"
            >
              <div className="text-gray-500">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8h.01M12 12h.01M12 16h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <button
                onClick={() => onTopicClick(topic.id)}
                className="text-gray-300 hover:text-white text-sm transition-colors"
              >
                {topic.title}
              </button>
            </div>
          ))}
          {relatedTopics.length === 0 && (
            <div className="text-sm text-gray-500 italic">No related topics</div>
          )}
        </div>
      </div>
    </div>
  );
}