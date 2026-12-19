import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              sectionNumber={siteConfig.about.sectionNumber}
              subtitle={siteConfig.about.eyebrow}
              title="BUILT FOR"
              highlight="REAL STRENGTH."
            />

            <p className="text-[#F5F5F0] text-lg sm:text-xl font-medium leading-relaxed mb-5">
              {siteConfig.about.headline}
            </p>
            <p className="text-[#9A9AA0] text-base leading-relaxed mb-4">
              {siteConfig.about.description}
            </p>
            <p className="text-[#9A9AA0] text-base leading-relaxed mb-10">
              {siteConfig.about.secondaryDescription}
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {siteConfig.about.pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="bg-[#111113] border border-white/[0.08] p-5 hover:border-[#C6FF00]/40 transition-colors"
                >
                  <span className="font-mono-tech text-[10px] text-[#C6FF00] tracking-widest block mb-2">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-xl tracking-wide text-[#F5F5F0] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#9A9AA0] leading-relaxed">{pillar.detail}</p>
                </motion.div>
              ))}
            </div>

            <AnimatedButton to="/about" variant="outline">
              <span>Read Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </AnimatedButton>
          </div>

          {/* Right Portrait Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] bg-[#151518] border border-white/10 overflow-hidden group">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                loading="lazy"
                width={1200}
                height={1500}
                className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/15 pt-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C6FF00]">
                    STANDARD OF IRON
                  </p>
                  <p className="font-display text-2xl text-[#F5F5F0] tracking-wider">
                    {siteConfig.brand.name}
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-[#9A9AA0]">01</span>
              </div>
            </div>
            {/* Decorative Electric Lime Corner Accent */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -right-3 w-24 h-24 border-r-2 border-b-2 border-[#C6FF00] pointer-events-none"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
