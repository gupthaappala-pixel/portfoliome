import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export const ProjectCard = memo(({ project, index, onViewCaseStudy }) => {
  const repoUrl = project.githubFrontend || project.github || project.githubUrl;
  const liveUrl = project.demo || project.liveUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 6) * 0.08, duration: 0.5 }}
    >
      <div
        onClick={() => onViewCaseStudy && onViewCaseStudy(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && onViewCaseStudy) {
            e.preventDefault();
            onViewCaseStudy(project);
          }
        }}
        className="group relative aspect-[4/3] sm:aspect-[3/2] w-full rounded-2xl overflow-hidden bg-zinc-950 ring-1 ring-white/12 hover:ring-white/35 transition-all duration-500 cursor-pointer shadow-2xl"
      >
        {/* Full-bleed Preview Image (3d-portfolio projects.tsx signature) */}
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] group-hover:scale-[1.09] transition-transform duration-700 ease-out"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop';
          }}
        />

        {/* Top Bar: Featured indicator + Quick External Links */}
        <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
          {project.featured ? (
            <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-zinc-200">
              Featured
            </span>
          ) : (
            <span />
          )}

          <div
            className="flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 transition-colors text-xs"
                title="Source Repository"
              >
                <FaGithub />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 transition-colors text-[11px]"
                title="Live Deployment"
              >
                <FaExternalLinkAlt />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Cosmic Gradient Overlay & Metadata */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070e] via-[#05070e]/85 to-transparent pointer-events-none" />

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 flex flex-col justify-end gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold bg-zinc-100 text-zinc-950 rounded-md px-2 py-0.5">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
              <span>Inspect</span>
              <FaArrowRight className="text-[9px]" />
            </span>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight line-clamp-1">
              {project.title}
            </h3>
            <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default ProjectCard;
