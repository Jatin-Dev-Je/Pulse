"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function ReaderToolbar() {
  const router = useRouter();
  
  // Simulate current page
  const [currentPage, setCurrentPage] = React.useState(12);
  const totalPages = 42;
  
  return (
    <div className="flex items-center justify-between gap-1 py-1 px-3 bg-[#0F111A] border-b border-gray-800 rounded-t-xl h-8">
      <div className="flex items-center gap-0.5">
        {/* Back to library button */}
        <button 
          className="p-0.5 rounded hover:bg-gray-800 transition-colors"
          onClick={() => router.push('/library')}
          title="Back to Library"
        >
          <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        
        <div className="h-3 w-px bg-gray-800 mx-0.5"></div>
        
        {/* PDF Navigation - exactly matching UI reference */}
        <div className="flex items-center gap-0.5">
          <button 
            className="p-0.5 rounded hover:bg-gray-800 transition-colors"
            title="Previous Page"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          >
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="flex items-center">
            <input
              type="number"
              value={currentPage}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                if (!isNaN(value) && value > 0 && value <= totalPages) {
                  setCurrentPage(value);
                }
              }}
              className="w-5 h-4 bg-transparent border border-gray-700 rounded px-0.5 text-center text-[9px] text-white"
            />
            <span className="mx-0.5 text-gray-400 text-[9px]">/ {totalPages}</span>
          </div>
          
          <button 
            className="p-0.5 rounded hover:bg-gray-800 transition-colors"
            title="Next Page"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          >
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex items-center justify-center">
        <button className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#6366F1]/20 text-[#A5B4FC] hover:bg-[#6366F1]/30 transition-colors">
          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="font-medium text-[9px]">Ask Pulse</span>
        </button>
      </div>
      
      <div className="flex items-center gap-0.5">
        {/* Tools - exactly matching UI reference */}
        <button className="p-0.5 rounded hover:bg-gray-800 transition-colors" title="Search">
          <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        
        <button className="p-0.5 rounded hover:bg-gray-800 transition-colors" title="Bookmark">
          <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        
        <div className="h-3 w-px bg-gray-800 mx-0.5"></div>
        
        <button className="p-0.5 rounded hover:bg-gray-800 transition-colors" title="More Options">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}