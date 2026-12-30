import React, { useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { ErrorBoundary } from '../../components/ErrorBoundary/ErrorBoundary';

const Hero3DStage = lazy(() =>
  import('../../components/Three/Hero3DStage').then((m) => ({ default: m.Hero3DStage }))
);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100dvh] flex items-center pt-28 pb-16 sm:pb-20 overflow-hidden bg-[#060608]"
    >
      {/* Full-bleed Parallax Background Photo + Architectural Grid */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        <img
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          width={1920}
          height={1080}
          fetchPriority="high"
          className="w-full h-full object-cover object-center gary-photo scale-105 opacity-45"
        />
        <div className="absolute inset-0 gary-grid-bg opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/75 to-[#060608]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608] via-[#060608]/70 to-transparent" />
      </motion.div>

      {/* Atmospheric Radial Studio Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-[8%] w-[480px] h-[480px] rounded-full bg-[#D4D4D8]/[0.09] blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
              className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 rounded-full border border-[#D4D4D8]/30 bg-white/[0.04] backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4D4D8] shadow-[0_0_10px_#D4D4D8]" />
              <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#D4D4D8]">
                {siteConfig.hero.eyebrow}
              </span>
            </motion.div>

            {/* Giant International Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
              className="font-display text-6xl xs:text-7xl sm:text-8xl md:text-[7rem] xl:text-[8.2rem] leading-[0.87] tracking-[0.015em] uppercase text-[#F6F6F2] mb-6"
            >
              {siteConfig.hero.headlineLine1}{' '}
              <span className="text-[#D4D4D8]">{siteConfig.hero.headlineLine2}</span>
              <br />
              <span className="font-editorial italic font-normal lowercase tracking-normal text-[0.82em] text-[#F6F6F2]/90 mr-3">
                train
              </span>
              <span className="text-stroke-light">WITH GARY.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.32, 0.72, 0, 1] }}
              className="text-[#F6F6F2]/80 text-base sm:text-lg leading-relaxed max-w-xl mb-8"
            >
              {siteConfig.hero.description}
            </motion.p>

            {/* Button-in-Button Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <AnimatedButton to={siteConfig.hero.primaryCta.path} variant="primary" showTrailingBadge>
                <span>{siteConfig.hero.primaryCta.label}</span>
              </AnimatedButton>

              <AnimatedButton to={siteConfig.hero.secondaryCta.path} variant="outline" showTrailingBadge>
                <span>{siteConfig.hero.secondaryCta.label}</span>
              </AnimatedButton>
            </motion.div>

            {/* Double-Bezel Hero Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.32, 0.72, 0, 1] }}
              className="bezel-shell max-w-2xl"
            >
              <div className="bezel-core grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                {siteConfig.hero.highlights.map((item) => (
                  <div key={item.label} className="p-4 sm:p-5">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mb-1">
                      {item.label}
                    </p>
                    <p className="font-display text-lg sm:text-xl tracking-wide text-[#F6F6F2]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Live Interactive 3D Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="bezel-shell-accent">
              <div className="bezel-core relative aspect-square max-h-[470px] w-full overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(212,212,216,0.12),rgba(10,10,14,0.96)_72%)]">
                {/* Floating HUD Header */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060608]/80 border border-white/10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F6F6F2]">
                    <Sparkles className="w-3 h-3 text-[#D4D4D8]" />
                    3D CALIBRATED CORE
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8]">
                    25.0 KG // CNC
                  </span>
                </div>

                {/* Live Three.js WebGL Stage */}
                <div className="w-full h-full">
                  <ErrorBoundary compact fallbackTitle="3D CALIBRATED CORE">
                    <Suspense
                      fallback={
                        <div className="w-full h-full flex items-center justify-center font-mono-tech text-xs text-[#9898A4] uppercase tracking-widest">
                          Loading 3D Core...
                        </div>
                      }
                    >
                      <Hero3DStage />
                    </Suspense>
                  </ErrorBoundary>
                </div>

                {/* Floating Bottom Telemetry */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#060608]/80 border border-white/10 pointer-events-none">
                  <div>
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#9898A4]">
                      INTERACTIVE STAGE
                    </p>
                    <p className="font-display text-lg tracking-wider text-[#F6F6F2]">
                      GARY FLAGSHIP EDITION
                    </p>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#D4D4D8]">
                    MOVE CURSOR
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Prompt */}
        <div className="hidden md:flex items-center gap-2.5 mt-12 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#9898A4]">
          <ArrowDown className="w-3.5 h-3.5 text-[#D4D4D8] animate-bounce" />
          <span>SCROLL TO EXPLORE THE FLOOR &amp; 3D LAB</span>
        </div>
      </div>
    </section>
  );
};
