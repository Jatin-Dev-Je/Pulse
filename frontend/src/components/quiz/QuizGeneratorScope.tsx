"use client";

import React from "react";

interface QuizGeneratorScopeProps {
  scope: "current" | "whole";
  onScopeChange: (scope: "current" | "whole") => void;
}

export default function QuizGeneratorScope({ scope, onScopeChange }: QuizGeneratorScopeProps) {
  return (
    <div className="flex gap-4">
      {/* Current Page Option */}
      <button
        onClick={() => onScopeChange("current")}
        className={`flex-1 px-6 py-3 rounded-lg text-sm transition-all border ${
          scope === "current"
            ? "bg-[#121130] border-[#6366F1] text-white"
            : "bg-transparent border-gray-700 text-gray-400 hover:border-gray-600 hover:bg-gray-800/50"
        }`}
      >
        Current Page
      </button>

      {/* Whole PDF Option */}
      <button
        onClick={() => onScopeChange("whole")}
        className={`flex-1 px-6 py-3 rounded-lg text-sm transition-all border ${
          scope === "whole"
            ? "bg-[#121130] border-[#6366F1] text-white"
            : "bg-transparent border-gray-700 text-gray-400 hover:border-gray-600 hover:bg-gray-800/50"
        }`}
      >
        Whole PDF
      </button>
    </div>
  );
}