import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white dark:bg-[#1d1d1f] border border-black/[0.08] dark:border-white/[0.12] shadow-2xl p-6 sm:p-10 text-[#1d1d1f] dark:text-[#f5f5f7]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Apple Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#e8e8ed] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] hover:opacity-80 flex items-center justify-center transition-opacity"
          aria-label="Close modal"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="text-[12px] font-medium text-[#0066cc] dark:text-[#2997ff]">
            {project.category}
          </div>
          <h3 id="project-modal-title" className="mt-1 text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-[#6e6e73] dark:text-[#86868b]">
            Engineered by {personalInfo.name} · {personalInfo.college}
          </p>
        </div>

        {/* Description */}
        <p className="mt-5 text-[15px] leading-relaxed text-[#424245] dark:text-[#d1d1d6]">
          {project.fullDescription || project.shortDescription}
        </p>

        {/* Metrics Strip */}
        {project.metrics && (
          <div className="mt-5 p-3.5 rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.05] dark:border-white/[0.08] flex items-center gap-2.5 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span>{project.metrics}</span>
          </div>
        )}

        {/* Key Features */}
        {project.features && (
          <div className="mt-6">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b] mb-3">
              Key Capabilities
            </h4>
            <div className="space-y-2.5">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 text-[13px] sm:text-[14px] text-[#424245] dark:text-[#d1d1d6]"
                >
                  <CheckCircle2 size={16} className="text-[#0071e3] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stack */}
        <div className="mt-6">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b] mb-2.5">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-medium bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-normal bg-[#0071e3] hover:bg-[#0077ed] text-white transition-colors"
              >
                <ExternalLink size={15} />
                <span>Open Live Demo</span>
              </a>
            )}
            <a
              href={project.github || personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-normal border border-[#d2d2d7] dark:border-[#424245] hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors"
            >
              <Github size={15} />
              <span>Source Code</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-normal text-[#0066cc] dark:text-[#2997ff] hover:underline"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
}
