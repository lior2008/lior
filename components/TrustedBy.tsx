import React from 'react';
import PlaceholderAvatar from './PlaceholderAvatar';

export default function TrustedBy() {
  return (
    <div className="space-y-3">
      <p className="text-textSecondary text-sm">Trusted by:</p>
      <div className="flex items-center gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <PlaceholderAvatar 
            key={i} 
            size="40px" 
            className="border-2 border-textSecondary/30"
          />
        ))}
      </div>
    </div>
  );
}




