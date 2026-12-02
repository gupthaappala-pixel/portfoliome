import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) => {
  const baseStyles =
    'cursor-can-hover btn-common rounded-xl font-semibold transition-all duration-200 focus:outline-none';

  const variants = {
    primary:
      'bg-zinc-100 text-zinc-950 hover:bg-white shadow-[0_0_25px_-8px_rgba(255,255,255,0.5)]',
    secondary:
      'bg-zinc-900/90 text-zinc-100 hover:bg-zinc-800 border border-white/12',
    outline:
      'border border-white/15 bg-white/5 text-zinc-100 hover:bg-white/12 hover:border-white/30',
    ghost: 'text-zinc-300 hover:bg-white/8 hover:text-white',
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      type={type}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${
        sizes[size] || sizes.md
      } ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="text-sm shrink-0" />}
      <span>{children}</span>
    </motion.button>
  );
};

export default Button;
