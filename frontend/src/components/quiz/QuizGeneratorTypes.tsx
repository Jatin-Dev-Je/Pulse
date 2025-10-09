"use client";

import React from "react";

interface QuizGeneratorTypesProps {
  types: {
    mcq: boolean;
    saq: boolean;
    laq: boolean;
  };
  onTypeChange: (type: "mcq" | "saq" | "laq") => void;
}

export default function QuizGeneratorTypes({
  types,
  onTypeChange,
}: QuizGeneratorTypesProps) {
  return (
    <div className="space-y-3">
      {/* Multiple Choice Questions */}
      <div className="flex items-center">
        <button
          onClick={() => onTypeChange("mcq")}
          className={`w-5 h-5 rounded flex items-center justify-center ${
            types.mcq ? "bg-[#6366F1] border border-[#6366F1]" : "border border-gray-600"
          }`}
          aria-checked={types.mcq}
          role="checkbox"
        >
          {types.mcq && (
            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              ></path>
            </svg>
          )}
        </button>
        <label className="ml-3 text-sm text-white">Multiple Choice Questions (MCQ)</label>
      </div>

      {/* Short Answer Questions */}
      <div className="flex items-center">
        <button
          onClick={() => onTypeChange("saq")}
          className={`w-5 h-5 rounded flex items-center justify-center ${
            types.saq ? "bg-[#6366F1] border border-[#6366F1]" : "border border-gray-600"
          }`}
          aria-checked={types.saq}
          role="checkbox"
        >
          {types.saq && (
            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              ></path>
            </svg>
          )}
        </button>
        <label className="ml-3 text-sm text-white">Short Answer Questions (SAQ)</label>
      </div>

      {/* Long Answer Questions */}
      <div className="flex items-center">
        <button
          onClick={() => onTypeChange("laq")}
          className={`w-5 h-5 rounded flex items-center justify-center ${
            types.laq ? "bg-[#6366F1] border border-[#6366F1]" : "border border-gray-600"
          }`}
          aria-checked={types.laq}
          role="checkbox"
        >
          {types.laq && (
            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              ></path>
            </svg>
          )}
        </button>
        <label className="ml-3 text-sm text-white">Long Answer Questions (LAQ)</label>
      </div>
    </div>
  );
}