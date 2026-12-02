import React, { useEffect, useRef } from 'react';

export const ParticleBackground = ({ quantity = 95 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    const mouse = { x: 0, y: 0 };

    const initCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    initCanvas();

    const stars = Array.from({ length: quantity }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      translateX: 0,
      translateY: 0,
      size: Math.random() * 1.8 + 0.4,
      alpha: 0,
      targetAlpha: Number((Math.random() * 0.65 + 0.15).toFixed(2)),
      dx: (Math.random() - 0.5) * 0.22,
      dy: (Math.random() - 0.5) * 0.22,
      magnetism: 0.4 + Math.random() * 3.2,
    }));

    const onMouseMove = (e) => {
      mouse.x = e.clientX - width / 2;
      mouse.y = e.clientY - height / 2;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.classList.contains('light');
      const rgb = isLight ? '24, 24, 27' : '248, 250, 252';

      for (const s of stars) {
        s.x += s.dx;
        s.y += s.dy;

        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        if (s.y > height + 10) s.y = -10;

        s.translateX += (mouse.x / (45 / s.magnetism) - s.translateX) * 0.05;
        s.translateY += (mouse.y / (45 / s.magnetism) - s.translateY) * 0.05;

        if (s.alpha < s.targetAlpha) {
          s.alpha = Math.min(s.targetAlpha, s.alpha + 0.015);
        }

        ctx.beginPath();
        ctx.arc(s.x + s.translateX, s.y + s.translateY, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${s.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        cancelAnimationFrame(rafId);
        render();
      }
    };

    render();
    window.addEventListener('resize', initCanvas);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [quantity]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle radial cosmic vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -15%, rgba(120, 119, 198, 0.16), transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default ParticleBackground;
