import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';

export const BrandStatement: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#C6FF00] text-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono-tech text-xs uppercase tracking-[0.28em] font-bold mb-4"
        >
          {siteConfig.brand.subTagline}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.88] tracking-[0.02em] uppercase"
        >
          {siteConfig.brand.tagline}
        </motion.h2>
      </div>
    </section>
  );
};
