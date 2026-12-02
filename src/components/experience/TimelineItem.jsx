import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import ExperienceCard from './ExperienceCard';

export const TimelineItem = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative group pl-8 sm:pl-12"
    >
      {/* Cosmic Timeline Node Dot */}
      <motion.div
        whileHover={{ scale: 1.18 }}
        className="absolute -left-[17px] top-6 w-8 h-8 rounded-full bg-zinc-950 border border-white/25 flex items-center justify-center text-zinc-200 text-xs shadow-[0_0_20px_rgba(255,255,255,0.12)] group-hover:bg-zinc-100 group-hover:text-zinc-950 transition-all duration-300 z-10"
      >
        <FaBriefcase className="text-[10px]" />
      </motion.div>

      <ExperienceCard item={item} />
    </motion.div>
  );
};

export default TimelineItem;
