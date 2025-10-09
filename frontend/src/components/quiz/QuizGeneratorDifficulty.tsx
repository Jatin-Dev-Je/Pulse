"use client";

import React from "react";

interface QuizGeneratorDifficultyProps {
  difficulty: "easy" | "medium" | "hard";
  onDifficultyChange: (difficulty: "easy" | "medium" | "hard") => void;
}

export default function QuizGeneratorDifficulty({
  difficulty,
  onDifficultyChange,
}: QuizGeneratorDifficultyProps) {
  // Calculate the slider position based on difficulty
  const getDifficultyValue = () => {
    switch (difficulty) {
      case "easy": return 1;
      case "medium": return 2;
      case "hard": return 3;
      default: return 2;
    }
  };

  // Update difficulty based on slider value
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    switch (value) {
      case 1:
        onDifficultyChange("easy");
        break;
      case 2:
        onDifficultyChange("medium");
        break;
      case 3:
        onDifficultyChange("hard");
        break;
      default:
        onDifficultyChange("medium");
    }
  };

  return (
    <div className="relative w-full">
      {/* Custom slider track */}
      <div className="w-full h-1.5 bg-gray-700 rounded-full"></div>
      
      {/* Custom slider thumb */}
      <input
        type="range"
        min={1}
        max={3}
        step={1}
        value={getDifficultyValue()}
        onChange={handleSliderChange}
        className="absolute top-0 w-full h-1.5 opacity-0 cursor-pointer"
      />
      
      {/* Custom track fill */}
      <div 
        className="absolute top-0 h-1.5 bg-[#6366F1] rounded-full"
        style={{ 
          width: `${((getDifficultyValue() - 1) / 2) * 100}%`,
        }}
      ></div>
      
      {/* Custom thumb indicator */}
      <div 
        className="absolute top-0 w-4 h-4 bg-white rounded-full -translate-x-1/2 -translate-y-1/3 shadow-lg"
        style={{ 
          left: `${((getDifficultyValue() - 1) / 2) * 100}%`, 
        }}
      ></div>
      
      {/* Difficulty labels */}
      <div className="flex justify-between mt-4 text-xs text-gray-400">
        <span className={difficulty === "easy" ? "text-white" : ""}>Easy</span>
        <span className={difficulty === "medium" ? "text-white" : ""}>Medium</span>
        <span className={difficulty === "hard" ? "text-white" : ""}>Hard</span>
      </div>
    </div>
  );
}