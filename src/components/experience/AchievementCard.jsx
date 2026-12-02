import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

export const AchievementCard = ({ category, text }) => {
  return (
    <div className="bg-white/[0.02] p-3.5 rounded-2xl border border-white/10 flex items-start gap-2.5 hover:border-white/25 transition-all">
      <FaCheckCircle className="text-zinc-300 text-xs mt-1 flex-shrink-0" />
      <div>
        <span className="text-xs font-bold text-zinc-100 block">{category}</span>
        <span className="text-xs text-zinc-400 leading-relaxed">{text}</span>
      </div>
    </div>
  );
};

export default AchievementCard;
