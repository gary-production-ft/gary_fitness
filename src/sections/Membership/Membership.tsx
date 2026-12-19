import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SpotlightCard } from '../../components/SpotlightCard/SpotlightCard';

export const Membership: React.FC = () => {
  const { plans, personalTrainingAddon } = siteConfig.membership;
  const [withPt, setWithPt] = useState(false);

  return (
    <section id="membership" className="py-24 md:py-32 bg-[#0A0A0A] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
          <SectionHeading
            sectionNumber={siteConfig.membership.sectionNumber}
            subtitle={siteConfig.membership.eyebrow}
            title="CHOOSE YOUR"
            highlight="COMMITMENT."
            className="mb-0"
          />

          {/* Interactive PT Add-On Toggle */}
          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-sm text-[#9A9AA0] max-w-md lg:text-right">
              {siteConfig.membership.subheadline}
            </p>
            <button
              type="button"
              role="switch"
              aria-checked={withPt}
              onClick={() => setWithPt((prev) => !prev)}
              className={`inline-flex items-center gap-3 px-4 py-2.5 border transition-colors min-h-[44px] self-start lg:self-end ${
                withPt
                  ? 'bg-[#C6FF00]/15 border-[#C6FF00] text-[#F5F5F0]'
                  : 'bg-[#111113] border-white/15 text-[#9A9AA0] hover:text-[#F5F5F0]'
              }`}
            >
              <span
                className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                  withPt ? 'bg-[#C6FF00]' : 'bg-white/15'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-[#0A0A0A] transition-transform ${
                    withPt ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider font-semibold">
                Preview + Personal Training ({personalTrainingAddon.price})
              </span>
            </button>
          </div>
        </div>

        {/* 4 Membership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {plans.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex"
              >
                <SpotlightCard
                  className={`w-full relative flex flex-col justify-between p-6 sm:p-7 border transition-all duration-300 ${
                    isPopular
                      ? 'bg-[#151518] border-[#C6FF00] shadow-[0_0_40px_rgba(198,255,0,0.12)]'
                      : 'bg-[#111113] border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  {plan.badge && (
                    <span
                      className={`relative z-20 self-start font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 mb-4 ${
                        isPopular
                          ? 'bg-[#C6FF00] text-[#0A0A0A]'
                          : 'bg-white/10 text-[#F5F5F0]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}

                  <div className="relative z-20">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9A9AA0] mb-1">
                      {plan.duration}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-[#F5F5F0] tracking-wide mb-3">
                      {plan.name}
                    </h3>

                    <div className="flex flex-wrap items-baseline gap-2 mb-3">
                      <span
                        className={`font-display text-4xl sm:text-5xl ${
                          isPopular ? 'text-[#C6FF00]' : 'text-[#F5F5F0]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span className="font-mono-tech text-xs text-[#9A9AA0]">{plan.cadence}</span>
                    </div>

                    {withPt && (
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C6FF00] mb-3 px-2 py-1 bg-[#C6FF00]/10 border border-[#C6FF00]/30 inline-block">
                        {personalTrainingAddon.price}
                      </p>
                    )}

                    <p className="text-xs text-[#9A9AA0] leading-relaxed pb-5 mb-5 border-b border-white/[0.08]">
                      {plan.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-[#F5F5F0]/85">
                          <Check className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                      {withPt && (
                        <li className="flex items-start gap-2.5 text-xs text-[#C6FF00] font-semibold">
                          <Check className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
                          <span>1-on-1 Dedicated Coach + Custom Diet Tracking</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <Link
                    to="/register"
                    className={`relative z-20 w-full py-3.5 px-5 font-bold text-xs uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors min-h-[44px] ${
                      isPopular
                        ? 'bg-[#C6FF00] hover:bg-[#D4FF33] text-[#0A0A0A]'
                        : 'bg-white/5 hover:bg-[#C6FF00] text-[#F5F5F0] hover:text-[#0A0A0A] border border-white/15 hover:border-[#C6FF00]'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Personal Training Add-On Banner */}
        <div className="bg-[#111113] border border-[#C6FF00]/30 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 bg-[#C6FF00]/10 border border-[#C6FF00]/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#C6FF00]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F0]">
                  {personalTrainingAddon.title}
                </h3>
                <span className="font-mono-tech text-xs px-2.5 py-1 bg-[#C6FF00] text-[#0A0A0A] font-bold">
                  {personalTrainingAddon.price}
                </span>
              </div>
              <p className="text-sm text-[#9A9AA0] max-w-2xl">
                {personalTrainingAddon.description}
              </p>
            </div>
          </div>

          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-[#C6FF00] text-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#0A0A0A] font-bold text-xs uppercase tracking-[0.16em] transition-colors shrink-0 min-h-[44px]"
          >
            <span>{personalTrainingAddon.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
