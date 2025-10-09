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
      {/* Thumbnail with purple border and play button */}
      <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-900 border border-indigo-800/30">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/20"></div>
        
        {/* Play button in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
            <svg className="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">
          {duration}
        </div>
      </div>
      
      {/* Video info */}
      <div className="mt-2">
        <h3 className="text-white text-sm font-medium line-clamp-2">{title}</h3>
        <p className="text-gray-400 text-xs mt-1">{source}</p>
      </div>
    </div>
  );
}