import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaLightbulb, FaExclamationCircle, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import TechStack from './TechStack';
import FeatureList from './FeatureList';
import ArchitectureCard from './ArchitectureCard';
import ProjectGallery from './ProjectGallery';

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  const repoUrl = project.githubFrontend || project.github || project.githubUrl;
  const liveUrl = project.demo || project.liveUrl;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md p-4 sm:p-6 lg:p-8 flex items-center justify-center">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Container (3d-portfolio sticky header modal style) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#070a13] border border-white/15 rounded-3xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-30 bg-[#070a13]/90 backdrop-blur-xl px-6 sm:px-8 py-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded bg-zinc-100 text-zinc-950">
                  {project.category}
                </span>
                {project.duration && (
                  <span className="text-xs font-mono text-zinc-400">
                    {project.duration}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/[0.04] text-xs font-mono text-zinc-200 hover:bg-white/10 transition-colors"
                >
                  <FaGithub />
                  <span>Source</span>
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-100 text-zinc-950 text-xs font-mono font-semibold hover:bg-white transition-colors"
                >
                  <span>Visit</span>
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
              )}
              <button
                onClick={onClose}
                className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                aria-label="Close Case Study"
              >
                <FaTimes className="text-base" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-7">
            {/* Banner Image */}
            <div className="rounded-2xl overflow-hidden aspect-video max-h-80 ring-1 ring-white/12">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Technology Stack */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">
                Frontend / Backend Stack
              </span>
              <TechStack technologies={project.technologies} />
            </div>

            {/* Project Overview */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                Overview
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.fullDescription || project.shortDescription}
              </p>
            </div>

            {/* Problem & Solution Cards */}
            {project.problem && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-zinc-200 text-xs font-mono uppercase tracking-wider">
                    <FaExclamationCircle className="text-zinc-400" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/15 space-y-2">
                  <div className="flex items-center gap-2 text-zinc-100 text-xs font-mono uppercase tracking-wider">
                    <FaLightbulb className="text-zinc-300" />
                    <span>Engineering Solution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            )}

            {/* System Architecture */}
            <ArchitectureCard architecture={project.architecture} />

            {/* Key Features */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                Key Features
              </h3>
              <FeatureList features={project.features} />
            </div>

            {/* Technical Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                  Technical Challenges &amp; Solutions
                </h3>
                <div className="space-y-2.5">
                  {project.challenges.map((c, idx) => (
                    <div
                      key={idx}
                      className="bg-white/[0.02] p-4 rounded-2xl border border-white/10 space-y-1"
                    >
                      <span className="text-xs font-bold text-zinc-100 block">
                        {c.title}
                      </span>
                      <span className="text-xs text-zinc-400 leading-relaxed block">
                        {c.solution}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Screenshot Gallery */}
            <ProjectGallery images={project.images} />

            {/* Dual Repo Footer if Frontend + Backend exist */}
            {project.githubBackend && (
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
                <a
                  href={project.githubFrontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-xs font-mono text-zinc-200 hover:bg-white/10 transition-colors"
                >
                  <FaGithub />
                  <span>Frontend Repo</span>
                </a>
                <a
                  href={project.githubBackend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-xs font-mono text-zinc-200 hover:bg-white/10 transition-colors"
                >
                  <FaGithub />
                  <span>Backend Repo</span>
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
