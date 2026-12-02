import React from 'react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../../../utils/constants';

export const Logo = () => {
  return (
    <Link
      to="/"
      className="cursor-can-hover flex items-center gap-2 group shrink-0 py-1"
    >
      <span className="font-display font-bold text-xs sm:text-sm text-zinc-100 tracking-tight group-hover:opacity-80 transition-opacity">
        {PERSONAL_INFO.name}
      </span>
      <span className="hidden sm:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/8 border border-white/10 text-zinc-400">
        .dev
      </span>
    </Link>
  );
};

export default Logo;
