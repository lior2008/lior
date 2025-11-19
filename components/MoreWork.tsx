'use client';

import React from 'react';
import { motion } from 'framer-motion';
import VideoCard from './VideoCard';

export default function MoreWork() {
  const workItems = [
    { title: "Video Title 1", clientName: "Client Name 1", subscriberCount: "1.5M subscribers" },
    { title: "Video Title 2", clientName: "Client Name 2", subscriberCount: "2.1M subscribers" },
    { title: "Video Title 3", clientName: "Client Name 3", subscriberCount: "890K subscribers" },
    { title: "Video Title 4", clientName: "Client Name 4", subscriberCount: "3.4M subscribers" },
    { title: "Video Title 5", clientName: "Client Name 5", subscriberCount: "1.2M subscribers" },
    { title: "Video Title 6", clientName: "Client Name 6", subscriberCount: "2.8M subscribers" },
    { title: "Video Title 7", clientName: "Client Name 7", subscriberCount: "950K subscribers" },
    { title: "Video Title 8", clientName: "Client Name 8", subscriberCount: "1.7M subscribers" },
  ];

  return (
    <section id="work" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-2xl sm:text-3xl font-medium text-textPrimary text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          More <span className="text-accent">work</span>
        </motion.h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <VideoCard {...item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

