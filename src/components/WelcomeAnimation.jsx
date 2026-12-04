import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WelcomeAnimation({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }
    try {
      sessionStorage.setItem('hasSeenWelcome', 'true');
    } catch {}

    const exitTimer = setTimeout(() => handleExit(), 1350);
    const handleKeyDown = (e) => {
      if (['Escape', 'Enter', ' '].includes(e.key)) handleExit();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(exitTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleExit = () => {
    try {
      sessionStorage.setItem('hasSeenWelcome', 'true');
    } catch {}
    setIsVisible(false);
    setTimeout(() => onComplete?.(), 450);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="welcome"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          onClick={handleExit}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black cursor-pointer select-none px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome screen"
        >
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#f5f5f7] font-heading"
            >
              Deepak Kumawat
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="mt-2 text-xs sm:text-sm text-[#86868b] font-normal tracking-wide uppercase"
            >
              Software &amp; AI Engineering Portfolio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
