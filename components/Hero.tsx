'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [currentVideoIndex, setCurrentVideoIndex] = React.useState(0);
  
  const videos = [
    'GxLClggK-hQ',
    '5AQ6veY_1B4',
    'R5DUrxG1MzE'
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrevVideo = () => {
    setCurrentVideoIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const handleNextVideo = () => {
    setCurrentVideoIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 relative">
      <div className="max-w-7xl w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-textPrimary leading-tight">
                Editing that brings<br />
                <span className="text-accent">Gaming</span> videos to life
              </h1>
              <p className="text-base sm:text-lg text-textSecondary">
                Using proven storytelling that keeps viewers watching
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <motion.a
                href="https://x.com/visualsbylior"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-background px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center group hover:bg-accent/90 transition-colors overflow-hidden relative"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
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
              <button
                onClick={() => scrollToSection('best-work')}
                className="border-2 border-textPrimary text-textPrimary px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base"
              >
                Best Work
              </button>
            </div>
          </motion.div>

          {/* Right Side - Video Carousel */}
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="relative h-[600px]">
              {/* Video Stack */}
              <div className="relative h-full flex flex-col py-8 overflow-hidden">
                {videos.map((videoId, index) => {
                  const offset = index - currentVideoIndex;
                  const isVisible = offset >= 0 && offset <= 1;
                  const videoHeight = 330; // height of video container
                  const gap = 40; // gap between videos
                  
                  return (
                    <motion.div
                      key={videoId}
                      className="relative aspect-video rounded-2xl overflow-hidden bg-card/40 backdrop-blur-md border border-white/10 shadow-lg flex-shrink-0"
                      animate={{
                        y: offset * (videoHeight + gap),
                        opacity: isVisible ? 1 : 0,
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      style={{ position: 'absolute', width: '100%' }}
                    >
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0&showinfo=0`}
                        title={`YouTube video ${index + 1}`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </motion.div>
                  );
                })}
              </div>
              
              {/* Navigation Arrow - Up */}
              {currentVideoIndex > 0 && (
                <button
                  onClick={handlePrevVideo}
                  className="absolute top-4 left-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-textSecondary/20 flex items-center justify-center hover:bg-textPrimary/20 transition-colors will-change-auto"
                  style={{ transform: 'translateX(-50%)' }}
                >
                  <svg
                    className="w-5 h-5 text-textPrimary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </button>
              )}

              {/* Navigation Arrow - Down */}
              {currentVideoIndex < videos.length - 1 && (
                <button
                  onClick={handleNextVideo}
                  className="absolute bottom-4 left-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-textSecondary/20 flex items-center justify-center hover:bg-textPrimary/20 transition-colors will-change-auto"
                  style={{ transform: 'translateX(-50%)' }}
                >
                  <svg
                    className="w-5 h-5 text-textPrimary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

