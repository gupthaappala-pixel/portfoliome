import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../../../utils/constants';

export const IntroSplash = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
          if (onComplete) onComplete();
        }, 260);
      } else {
        setProgress(current);
      }
    }, 85);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsVisible(false);
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] bg-[#05070e] text-zinc-100 flex flex-col justify-between p-6 sm:p-12 select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-zinc-100 animate-pulse" />
              <span>{PERSONAL_INFO.name} // 3D PORTFOLIO</span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="font-mono text-xs uppercase tracking-widest text-zinc-500 hover:text-zinc-100 transition-colors cursor-pointer"
            >
              Skip [ESC]
            </button>
          </div>

          {/* Center Subtle Role */}
          <div className="my-auto max-w-xl">
            <motion.p
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-zinc-500 mb-2"
            >
              INITIALIZING INTERACTIVE WORKSPACE
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight"
            >
              {PERSONAL_INFO.name}
            </motion.h2>
          </div>

          {/* Bottom Giant Percentage Counter (3d-portfolio signature preloader) */}
          <div className="flex items-end justify-between w-full border-t border-white/10 pt-4">
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
              Loading Assets & 3D Deck
            </span>
            <span className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold text-zinc-100 leading-none tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroSplash;
