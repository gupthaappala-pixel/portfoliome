import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

export const StrengthCard = ({ title, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      className="px-4 py-2 rounded-full bg-zinc-950/70 backdrop-blur-md border border-white/10 flex items-center gap-2 text-xs font-mono text-zinc-300 hover:border-white/30 hover:text-white transition-all"
    >
      <FaCheckCircle className="text-zinc-400 text-[11px] flex-shrink-0" />
      <span>{title}</span>
    </motion.div>
  );
};

export default StrengthCard;
