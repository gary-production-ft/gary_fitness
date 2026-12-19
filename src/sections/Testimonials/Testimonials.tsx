import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Testimonials: React.FC = () => {
  const items = siteConfig.testimonials.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  const current = items[activeIndex];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#0A0A0A] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            sectionNumber={siteConfig.testimonials.sectionNumber}
            subtitle={siteConfig.testimonials.eyebrow}
            title="RESULTS THAT"
            highlight="SPEAK."
            className="mb-0"
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 flex items-center justify-center border border-white/15 bg-[#111113] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 flex items-center justify-center border border-white/15 bg-[#111113] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Slider Card */}
        <div className="bg-[#111113] border border-white/[0.08] p-7 sm:p-10 md:p-14 relative overflow-hidden">
          <Quote className="w-10 h-10 text-[#C6FF00]/40 mb-6" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <blockquote className="font-display text-2xl sm:text-4xl md:text-5xl text-[#F5F5F0] leading-[1.08] tracking-wide mb-8 max-w-4xl">
                “{current.quote}”
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/[0.08]">
                <div>
                  <p className="font-display text-2xl text-[#F5F5F0] tracking-wider">
                    {current.name}
                  </p>
                  <p className="font-mono-tech text-xs text-[#9A9AA0] uppercase tracking-wider">
                    {current.program}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs px-3 py-1.5 bg-[#C6FF00]/10 border border-[#C6FF00]/40 text-[#C6FF00]">
                    {current.result}
                  </span>
                  <span className="font-mono-tech text-xs text-[#9A9AA0]">
                    0{activeIndex + 1} / 0{items.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot Navigation */}
        <div className="flex items-center gap-2 mt-5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              className={`h-1.5 transition-all ${
                idx === activeIndex ? 'w-10 bg-[#C6FF00]' : 'w-4 bg-white/15 hover:bg-white/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
