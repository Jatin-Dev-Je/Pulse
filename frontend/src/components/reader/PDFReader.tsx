"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PDFViewer from "./PDFViewer";
import PDFChat from "./PDFChat";
import ReaderToolbar from "./ReaderToolbar";
import ReaderTabs from "./ReaderTabs";
import { mockPdfs } from "@/data/mockPdfs";
import type { PDFDocument } from "@/types/pdf";

export default function PDFReader() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"chat" | "quiz" | "notes" | "videos">("chat");
  const [pdf, setPdf] = useState<PDFDocument>({
    id: "1",
    name: "Quantum Computing Fundamentals",
    url: "/sample.pdf",
    pageCount: 288,
    currentPage: 25,
  });
  
  // Prevent scrolling on page load
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  
  // Get PDF based on ID in URL
  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const foundPdf = mockPdfs.find(p => p.id === id);
      if (foundPdf) {
        setPdf({
          ...foundPdf,
          currentPage: foundPdf.currentPage || 1
        });
      }
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden bg-[#0F111A] p-4 max-h-[calc(100vh-1rem)]">
      {/* Reader interface with exact card-like styling matching UI reference */}
      <div className="flex gap-4 h-full overflow-hidden">
        {/* Left side - PDF Viewer card - reduced height */}
        <div className="w-[62%] bg-[#0F111A] rounded-xl shadow-lg overflow-hidden border border-gray-800 h-full">
          <div className="flex flex-col h-full">
            <ReaderToolbar />
            <div className="flex-1 overflow-hidden">
              <PDFViewer pdf={pdf} />
            </div>
          </div>
        </div>
        
        {/* Right side - Chat/Notes panel card - exact height */}
        <div className="w-[36%] bg-[#0F111A] rounded-xl shadow-lg border border-gray-800 flex flex-col overflow-hidden h-full">
          <ReaderTabs activeTab={activeTab} onTabChange={setActiveTab} />
          
          {/* Panel content with smooth transitions between tabs */}
          <div className="flex-1 overflow-hidden bg-[#141625]">
            {activeTab === "chat" && (
              <div className="h-full animate-fade-in">
                <PDFChat />
              </div>
            )}
            {activeTab === "quiz" && (
              <div className="h-full flex flex-col items-center justify-center p-6 animate-fade-in">
                <div className="w-16 h-16 bg-gray-800 rounded-full mb-4 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                    <path d="M3 8a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Quiz Mode</h3>
                <p className="text-gray-400 text-center mb-6 max-w-xs">
                  Test your knowledge on this document with auto-generated questions.
                </p>
                <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Start Quiz
                </button>
              </div>
            )}
            {activeTab === "notes" && (
              <div className="h-full flex flex-col items-center justify-center p-6 animate-fade-in">
                <div className="w-16 h-16 bg-gray-800 rounded-full mb-4 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Notes</h3>
                <p className="text-gray-400 text-center mb-6 max-w-xs">
                  Create and manage your notes for this document.
                </p>
                <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  New Note
                </button>
              </div>
            )}
            {activeTab === "videos" && (
              <div className="h-full flex flex-col items-center justify-center p-6 animate-fade-in">
                <div className="w-16 h-16 bg-gray-800 rounded-full mb-4 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Related Videos</h3>
                <p className="text-gray-400 text-center mb-6 max-w-xs">
                  Watch video explanations related to this document.
                </p>
                <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Find Videos
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}