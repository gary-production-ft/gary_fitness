import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { AnimatedButton } from '../AnimatedButton/AnimatedButton';
import roarLogoImg from '../../assets/roar/branding/roar-logo.jpg';
import { FitnessPlanModal } from '../FitnessPlan/FitnessPlanModal';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('Home');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // When not on home page, navbar is always opaque to prevent content bleeding
  const isHomePage = location.pathname === '/';
  const showOpaqueNavbar = !isHomePage || isScrolled;

  // Hybrid Routing & Scroll Spy Active Item Tracking (D5)
  useEffect(() => {
    if (!isHomePage) {
      if (location.pathname === '/about') {
        setActiveSection('About');
      } else if (location.pathname === '/training') {
        setActiveSection('Training');
      } else {
        setActiveSection('');
      }
      return;
    }

    // Scroll spy on Home page tracking section scroll positions
    const sectionIds = ['amenities', 'gallery', 'location'];

    const handleScrollSpy = () => {
      // Home is active only near the top of the page
      if (window.scrollY < 260) {
        setActiveSection('Home');
        return;
      }

      // Check current scroll position against section boundaries
      const scrollPos = window.scrollY + 140; // Navbar offset
      let currentSection = 'Home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            currentSection = id.charAt(0).toUpperCase() + id.slice(1);
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isHomePage, location.pathname, location.hash]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Training', path: '/training' },
    { name: 'Amenities', path: '/#amenities' },
    { name: 'Gallery', path: '/#gallery' },
    { name: 'Location', path: '/#location' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[72px] flex items-center transition-all duration-300 ${
          showOpaqueNavbar
            ? 'bg-[#080808]/96 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_1px_40px_rgba(0,0,0,0.6)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-screen-xl mx-auto px-6 lg:px-10 xl:px-14 flex items-center justify-between">

          {/* ── Brand ── */}
          <Link to="/" className="group flex items-center gap-3 shrink-0">
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#FF5A1F] ring-offset-2 ring-offset-[#080808] shadow-[0_0_14px_rgba(255,90,31,0.4)] shrink-0">
              <img
                src={roarLogoImg}
                alt="Roar Extreme Logo"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <span className="text-[1.35rem] font-black font-['Anton',sans-serif] tracking-widest leading-none text-white select-none">
              ROAR&nbsp;<span className="text-[#FF5A1F]">EXTREME</span>
            </span>
          </Link>

          {/* ── Desktop Nav (only visible ≥ xl, keeps lg clean) ── */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative text-[11px] uppercase font-bold tracking-[0.14em] py-1.5 transition-colors duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded-sm
                    ${isActive ? 'text-white' : 'text-[#A0A0A0] hover:text-white'}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-px left-0 right-0 h-[2px] bg-[#FF5A1F] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Right cluster ── */}
          <div className="flex items-center gap-3">
            {/* Custom Plan pill — xl+ only */}
            <button
              type="button"
              onClick={() => setIsPlanModalOpen(true)}
              title="AI Workout & Diet Plan"
              className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-full
                bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF5A1F]/50
                text-[11px] font-bold uppercase tracking-widest text-neutral-300 hover:text-white
                transition-all duration-300 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            >
              <Sparkles className="w-3 h-3 text-[#FF5A1F] shrink-0" />
              <span>Custom Plan</span>
            </button>

            {/* Sparkles icon-only on lg (saves width) */}
            <button
              type="button"
              onClick={() => setIsPlanModalOpen(true)}
              title="AI Workout & Diet Plan"
              className="hidden lg:inline-flex xl:hidden items-center justify-center w-10 h-10 rounded-full
                bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF5A1F]/50
                text-neutral-300 hover:text-white transition-all duration-300 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            >
              <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
            </button>

            {/* CTA — always visible on lg+ */}
            <Link
              to="/register"
              className="hidden lg:inline-flex group items-center gap-1.5 px-5 py-2.5 rounded-full
                bg-[#FF5A1F] hover:bg-[#FF7545] text-white font-black text-[11px] uppercase tracking-widest
                transition-all duration-300
                shadow-[0_0_18px_rgba(255,90,31,0.30)] hover:shadow-[0_0_28px_rgba(255,90,31,0.55)]
                hover:scale-[1.03] active:scale-[0.97] select-none shrink-0
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            >
              <span className="hidden xl:inline">CLAIM FREE SESSION</span>
              <span className="inline xl:hidden">FREE SESSION</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </Link>

            {/* Hamburger — below lg */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center
                text-white hover:text-[#FF5A1F] transition-colors
                focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] rounded-lg cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#FF5A1F]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#080808] flex flex-col justify-between p-6 sm:p-8 pt-24 pb-8 lg:hidden overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-4 sm:gap-6 my-auto">
              {/* Brand Emblem in Mobile Menu */}
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#FF5A1F] shadow-lg shrink-0">
                  <img
                    src={roarLogoImg}
                    alt="Roar Extreme Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-xl font-['Anton',sans-serif] tracking-wider text-white block leading-tight">
                    ROAR <span className="text-[#FF5A1F]">EXTREME</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase text-white/50 tracking-wider">
                    Vidya Vikas Circle, Nashik
                  </span>
                </div>
              </div>

              <span className="text-[11px] uppercase font-mono tracking-widest text-[#FF5A1F] block">
                Directory & Facilities
              </span>
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.name;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-2xl sm:text-3xl font-['Anton',sans-serif] uppercase py-2 flex items-center justify-between border-b border-white/5 transition-colors ${
                      isActive ? 'text-[#FF5A1F]' : 'text-white hover:text-[#FF5A1F]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className={`text-xs font-mono ${isActive ? 'text-[#FF5A1F]' : 'text-white/30'}`}>
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3 mt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsPlanModalOpen(true);
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#1c1410] to-[#121212] border border-[#FF5A1F]/50 text-white flex items-center justify-between text-xs font-heading font-black uppercase tracking-wider cursor-pointer shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Custom Workout & Diet Plan</span>
                </div>
                <span className="text-[10px] text-[#FF5A1F] font-mono">Free</span>
              </button>
              <AnimatedButton
                to="/register"
                variant="primary"
                className="w-full text-center py-4 text-xs font-bold"
                onClick={() => setMobileMenuOpen(false)}
              >
                CLAIM FREE SESSION PASS
              </AnimatedButton>
              <p className="text-[11px] text-[#A0A0A0] text-center font-mono">
                6th Floor Rooftop • Vidya Vikas Circle, Nashik
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Personalized Fitness & Diet Plan Modal */}
      <FitnessPlanModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
      />
    </>
  );
};
