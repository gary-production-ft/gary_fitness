import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';
import { FitnessPlanModal } from '../../components/FitnessPlan/FitnessPlanModal';

export const Training: React.FC = () => {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  return (
    <div className="pt-20 bg-[#0A0A0A]">
      {/* Header */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 bg-[#111113] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C6FF00] block mb-4">
            {siteConfig.brand.name} TRAINING SYSTEMS
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase text-[#F5F5F0] tracking-wide leading-[0.9] mb-6">
            FIND YOUR <span className="text-[#C6FF00]">DISCIPLINE.</span>
          </h1>
          <p className="text-base md:text-xl text-[#9A9AA0] max-w-2xl leading-relaxed">
            Eight specialized training tracks at {siteConfig.brand.name} designed to build strength, shred fat, and sharpen athletic conditioning.
          </p>
        </div>
      </section>

      {/* AI Workout & Diet Engine Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10">
        <div className="p-6 md:p-8 bg-[#151518] border border-[#C6FF00]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C6FF00]/15 text-[#C6FF00] border border-[#C6FF00]/30 font-mono-tech text-[11px] uppercase tracking-wider font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Free Custom Routine Engine
            </span>
            <h2 className="font-display text-3xl md:text-4xl uppercase text-[#F5F5F0] tracking-wide">
              Personalized Workout & Diet Plan
            </h2>
            <p className="text-sm text-[#9A9AA0] max-w-xl leading-relaxed">
              Generate a science-backed workout split and balanced nutrition plan calibrated to your age, weight, and goal in seconds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsPlanModalOpen(true)}
            className="px-6 py-3.5 bg-[#C6FF00] hover:bg-[#D4FF33] text-[#0A0A0A] font-bold text-xs uppercase tracking-[0.16em] transition-colors flex items-center gap-2 shrink-0 min-h-[44px]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Design My Free Plan</span>
          </button>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {siteConfig.programs.map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="bg-[#111113] border border-white/[0.08] overflow-hidden flex flex-col justify-between group hover:border-[#C6FF00]/50 transition-colors"
            >
              <div className="relative h-56 overflow-hidden bg-[#151518]">
                <img
                  src={prog.image}
                  alt={prog.alt}
                  loading="lazy"
                  width={prog.width}
                  height={prog.height}
                  className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 font-mono-tech font-bold text-lg text-[#C6FF00] bg-[#0A0A0A]/85 px-2.5 py-1 border border-white/10">
                  {prog.number}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C6FF00] block mb-0.5">
                    {prog.category}
                  </span>
                  <h3 className="font-display text-3xl uppercase text-[#F5F5F0] tracking-wide">
                    {prog.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-[#9A9AA0] leading-relaxed mb-5">{prog.description}</p>
                  <div className="p-3 bg-[#151518] border-l-2 border-[#C6FF00] text-xs text-[#F5F5F0]/80 mb-6 font-mono-tech">
                    {prog.scheduleNotice}
                  </div>
                </div>

                <AnimatedButton to="/register" variant="primary" className="w-full py-3 text-xs">
                  <span>Book Trial Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AnimatedButton>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <FitnessPlanModal isOpen={isPlanModalOpen} onClose={() => setIsPlanModalOpen(false)} />
    </div>
  );
};
