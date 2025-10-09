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
  // State for active duration filter
  const [activeFilter, setActiveFilter] = useState<DurationType>('short');
  
  // Sample data matching the screenshot
  const videos: Video[] = [
    {
      id: '1',
      title: 'Future of AI in Education',
      source: 'Ed Insights',
      duration: '12:34',
      durationSeconds: 754,
      thumbnail: 'https://via.placeholder.com/400x225/EADDCA/808080?text=Future+of+AI+in+Education',
      url: 'https://youtube.com/watch?v=example1'
    },
    {
      id: '2',
      title: 'AI-Powered Learning Platforms',
      source: 'EduTech Today',
      duration: '25:10',
      durationSeconds: 1510,
      thumbnail: 'https://via.placeholder.com/400x225/EADDCA/808080?text=AI-Powered+Learning+Platforms',
      url: 'https://youtube.com/watch?v=example2'
    },
    {
      id: '3',
      title: 'AI Tutors: Personalized Learning',
      source: 'Future Learning Hub',
      duration: '08:52',
      durationSeconds: 532,
      thumbnail: 'https://via.placeholder.com/400x225/A8C3BC/808080?text=AI+Tutors',
      url: 'https://youtube.com/watch?v=example3'
    },
    {
      id: '4',
      title: 'AI in Education: Pros and Cons',
      source: 'Education Forward',
      duration: '18:45',
      durationSeconds: 1125,
      thumbnail: 'https://via.placeholder.com/400x225/EADDCA/808080?text=AI+in+Education',
      url: 'https://youtube.com/watch?v=example4'
    },
  ];
  
  // Filter videos based on duration
  const filteredVideos = videos.filter(video => {
    if (activeFilter === 'short') return video.durationSeconds < 240; // Less than 4 minutes
    if (activeFilter === 'medium') return video.durationSeconds >= 240 && video.durationSeconds <= 1200; // 4-20 minutes
    return video.durationSeconds > 1200; // More than 20 minutes
  });
  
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
      {/* Header section */}
      <div className="text-left mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">AI-Powered Video Recommendations</h1>
        <p className="text-xl text-gray-400">Here are some videos we think you'll like based on your recent activity.</p>
      </div>
      
      {/* Duration filters - matching screenshot */}
      <div className="flex justify-center gap-4 mb-10">
        <button 
          onClick={() => setActiveFilter('short')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'short' 
              ? 'bg-red-600/90 text-white' 
              : 'bg-gray-800/60 text-gray-300 hover:bg-gray-700/70'
          }`}
        >
          Short (&lt; 4 min)
        </button>
        <button 
          onClick={() => setActiveFilter('medium')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'medium' 
              ? 'bg-gray-700 text-white' 
              : 'bg-gray-800/60 text-gray-300 hover:bg-gray-700/70'
          }`}
        >
          Medium (4-20 min)
        </button>
        <button 
          onClick={() => setActiveFilter('long')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'long' 
              ? 'bg-gray-700 text-white' 
              : 'bg-gray-800/60 text-gray-300 hover:bg-gray-700/70'
          }`}
        >
          Long (&gt; 20 min)
        </button>
      </div>
      
      {/* Video grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {videos.map((video) => (
          <div key={video.id} className="rounded-lg overflow-hidden bg-[#0A091A]/60 p-2">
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
      
      {/* YouTube button */}
      <div className="flex justify-center mt-12">
        <button 
          onClick={openInYouTube}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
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