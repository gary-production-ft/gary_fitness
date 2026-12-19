import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Flame, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig, type ProgramItem } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SpotlightCard } from '../../components/SpotlightCard/SpotlightCard';

export const Training: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  return (
    <section id="programs" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            sectionNumber="02"
            subtitle="TRAINING DISCIPLINES"
            title="8 PROGRAMS."
            highlight="ZERO FILLER."
            className="mb-0"
          />
          <Link
            to="/training"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C6FF00] hover:underline shrink-0"
          >
            <span>VIEW FULL PROGRAM BREAKDOWN</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Spotlight Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.programs.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              className="flex"
            >
              <SpotlightCard className="w-full group bg-[#111113] border border-white/[0.08] hover:border-[#C6FF00]/60 transition-all duration-300 flex flex-col">
                <div className="relative aspect-[3/2] overflow-hidden bg-[#151518]">
                  <img
                    src={program.image}
                    alt={program.alt}
                    loading="lazy"
                    width={program.width}
                    height={program.height}
                    className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/30 to-transparent" />
                  <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 bg-[#0A0A0A]/85 border border-white/10 text-[#C6FF00]">
                    {program.number}
                  </span>
                  <span className="absolute top-3 right-3 font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 bg-[#0A0A0A]/85 text-[#F5F5F0]/80">
                    {program.intensity}
                  </span>
                </div>

                <div className="relative z-20 p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C6FF00] mb-1.5">
                      {program.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F0] mb-2.5 group-hover:text-[#C6FF00] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9A9AA0] leading-relaxed mb-4">
                      {program.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(program)}
                      className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F5F5F0] hover:text-[#C6FF00] transition-colors inline-flex items-center gap-1 min-h-[36px]"
                    >
                      <span>Inspect Track</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C6FF00]" />
                    </button>
                    <Link
                      to="/register"
                      aria-label={`Book trial for ${program.title}`}
                      className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#C6FF00]/10 border border-[#C6FF00]/30 text-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#0A0A0A] transition-colors"
                    >
                      Try Free
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Program Spotlight Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#111113] border border-[#C6FF00]/40 overflow-hidden shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden bg-[#151518]">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.alt}
                  className="w-full h-full object-cover gary-photo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close program preview"
                  className="absolute top-4 right-4 w-10 h-10 bg-[#0A0A0A]/85 border border-white/15 text-[#F5F5F0] hover:text-[#C6FF00] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C6FF00]">
                    {selectedProgram.number} // {selectedProgram.category}
                  </span>
                  <h3 className="font-display text-4xl text-[#F5F5F0] tracking-wide">
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <p className="text-sm sm:text-base text-[#F5F5F0]/85 leading-relaxed">
                  {selectedProgram.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 bg-[#151518] border border-white/[0.08] flex items-center gap-3">
                    <Flame className="w-4 h-4 text-[#C6FF00] shrink-0" />
                    <div>
                      <p className="font-mono-tech text-[10px] text-[#9A9AA0] uppercase">Intensity</p>
                      <p className="text-xs font-semibold text-[#F5F5F0]">{selectedProgram.intensity}</p>
                    </div>
                  </div>
                  <div className="p-3.5 bg-[#151518] border border-white/[0.08] flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#C6FF00] shrink-0" />
                    <div>
                      <p className="font-mono-tech text-[10px] text-[#9A9AA0] uppercase">Availability</p>
                      <p className="text-xs font-semibold text-[#F5F5F0]">{selectedProgram.scheduleNotice}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/register"
                    onClick={() => setSelectedProgram(null)}
                    className="flex-1 py-3.5 px-5 bg-[#C6FF00] hover:bg-[#D4FF33] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider text-center inline-flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <span>Book Free Trial</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/training"
                    onClick={() => setSelectedProgram(null)}
                    className="py-3.5 px-5 border border-white/15 hover:border-[#C6FF00] text-[#F5F5F0] hover:text-[#C6FF00] font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <Sparkles className="w-4 h-4 text-[#C6FF00]" />
                    <span>All Programs</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
