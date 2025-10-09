"use client";

import React from "react";

export function AccuracyByTopic() {
  // In a real app, this data would come from an API
  const accuracy = "82% average";
  const timeframe = "All Time";
  const percentChange = "+2%";
  
  // Subject accuracy data
  const subjects = [
    { name: "Algebra", value: 78 },
    { name: "Calculus", value: 65 },
    { name: "Geometry", value: 85 },
    { name: "Statistics", value: 70 },
  ];
  
  return (
    <div>
      <h3 className="text-sm font-medium text-gray-400 mb-1">Accuracy by Topic</h3>
      <div className="flex items-center mb-3">
        <p className="text-2xl font-semibold text-[#818CF8]">{accuracy}</p>
      </div>
      <div className="flex justify-between items-center text-xs mb-5">
        <span className="text-gray-400">{timeframe} <span className="text-green-400">{percentChange}</span></span>
      </div>
      
      {/* Accuracy by subject bars */}
      <div className="space-y-2.5 mt-4">
        {subjects.map((subject) => (
          <div key={subject.name} className="flex items-center gap-2 text-xs">
            <span className="text-gray-400 w-16">{subject.name}</span>
            <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#818CF8] rounded-full"
                style={{ width: `${subject.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}