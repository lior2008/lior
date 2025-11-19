import React from 'react';

interface PlaceholderVideoProps {
  width?: string;
  height?: string;
  className?: string;
  showPlayIcon?: boolean;
}

export default function PlaceholderVideo({ 
  width = "100%", 
  height = "100%", 
  className = "",
  showPlayIcon = true 
}: PlaceholderVideoProps) {
  return (
    <div 
      className={`relative bg-card/60 backdrop-blur-sm border border-white/5 rounded-xl overflow-hidden ${className}`}
      style={{ width, height }}
    >
      <div className="w-full h-full bg-gradient-to-br from-card/40 via-card/20 to-card/40 flex items-center justify-center">
        <div className="text-textSecondary text-sm">Video Placeholder</div>
      </div>
      {showPlayIcon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
            <svg 
              className="w-8 h-8 text-white ml-1" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}



