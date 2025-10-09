"use client";

import React, { useState } from "react";
import QuizGenerator from "./QuizGenerator";

export default function QuizTab() {
  const [quizMode, setQuizMode] = useState<"intro" | "generator" | "quiz">("intro");
  
  if (quizMode === "generator") {
    return <QuizGenerator onBack={() => setQuizMode("intro")} />;
  }

  return (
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
      <button 
        onClick={() => setQuizMode("generator")}
        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
        Generate Quiz
      </button>
    </div>
  );
}