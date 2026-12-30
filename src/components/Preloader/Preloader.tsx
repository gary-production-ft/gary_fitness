import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../../data/site';

export const Preloader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return !sessionStorage.getItem('gary_preloader_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      setIsLoading(false);
      try {
        sessionStorage.setItem('gary_preloader_seen', 'true');
      } catch {
        // Safe in private browsing mode
      }
    }, 380);

    const handleDismiss = () => setIsLoading(false);
    window.addEventListener('keydown', handleDismiss, { once: true });
    window.addEventListener('pointerdown', handleDismiss, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleDismiss);
      window.removeEventListener('pointerdown', handleDismiss);
    };
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.28, ease: 'easeOut' },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060608] pointer-events-none select-none"
        >
          <div className="relative flex flex-col items-center px-4 text-center">
            <div className="overflow-hidden mb-3">
              <motion.p
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                className="font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.08em] text-[#F6F6F2]"
              >
                {siteConfig.brand.shortName}{' '}
                <span className="text-[#C6FF00]">{siteConfig.brand.accentWord}</span>
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.08, duration: 0.25 }}
              className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#9898A4] mb-6"
            >
              {siteConfig.brand.tagline}
            </motion.p>

            <div className="w-48 h-[2px] rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 0.75, ease: 'easeInOut' }}
                className="w-full h-full bg-[#C6FF00]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
