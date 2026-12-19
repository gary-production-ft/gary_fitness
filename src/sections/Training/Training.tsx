import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Training: React.FC = () => {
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

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.programs.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              className="group bg-[#111113] border border-white/[0.08] hover:border-[#C6FF00]/50 transition-all duration-300 flex flex-col overflow-hidden"
            >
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

              <div className="p-5 flex-1 flex flex-col justify-between">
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
                  <span className="font-mono-tech text-[10px] text-[#9A9AA0]">
                    {program.scheduleNotice}
                  </span>
                  <Link
                    to="/register"
                    aria-label={`Try ${program.title}`}
                    className="text-[#C6FF00] hover:translate-x-0.5 transition-transform shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
