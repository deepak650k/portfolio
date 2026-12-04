import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Palette,
  FileCode,
  Terminal,
  Brain,
  Sparkles,
  Globe,
  Zap,
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const iconMap = {
  Code2,
  Palette,
  FileCode,
  Terminal,
  Brain,
  Sparkles,
  Globe,
  Zap,
};

const domainLabels = {
  HTML: 'Semantic Architecture',
  CSS: 'Layout & Design Systems',
  JavaScript: 'Frontend & Async Logic',
  Python: 'Core Scripting & AI',
  'Artificial Intelligence': 'ML Foundations',
  'Generative AI': 'LLMs & Prompt Engineering',
  'Web Development': 'Full-Stack Applications',
  'Digital Productivity': 'Automation & Tooling',
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', 'Frontend', 'AI & Data', 'Core', 'Productivity'];

  const filteredSkills = skillsData.filter((skill) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Frontend')
      return ['HTML', 'CSS', 'JavaScript', 'Web Development'].includes(skill.name);
    if (activeFilter === 'AI & Data')
      return ['Artificial Intelligence', 'Generative AI'].includes(skill.name);
    if (activeFilter === 'Core')
      return ['Python', 'JavaScript'].includes(skill.name);
    if (activeFilter === 'Productivity')
      return skill.name === 'Digital Productivity';
    return true;
  });

  return (
    <section
      id="skills"
      className="bg-[#f5f5f7] dark:bg-[#161617] text-[#1d1d1f] dark:text-[#f5f5f7] py-20 sm:py-24 border-t border-black/[0.05] dark:border-white/[0.06]"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#6e6e73] dark:text-[#86868b]">
            Technical Capabilities
          </p>
          <h2 className="mt-2 text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08]">
            Core Stack &amp; Domains.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6]">
            Practical foundations across modern web architecture, Python engineering, and applied generative AI.
          </p>

          {/* Clean Segmented Filter */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-white dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-[12px] sm:text-[13px] transition-all ${
                  activeFilter === cat
                    ? 'bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-[#1d1d1f] font-medium'
                    : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All (8)' : cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Clean Apple Spec Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const Icon = iconMap[skill.icon] || Code2;
              const domainLabel = domainLabels[skill.name] || skill.category;
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: idx * 0.02 }}
                  className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/[0.05] dark:border-white/[0.08] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-9 h-9 rounded-xl bg-[#f5f5f7] dark:bg-white/[0.06] text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center">
                        <Icon size={18} strokeWidth={1.75} />
                      </div>
                      <span className="text-[11px] font-normal text-[#6e6e73] dark:text-[#86868b]">
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-black/[0.05] dark:border-white/[0.07] text-[11px] font-medium text-[#0066cc] dark:text-[#2997ff]">
                    {domainLabel}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
