import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../../data/site';

export const BrandStatement: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const xShift = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 bg-[#C6FF00] text-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 text-center">
        <p className="font-mono-tech text-xs uppercase tracking-[0.28em] font-bold mb-4">
          {siteConfig.brand.subTagline}
        </p>
        <motion.h2
          style={{ x: xShift }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.88] tracking-[0.02em] uppercase"
        >
          {siteConfig.brand.tagline}
        </motion.h2>
      </div>
    </section>
  );
};
