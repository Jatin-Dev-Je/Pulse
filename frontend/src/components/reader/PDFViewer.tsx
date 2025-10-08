"use client";

import React from "react";

interface PDFViewerProps {
  pdf: {
    id: string;
    name: string;
    url: string;
    pageCount: number;
    currentPage: number;
  };
}

export default function PDFViewer({ pdf }: PDFViewerProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-[#192231] overflow-hidden rounded-b-xl">
      {/* Mint-green background as in the UI */}
      <div className="relative w-full h-full flex items-center justify-center bg-[#8AB0A0] overflow-hidden">
        {/* Background pattern - subtle grid for depth */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
               backgroundSize: '20px 20px' 
             }}>
        </div>
        
        {/* Laptop frame - exact proportions matching UI reference - reduced height */}
        <div className="relative w-[72%] h-[65%] max-w-3xl transform perspective-1000" 
             style={{ transform: 'perspective(1000px) rotateX(5deg)' }}>
          {/* White laptop screen with shadow effects - matching UI exactly */}
          <div className="absolute inset-0 rounded-t-lg shadow-lg overflow-hidden bg-white"
               style={{ boxShadow: '0 8px 20px -5px rgba(0, 0, 0, 0.3), 0 6px 10px -6px rgba(0, 0, 0, 0.2)' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Browser window as shown in the reference image */}
              <div className="relative w-full h-full">
                {/* Browser toolbar - matching macOS style from reference */}
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-gray-100 to-gray-200 h-8 flex items-center border-b border-gray-300">
                  <div className="flex space-x-1.5 ml-3">
                    <div className="w-3 h-3 bg-red-400 rounded-full flex items-center justify-center">
                      <span className="text-red-700 opacity-60 text-[8px]">×</span>
                    </div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-yellow-700 opacity-60 text-[8px]">−</span>
                    </div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="mx-auto flex items-center text-xs text-gray-600 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1.5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                    </svg>
                    <span>{pdf.name} - Page {pdf.currentPage}</span>
                  </div>
                </div>
                
                {/* Book-like document display with spread pages */}
                <div className="absolute top-8 bottom-0 left-0 right-0 overflow-hidden bg-gray-50">
                  {/* Book UI with spread pages */}
                  <div className="flex h-full">
                    {/* Left page */}
                    <div className="w-1/2 h-full relative">
                      {/* Page shadow effect to give book depth */}
                      <div className="absolute right-0 h-full w-4 bg-gradient-to-l from-gray-300/40 to-transparent z-10"></div>
                      
                      {/* Page content - left side */}
                      <div className="h-full bg-white p-5 flex flex-col justify-between">
                        {/* Page number */}
                        <div className="text-right text-xs text-gray-400 mb-2">{pdf.currentPage-1}</div>
                        
                        {/* Page content */}
                        <div className="flex-1">
                          {/* Title */}
                          <div className="mb-4">
                            <div className="h-3 bg-gray-700 rounded w-2/3 mb-2"></div>
                          </div>
                          
                          {/* Content paragraphs */}
                          <div className="space-y-3">
                            <div className="space-y-1.5">
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[95%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[93%]"></div>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                              <div className="h-1.5 bg-yellow-200 rounded w-[96%]"></div>
                              <div className="h-1.5 bg-yellow-200 rounded w-full"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[92%]"></div>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[97%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[94%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                            </div>
                          </div>
                          
                          {/* Figure */}
                          <div className="my-4 flex justify-center">
                            <div className="w-4/5 h-28 bg-gray-100 border border-gray-200 rounded flex items-center justify-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Book binding/spine */}
                    <div className="w-[6px] h-full bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 shadow-inner"></div>
                    
                    {/* Right page */}
                    <div className="w-1/2 h-full relative">
                      {/* Page shadow effect */}
                      <div className="absolute left-0 h-full w-4 bg-gradient-to-r from-gray-300/40 to-transparent z-10"></div>
                      
                      {/* Page content - right side */}
                      <div className="h-full bg-white p-5 flex flex-col justify-between">
                        {/* Page number */}
                        <div className="text-left text-xs text-gray-400 mb-2">{pdf.currentPage}</div>
                        
                        {/* Page content */}
                        <div className="flex-1">
                          {/* Content paragraphs */}
                          <div className="space-y-3">
                            <div className="space-y-1.5">
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[97%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[95%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                            </div>
                            
                            {/* Section with subtitle */}
                            <div className="pt-2">
                              <div className="h-2 bg-gray-700 rounded w-2/5 mb-2"></div>
                              <div className="space-y-1.5">
                                <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                                <div className="h-1.5 bg-gray-300 rounded w-[96%]"></div>
                                <div className="h-1.5 bg-gray-300 rounded w-[94%]"></div>
                                <div className="h-1.5 bg-gray-300 rounded w-[98%]"></div>
                              </div>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="h-1.5 bg-gray-300 rounded w-full"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[93%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[97%]"></div>
                              <div className="h-1.5 bg-gray-300 rounded w-[92%]"></div>
                            </div>
                          </div>
                          
                          {/* Caption */}
                          <div className="mt-3 mb-3 text-center">
                            <div className="h-1.5 bg-gray-400 rounded w-1/2 mx-auto"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Laptop base/stand */}
          <div className="absolute -bottom-5 left-0 right-0 h-8 bg-gradient-to-t from-gray-300 to-white rounded-b-3xl"></div>
        </div>
      </div>
      
      {/* Page Navigation - more compact to match UI frame */}
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-gray-800/80 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-2 shadow-lg">
        <button className="text-gray-400 hover:text-white p-0.5">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="text-white text-xs">
          <span className="text-indigo-400">{pdf.currentPage}</span> / {pdf.pageCount}
        </div>
        
        <button className="text-gray-400 hover:text-white p-0.5">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}