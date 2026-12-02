import React from 'react';
import { motion } from 'framer-motion';
import { PROJECT_CATEGORIES } from '../../data/projects';

export const ProjectFilter = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
      {PROJECT_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`relative px-4 py-2 text-xs sm:text-sm font-mono tracking-wide rounded-full transition-colors duration-300 cursor-pointer ${
              isActive
                ? 'text-zinc-950 font-semibold'
                : 'bg-zinc-950/60 border border-white/10 text-zinc-400 hover:text-white hover:border-white/25'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeProjectTab"
                className="absolute inset-0 bg-zinc-100 rounded-full shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ProjectFilter;
