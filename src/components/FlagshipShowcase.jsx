import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Mic, ShieldCheck, Calendar, CheckCircle2, Clock, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function FlagshipShowcase({ onSelectProject }) {
  const flagship = projectsData.find((p) => p.id === 'chronotriage-ai') || projectsData[0];
  const [activeBucket, setActiveBucket] = useState('must');

  const buckets = {
    must: {
      label: 'Must Do',
      pill: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20',
      tasks: [
        { title: 'DSA Graph Traversal Lab', due: 'Today · 2.0 hrs', tag: 'Critical Path' },
        { title: 'Next.js API Validation Patch', due: 'Tomorrow · 1.5 hrs', tag: 'High Priority' },
      ],
    },
    later: {
      label: 'Schedule Later',
      pill: 'bg-[#0071e3]/10 text-[#0066cc] dark:text-[#2997ff] border-[#0071e3]/20',
      tasks: [
        { title: 'Generative AI Prompt Architecture', due: 'Thu · 1.0 hr', tag: 'Scheduled' },
        { title: 'System Design Case Review', due: 'Sat · 2.0 hrs', tag: 'Deep Work' },
      ],
    },
    skip: {
      label: 'Safe to Skip',
      pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
      tasks: [
        { title: 'Optional UI Polish Pass', due: 'Low Impact', tag: 'Deferred' },
        { title: 'Non-Critical Reading Queue', due: 'Next Week', tag: 'Protected' },
      ],
    },
  };

  const specs = [
    { k: 'Framework', v: 'Next.js 16 · TypeScript' },
    { k: 'Verification', v: '71 Vitest Automated Tests' },
    { k: 'Auth & Sync', v: 'Stateless HMAC Email OTP' },
    { k: 'Voice Interface', v: 'Web Speech API Briefings' },
  ];

  return (
    <section
      id="flagship"
      className="bg-[#f5f5f7] dark:bg-[#161617] text-[#1d1d1f] dark:text-[#f5f5f7] pt-20 sm:pt-28 pb-0 border-t border-black/[0.04] dark:border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#6e6e73] dark:text-[#86868b]"
        >
          Featured Engineering Case Study
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-2 text-[36px] sm:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06]"
        >
          {flagship.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="mt-3 max-w-2xl mx-auto text-[16px] sm:text-[19px] leading-relaxed text-[#424245] dark:text-[#a1a1a6]"
        >
          A deterministic deadline-triage and workload-forecasting system engineered with stateless email OTP authentication, weekly hour-limit enforcement, and voice briefings.
        </motion.p>

        {/* Action Pills */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onSelectProject?.(flagship)}
            className="px-5 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] sm:text-[15px] font-normal transition-all"
          >
            Read Case Study
          </button>
          {flagship.demo && (
            <a
              href={flagship.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full border border-[#0066cc] dark:border-[#2997ff] text-[#0066cc] dark:text-[#2997ff] hover:bg-[#0071e3] hover:text-white hover:border-[#0071e3] text-[14px] sm:text-[15px] font-normal transition-all inline-flex items-center gap-1"
            >
              <span>Live Deployment</span>
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>

        {/* Architecture Spec Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-[840px] mx-auto">
          {specs.map((s) => (
            <div
              key={s.k}
              className="rounded-xl bg-white/80 dark:bg-[#1d1d1f] border border-black/[0.05] dark:border-white/[0.08] px-4 py-3"
            >
              <div className="text-[11px] text-[#6e6e73] dark:text-[#86868b]">{s.k}</div>
              <div className="mt-0.5 text-[13px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                {s.v}
              </div>
            </div>
          ))}
        </div>

        {/* Clean Interactive Application Window */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 mx-auto max-w-[840px] rounded-t-[24px] bg-[#1d1d1f] p-2.5 sm:p-3.5 pb-0 shadow-[0_-18px_60px_-20px_rgba(0,0,0,0.18)] border border-b-0 border-black/10 dark:border-white/15"
        >
          <div className="rounded-t-[16px] bg-white dark:bg-[#0d0d0f] border border-b-0 border-black/5 dark:border-white/10 overflow-hidden text-left">
            <div className="px-5 py-3.5 border-b border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] flex items-center justify-center">
                  <Clock size={14} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                    ChronoTriage AI — Interactive Preview
                  </div>
                  <div className="text-[10px] text-[#6e6e73] dark:text-[#86868b] font-mono">
                    chronotriage-ai.vercel.app
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-[#f5f5f7] dark:bg-[#1c1c1e] p-1 rounded-full">
                {Object.entries(buckets).map(([key, b]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveBucket(key)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                      activeBucket === key
                        ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                        : 'text-[#6e6e73] dark:text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-7 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#6e6e73] dark:text-[#86868b] mb-1">
                  <span className="font-medium uppercase tracking-wider text-[10px]">
                    Triage Queue · {buckets[activeBucket].label}
                  </span>
                  <span>Deterministic Rule Engine</span>
                </div>

                {buckets[activeBucket].tasks.map((task) => (
                  <div
                    key={task.title}
                    className="p-3.5 rounded-xl bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 size={15} className="text-[#0071e3] shrink-0" />
                      <div>
                        <div className="text-xs sm:text-sm font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                          {task.title}
                        </div>
                        <div className="text-[11px] text-[#6e6e73] dark:text-[#86868b]">
                          {task.due}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-medium px-2.5 py-0.5 rounded-full border ${buckets[activeBucket].pill}`}>
                      {task.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="md:col-span-5 space-y-3">
                <div className="p-4 rounded-xl bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.06]">
                  <div className="flex items-center justify-between text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-[#0071e3]" />
                      4-Week Capacity Forecast
                    </span>
                    <span className="font-mono text-[#0071e3]">14h / 18h</span>
                  </div>
                  <div className="mt-2.5 h-1.5 rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
                    <div className="h-full w-[78%] rounded-full bg-[#0071e3]" />
                  </div>
                  <div className="mt-2 text-[11px] text-[#6e6e73] dark:text-[#86868b]">
                    4.0h weekly buffer preserved against overload.
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-1.5">
                      <Mic size={13} className="text-[#0071e3]" />
                      ChronoBot Voice Briefing
                    </div>
                    <div className="text-[11px] text-[#6e6e73] dark:text-[#86868b] mt-0.5">
                      Dictation &amp; speed-selectable schedule audio
                    </div>
                  </div>
                  <ShieldCheck size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
