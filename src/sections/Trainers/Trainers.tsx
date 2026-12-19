import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SpotlightCard } from '../../components/SpotlightCard/SpotlightCard';

export const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-24 md:py-32 bg-[#111113] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <SectionHeading
          sectionNumber="03"
          subtitle="COACHING ROSTER"
          title="LED BY"
          highlight="EXPERIENCE."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.trainers.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="flex"
            >
              <SpotlightCard className="w-full group bg-[#151518] border border-white/[0.08] hover:border-[#C6FF00]/60 transition-all duration-300 flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={trainer.image}
                    alt={trainer.alt}
                    loading="lazy"
                    width={900}
                    height={1125}
                    className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 bg-[#0A0A0A]/90 border border-[#C6FF00]/30 text-[#C6FF00]">
                    {trainer.experience}
                  </span>
                </div>

                <div className="relative z-20 p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9A9AA0] mb-1">
                      {trainer.role}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F0] mb-1 group-hover:text-[#C6FF00] transition-colors">
                      {trainer.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#C6FF00] mb-3">{trainer.specialty}</p>
                    <p className="text-xs text-[#9A9AA0] leading-relaxed mb-4">{trainer.bio}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {trainer.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-1 bg-[#0A0A0A] border border-white/10 text-[#F5F5F0]/80"
                      >
                        <Award className="w-3 h-3 text-[#C6FF00]" />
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
