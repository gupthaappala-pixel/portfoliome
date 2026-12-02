import React from 'react';
import navLinks from './navLinks';

export const DesktopMenu = ({ activeSection, isHomePage, onNavigate }) => {
  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-zinc-950/70 backdrop-blur-xl border border-white/10"
    >
      {navLinks.map((link) => {
        const isActive = isHomePage && activeSection === link.section;
        return (
          <button
            key={link.id}
            type="button"
            onClick={() => onNavigate(link.section)}
            aria-current={isActive ? 'page' : undefined}
            className={`cursor-can-hover px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
              isActive
                ? 'bg-zinc-100 text-zinc-950 font-semibold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
            }`}
          >
            {link.name}
          </button>
        );
      })}
    </nav>
  );
};

export default DesktopMenu;
