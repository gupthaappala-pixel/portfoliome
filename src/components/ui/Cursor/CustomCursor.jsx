import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hoveredRect, setHoveredRect] = useState(null);
  const [visible, setVisible] = useState(false);

  const springConfig = { damping: 26, stiffness: 360, mass: 0.25 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMouseMove = (e) => {
      if (!visible) setVisible(true);
      const interactive = e.target.closest(
        'a, button, [role="button"], .cursor-can-hover'
      );
      if (interactive) {
        const r = interactive.getBoundingClientRect();
        if (r.width < 280 && r.height < 120) {
          setHoveredRect({
            width: r.width + 12,
            height: r.height + 10,
            radius: 12,
          });
          cursorX.set(r.left + r.width / 2);
          cursorY.set(r.top + r.height / 2);
          return;
        }
      }
      setHoveredRect(null);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled) return null;

  const width = hoveredRect ? hoveredRect.width : 28;
  const height = hoveredRect ? hoveredRect.height : 28;
  const borderRadius = hoveredRect ? hoveredRect.radius : 999;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width,
        height,
        borderRadius,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="fixed top-0 left-0 pointer-events-none z-[9999] border border-white/80 bg-white/10 mix-blend-difference hidden md:block"
    />
  );
};

export default CustomCursor;
