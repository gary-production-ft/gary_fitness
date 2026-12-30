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
    <section id="programs" className="py-24 md:py-36 bg-[#0C0C0F] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            sectionNumber="03"
            subtitle="TRAINING DISCIPLINES"
            title="8 PROGRAMS."
            highlight="ZERO FILLER."
            editorialTag="crafted."
            className="mb-0"
          />
          <Link
            to="/training"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#D4D4D8]/35 bg-[#D4D4D8]/10 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D4D4D8] hover:bg-[#D4D4D8] hover:text-[#060608] transition-colors shrink-0 min-h-[44px]"
          >
            <span>VIEW FULL PROGRAM BREAKDOWN</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Double-Bezel Interactive Spotlight Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.programs.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (idx % 4) * 0.06,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="flex"
            >
              <SpotlightCard className="w-full group transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1">
                <div className="relative aspect-[3/2] overflow-hidden bg-[#151518]">
                  <img
                    src={program.image}
                    alt={program.alt}
                    loading="lazy"
                    width={program.width}
                    height={program.height}
                    className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/35 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 font-mono-tech text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#060608]/85 border border-white/10 text-[#D4D4D8]">
                    {program.number}
                  </span>
                  <span className="absolute top-3.5 right-3.5 font-mono-tech text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#060608]/85 border border-white/10 text-[#F6F6F2]/85">
                    {program.intensity}
                  </span>
                </div>

                <div className="relative z-20 p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mb-1.5">
                      {program.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F6F6F2] mb-2.5 group-hover:text-[#D4D4D8] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9898A4] leading-relaxed mb-5">
                      {program.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(program)}
                      className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F6F6F2] hover:text-[#D4D4D8] transition-colors inline-flex items-center gap-1 min-h-[38px]"
                    >
                      <span>Inspect Track</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D4D4D8]" />
                    </button>
                    <Link
                      to="/register"
                      aria-label={`Book trial for ${program.title}`}
                      className="font-mono-tech text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#D4D4D8]/12 border border-[#D4D4D8]/35 text-[#D4D4D8] hover:bg-[#D4D4D8] hover:text-[#060608] transition-colors"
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

      {/* Interactive Double-Bezel Program Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bezel-shell-accent shadow-2xl"
            >
              <div className="bezel-core overflow-hidden">
                <div className="relative h-56 overflow-hidden bg-[#151518]">
                  <img
                    src={selectedProgram.image}
                    alt={selectedProgram.alt}
                    className="w-full h-full object-cover gary-photo"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/45 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    aria-label="Close program preview"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#060608]/85 border border-white/15 text-[#F6F6F2] hover:text-[#D4D4D8] flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8]">
                      {selectedProgram.number} // {selectedProgram.category}
                    </span>
                    <h3 className="font-display text-4xl text-[#F6F6F2] tracking-wide">
                      {selectedProgram.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-5">
                  <p className="text-sm sm:text-base text-[#F6F6F2]/85 leading-relaxed">
                    {selectedProgram.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#16161c] border border-white/[0.08] flex items-center gap-3">
                      <Flame className="w-4 h-4 text-[#D4D4D8] shrink-0" />
                      <div>
                        <p className="font-mono-tech text-[10px] text-[#9898A4] uppercase">Intensity</p>
                        <p className="text-xs font-semibold text-[#F6F6F2]">{selectedProgram.intensity}</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#16161c] border border-white/[0.08] flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#D4D4D8] shrink-0" />
                      <div>
                        <p className="font-mono-tech text-[10px] text-[#9898A4] uppercase">Availability</p>
                        <p className="text-xs font-semibold text-[#F6F6F2]">{selectedProgram.scheduleNotice}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/register"
                      onClick={() => setSelectedProgram(null)}
                      className="flex-1 py-3.5 px-6 rounded-full bg-[#D4D4D8] hover:bg-[#F4F4F5] text-[#060608] font-bold text-xs uppercase tracking-wider text-center inline-flex items-center justify-center gap-2 min-h-[46px]"
                    >
                      <span>Book Free Trial</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/training"
                      onClick={() => setSelectedProgram(null)}
                      className="py-3.5 px-6 rounded-full border border-white/15 hover:border-[#D4D4D8] text-[#F6F6F2] hover:text-[#D4D4D8] font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 min-h-[46px]"
                    >
                      <Sparkles className="w-4 h-4 text-[#D4D4D8]" />
                      <span>All Programs</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
