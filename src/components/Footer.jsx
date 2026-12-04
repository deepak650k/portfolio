import React from 'react';
import { personalInfo, projectsData, codingProfiles } from '../data/portfolioData';

export default function Footer({ onOpenResume, onSelectProject }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 48, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f5f5f7] dark:bg-[#1d1d1f] text-[#6e6e73] dark:text-[#a1a1a6] text-[12px] leading-[1.45] border-t border-black/[0.06] dark:border-white/[0.08]">
      <div className="max-w-[980px] mx-auto px-5 sm:px-6 pt-8 pb-24 sm:pb-20">
        {/* Technical Colophon Notes */}
        <div className="pb-6 border-b border-[#d2d2d7] dark:border-[#424245] space-y-1.5 text-[11px] text-[#6e6e73] dark:text-[#86868b]">
          <p>
            1. ChronoTriage AI is built with Next.js 16, TypeScript, Zod validation, and 71 automated Vitest tests.
          </p>
          <p>
            2. Academic coursework and technical projects reflect ongoing undergraduate work at JECRC University, Jaipur (2026–2030).
          </p>
          <p>
            3. Resume export uses single-page ATS-compliant print formatting via the integrated Curriculum Vitae viewer.
          </p>
        </div>

        {/* 5-Column Directory */}
        <div className="py-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 border-b border-[#d2d2d7] dark:border-[#424245]">
          <div>
            <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2.5">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              {[
                { label: 'Overview', id: 'hero' },
                { label: 'ChronoTriage AI', id: 'flagship' },
                { label: 'Selected Projects', id: 'projects' },
                { label: 'Capabilities', id: 'skills' },
                { label: 'About', id: 'about' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2.5">
              Case Studies
            </h4>
            <ul className="space-y-1.5">
              {projectsData.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(p)}
                    className="text-left hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                  >
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2.5">
              Developer Profiles
            </h4>
            <ul className="space-y-1.5">
              {codingProfiles.map((cp) => (
                <li key={cp.name}>
                  <a
                    href={cp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                  >
                    {cp.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2.5">
              Credentials
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#education"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('education');
                  }}
                  className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                >
                  JECRC University
                </a>
              </li>
              <li>
                <a
                  href="#achievements"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('achievements');
                  }}
                  className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                >
                  Certifications
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="text-left hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                >
                  Curriculum Vitae (PDF)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2.5">
              Contact
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('contact');
                  }}
                  className="hover:underline hover:text-[#1d1d1f] dark:hover:text-white"
                >
                  Direct Inquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-5 space-y-2.5">
          <p className="text-[11px]">
            Direct contact:{' '}
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[#0066cc] dark:text-[#2997ff] hover:underline"
            >
              {personalInfo.email}
            </a>{' '}
            ·{' '}
            <button
              type="button"
              onClick={onOpenResume}
              className="text-[#0066cc] dark:text-[#2997ff] hover:underline"
            >
              View Curriculum Vitae
            </button>
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                Copyright &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
              </span>
              <span className="hidden sm:inline text-[#d2d2d7] dark:text-[#424245]">|</span>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                GitHub
              </a>
              <span className="hidden sm:inline text-[#d2d2d7] dark:text-[#424245]">|</span>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
            </div>

            <div className="text-[#1d1d1f] dark:text-[#f5f5f7] font-normal sm:pr-24">
              India
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
