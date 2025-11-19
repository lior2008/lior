import React from 'react';
import PlaceholderVideo from './PlaceholderVideo';
import PlaceholderAvatar from './PlaceholderAvatar';
import { motion } from 'framer-motion';

interface VideoCardProps {
  title?: string;
  clientName?: string;
  subscriberCount?: string;
  testimonial?: string;
  className?: string;
}

export default function VideoCard({ 
  title = "Video Title",
  clientName = "Client Name",
  subscriberCount = "1M subscribers",
  testimonial,
  className = ""
}: VideoCardProps) {
  return (
    <motion.div
      className={`bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 space-y-4 transition-all duration-200 shadow-lg ${className}`}
      whileHover={{ 
        y: -2,
        scale: 1.01,
        backgroundColor: "rgba(31, 31, 58, 0.6)",
        borderColor: "rgba(123, 159, 255, 0.3)",
        transition: { duration: 0.15 } 
      }}
    >
      <PlaceholderVideo height="200px" className="w-full" />
      <div className="flex items-start gap-3">
        <PlaceholderAvatar size="40px" />
        <div className="flex-1 min-w-0">
          {title && (
            <h3 className="text-textPrimary font-medium text-sm mb-1 truncate">
              {title}
            </h3>
          )}
          <p className="text-textSecondary text-xs mb-1">
            {clientName}
          </p>
          <p className="text-textSecondary text-xs">
            {subscriberCount}
          </p>
          {testimonial && (
            <p className="text-textPrimary text-sm mt-2 line-clamp-2">
              {testimonial}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

