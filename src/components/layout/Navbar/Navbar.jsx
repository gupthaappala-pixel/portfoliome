import React, { useState, memo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFileAlt } from 'react-icons/fa';
import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import Logo from './Logo';
import DesktopMenu from './DesktopMenu';
import ThemeToggle from './ThemeToggle';
import navLinks from './navLinks';
import { PERSONAL_INFO } from '../../../utils/constants';
import { useScroll } from '../../../hooks/useScroll';
import { scrollToElement } from '../../../utils/helpers';
import './Navbar.css';

export const Navbar = memo(() => {
  const { isScrolled, activeSection } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/classic';

  const handleNavigate = (sectionId) => {
    setMenuOpen(false);
    if (!isHomePage) {
      navigate('/classic', { state: { scrollTo: sectionId } });
    } else {
      scrollToElement(sectionId);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-[1000] px-4 sm:px-8 py-3.5 transition-colors duration-300"
        style={{
          background:
            isScrolled || menuOpen ? 'rgba(5, 7, 14, 0.78)' : 'transparent',
          backdropFilter: isScrolled || menuOpen ? 'blur(18px)' : 'none',
          borderBottom:
            isScrolled || menuOpen
              ? '1px solid rgba(255, 255, 255, 0.08)'
              : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          {/* Left Author Mark */}
          <Logo />

          {/* Center Pill Menu on Desktop */}
          <DesktopMenu
            activeSection={activeSection}
            isHomePage={isHomePage}
            onNavigate={handleNavigate}
          />

          {/* Right Controls (GitHub + Resume + FunnyThemeToggle + Menu/Close Curtain Trigger) */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/lohith895"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="cursor-can-hover hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-white/12 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <FaGithub className="text-sm" />
              <span>GitHub</span>
            </a>

            <Link
              to="/resume"
              className="cursor-can-hover hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
            >
              <FaFileAlt className="text-[11px]" />
              <span>Resume</span>
            </Link>

            <ThemeToggle />

            {/* 3d-portfolio Menu / Close Curtain Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="cursor-can-hover flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/5 hover:bg-white/10 text-zinc-200 transition-colors cursor-pointer"
            >
              <span className="text-xs font-mono uppercase tracking-wider">
                {menuOpen ? 'Close' : 'Menu'}
              </span>
              <div className="relative w-4 h-3 flex flex-col justify-between">
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current transition-opacity duration-200 ${
                    menuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    menuOpen ? '-translate-y-[5.5px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Slide-Down Full-Width Navigation Curtain (3d-portfolio Header Nav style) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[990] bg-black/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-[62px] left-0 right-0 z-[995] overflow-hidden bg-[#080b14]/95 backdrop-blur-2xl border-b border-white/12 shadow-2xl"
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                  <div className="md:col-span-8 flex flex-wrap gap-x-8 gap-y-4">
                    {navLinks.map((link, idx) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleNavigate(link.section)}
                        className="cursor-can-hover group flex items-baseline gap-2 text-left cursor-pointer"
                      >
                        <span className="font-mono text-xs text-zinc-500 group-hover:text-zinc-300">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-zinc-300 group-hover:text-white transition-colors">
                          {link.name}
                        </span>
                      </button>
                    ))}
                    <Link
                      to="/resume"
                      onClick={() => setMenuOpen(false)}
                      className="cursor-can-hover group flex items-baseline gap-2"
                    >
                      <span className="font-mono text-xs text-zinc-500">08</span>
                      <span className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-zinc-300 group-hover:text-white transition-colors inline-flex items-center gap-2">
                        Resume
                        <FaArrowUpRightFromSquare className="text-lg" />
                      </span>
                    </Link>
                  </div>

                  <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8 space-y-2 text-xs font-mono text-zinc-400">
                    <div className="text-zinc-200 font-semibold uppercase tracking-widest">
                      {PERSONAL_INFO.name}
                    </div>
                    <div>{PERSONAL_INFO.location}</div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block text-zinc-300 hover:text-white underline underline-offset-4"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
});

export default Navbar;
