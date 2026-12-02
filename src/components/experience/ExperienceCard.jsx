import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaChevronUp, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';
import TechBadge from './TechBadge';
import AchievementCard from './AchievementCard';
import { Card } from '../common/Card';

export const ExperienceCard = ({ item }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="space-y-5 rounded-3xl bg-zinc-950/75 backdrop-blur-xl border border-white/10 hover:border-white/25 transition-all duration-300 shadow-2xl">
      {/* Header: Company & Role */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/10">
        <div className="flex items-start gap-4">
          {/* Minimalist Monogram Tile */}
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/15 flex items-center justify-center font-mono font-bold text-zinc-100 text-xs flex-shrink-0">
            {item.logoPlaceholder || 'DEV'}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100 tracking-tight">
                {item.role}
              </h3>
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-950 font-semibold hover:bg-white transition-colors"
                >
                  <span>{item.linkLabel || 'Visit'}</span>
                  <FaExternalLinkAlt className="text-[9px]" />
                </a>
              )}
            </div>
            <span className="text-sm font-mono text-zinc-400 block">
              {item.company}
            </span>
          </div>
        </div>

        {/* Date & Location */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <span className="flex items-center gap-1.5 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-full font-mono text-zinc-200">
            <FaCalendarAlt className="text-zinc-400 text-[10px]" />
            {item.duration}
          </span>
          <span className="flex items-center gap-1.5 bg-white/[0.03] border border-white/10 px-3 py-1 rounded-full font-mono text-zinc-400">
            <FaMapMarkerAlt className="text-zinc-500 text-[10px]" />
            {item.location}
          </span>
        </div>
      </div>

      {/* Technology Stack Badges */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">
          Stack
        </span>
        <div className="flex flex-wrap gap-1.5">
          {item.technologies.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>
      </div>

      {/* Achievement Cards Preview */}
      {item.highlightAchievements && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {item.highlightAchievements.map((ach, idx) => (
            <AchievementCard key={idx} category={ach.category} text={ach.text} />
          ))}
        </div>
      )}

      {/* Expandable Bullet List */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden space-y-2.5 pt-4 border-t border-white/10"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">
              Responsibilities &amp; Impact
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
              {item.achievements.map((ach, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 mt-2 flex-shrink-0" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expand / Collapse Button */}
      <div className="pt-1 flex justify-end">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <span>{isExpanded ? 'Collapse details' : 'Expand details'}</span>
          {isExpanded ? <FaChevronUp className="text-[10px]" /> : <FaArrowRight className="text-[10px]" />}
        </button>
      </div>
    </Card>
  );
};

export default ExperienceCard;
