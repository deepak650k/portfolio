import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Github, ArrowUpRight, MessageSquareCode, Sparkles, Timer, Laptop } from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects({ selectedProject, setSelectedProject }) {
  const [localProject, setLocalProject] = useState(null);
  const activeProject = selectedProject !== undefined ? selectedProject : localProject;
  const openProject = setSelectedProject || setLocalProject;

  const promoOrder = [
    'ai-chatbot-assistant',
    'ai-website-project',
    'student-productivity-project',
    'portfolio-website',
  ];
  const promoProjects = projectsData
    .filter((p) => p.id !== 'chronotriage-ai')
    .sort((a, b) => promoOrder.indexOf(a.id) - promoOrder.indexOf(b.id));

  const tileMeta = {
    'ai-chatbot-assistant': {
      bg: 'bg-[#111113] text-[#f5f5f7] border-white/[0.08]',
      subColor: 'text-[#a1a1a6]',
      linkColor: 'text-[#2997ff]',
      eyebrow: 'Conversational AI · Webhooks & NLP',
      summary: 'Multi-turn intent classification with custom knowledge retrieval and sub-second response latency.',
    },
    'ai-website-project': {
      bg: 'bg-[#f5f5f7] dark:bg-[#161617] text-[#1d1d1f] dark:text-[#f5f5f7] border-black/[0.05] dark:border-white/[0.08]',
      subColor: 'text-[#6e6e73] dark:text-[#a1a1a6]',
      linkColor: 'text-[#0066cc] dark:text-[#2997ff]',
      eyebrow: 'Generative AI · Python & React',
      summary: 'Context-aware prompt orchestration and markdown streaming built with resilient REST fallbacks.',
    },
    'student-productivity-project': {
      bg: 'bg-[#f5f5f7] dark:bg-[#161617] text-[#1d1d1f] dark:text-[#f5f5f7] border-black/[0.05] dark:border-white/[0.08]',
      subColor: 'text-[#6e6e73] dark:text-[#a1a1a6]',
      linkColor: 'text-[#0066cc] dark:text-[#2997ff]',
      eyebrow: 'Productivity Systems · Offline-First',
      summary: 'Zero-friction Eisenhower priority boards, Pomodoro focus tracking, and persistent local analytics.',
    },
    'portfolio-website': {
      bg: 'bg-[#111113] text-[#f5f5f7] border-white/[0.08]',
      subColor: 'text-[#a1a1a6]',
      linkColor: 'text-[#2997ff]',
      eyebrow: 'Design Engineering · React & Vite',
      summary: 'Editorial layout system with Spotlight quick navigation, ATS vector resume export, and 60 FPS motion.',
    },
  };

  const renderPreview = (id) => {
    if (id === 'ai-chatbot-assistant') {
      return (
        <div className="mt-auto pt-7 w-full max-w-[360px] mx-auto">
          <div className="rounded-t-2xl border border-b-0 border-white/10 bg-[#1a1a1d] p-4 pb-6 space-y-2.5 text-left">
            <div className="flex items-center justify-between text-[11px] text-[#86868b] pb-2 border-b border-white/[0.07]">
              <span className="inline-flex items-center gap-1.5 text-[#f5f5f7] font-medium">
                <MessageSquareCode size={13} className="text-[#2997ff]" />
                Intent Pipeline
              </span>
              <span className="font-mono text-[10px]">98% Accuracy</span>
            </div>
            <div className="bg-white/[0.06] rounded-xl px-3.5 py-2 text-xs text-[#d1d1d6]">
              Query: Summarize engineering projects &amp; tech stack.
            </div>
            <div className="bg-[#0071e3]/20 border border-[#0071e3]/30 rounded-xl px-3.5 py-2 text-xs text-[#f5f5f7]">
              Routed via webhook → retrieved structured project context in 340ms.
            </div>
          </div>
        </div>
      );
    }

    if (id === 'ai-website-project') {
      return (
        <div className="mt-auto pt-7 w-full max-w-[360px] mx-auto">
          <div className="rounded-t-2xl border border-b-0 border-black/[0.07] dark:border-white/10 bg-white dark:bg-[#0d0d0f] p-4 pb-6 text-left">
            <div className="flex items-center justify-between text-xs font-medium mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} className="text-[#0071e3]" />
                Prompt Orchestration
              </span>
              <span className="font-mono text-[10px] text-[#6e6e73] dark:text-[#86868b]">REST API</span>
            </div>
            <div className="p-3 rounded-xl bg-[#f5f5f7] dark:bg-[#1c1c1e] text-[11px] font-mono text-[#424245] dark:text-[#a1a1a6]">
              system.context → structured_summary(md)
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Python', 'React', 'Generative AI', 'Tailwind'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f5f5f7] dark:bg-[#1c1c1e] text-[#424245] dark:text-[#d1d1d6]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (id === 'student-productivity-project') {
      return (
        <div className="mt-auto pt-7 w-full max-w-[360px] mx-auto">
          <div className="rounded-t-2xl border border-b-0 border-black/[0.07] dark:border-white/10 bg-white dark:bg-[#0d0d0f] p-4 pb-6 text-left space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Timer size={13} className="text-[#0071e3]" />
                Focus Session · 25:00
              </span>
              <span className="font-mono text-[10px] text-[#6e6e73] dark:text-[#86868b]">LocalStorage</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-lg bg-[#f5f5f7] dark:bg-[#1c1c1e]">
                <div className="font-medium">Priority Matrix</div>
                <div className="text-[#6e6e73] dark:text-[#86868b] mt-0.5">Q1 · Active Tasks</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#f5f5f7] dark:bg-[#1c1c1e]">
                <div className="font-medium">Completion Rate</div>
                <div className="text-[#6e6e73] dark:text-[#86868b] mt-0.5">Weekly Metrics</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mt-auto pt-7 w-full max-w-[360px] mx-auto">
        <div className="rounded-t-2xl border border-b-0 border-white/10 bg-[#1a1a1d] p-4 pb-6 text-left">
          <div className="flex items-center justify-between text-[11px] text-[#86868b] mb-3">
            <span className="inline-flex items-center gap-1.5 text-[#f5f5f7] font-medium">
              <Laptop size={13} className="text-[#2997ff]" />
              er-deepak-kmt.vercel.app
            </span>
            <span className="font-mono text-[10px]">ATS PDF</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['React 18', 'Tailwind CSS', 'Vite Build'].map((item) => (
              <div
                key={item}
                className="py-2 px-2 rounded-lg bg-white/[0.04] border border-white/[0.07] text-center text-[10px] text-[#d1d1d6]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="bg-white dark:bg-black py-16 sm:py-20 px-4 sm:px-6 border-t border-black/[0.05] dark:border-white/[0.06]">
      <div className="max-w-[1160px] mx-auto">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#6e6e73] dark:text-[#86868b]">
            Selected Engineering Work
          </p>
          <h2 className="mt-2 text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] dark:text-[#f5f5f7]">
            Projects &amp; Case Studies.
          </h2>
        </div>

        {/* 2-Column Apple Editorial Promo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {promoProjects.map((project, index) => {
            const meta = tileMeta[project.id] || {
              bg: 'bg-[#f5f5f7] dark:bg-[#161617] text-[#1d1d1f] dark:text-[#f5f5f7] border-black/[0.05]',
              subColor: 'text-[#6e6e73]',
              linkColor: 'text-[#0066cc] dark:text-[#2997ff]',
              eyebrow: project.category,
              summary: project.shortDescription,
            };

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className={`${meta.bg} rounded-[24px] border pt-10 sm:pt-12 px-6 sm:px-10 min-h-[440px] sm:min-h-[470px] flex flex-col items-center text-center overflow-hidden transition-colors`}
              >
                <p className={`text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.08em] ${meta.subColor}`}>
                  {meta.eyebrow}
                </p>

                <h3 className="mt-1.5 text-[24px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.12] max-w-md">
                  {project.title}
                </h3>

                <p className={`mt-2.5 text-[14px] sm:text-[15px] leading-relaxed max-w-md ${meta.subColor}`}>
                  {meta.summary}
                </p>

                <div className="mt-5 flex items-center justify-center gap-5 text-[14px] sm:text-[15px]">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className={`${meta.linkColor} hover:underline inline-flex items-center gap-0.5 font-normal`}
                  >
                    <span>Case Study</span>
                    <ChevronRight size={15} />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${meta.linkColor} hover:underline inline-flex items-center gap-1 font-normal`}
                    >
                      <span>Repository</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                {renderPreview(project.id)}
              </motion.article>
            );
          })}
        </div>

        {/* Clean Repository Directory Link */}
        <div className="mt-10 text-center">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] text-[#0066cc] dark:text-[#2997ff] hover:underline"
          >
            <Github size={15} />
            <span>View all repositories on GitHub (@{personalInfo.github})</span>
            <ChevronRight size={14} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => openProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
