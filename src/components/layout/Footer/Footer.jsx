import React from 'react';
import { PERSONAL_INFO } from '../../../utils/constants';
import { scrollToElement } from '../../../utils/helpers';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05070e]/85 backdrop-blur-xl text-zinc-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-zinc-400">
          © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-6 text-xs font-mono">
          <button
            onClick={() => scrollToElement('hero')}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            Top ↑
          </button>
          <button
            onClick={() => scrollToElement('skills')}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToElement('projects')}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToElement('contact')}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
