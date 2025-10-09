"use client";

import React from "react";

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  onRetakeQuiz: () => void;
  onNewQuiz: () => void;
}

export default function QuizResults({ 
  score, 
  totalQuestions,
  onRetakeQuiz,
  onNewQuiz
}: QuizResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  return (
    <div className="flex flex-col items-center justify-center h-full text-white p-6">
      <div className="w-24 h-24 bg-[#121130] rounded-full flex items-center justify-center mb-6 relative">
        <div className="text-2xl font-bold">{percentage}%</div>
        {/* Circular progress indicator */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#252644"
            strokeWidth="6"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#6366F1"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.83} 283`}
            transform="rotate(-90 50 50)"
          />
        </svg>
      </div>
      
      <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
      <p className="text-gray-400 mb-6 text-center">
        You scored {score} out of {totalQuestions} questions correctly.
      </p>
      
      {percentage >= 70 ? (
        <div className="bg-green-500/10 border border-green-500 rounded-lg p-4 mb-8 max-w-sm text-center">
          <p className="font-medium text-green-400 mb-1">Great job!</p>
          <p className="text-sm text-gray-300">
            You've demonstrated a strong understanding of the material.
          </p>
        </div>
      ) : (
        <div className="bg-amber-500/10 border border-amber-500 rounded-lg p-4 mb-8 max-w-sm text-center">
          <p className="font-medium text-amber-400 mb-1">Keep practicing!</p>
          <p className="text-sm text-gray-300">
            Review the material and try again to improve your score.
          </p>
        </div>
      )}
      
      <div className="flex gap-4">
        <button
          onClick={onRetakeQuiz}
          className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
        >
          Retry Quiz
        </button>
        <button
          onClick={onNewQuiz}
          className="px-6 py-3 bg-[#6366F1] hover:bg-[#5355CC] text-white rounded-lg font-medium transition-colors"
        >
          New Quiz
        </button>
      </div>
    </div>
  );
}