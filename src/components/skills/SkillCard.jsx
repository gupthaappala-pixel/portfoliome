import React, { memo } from 'react';
import { motion } from 'framer-motion';

export const SkillCard = memo(({ skill, index }) => {
  const Icon = skill.icon;
  const accent = skill.color || '#e4e4e7';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 12) * 0.04, duration: 0.45 }}
    >
      <div
        style={{ '--skill': accent }}
        className="group relative overflow-hidden rounded-2xl bg-zinc-950/70 backdrop-blur-xl border border-white/10 p-5 flex flex-col items-start justify-between gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--skill)] hover:shadow-[0_14px_40px_-14px_var(--skill)]"
      >
        {/* Radial Aura Glow (3d-portfolio skills.tsx signature) */}
        <div
          aria-hidden="true"
          style={{ background: 'var(--skill)' }}
          className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-65"
        />

        <div className="relative z-10 flex items-center justify-between w-full">
          <div
            className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
            style={{ color: accent }}
          >
            {Icon ? <Icon /> : null}
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
            {skill.category}
          </span>
        </div>

        <div className="relative z-10 min-w-0 w-full">
          <h4 className="text-sm sm:text-base font-bold text-zinc-100 tracking-tight truncate">
            {skill.name}
          </h4>
          <span className="text-[11px] font-mono text-zinc-400 block truncate mt-0.5">
            {skill.subtitle || skill.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
});

export default SkillCard;
