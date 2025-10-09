import * as React from "react";

interface PulseLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function PulseLogo({ className = "", size = "md" }: PulseLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  };

  return (
    <div className={`${sizeClasses[size]} ${className} flex items-center justify-center`}>
      <div className="relative w-full h-full">
        {/* Diamond cube shape with gradient - exactly like UI */}
        <div 
          className="w-full h-full rounded-lg shadow-lg"
          style={{
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
            transform: "perspective(100px) rotateX(15deg) rotateY(-15deg)",
          }}
        >
          {/* Inner highlight */}
          <div 
            className="absolute inset-1 rounded-md opacity-40"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}