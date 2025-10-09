"use client";

import React from "react";
import QuizGenerator from "@/components/quiz/QuizGenerator";

export default function QuizGeneratorPage() {
  // Using router.back() would go back to the previous page/route
  const handleBack = () => {
    // In a standalone page, going back would typically return to the previous page
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-[#0F111A]">
      <QuizGenerator onBack={handleBack} />
    </div>
  );
}