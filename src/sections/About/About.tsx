import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-36 bg-[#060608] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              sectionNumber={siteConfig.about.sectionNumber}
              subtitle={siteConfig.about.eyebrow}
              title="BUILT FOR"
              highlight="REAL STRENGTH"
              editorialTag="zero noise."
            />

            <p className="text-[#F6F6F2] text-lg sm:text-xl font-medium leading-relaxed mb-5">
              {siteConfig.about.headline}
            </p>
            <p className="text-[#9898A4] text-base leading-relaxed mb-4">
              {siteConfig.about.description}
            </p>
            <p className="text-[#9898A4] text-base leading-relaxed mb-10">
              {siteConfig.about.secondaryDescription}
            </p>

            {/* Asymmetrical 3-Pillar Double-Bezel Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {siteConfig.about.pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="bezel-shell"
                >
                  <div className="bezel-core p-5 h-full hover:bg-[#15151b] transition-colors duration-300">
                    <span className="font-mono-tech text-[10px] text-[#C6FF00] tracking-[0.22em] block mb-2.5">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-xl tracking-wide text-[#F6F6F2] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#9898A4] leading-relaxed">{pillar.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <AnimatedButton to="/about" variant="outline" showTrailingBadge>
              <span>Read Our Story</span>
            </AnimatedButton>
          </div>

          {/* Right Double-Bezel Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="bezel-shell">
              <div className="bezel-core relative aspect-[4/5] overflow-hidden group">
                <img
                  src={siteConfig.about.image}
                  alt={siteConfig.about.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/15 pt-4">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C6FF00]">
                      STANDARD OF IRON
                    </p>
                    <p className="font-display text-2xl text-[#F6F6F2] tracking-wider">
                      {siteConfig.brand.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#C6FF00]">
                    01 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
