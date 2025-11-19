'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function BestWork() {
  const videoId = 'GxLClggK-hQ';
  const videoUrl = 'https://www.youtube.com/watch?v=GxLClggK-hQ&t=651s';

  return (
    <section id="best-work" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-2xl sm:text-3xl font-medium text-textPrimary text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          My best <span className="text-accent">work</span>
        </motion.h2>
        
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          <motion.a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-video rounded-2xl overflow-hidden bg-card/40 backdrop-blur-md border border-white/10 shadow-lg"
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0&showinfo=0`}
              title="Best work video"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

