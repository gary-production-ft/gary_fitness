import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Full-bleed Parallax Background Photo */}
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
          className="w-full h-full object-cover object-center gary-photo scale-105"
        />
        {/* Cinematic Dark Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/40 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 w-full">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 mb-5 px-3.5 py-1.5 border border-[#C6FF00]/30 bg-[#0A0A0A]/75 backdrop-blur-sm"
        >
          <span className="w-2 h-2 bg-[#C6FF00]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C6FF00]">
            {siteConfig.hero.eyebrow}
          </span>
        </motion.div>

        {/* Giant Editorial Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl xs:text-7xl sm:text-8xl md:text-[7.5rem] lg:text-[9rem] leading-[0.88] tracking-[0.01em] uppercase text-[#F5F5F0] mb-6"
        >
          {siteConfig.hero.headlineLine1}{' '}
          <span className="text-[#C6FF00]">{siteConfig.hero.headlineLine2}</span>
          <br />
          <span className="text-stroke-light">{siteConfig.hero.headlineOutline}</span>
        </motion.h1>

        {/* Subcopy & CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-6"
          >
            <p className="text-[#F5F5F0]/85 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              {siteConfig.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <AnimatedButton to={siteConfig.hero.primaryCta.path} variant="primary">
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </AnimatedButton>

              <AnimatedButton to={siteConfig.hero.secondaryCta.path} variant="outline">
                <span>{siteConfig.hero.secondaryCta.label}</span>
              </AnimatedButton>
            </div>
          </motion.div>

          {/* Right Highlight Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 border border-white/10"
          >
            {siteConfig.hero.highlights.map((item) => (
              <div key={item.label} className="bg-[#111113]/90 backdrop-blur-md p-4 sm:p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C6FF00] mb-1">
                  {item.label}
                </p>
                <p className="font-display text-lg sm:text-xl tracking-wide text-[#F5F5F0]">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Prompt */}
        <div className="hidden md:flex items-center gap-2 mt-10 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#9A9AA0]">
          <ArrowDown className="w-3.5 h-3.5 text-[#C6FF00] animate-bounce" />
          <span>SCROLL TO EXPLORE THE FLOOR</span>
        </div>
      </div>
    </section>
  );
};
