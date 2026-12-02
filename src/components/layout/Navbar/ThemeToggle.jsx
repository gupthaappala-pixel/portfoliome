import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useTheme } from '../../../hooks/useTheme';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const handleToggle = () => {
    toggleTheme();
    if (isDark) {
      toast('☀️ Light mode?! Bold choice — sunglasses recommended.', {
        icon: '😎',
      });
    } else {
      toast('🌑 Back to deep space mode. Your eyes thank you.');
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="cursor-can-hover w-9 h-9 rounded-full border border-white/12 bg-white/5 hover:bg-white/12 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer focus:outline-none"
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <FaSun aria-hidden="true" className="text-sm text-zinc-200" />
      ) : (
        <FaMoon aria-hidden="true" className="text-sm text-zinc-800" />
      )}
    </button>
  );
};

export default ThemeToggle;
