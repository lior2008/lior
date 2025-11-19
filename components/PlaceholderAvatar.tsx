import React from 'react';

interface PlaceholderAvatarProps {
  size?: string;
  className?: string;
}

export default function PlaceholderAvatar({ 
  size = "40px", 
  className = "" 
}: PlaceholderAvatarProps) {
  return (
    <div 
      className={`rounded-full bg-card/60 backdrop-blur-sm border border-white/20 flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="text-textSecondary text-xs">IMG</div>
    </div>
  );
}



