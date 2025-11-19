import React from 'react';
import PlaceholderAvatar from './PlaceholderAvatar';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  name?: string;
  subscriberCount?: string;
  testimonial?: string;
  className?: string;
}

export default function TestimonialCard({ 
  name = "Client Name",
  subscriberCount = "1M subscribers",
  testimonial = "Great work!",
  className = ""
}: TestimonialCardProps) {
  return (
    <motion.div
      className={`bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 space-y-4 transition-all duration-200 shadow-lg ${className}`}
      whileHover={{ 
        y: -2,
        scale: 1.01,
        backgroundColor: "rgba(31, 31, 58, 0.6)",
        borderColor: "rgba(123, 159, 255, 0.3)",
        transition: { duration: 0.15 } 
      }}
    >
      <div className="flex items-center gap-3">
        <PlaceholderAvatar size="48px" />
        <div>
          <h4 className="text-textPrimary font-medium text-sm">
            {name}
          </h4>
          <p className="text-textSecondary text-xs">
            {subscriberCount}
          </p>
        </div>
      </div>
      <p className="text-textPrimary text-sm leading-relaxed">
        {testimonial}
      </p>
    </motion.div>
  );
}

