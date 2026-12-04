import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BookOpen,
  Trophy,
  Sparkles,
  Medal,
  Users,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

const iconMap = {
  Award,
  BookOpen,
  Trophy,
  Sparkles,
  Medal,
  Users,
};

export default function Achievements() {
  const [activeCategory, setActiveCategory] = useState('All');
  const scrollRef = useRef(null);

  const categories = ['All', 'Certifications', 'Hackathons', 'Courses', 'Awards', 'Other achievements'];

  const filteredItems = achievementsData.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.type === activeCategory;
  });

  const scrollCarousel = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section
      id="achievements"
      className="bg-[#111113] text-[#f5f5f7] py-20 sm:py-24 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#86868b]">
            Credentials &amp; Milestones
          </p>
          <h2 className="mt-2 text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08] apple-titanium-text">
            Certifications &amp; Honors.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#a1a1a6]">
            Completed specializations, technical hackathons, and ongoing open-source involvement.
          </p>

          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-[#1d1d1f] border border-white/[0.08]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] transition-all ${
                  activeCategory === cat
                    ? 'bg-[#f5f5f7] text-[#1d1d1f] font-medium'
                    : 'text-[#a1a1a6] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Horizontal Scrollable Showcase */}
      <div className="mt-10 relative max-w-[1160px] mx-auto px-5 sm:px-6">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const Icon = iconMap[item.icon] || Award;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28 }}
                  className="snap-start shrink-0 w-[300px] sm:w-[340px] rounded-[22px] bg-[#18181b] border border-white/[0.08] hover:border-white/20 p-6 sm:p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-9 h-9 rounded-xl bg-white/[0.06] text-[#2997ff] flex items-center justify-center">
                        <Icon size={18} strokeWidth={1.75} />
                      </div>
                      <span className="text-[11px] font-mono text-[#86868b]">
                        {item.year}
                      </span>
                    </div>

                    <div className="text-[11px] uppercase tracking-wider text-[#2997ff] font-medium">
                      {item.type}
                    </div>
                    <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.015em] text-[#f5f5f7]">
                      {item.title}
                    </h3>
                    <div className="mt-1 text-xs text-[#86868b]">
                      {item.issuer}
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed text-[#a1a1a6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-[#86868b]">
                    <span>Credential</span>
                    <span className="font-mono text-[#d1d1d6]">{item.badge}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            className="w-9 h-9 rounded-full bg-[#1d1d1f] border border-white/10 text-[#f5f5f7] hover:bg-[#2c2c2e] flex items-center justify-center transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            className="w-9 h-9 rounded-full bg-[#1d1d1f] border border-white/10 text-[#f5f5f7] hover:bg-[#2c2c2e] flex items-center justify-center transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
