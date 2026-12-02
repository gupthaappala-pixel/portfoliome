import React from 'react';
import { motion } from 'framer-motion';

export const SectionTitle = ({
  badge = '',
  title = '',
  subtitle = '',
  center = true,
  className = '',
}) => {
  return (
    <div
      className={`mb-14 sm:mb-20 ${
        center ? 'text-center' : 'text-left'
      } ${className}`}
    >
      {badge && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-3 py-1 mb-4 font-mono text-[11px] font-medium tracking-[0.22em] text-zinc-400 uppercase rounded-full bg-white/5 border border-white/10"
        >
          {badge}
        </motion.span>
      )}

      <div className="overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-zinc-100 uppercase tracking-tight leading-[1.04]"
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className={`mt-4 text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed ${
            center ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionTitle;
