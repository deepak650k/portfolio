import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, FileText, ChevronRight, ArrowRight, X, Menu } from 'lucide-react';
import { personalInfo, projectsData, skillsData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { name: 'Overview', href: '#hero' },
  { name: 'Work', href: '#flagship' },
  { name: 'Capabilities', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Credentials', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume, onSelectProject }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('hero');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'flagship', 'projects', 'skills', 'about', 'education', 'achievements', 'contact'];
      const pos = window.scrollY + 120;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id === 'projects' ? 'flagship' : id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    } else {
      setSearchQuery('');
    }
  }, [searchOpen]);

  const scrollTo = (href) => {
    setMobileOpen(false);
    setSearchOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 48, behavior: 'smooth' });
    }
  };

  const quickResults = [
    ...projectsData.map((p) => ({
      type: 'Project',
      label: p.title,
      sub: p.category,
      action: () => {
        setSearchOpen(false);
        if (onSelectProject) {
          onSelectProject(p);
        } else {
          scrollTo('#projects');
        }
      },
    })),
    ...skillsData.map((s) => ({
      type: 'Capability',
      label: s.name,
      sub: s.category,
      action: () => scrollTo('#skills'),
    })),
    {
      type: 'Document',
      label: 'Curriculum Vitae / Resume (PDF)',
      sub: 'ATS 1-Page Vector Resume',
      action: () => {
        setSearchOpen(false);
        onOpenResume?.();
      },
    },
  ].filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.label.toLowerCase().includes(q) ||
      item.sub.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q)
    );
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-12 bg-[#fbfbfd]/90 dark:bg-[#161617]/90 backdrop-blur-xl backdrop-saturate-150 border-b border-black/[0.08] dark:border-white/[0.1] transition-colors duration-300">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-6">
        {/* Monogram & Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#hero');
          }}
          className="flex items-center gap-2.5 shrink-0 text-[#1d1d1f] dark:text-[#f5f5f7] hover:opacity-75 transition-opacity"
          aria-label="Deepak Kumawat Home"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect width="20" height="20" rx="5" fill="currentColor" />
            <text
              x="10"
              y="13.4"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
              className="fill-white dark:fill-black"
            >
              DK
            </text>
          </svg>
          <span className="hidden lg:inline text-[13px] font-medium tracking-[-0.01em]">
            {personalInfo.name}
          </span>
        </a>

        {/* Centered Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-5 lg:gap-7" aria-label="Primary">
          {navItems.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={`text-[12px] tracking-[-0.01em] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#1d1d1f] dark:text-white font-medium'
                    : 'text-[#1d1d1f]/65 dark:text-[#f5f5f7]/65 hover:text-[#1d1d1f] dark:hover:text-white font-normal'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="text-[#1d1d1f]/75 dark:text-[#f5f5f7]/75 hover:text-[#1d1d1f] dark:hover:text-white transition-colors p-1.5 rounded-md"
            aria-label="Search portfolio"
            title="Search (⌘K)"
          >
            <Search size={14} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="text-[#1d1d1f]/75 dark:text-[#f5f5f7]/75 hover:text-[#1d1d1f] dark:hover:text-white transition-colors p-1.5 rounded-md"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun size={14} strokeWidth={1.75} /> : <Moon size={14} strokeWidth={1.75} />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1d1d1f] dark:bg-[#f5f5f7] text-white dark:text-[#1d1d1f] hover:opacity-85 text-[11px] font-medium transition-opacity"
            aria-label="Open Resume"
          >
            <FileText size={11} strokeWidth={2} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden text-[#1d1d1f] dark:text-[#f5f5f7] p-1"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Spotlight Search Curtain */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 top-12 bg-black/45 backdrop-blur-md z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-12 left-0 right-0 z-50 bg-[#fbfbfd] dark:bg-[#1d1d1f] border-b border-black/10 dark:border-white/10 shadow-2xl"
            >
              <div className="max-w-[680px] mx-auto px-6 py-7">
                <div className="flex items-center gap-3 border-b border-[#d2d2d7] dark:border-[#424245] pb-3">
                  <Search size={18} className="text-[#86868b]" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search case studies, capabilities, or resume..."
                    className="w-full bg-transparent text-lg font-normal text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#86868b] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-xs text-[#6e6e73] hover:text-[#1d1d1f] dark:hover:text-white px-2 py-1 rounded-md"
                  >
                    ESC
                  </button>
                </div>

                <div className="mt-5">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b] mb-2">
                    {searchQuery ? 'Results' : 'Quick Links'}
                  </div>
                  <div className="space-y-1 max-h-[340px] overflow-y-auto py-1">
                    {quickResults.slice(0, 7).map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={item.action}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ArrowRight size={13} className="text-[#86868b] group-hover:text-[#0071e3] shrink-0" />
                          <div className="truncate">
                            <span className="text-sm font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                              {item.label}
                            </span>
                            <span className="ml-2 text-xs text-[#6e6e73] dark:text-[#86868b]">
                              {item.sub}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] text-[#86868b] shrink-0 ml-2">{item.type}</span>
                      </button>
                    ))}
                    {quickResults.length === 0 && (
                      <p className="text-sm text-[#6e6e73] py-4 text-center">
                        No matching items found.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 48px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed top-12 left-0 right-0 bg-[#fbfbfd] dark:bg-[#161617] overflow-y-auto px-8 py-8 z-40"
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="text-[24px] font-semibold tracking-[-0.02em] text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] py-1 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ChevronRight size={18} className="text-[#86868b]" />
                </a>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-[#d2d2d7] dark:border-[#424245] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume?.();
                }}
                className="w-full py-3 rounded-full bg-[#0071e3] text-white text-sm font-medium"
              >
                View Resume (PDF)
              </button>
              <div className="text-center text-xs text-[#6e6e73] dark:text-[#86868b]">
                {personalInfo.college} · {personalInfo.location}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
