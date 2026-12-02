import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaAward, FaMapMarkerAlt, FaGraduationCap, FaBriefcase, FaServer, FaCode, FaMobileAlt, FaRobot } from 'react-icons/fa';
import { PERSONAL_INFO } from '../../utils/constants';

export const AboutImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-md mx-auto space-y-4 lg:sticky lg:top-24"
    >
      {/* Subtle Cosmic Halo */}
      <div className="absolute inset-0 bg-white/[0.04] rounded-3xl blur-2xl pointer-events-none" />

      {/* Main Image Frame */}
      <div className="relative bg-zinc-950/80 backdrop-blur-xl rounded-3xl p-3 border border-white/12 overflow-hidden shadow-2xl">
        <img
          src={PERSONAL_INFO.aboutImage || PERSONAL_INFO.profileImage}
          alt={PERSONAL_INFO.name}
          loading="lazy"
          className="w-full h-72 sm:h-80 object-cover rounded-2xl"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop';
          }}
        />
      </div>

      {/* Floating Info Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-zinc-950/75 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/[0.05] text-zinc-200 text-lg border border-white/10">
            <FaAward />
          </div>
          <div>
            <span className="text-xs font-bold text-zinc-100 block">7+ Months</span>
            <span className="text-[10px] font-mono text-zinc-400">Engineering</span>
          </div>
        </div>

        <div className="bg-zinc-950/75 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/[0.05] text-zinc-200 text-lg border border-white/10">
            <FaLaptopCode />
          </div>
          <div>
            <span className="text-xs font-bold text-zinc-100 block">4+ Projects</span>
            <span className="text-[10px] font-mono text-zinc-400">Production</span>
          </div>
        </div>
      </div>

      {/* Developer Profile Snapshot Card */}
      <div className="bg-zinc-950/75 backdrop-blur-xl p-4 rounded-2xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-300">
            Quick Profile
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available
          </span>
        </div>

        <div className="space-y-2 text-xs text-zinc-300">
          <div className="flex items-center gap-2.5">
            <FaMapMarkerAlt className="text-zinc-400 text-xs flex-shrink-0" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <FaGraduationCap className="text-zinc-400 text-xs flex-shrink-0" />
            <span>B.Tech CSE (AI) • PSCMRCET (7.82 GPA)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <FaBriefcase className="text-zinc-400 text-xs flex-shrink-0" />
            <span>Software Engineer @ GNCS Private Limited</span>
          </div>
        </div>
      </div>

      {/* Core Technology Pillars Card */}
      <div className="bg-zinc-950/75 backdrop-blur-xl p-4 rounded-2xl border border-white/10 space-y-3">
        <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block border-b border-white/10 pb-2">
          Core Pillars
        </span>
        <div className="grid grid-cols-2 gap-2 text-xs font-mono text-zinc-200">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
            <FaServer className="text-zinc-400 text-xs" />
            <span>Spring Boot</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
            <FaCode className="text-zinc-400 text-xs" />
            <span>React &amp; Node</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
            <FaMobileAlt className="text-zinc-400 text-xs" />
            <span>Flutter Apps</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
            <FaRobot className="text-zinc-400 text-xs" />
            <span>AI &amp; Python</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutImage;
