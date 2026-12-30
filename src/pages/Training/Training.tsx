import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';
import { FitnessPlanModal } from '../../components/FitnessPlan/FitnessPlanModal';
import { EquipmentLab } from '../../sections/EquipmentLab/EquipmentLab';

export const Training: React.FC = () => {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  return (
    <div className="pt-20 bg-[#060608]">
      {/* Header */}
      <section className="pt-16 pb-20 md:pt-28 md:pb-28 bg-[#0C0C0F] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D4D4D8]">
              {siteConfig.brand.name} TRAINING SYSTEMS
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase text-[#F6F6F2] tracking-wide leading-[0.9] mb-6">
            FIND YOUR <span className="text-[#D4D4D8]">DISCIPLINE.</span>
          </h1>
          <p className="text-base md:text-xl text-[#9898A4] max-w-2xl leading-relaxed">
            Eight specialized training tracks at {siteConfig.brand.name} designed to build strength, shred fat, and sharpen athletic conditioning.
          </p>
        </div>
      </section>

      {/* AI Workout & Diet Engine Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12">
        <div className="bezel-shell-accent">
          <div className="bezel-core p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4D4D8]/15 text-[#D4D4D8] border border-[#D4D4D8]/30 font-mono-tech text-[11px] uppercase tracking-wider font-bold">
                <Sparkles className="w-3.5 h-3.5" /> Free Custom Routine Engine
              </span>
              <h2 className="font-display text-3xl md:text-4xl uppercase text-[#F6F6F2] tracking-wide">
                Personalized Workout &amp; Diet Plan
              </h2>
              <p className="text-sm text-[#9898A4] max-w-xl leading-relaxed">
                Generate a science-backed workout split and balanced nutrition plan calibrated to your age, weight, and goal in seconds.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsPlanModalOpen(true)}
              className="px-6 py-3.5 rounded-full bg-[#D4D4D8] hover:bg-[#F4F4F5] text-[#060608] font-bold text-xs uppercase tracking-[0.16em] transition-colors flex items-center gap-2 shrink-0 min-h-[46px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Design My Free Plan</span>
            </button>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.programs.map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="bezel-shell group"
            >
              <div className="bezel-core overflow-hidden flex flex-col justify-between h-full">
                <div className="relative h-56 overflow-hidden bg-[#151518]">
                  <img
                    src={prog.image}
                    alt={prog.alt}
                    loading="lazy"
                    width={prog.width}
                    height={prog.height}
                    className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 font-mono-tech font-bold text-sm text-[#D4D4D8] bg-[#060608]/85 px-3 py-1 rounded-full border border-white/10">
                    {prog.number}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#D4D4D8] block mb-0.5">
                      {prog.category}
                    </span>
                    <h3 className="font-display text-3xl uppercase text-[#F6F6F2] tracking-wide">
                      {prog.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-sm text-[#9898A4] leading-relaxed mb-5">{prog.description}</p>
                    <div className="p-3.5 rounded-xl bg-[#16161c] border-l-2 border-[#D4D4D8] text-xs text-[#F6F6F2]/80 mb-6 font-mono-tech">
                      {prog.scheduleNotice}
                    </div>
                  </div>

                  <AnimatedButton to="/register" variant="primary" showTrailingBadge className="w-full justify-between">
                    <span>Book Trial Session</span>
                  </AnimatedButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <EquipmentLab />

      <FitnessPlanModal isOpen={isPlanModalOpen} onClose={() => setIsPlanModalOpen(false)} />
    </div>
  );
};
