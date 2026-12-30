import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SpotlightCard } from '../../components/SpotlightCard/SpotlightCard';

export const Membership: React.FC = () => {
  const { plans, personalTrainingAddon } = siteConfig.membership;
  const [withPt, setWithPt] = useState(false);

  return (
    <section id="membership" className="py-24 md:py-36 bg-[#060608] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            sectionNumber="05"
            subtitle={siteConfig.membership.eyebrow}
            title="CHOOSE YOUR"
            highlight="COMMITMENT."
            className="mb-0"
          />

          {/* Interactive PT Add-On Pill Switch */}
          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-sm text-[#9898A4] max-w-md lg:text-right">
              {siteConfig.membership.subheadline}
            </p>
            <button
              type="button"
              role="switch"
              aria-checked={withPt}
              onClick={() => setWithPt((prev) => !prev)}
              className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border transition-all duration-300 min-h-[46px] self-start lg:self-end ${
                withPt
                  ? 'bg-[#D4D4D8]/15 border-[#D4D4D8] text-[#F6F6F2] shadow-[0_0_24px_rgba(212,212,216,0.2)]'
                  : 'bg-[#101014] border-white/15 text-[#9898A4] hover:text-[#F6F6F2]'
              }`}
            >
              <span
                className={`w-10 h-6 rounded-full p-1 transition-colors flex items-center ${
                  withPt ? 'bg-[#D4D4D8]' : 'bg-white/15'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-[#060608] transition-transform duration-300 ${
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

        {/* 4 Double-Bezel Membership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {plans.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.32, 0.72, 0, 1],
                }}
                className="flex"
              >
                <SpotlightCard
                  accent={isPopular}
                  innerClassName="justify-between p-6 sm:p-7"
                  className="w-full"
                >
                  <div className="relative z-20">
                    <div className="flex items-center justify-between gap-2 mb-5 min-h-[28px]">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9898A4]">
                        {plan.duration}
                      </p>
                      {plan.badge && (
                        <span
                          className={`font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full ${
                            isPopular
                              ? 'bg-[#D4D4D8] text-[#060608]'
                              : 'bg-white/10 text-[#F6F6F2]'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl text-[#F6F6F2] tracking-wide mb-3">
                      {plan.name}
                    </h3>

                    <div className="flex flex-wrap items-baseline gap-2 mb-3">
                      <span
                        className={`font-display text-4xl sm:text-5xl ${
                          isPopular ? 'text-[#D4D4D8]' : 'text-[#F6F6F2]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span className="font-mono-tech text-xs text-[#9898A4]">{plan.cadence}</span>
                    </div>

                    {withPt && (
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#D4D4D8] mb-3 px-3 py-1 rounded-full bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 inline-block">
                        {personalTrainingAddon.price}
                      </p>
                    )}

                    <p className="text-xs text-[#9898A4] leading-relaxed pb-5 mb-5 border-b border-white/[0.08]">
                      {plan.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-[#F6F6F2]/85">
                          <Check className="w-4 h-4 text-[#D4D4D8] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                      {withPt && (
                        <li className="flex items-start gap-2.5 text-xs text-[#D4D4D8] font-semibold">
                          <Check className="w-4 h-4 text-[#D4D4D8] shrink-0 mt-0.5" />
                          <span>1-on-1 Dedicated Coach + Custom Diet Tracking</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <Link
                    to="/register"
                    className={`group relative z-20 w-full pl-5 pr-2 py-2 rounded-full font-bold text-[11px] uppercase tracking-[0.12em] whitespace-nowrap inline-flex items-center justify-between gap-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] min-h-[46px] ${
                      isPopular
                        ? 'bg-[#D4D4D8] hover:bg-[#F4F4F5] text-[#060608]'
                        : 'bg-white/[0.05] hover:bg-[#D4D4D8] text-[#F6F6F2] hover:text-[#060608] border border-white/15 hover:border-[#D4D4D8]'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isPopular ? 'bg-[#060608]/12' : 'bg-white/10 group-hover:bg-[#060608]/12'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Double-Bezel Personal Training Add-On Banner */}
        <div className="bezel-shell-accent">
          <div className="bezel-core p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4D4D8]/12 border border-[#D4D4D8]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#D4D4D8]" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F6F6F2]">
                    {personalTrainingAddon.title}
                  </h3>
                  <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[#D4D4D8] text-[#060608] font-bold">
                    {personalTrainingAddon.price}
                  </span>
                </div>
                <p className="text-sm text-[#9898A4] max-w-2xl">
                  {personalTrainingAddon.description}
                </p>
              </div>
            </div>

            <Link
              to="/register"
              className="group inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2 rounded-full bg-transparent border border-[#D4D4D8] text-[#D4D4D8] hover:bg-[#D4D4D8] hover:text-[#060608] font-bold text-xs uppercase tracking-[0.14em] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shrink-0 min-h-[46px]"
            >
              <span>{personalTrainingAddon.ctaLabel}</span>
              <span className="w-8 h-8 rounded-full bg-[#D4D4D8]/15 group-hover:bg-[#060608]/12 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
