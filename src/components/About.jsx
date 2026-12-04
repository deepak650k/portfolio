import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code2, Clock, Target, ArrowUpRight, MapPin, GraduationCap } from 'lucide-react';
import { personalInfo, codingProfiles } from '../data/portfolioData';

export default function About() {
  const pillars = [
    {
      icon: Cpu,
      title: 'Applied Artificial Intelligence',
      description:
        'Integrating large language models, structured prompt pipelines, and deterministic guardrails into reliable user-facing applications.',
    },
    {
      icon: Code2,
      title: 'Frontend Architecture',
      description:
        'Building accessible, responsive web interfaces with React, Next.js, TypeScript, and Tailwind CSS with disciplined state management.',
    },
    {
      icon: Clock,
      title: 'Productivity Engineering',
      description:
        'Designing low-friction task triage, scheduling constraints, and workflow automation systems backed by automated test suites.',
    },
    {
      icon: Target,
      title: 'Production Iteration',
      description:
        'Shipping end-to-end deployments on Vercel, verifying edge cases with automated tests, and refining interfaces for clarity.',
    },
  ];

  return (
    <section
      id="about"
      className="bg-white dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] py-20 sm:py-24 border-t border-black/[0.05] dark:border-white/[0.06]"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-6">
        {/* Two-Column Executive Bio & Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#6e6e73] dark:text-[#86868b]">
              Background
            </p>
            <h2 className="mt-2 text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.08]">
              Engineering with clarity and purpose.
            </h2>

            <div className="mt-6 space-y-3 text-[13px] text-[#6e6e73] dark:text-[#a1a1a6]">
              <div className="flex items-center gap-2.5">
                <GraduationCap size={16} className="text-[#0071e3] shrink-0" />
                <span>{personalInfo.college} · B.Tech CSE (2026–2030)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin size={16} className="text-[#0071e3] shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-7 space-y-4 text-[15px] sm:text-[16px] leading-relaxed text-[#424245] dark:text-[#d1d1d6]"
          >
            <p>{personalInfo.shortBio}</p>
            <p>{personalInfo.extendedBio}</p>
          </motion.div>
        </div>

        {/* 4 Engineering Principles */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] p-6 sm:p-7 border border-black/[0.04] dark:border-white/[0.07]"
              >
                <Icon size={20} className="text-[#0071e3]" strokeWidth={1.75} />
                <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13px] sm:text-[14px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Coding Profiles Directory */}
        <div className="mt-14 pt-12 border-t border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h3 className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em]">
                Developer Profiles
              </h3>
              <p className="text-xs sm:text-sm text-[#6e6e73] dark:text-[#86868b]">
                Consistent practice in Data Structures, Algorithms, and Open Source repositories.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {codingProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] p-5 border border-black/[0.04] dark:border-white/[0.07] hover:border-[#0071e3]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#6e6e73] dark:text-[#86868b]">
                      {profile.badge}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#86868b] group-hover:text-[#0071e3] transition-colors"
                    />
                  </div>
                  <h4 className="mt-3 text-[16px] font-semibold tracking-[-0.01em] group-hover:text-[#0066cc] dark:group-hover:text-[#2997ff] transition-colors">
                    {profile.name}
                  </h4>
                  <div className="text-xs font-mono text-[#6e6e73] dark:text-[#86868b] mt-0.5">
                    @{profile.username}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-black/[0.05] dark:border-white/[0.07] text-[12px] text-[#6e6e73] dark:text-[#a1a1a6]">
                  {profile.role}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
