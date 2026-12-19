import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { GaryLogo } from '../BrandMark/GaryLogo';
import { FitnessPlanModal } from '../FitnessPlan/FitnessPlanModal';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('Home');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isHomePage = location.pathname === '/';
  const showCompactGlass = !isHomePage || isScrolled;

  useEffect(() => {
    if (!isHomePage) {
      if (location.pathname === '/about') setActiveSection('About');
      else if (location.pathname === '/training') setActiveSection('Programs');
      else setActiveSection('');
      return;
    }

    const sectionIds = ['membership', 'schedule', 'contact'];
    const sectionMap: Record<string, string> = {
      membership: 'Plans',
      schedule: 'Schedule',
      contact: 'Contact',
    };

    const handleScrollSpy = () => {
      if (window.scrollY < 260) {
        setActiveSection('Home');
        return;
      }
      const scrollPos = window.scrollY + 150;
      let current = 'Home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          current = sectionMap[id];
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isHomePage, location.pathname, location.hash]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 flex items-center transition-all duration-300 ${
          showCompactGlass
            ? 'h-16 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'h-20 bg-gradient-to-b from-[#0A0A0A]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 w-full flex items-center justify-between gap-4">
          <Link to="/" aria-label="Gary Fitness Home" className="shrink-0">
            <GaryLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {siteConfig.nav.links.map((link) => {
              const isActive = activeSection === link.label;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative font-mono-tech text-[11px] uppercase tracking-[0.18em] py-2 transition-colors ${
                    isActive ? 'text-[#C6FF00]' : 'text-[#9A9AA0] hover:text-[#F5F5F0]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C6FF00]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlanModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/15 hover:border-[#C6FF00]/60 bg-[#151518] text-[#F5F5F0] text-[11px] font-mono-tech uppercase tracking-wider transition-colors min-h-[40px]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6FF00]" />
              <span>{siteConfig.nav.planBuilderLabel}</span>
            </button>

            <Link
              to={siteConfig.nav.primaryCta.path}
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C6FF00] hover:bg-[#D4FF33] text-[#0A0A0A] font-bold text-xs uppercase tracking-[0.16em] transition-all shadow-[0_0_20px_rgba(198,255,0,0.22)] hover:shadow-[0_0_28px_rgba(198,255,0,0.45)] min-h-[40px]"
            >
              <span>{siteConfig.nav.primaryCta.label}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#F5F5F0] p-2 min-w-[44px] min-h-[44px] flex items-center justify-center border border-white/10 bg-[#111113]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#C6FF00]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-[#0A0A0A] flex flex-col justify-between p-6 pt-24 pb-24 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-3 my-auto">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C6FF00] mb-2">
                NAVIGATION
              </span>
              {siteConfig.nav.links.map((link, idx) => {
                const isActive = activeSection === link.label;
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-display text-4xl uppercase py-2.5 flex items-center justify-between border-b border-white/[0.08] transition-colors ${
                      isActive ? 'text-[#C6FF00]' : 'text-[#F5F5F0] hover:text-[#C6FF00]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-tech text-xs text-[#9A9AA0]">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsPlanModalOpen(true);
                }}
                className="w-full py-3.5 px-4 bg-[#151518] border border-white/15 text-[#F5F5F0] flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider min-h-[44px]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C6FF00]" />
                  AI Workout & Diet Builder
                </span>
                <span className="text-[#C6FF00]">FREE</span>
              </button>

              <Link
                to={siteConfig.nav.primaryCta.path}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 bg-[#C6FF00] text-[#0A0A0A] font-bold text-xs uppercase tracking-[0.18em] text-center min-h-[44px]"
              >
                {siteConfig.nav.primaryCta.label} — CLAIM TRIAL
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <FitnessPlanModal isOpen={isPlanModalOpen} onClose={() => setIsPlanModalOpen(false)} />
    </>
  );
};
