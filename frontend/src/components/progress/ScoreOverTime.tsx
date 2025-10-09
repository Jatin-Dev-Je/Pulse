"use client";

import React from "react";

export function ScoreOverTime() {
  // In a real app, this data would come from an API
  const improvement = "+15%";
  const period = "from last month";
  const timeframe = "Last 6 Months";
  const percentChange = "+15%";

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400 mb-1">Score Over Time</h3>
      <div className="flex items-center mb-3">
        <p className="text-2xl font-semibold text-[#818CF8]">{improvement} {period}</p>
      </div>
      <div className="flex justify-between items-center text-xs mb-4">
        <span className="text-gray-400">{timeframe} <span className="text-green-400">{percentChange}</span></span>
      </div>
      
      {/* Score Chart (using a placeholder SVG for demonstration) */}
      <div className="w-full h-[100px] mt-4">
        <svg className="w-full h-full" viewBox="0 0 350 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Line chart path */}
          <path 
            d="M0,80 C20,70 40,85 60,75 C80,65 100,90 120,80 C140,70 160,50 180,60 C200,70 220,40 240,30 C260,20 280,40 300,30 C320,20 340,40 350,35" 
            stroke="#4F46E5" 
            strokeWidth="3" 
            fill="none"
          />
          
          {/* Area under the line (gradient) */}
          <defs>
            <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M0,80 C20,70 40,85 60,75 C80,65 100,90 120,80 C140,70 160,50 180,60 C200,70 220,40 240,30 C260,20 280,40 300,30 C320,20 340,40 350,35 V100 H0 Z" 
            fill="url(#scoreGradient)" 
          />
        </svg>
      </div>
      
      {/* Month labels */}
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Jan</span>
        <span>Feb</span>
        <span>Mar</span>
        <span>Apr</span>
        <span>May</span>
        <span>Jun</span>
      </div>
    </div>
  );
}