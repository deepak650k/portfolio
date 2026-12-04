import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle2, BrainCircuit, Binary, Globe2, Terminal, Database, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  const edu = educationData[0];

  const learningAreas = [
    {
      title: 'Artificial Intelligence & ML',
      icon: BrainCircuit,
      desc: 'Neural network fundamentals, predictive modeling, and generative AI workflows.',
    },
    {
      title: 'Data Structures & Algorithms',
      icon: Binary,
      desc: 'Algorithmic complexity, trees, graphs, dynamic programming, and problem solving.',
    },
    {
      title: 'Modern Web Engineering',
      icon: Globe2,
      desc: 'Component design, React, asynchronous JavaScript, and RESTful API integration.',
    },
    {
      title: 'Python Programming',
      icon: Terminal,
      desc: 'Object-oriented design, data scripting, automation, and core libraries.',
    },
    {
      title: 'Database Management & SQL',
      icon: Database,
      desc: 'Relational modeling, normalization, SQL querying, and storage fundamentals.',
    },
    {
      title: 'Developer Systems & Git',
      icon: BookOpen,
      desc: 'Version control workflows, CLI tooling, and structured engineering documentation.',
    },
  ];

  return (
    <section
      id="education"
      className="bg-[#f5f5f7] dark:bg-[#161617] text-[#1d1d1f] dark:text-[#f5f5f7] py-20 sm:py-24 border-t border-black/[0.05] dark:border-white/[0.06]"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#6e6e73] dark:text-[#86868b]">
            Academic Foundation
          </p>
          <h2 className="mt-2 text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08]">
            {edu.institution}.
          </h2>
          <p className="mt-2 text-[15px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6]">
            {edu.degree} in Computer Science &amp; Engineering · {edu.period}
          </p>
        </motion.div>

        <div className="rounded-[24px] bg-white dark:bg-[#1d1d1f] border border-black/[0.05] dark:border-white/[0.08] p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.06] dark:border-white/[0.08]">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] flex items-center justify-center shrink-0">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.015em]">
                  {edu.degree}
                </h3>
                <div className="text-sm text-[#0066cc] dark:text-[#2997ff]">
                  {edu.institution} · {edu.status}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 sm:gap-1 text-xs text-[#6e6e73] dark:text-[#86868b]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} /> {edu.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} /> {edu.location}
              </span>
            </div>
          </div>

          <p className="mt-6 text-[14px] sm:text-[15px] leading-relaxed text-[#424245] dark:text-[#d1d1d6]">
            {edu.description}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {learningAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="p-4 rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.06]"
                >
                  <Icon size={17} className="text-[#0071e3]" />
                  <h4 className="mt-3 text-sm font-semibold">{area.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                    {area.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-3">
            {edu.highlights.map((h) => (
              <div key={h} className="flex items-start gap-2 text-xs text-[#424245] dark:text-[#d1d1d6]">
                <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
