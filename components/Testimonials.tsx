'use client';

import React from 'react';
import { motion } from 'framer-motion';
import TestimonialCard from './TestimonialCard';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Client Name 1",
      subscriberCount: "2.5M subscribers",
      testimonial: "Exceptional editing skills that transformed our content. Highly professional and creative!",
    },
    {
      name: "Client Name 2",
      subscriberCount: "1.8M subscribers",
      testimonial: "Working with this editor was a game-changer. The attention to detail is incredible.",
    },
    {
      name: "Client Name 3",
      subscriberCount: "3.2M subscribers",
      testimonial: "Best editing experience we've had. The storytelling through editing is phenomenal.",
    },
    {
      name: "Client Name 4",
      subscriberCount: "1.2M subscribers",
      testimonial: "Professional, timely, and creative. Our videos have never looked better!",
    },
    {
      name: "Client Name 5",
      subscriberCount: "4.1M subscribers",
      testimonial: "The editor understands narrative flow perfectly. Highly recommend their services.",
    },
    {
      name: "Client Name 6",
      subscriberCount: "950K subscribers",
      testimonial: "Outstanding work that elevated our channel. The editing style is unique and engaging.",
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-2xl sm:text-3xl font-medium text-textPrimary text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          What my clients say
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

