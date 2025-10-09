"use client";

import React from "react";

export function ChapterPerformance() {
  // In a real app, this data would come from an API
  const average = "90% average";
  const timeframe = "Last 30 Days";
  const percentChange = "-5%";
  
  // Chapter performance data
  const chapters = [
    { number: 1, performance: 85 },
    { number: 2, performance: 92 },
    { number: 3, performance: 78 },
    { number: 4, performance: 95 },
    { number: 5, performance: 70 },
  ];
  
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400 mb-1">Chapter Performance</h3>
      <div className="flex items-center mb-3">
        <p className="text-2xl font-semibold text-[#818CF8]">{average}</p>
      </div>
      <div className="flex justify-between items-center text-xs mb-5">
        <span className="text-gray-400">{timeframe} <span className="text-red-400">{percentChange}</span></span>
      </div>
      
      {/* Chapter performance bars */}
      <div className="space-y-2.5 mt-4">
        {chapters.map((chapter) => (
          <div key={chapter.number} className="flex items-center gap-2 text-xs">
            <span className="text-gray-400 w-16">Chapter {chapter.number}</span>
            <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#818CF8] rounded-full"
                style={{ width: `${chapter.performance}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}