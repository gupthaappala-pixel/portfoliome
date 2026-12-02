import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSpinner } from 'react-icons/fa';
import { CURRENTLY_LEARNING } from '../../data/skills';

export const LearningCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-14"
    >
      <div className="border border-white/10 bg-zinc-950/75 backdrop-blur-xl p-6 sm:p-8 rounded-3xl shadow-2xl">
        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 rounded-xl bg-white/[0.05] text-zinc-200 text-xl border border-white/10">
            <FaGraduationCap />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold text-zinc-100 flex items-center gap-2.5">
              <span>Currently Exploring</span>
              <FaSpinner className="text-zinc-400 text-xs animate-spin" />
            </h4>
            <p className="text-xs font-mono text-zinc-400 mt-0.5">
              Expanding depth in cloud-native architecture &amp; distributed backend systems.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CURRENTLY_LEARNING.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition-colors space-y-1.5"
            >
              <span className="text-xs font-mono font-bold text-zinc-100 block">
                {item.name}
              </span>
              <span className="text-[11px] text-zinc-400 block leading-relaxed">
                {item.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default LearningCard;
