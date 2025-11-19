'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 ${
        scrolled ? 'backdrop-blur-md bg-card/60' : 'backdrop-blur-md bg-card/40'
      } rounded-full px-4 sm:px-6 py-3 border border-white/10 shadow-lg max-w-[95vw]`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-center gap-4 sm:gap-8">
        {/* Logo */}
        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-textSecondary/20">
          <img 
            src="/3e095UoU_400x400.jpg" 
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-textPrimary text-sm font-normal hover:text-accent transition-colors"
          >
            Portfolio
          </button>
          <button
            onClick={() => scrollToSection('best-work')}
            className="text-textPrimary text-sm font-normal hover:text-accent transition-colors"
          >
            Best Work
          </button>
        </div>

        {/* Contact Button */}
        <motion.a
          href="https://x.com/visualsbylior"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-textPrimary text-background px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center group transition-colors overflow-hidden relative"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300 ease-out">
            <span className="hidden sm:inline">Contact now</span>
            <span className="sm:hidden">Contact</span>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </div>
        </motion.a>
      </div>
    </motion.nav>
  );
}

