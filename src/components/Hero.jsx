import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 48, behavior: 'smooth' });
  };

  const highlights = [
    {
      label: 'Flagship Build',
      value: 'ChronoTriage AI',
      detail: 'Next.js 16 · 71 Vitest Checks',
    },
    {
      label: 'Core Stack',
      value: 'Python, React & TypeScript',
      detail: 'Applied AI & Full-Stack Web',
    },
    {
      label: 'Education',
      value: 'JECRC University',
      detail: 'B.Tech CSE · 2026–2030',
    },
    {
      label: 'Availability',
      value: 'Open to Internships',
      detail: 'Jaipur, IN · Remote Ready',
    },
  ];

  return (
    <section
      id="hero"
      className="relative bg-black text-[#f5f5f7] pt-28 sm:pt-36 pb-20 sm:pb-24 overflow-hidden"
    >
      {/* Subtle architectural radial lighting */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(41, 151, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 45%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-[980px] mx-auto px-5 sm:px-6 text-center">
        {/* Disciplined Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.14em] text-[#86868b]"
        >
          Software &amp; AI Engineering · Jaipur, India
        </motion.p>

        {/* Authoritative Apple Display H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-[44px] sm:text-[64px] lg:text-[74px] font-semibold tracking-[-0.035em] leading-[1.04] apple-titanium-text"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Executive Positioning Statement */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-4 max-w-2xl mx-auto text-[19px] sm:text-[24px] font-normal tracking-[-0.015em] leading-[1.3] text-[#d1d1d6]"
        >
          Computer science undergraduate engineering applied AI systems, deterministic productivity tools, and clean web architecture.
        </motion.p>

        {/* Primary & Secondary Apple Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo('flagship')}
            className="px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] active:scale-[0.98] text-white text-[15px] font-normal transition-all"
          >
            View Selected Work
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="px-6 py-2.5 rounded-full border border-white/25 hover:border-white/50 hover:bg-white/[0.06] text-[#f5f5f7] active:scale-[0.98] text-[15px] font-normal transition-all inline-flex items-center gap-1.5"
          >
            <span>Curriculum Vitae</span>
            <ChevronRight size={15} className="text-[#86868b]" />
          </button>
        </motion.div>

        {/* Direct Professional Profiles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.24 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[13px] text-[#86868b]"
        >
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#f5f5f7] transition-colors"
          >
            <Github size={14} />
            <span>github.com/{personalInfo.github}</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#f5f5f7] transition-colors"
          >
            <Linkedin size={14} />
            <span>linkedin.com/in/{personalInfo.linkedin}</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#f5f5f7] transition-colors"
          >
            <Mail size={14} />
            <span>{personalInfo.email}</span>
          </a>
        </motion.div>

        {/* Executive Engineering Snapshot Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.1] rounded-2xl overflow-hidden border border-white/[0.1] text-left"
        >
          {highlights.map((item) => (
            <div
              key={item.label}
              className="bg-[#0a0a0c] p-6 flex flex-col justify-between"
            >
              <div className="text-[11px] font-medium uppercase tracking-wider text-[#86868b]">
                {item.label}
              </div>
              <div className="mt-2.5 text-[16px] font-semibold tracking-[-0.015em] text-[#f5f5f7]">
                {item.value}
              </div>
              <div className="mt-1 text-[12px] text-[#a1a1a6]">
                {item.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
