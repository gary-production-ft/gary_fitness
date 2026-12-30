import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SpotlightCard } from '../../components/SpotlightCard/SpotlightCard';

export const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-24 md:py-36 bg-[#060608] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <SectionHeading
          sectionNumber="04"
          subtitle="COACHING ROSTER"
          title="LED BY"
          highlight="EXPERIENCE"
          editorialTag="certified."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.trainers.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.07,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="flex"
            >
              <SpotlightCard className="w-full group transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0C0C0F]">
                  <img
                    src={trainer.image}
                    alt={trainer.alt}
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent" />
                  <span className="absolute bottom-3.5 left-3.5 font-mono-tech text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#060608]/85 border border-[#D4D4D8]/35 text-[#D4D4D8]">
                    {trainer.experience}
                  </span>
                </div>

                <div className="relative z-20 p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9898A4] mb-1">
                      {trainer.role}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F6F6F2] mb-1 group-hover:text-[#D4D4D8] transition-colors">
                      {trainer.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#D4D4D8] mb-3">{trainer.specialty}</p>
                    <p className="text-xs text-[#9898A4] leading-relaxed mb-4">{trainer.bio}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {trainer.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#F6F6F2]/85"
                      >
                        <Award className="w-3 h-3 text-[#D4D4D8]" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
