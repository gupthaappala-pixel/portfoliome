import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaPaperPlane } from 'react-icons/fa';
import { ABOUT_DATA, HIGHLIGHTS, STRENGTHS } from './aboutData';
import HighlightCard from './HighlightCard';
import Stats from './Stats';
import { Button } from '../common/Button';
import { scrollToElement } from '../../utils/helpers';

export const AboutContent = () => {
  return (
    <div className="space-y-8">
      {/* Story */}
      <div className="space-y-4">
        <motion.h3
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl font-bold text-zinc-100"
        >
          Full-Stack Engineer &amp; Systems Builder
        </motion.h3>

        {ABOUT_DATA.story.map((paragraph, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * idx }}
            className="text-zinc-300 text-base leading-relaxed"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      {/* Checkmarks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
        {ABOUT_DATA.checkmarks.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-zinc-300">
            <FaCheckCircle className="text-zinc-200 text-xs flex-shrink-0" />
            <span className="text-xs font-mono">{item}</span>
          </div>
        ))}
      </div>

      {/* Highlights Grid */}
      <div className="space-y-3 pt-4">
        <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
          Core Focus Areas
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HIGHLIGHTS.map((h, index) => (
            <HighlightCard key={h.id} highlight={h} index={index} />
          ))}
        </div>
      </div>

      {/* Engineering Strength Cards */}
      <div className="space-y-3 pt-2">
        <h4 className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
          Engineering Approach &amp; Strengths
        </h4>
        <div className="flex flex-wrap gap-2">
          {STRENGTHS.map((strength) => {
            const Icon = strength.icon;
            return (
              <span
                key={strength.name}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/75 border border-white/10 text-xs font-mono text-zinc-200"
              >
                <Icon className="text-zinc-400 text-xs" />
                <span>{strength.name}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Statistics */}
      <Stats />

      {/* CTA Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-zinc-950/80 backdrop-blur-xl p-6 rounded-3xl border border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-2xl"
      >
        <div>
          <h4 className="text-lg font-bold text-zinc-100">{ABOUT_DATA.ctaText}</h4>
          <p className="text-xs font-mono text-zinc-400 mt-1">
            Available for full-time engineering roles, contracts &amp; collaborations.
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          icon={FaPaperPlane}
          onClick={() => scrollToElement('contact')}
        >
          Contact Me
        </Button>
      </motion.div>
    </div>
  );
};

export default AboutContent;
