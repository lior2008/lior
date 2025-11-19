'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function CTA() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const videos = [
    { id: 'GxLClggK-hQ', url: 'https://www.youtube.com/watch?v=GxLClggK-hQ&t=651s' },
    { id: '5AQ6veY_1B4', url: 'https://www.youtube.com/watch?v=5AQ6veY_1B4' },
    { id: 'R5DUrxG1MzE', url: 'https://www.youtube.com/watch?v=R5DUrxG1MzE' }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            className="text-2xl sm:text-3xl lg:text-4xl font-medium text-textPrimary mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            Ready to Work Together?
          </motion.h2>
          <motion.a
            href="https://x.com/visualsbylior"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-background px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base inline-flex items-center justify-center mx-auto group hover:bg-accent/90 transition-colors overflow-hidden relative"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300 ease-out">
              <span>Contact now</span>
              <svg
                className="w-4 h-4 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </div>
          </motion.a>
        </div>

        {/* Video Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          {videos.map((video, index) => (
            <motion.a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-video rounded-2xl overflow-hidden bg-card/40 backdrop-blur-md border border-white/10 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?modestbranding=1&rel=0&showinfo=0`}
                title={`YouTube video ${index + 1}`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

