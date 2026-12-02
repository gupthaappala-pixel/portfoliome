import React from 'react';
import './Badge.css';

export const Badge = ({
  children,
  variant = 'cyan',
  size = 'md',
  className = '',
}) => {
  const variants = {
    cyan: 'bg-white/8 text-zinc-100 border border-white/15',
    purple: 'bg-zinc-100 text-zinc-950 font-semibold border border-white',
    pink: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25',
    outline: 'bg-transparent text-zinc-300 border border-white/12',
  };

  const sizes = {
    sm: 'px-2.5 py-0.5 text-[11px] font-mono',
    md: 'px-3 py-1 text-xs font-mono',
    lg: 'px-4 py-1.5 text-xs font-mono font-semibold',
  };

  return (
    <span
      className={`badge-common rounded-full ${
        variants[variant] || variants.cyan
      } ${sizes[size] || sizes.md} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
