"use client";

import React from "react";
import Image from "next/image";

interface WeakTopicCardProps {
  name: string;
  accuracy: string;
  image: string;
}

export function WeakTopicCard({ name, accuracy, image }: WeakTopicCardProps) {
  return (
    <div className="bg-[#121130] rounded-lg overflow-hidden">
      <div className="relative h-36 w-full bg-gradient-to-br from-green-900/30 to-blue-900/30">
        <div className="absolute inset-0 bg-gradient-to-t from-[#121130] to-transparent z-10" />
        {/* For a real app, use Image with proper error handling */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#252644] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#818CF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-medium text-white text-lg mb-1">{name}</h3>
        <p className="text-gray-400 text-sm mb-4">Accuracy: {accuracy}</p>
        <button className="text-[#818CF8] hover:text-[#A5B4FC] font-medium text-sm py-2 px-4 rounded-md bg-[#252644]/50 transition-colors w-full">
          Revise Again
        </button>
      </div>
    </div>
  );
}