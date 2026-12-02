import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  gradientBorder = false,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -6,
              transition: { type: 'spring', stiffness: 320, damping: 22 },
            }
          : {}
      }
      whileTap={onClick ? { scale: 0.99 } : undefined}
      onClick={onClick}
      className={`card-common glass-card transition-colors duration-300 ${
        gradientBorder ? 'gradient-border' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
