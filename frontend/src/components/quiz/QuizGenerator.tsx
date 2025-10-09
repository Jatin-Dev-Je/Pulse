"use client";

import React, { useState } from "react";
import NumberSlider from "@/components/ui/number-slider";
import QuizGeneratorScope from "./QuizGeneratorScope";
import QuizGeneratorDifficulty from "./QuizGeneratorDifficulty";
import QuizGeneratorTypes from "./QuizGeneratorTypes";
import QuizTaker from "./QuizTaker";
import { aiNetworkQuiz } from "@/data/aiNetworkQuiz";

interface QuizGeneratorProps {
  onBack: () => void;
}

export default function QuizGenerator({ onBack }: QuizGeneratorProps) {
  // State for quiz mode
  const [mode, setMode] = useState<"generator" | "taking">("generator");
  
  // State for quiz generator settings
  const [scope, setScope] = useState<"current" | "whole">("current");
  const [numQuestions, setNumQuestions] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [questionTypes, setQuestionTypes] = useState({
    mcq: true,
    saq: false,
    laq: false
  });

  // Handle question type selection
  const handleQuestionTypeChange = (type: "mcq" | "saq" | "laq") => {
    setQuestionTypes(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  // Handle scope selection
  const handleScopeChange = (newScope: "current" | "whole") => {
    setScope(newScope);
  };

  // Handle generate quiz
  const handleGenerateQuiz = () => {
    // In a real app, this would call an API to generate the quiz based on the settings
    console.log("Generating quiz with:", {
      scope,
      numQuestions,
      difficulty,
      questionTypes
    });
    
    // Switch to quiz-taking mode
    setMode("taking");
  };
  
  // Handle quiz completion
  const handleQuizComplete = (score: number, answers: Record<string, string>) => {
    console.log("Quiz completed with score:", score, "Answers:", answers);
    // In a real app, you would submit these results to an API
    setMode("generator");
  };

  // If in quiz taking mode, show the quiz taker
  if (mode === "taking") {
    return (
      <QuizTaker 
        questions={aiNetworkQuiz}
        onBack={() => setMode("generator")}
        onComplete={handleQuizComplete}
      />
    );
  }
  
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 text-white">
      {/* Quiz Generator Header with Back Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
          aria-label="Go back"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
        </button>
        <div>
          <h1 className="text-2xl font-semibold">Quiz Generator</h1>
          <p className="text-gray-400 text-sm mt-1">Generate a quiz from the selected content</p>
        </div>
      </div>
      
      <div className="mt-8">
      {/* Quiz Scope Selection */}
      <div className="mb-8">
        <h2 className="text-lg font-medium mb-4">Scope</h2>
        <QuizGeneratorScope scope={scope} onScopeChange={handleScopeChange} />
      </div>

      {/* Number of Questions Slider */}
      <div className="mb-8">
        <h2 className="text-lg font-medium mb-4">Number of questions</h2>
        <div className="flex items-center justify-between mb-2">
          <div className="w-full">
            <NumberSlider
              value={numQuestions}
              min={5}
              max={20}
              onChange={(value) => setNumQuestions(value)}
            />
          </div>
          <div className="ml-6 w-12 text-right">
            <span className="text-white">{numQuestions}</span>
          </div>
        </div>
      </div>

      {/* Difficulty Slider */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium">Difficulty</h2>
          <span className="text-white capitalize">{difficulty}</span>
        </div>
        <QuizGeneratorDifficulty difficulty={difficulty} onDifficultyChange={setDifficulty} />
      </div>

      {/* Question Types */}
      <div className="mb-12">
        <h2 className="text-lg font-medium mb-4">Question Types</h2>
        <QuizGeneratorTypes 
          types={questionTypes} 
          onTypeChange={handleQuestionTypeChange} 
        />
      </div>

      {/* Generate Button */}
      <div className="flex justify-end">
        <button
          onClick={handleGenerateQuiz}
          className="flex items-center gap-2 bg-[#6366F1] hover:bg-[#5659D9] text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          Generate Quiz
        </button>
      </div>
      </div>
    </div>
  );
}