"use client";

import React, { useState } from 'react';
import { VideoCard } from './VideoCard';

// Define video duration types
type DurationType = 'short' | 'medium' | 'long';

// Define video data structure
interface Video {
  id: string;
  title: string;
  source: string;
  duration: string; // Display format like "12:34"
  durationSeconds: number; // For filtering
  thumbnail: string;
  url: string; // YouTube URL
}

export function VideoRecommendations() {
  // Sample data matching the screenshot with local images
  const videos: Video[] = [
    {
      id: '1',
      title: 'Future of AI in Education',
      source: 'Ed Insights',
      duration: '12:34',
      durationSeconds: 754,
      thumbnail: '/images/videos/video-ai-education.jpg',
      url: 'https://youtube.com/watch?v=example1'
    },
    {
      id: '2',
      title: 'AI-Powered Learning Platforms',
      source: 'EduTech Today',
      duration: '25:10',
      durationSeconds: 1510,
      thumbnail: '/images/videos/video-ai-platforms.jpg',
      url: 'https://youtube.com/watch?v=example2'
    },
    {
      id: '3',
      title: 'AI Tutors: Personalized Learning',
      source: 'Future Learning Hub',
      duration: '08:52',
      durationSeconds: 532,
      thumbnail: '/images/videos/video-ai-tutors.jpg',
      url: 'https://youtube.com/watch?v=example3'
    },
    {
      id: '4',
      title: 'AI in Education: Pros and Cons',
      source: 'Education Forward',
      duration: '18:45',
      durationSeconds: 1125,
      thumbnail: '/images/videos/video-ai-pros-cons.jpg',
      url: 'https://youtube.com/watch?v=example4'
    },
  ];
  
  // No filtering needed anymore
  
  // Handle opening video in YouTube
  const openInYouTube = () => {
    window.open('https://youtube.com/playlist?list=example', '_blank');
  };
  
  // Handle clicking on a video card
  const handleVideoClick = (videoUrl: string) => {
    window.open(videoUrl, '_blank');
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header section with subtle animation */}
      <div className="text-center mb-12 px-6">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-3 animate-slide-in-left" style={{animationDelay: '100ms', opacity: 0}}>
          AI-Powered Video Recommendations
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-slide-in-right" style={{animationDelay: '300ms', opacity: 0}}>
          Here are some videos we think you&apos;ll like based on your recent activity.
        </p>
      </div>
      
      {/* No duration filters */}
      
      {/* Video grid with animation and oval styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
        {videos.map((video, index) => (
          <div 
            key={video.id} 
            className={`rounded-[30px] overflow-hidden bg-[#0A091A]/60 p-4 backdrop-blur-sm
              ${index % 2 === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right'}
              transition-all duration-500 hover:scale-[1.03] hover:bg-[#0A091A]/80
              border border-indigo-900/20 hover:border-indigo-500/30`}
            style={{
              animationDelay: `${index * 150}ms`, 
              opacity: 0, // Start invisible for animation
              boxShadow: '0 8px 32px rgba(78, 90, 230, 0.08)'
            }}
          >
            <VideoCard
              id={video.id}
              title={video.title}
              source={video.source}
              duration={video.duration}
              thumbnail={video.thumbnail}
              onClick={() => handleVideoClick(video.url)}
            />
          </div>
        ))}
      </div>
      
      {/* YouTube button with enhanced oval styling */}
      <div className="flex justify-center mt-16 animate-slide-in-left" style={{animationDelay: '600ms', opacity: 0}}>
        <button 
          onClick={openInYouTube}
          className="flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 
            text-white text-lg font-medium rounded-full hover:from-red-700 hover:to-red-800 
            transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-600/30"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z"/>
          </svg>
          Open in YouTube
        </button>
      </div>
    </div>
  );
}