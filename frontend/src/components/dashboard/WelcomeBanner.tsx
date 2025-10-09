import * as React from "react";

export function WelcomeBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-4 border border-white/5">
      <div className="flex items-center gap-2">
        <span className="text-xl">👋</span>
        <h1 className="text-xl md:text-2xl font-bold text-white">
          Hey Jatin! Ready to learn today?
        </h1>
      </div>
    </div>
  );
}