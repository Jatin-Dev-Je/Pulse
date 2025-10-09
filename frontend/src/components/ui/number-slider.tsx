"use client";

import React, { useState, useEffect, useRef } from "react";

interface NumberSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}

export default function NumberSlider({ min, max, value, onChange }: NumberSliderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  
  // Calculate percentage for thumb position
  const getPercentage = () => {
    return ((value - min) / (max - min)) * 100;
  };
  
  // Update value based on click/drag position
  const updateValue = (clientX: number) => {
    if (!sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const percent = Math.min(Math.max(0, (clientX - rect.left) / rect.width), 1);
    const newValue = Math.round(min + percent * (max - min));
    
    onChange(newValue);
  };
  
  // Handle mouse/touch events
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateValue(e.clientX);
  };
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updateValue(e.clientX);
      }
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
    };
    
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="relative w-full py-2">
      {/* Slider track */}
      <div 
        ref={sliderRef}
        className="h-1.5 w-full bg-gray-700 rounded-full cursor-pointer"
        onMouseDown={handleMouseDown}
      >
        {/* Active track */}
        <div 
          className="h-full bg-[#6366F1] rounded-full" 
          style={{ width: `${getPercentage()}%` }}
        />
      </div>
      
      {/* Slider thumb */}
      <div 
        className="absolute top-1/2 w-4 h-4 bg-white rounded-full -translate-y-1/2 -translate-x-1/2 shadow-md cursor-grab"
        style={{ left: `${getPercentage()}%` }}
        onMouseDown={(e) => {
          e.stopPropagation();
          setIsDragging(true);
        }}
      />
    </div>
  );
}