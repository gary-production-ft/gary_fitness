import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { GaryLogo } from '../BrandMark/GaryLogo';
import { FitnessPlanModal } from '../FitnessPlan/FitnessPlanModal';
import { useAuth, isAuthorizedAdmin } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('Home');
  const location = useLocation();
  const { admin } = useAuth();
  const adminTargetPath = isAuthorizedAdmin(admin) ? '/admin' : '/admin/login';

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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isHomePage = location.pathname === '/';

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
      {/* Floating Fluid-Island Header */}
      <header className="fixed top-3 sm:top-5 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 border ${
            isScrolled || !isHomePage
              ? 'bg-[#0C0C0F]/85 backdrop-blur-2xl border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.09)]'
              : 'bg-[#0C0C0F]/55 backdrop-blur-xl border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          }`}
        >
          <Link to="/" aria-label="Gary Fitness Home" className="shrink-0">
            <GaryLogo />
          </Link>

          {/* Desktop Navigation Pill Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {siteConfig.nav.links.map((link) => {
              const isActive = activeSection === link.label;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? 'text-[#060608] bg-[#D4D4D8] font-bold shadow-[0_0_20px_rgba(212,212,216,0.3)]'
                      : 'text-[#9898A4] hover:text-[#F6F6F2] hover:bg-white/[0.05]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              to={adminTargetPath}
              title="Admin Portal"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/12 hover:border-[#D4D4D8]/60 bg-white/[0.03] text-[#9898A4] hover:text-[#F6F6F2] text-[11px] font-mono-tech uppercase tracking-wider transition-colors min-h-[40px]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4D4D8]" />
              <span>Admin</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsPlanModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 hover:border-[#D4D4D8]/60 bg-white/[0.04] text-[#F6F6F2] text-[11px] font-mono-tech uppercase tracking-wider transition-colors min-h-[40px]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4D4D8]" />
              <span>{siteConfig.nav.planBuilderLabel}</span>
            </button>

            <Link
              to={siteConfig.nav.primaryCta.path}
              className="group inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#D4D4D8] hover:bg-[#F4F4F5] text-[#060608] font-bold text-xs uppercase tracking-[0.14em] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-[0_0_24px_rgba(212,212,216,0.28)] hover:shadow-[0_0_32px_rgba(212,212,216,0.5)] min-h-[40px]"
            >
              <span>{siteConfig.nav.primaryCta.label}</span>
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-[#060608]/12 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          {/* Morphing Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden relative w-11 h-11 rounded-full border border-white/12 bg-white/[0.04] flex items-center justify-center"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className="sr-only">Menu</span>
            <span
              className={`absolute w-5 h-[1.5px] bg-[#F6F6F2] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileMenuOpen ? 'rotate-45 translate-y-0 bg-[#D4D4D8]' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute w-5 h-[1.5px] bg-[#F6F6F2] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute w-5 h-[1.5px] bg-[#F6F6F2] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                mobileMenuOpen ? '-rotate-45 translate-y-0 bg-[#D4D4D8]' : 'translate-y-1.5'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Staggered Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#060608]/95 backdrop-blur-3xl flex flex-col justify-between p-6 pt-28 pb-24 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2 my-auto">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#D4D4D8] mb-3">
                CLUB DIRECTORY
              </span>
              {siteConfig.nav.links.map((link, idx) => {
                const isActive = activeSection === link.label;
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05 * idx,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-display text-4xl uppercase py-3 flex items-center justify-between border-b border-white/[0.08] transition-colors ${
                        isActive ? 'text-[#D4D4D8]' : 'text-[#F6F6F2] hover:text-[#D4D4D8]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono-tech text-xs text-[#9898A4]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <Link
                to={adminTargetPath}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 px-5 rounded-full bg-white/[0.04] border border-white/15 text-[#F6F6F2] flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider min-h-[46px]"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#D4D4D8]" />
                  Admin Portal
                </span>
                <span className="text-[#9898A4]">STAFF ONLY</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsPlanModalOpen(true);
                }}
                className="w-full py-3.5 px-5 rounded-full bg-white/[0.04] border border-white/15 text-[#F6F6F2] flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider min-h-[46px]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4D4D8]" />
                  AI Workout & Diet Builder
                </span>
                <span className="text-[#D4D4D8]">FREE</span>
              </button>

              <Link
                to={siteConfig.nav.primaryCta.path}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 rounded-full bg-[#D4D4D8] text-[#060608] font-bold text-xs uppercase tracking-[0.18em] text-center min-h-[46px]"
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
