import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaFileAlt } from 'react-icons/fa';
import { HERO_DATA, HERO_SOCIALS } from './heroData';
import SkillKeyboard3D from './SkillKeyboard3D';
import { scrollToElement } from '../../utils/helpers';

export const Hero = () => {
  const [showHint, setShowHint] = useState(false);
  const sequence = HERO_DATA.titles.flatMap((title) => [title, 2200]);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Column — 3d-portfolio Stacked Display Typography & Monochrome Actions */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="font-mono text-sm sm:text-base uppercase tracking-[0.25em] text-zinc-400 mb-3"
          >
            {HERO_DATA.greeting}
          </motion.p>

          {/* Giant Stacked Unbounded Name with Hover Tooltip */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(12px)', y: 18 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative"
            onMouseEnter={() => setShowHint(true)}
            onMouseLeave={() => setShowHint(false)}
          >
            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="hidden sm:block absolute -top-10 left-0 px-3 py-1 rounded-lg bg-zinc-100 text-zinc-950 font-mono text-xs font-semibold shadow-xl whitespace-nowrap"
              >
                psst... press keys on your keyboard to play! ⌨️
              </motion.div>
            )}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-[3.5rem] leading-[1.06] tracking-tight text-zinc-100 text-edge-outline uppercase cursor-default">
              APPALA LOHITH
              <br />
              VENKATA GUPTHA
            </h1>
          </motion.div>

          {/* Dynamic Tagline */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 text-base sm:text-xl font-medium text-zinc-300 min-h-[2rem]"
          >
            <span>A </span>
            <TypeAnimation
              sequence={sequence}
              wrapper="span"
              speed={52}
              repeat={Infinity}
              className="text-white font-semibold underline decoration-white/25 underline-offset-4"
            />
          </motion.div>

          {/* Concise Bio */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed"
          >
            {HERO_DATA.description}
          </motion.p>

          {/* 3d-portfolio Monochrome CTA Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-col gap-3 w-full sm:w-fit"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to="/resume"
                className="cursor-can-hover inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-zinc-100 text-zinc-950 font-semibold text-sm hover:bg-white transition-all shadow-[0_0_30px_-8px_rgba(255,255,255,0.5)]"
              >
                <FaFileAlt className="text-xs" />
                <span>Resume</span>
              </Link>

              <button
                type="button"
                onClick={() => scrollToElement('contact')}
                className="cursor-can-hover inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/12 text-zinc-100 font-semibold text-sm transition-all cursor-pointer"
              >
                Hire Me
              </button>
            </div>

            {/* Monochrome Square Social Dock (3d-portfolio style) */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
              {HERO_SOCIALS.map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    title={soc.name}
                    className="cursor-can-hover w-10 h-10 rounded-xl border border-white/12 bg-white/5 hover:bg-zinc-100 hover:text-zinc-950 text-zinc-300 flex items-center justify-center transition-all duration-200"
                  >
                    <Icon className="text-base" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Column — Interactive 3D Mechanical Skill Keyboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          className="lg:col-span-6 flex items-center justify-center z-10"
        >
          <SkillKeyboard3D />
        </motion.div>
      </div>

      {/* Bottom Scroll Down Mouse Indicator (3d-portfolio ScrollDownIcon) */}
      <motion.button
        type="button"
        onClick={() => scrollToElement('skills')}
        aria-label="Scroll down to Skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="cursor-can-hover hidden sm:flex flex-col items-center gap-2 mx-auto mt-10 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
      >
        <div className="w-6 h-10 rounded-full border-2 border-current flex justify-center p-1">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-current"
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
      </motion.button>
    </section>
  );
};

export default Hero;
