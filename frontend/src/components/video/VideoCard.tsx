"use client";

import React from 'react';

interface VideoCardProps {
  id: string;
  title: string;
  source: string;
  duration: string;
  thumbnail: string;
  onClick: () => void;
}

export function VideoCard({ id, title, source, duration, thumbnail, onClick }: VideoCardProps) {
  return (
    <div className="relative group cursor-pointer" onClick={onClick}>
      {/* Thumbnail with ovular style, subtle border and play button */}
      <div className="relative aspect-video rounded-[24px] overflow-hidden bg-gray-900 border border-indigo-800/30 shadow-lg shadow-indigo-500/20">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/30"></div>
        
        {/* Play button in center with pulse effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-xl">
            <svg className="w-6 h-6 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        
        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
          {duration}
        </div>
      </div>
      
      {/* Video info with improved spacing */}
      <div className="mt-3 px-2">
        <h3 className="text-white text-sm font-medium line-clamp-2 group-hover:text-indigo-400 transition-colors">{title}</h3>
        <p className="text-gray-500 text-xs mt-1">{source}</p>
      </div>
    </div>
  );
}