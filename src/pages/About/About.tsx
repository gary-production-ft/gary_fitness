import React from 'react';
import { Shield, Zap, Award, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';

export const About: React.FC = () => {
  const icons = [Shield, Award, Zap];

  return (
    <div className="pt-20 bg-[#060608]">
      {/* Page Header */}
      <section className="relative pt-16 pb-20 md:pt-28 md:pb-32 bg-[#0C0C0F] border-b border-white/[0.08] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-10 w-80 h-80 rounded-full bg-[#D4D4D8]/[0.08] blur-[120px] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D4D4D8]">
              ABOUT {siteConfig.brand.name}
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase text-[#F6F6F2] tracking-wide leading-[0.9] mb-6">
            {siteConfig.brand.tagline}
          </h1>
          <p className="text-base md:text-xl text-[#9898A4] max-w-2xl leading-relaxed">
            {siteConfig.about.description}
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-white/[0.08] bg-[#060608]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5">
          {siteConfig.stats.map((stat) => (
            <div key={stat.id} className="bezel-shell">
              <div className="bezel-core p-5 sm:p-6">
                <span className="font-display text-4xl sm:text-5xl text-[#D4D4D8] block leading-none">
                  {stat.value.toLocaleString()}
                  {stat.suffix}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9898A4] mt-2 block">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story & Image */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              sectionNumber="01"
              subtitle={siteConfig.about.eyebrow}
              title="ENGINEERED FOR"
              highlight="PERFORMANCE."
            />
            <p className="text-lg text-[#F6F6F2] leading-relaxed mb-5 font-medium">
              {siteConfig.about.headline}
            </p>
            <p className="text-sm text-[#9898A4] leading-relaxed mb-8">
              {siteConfig.about.secondaryDescription}
            </p>

            <div className="space-y-3">
              {siteConfig.about.pillars.map((pillar) => (
                <div key={pillar.title} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4D4D8] shrink-0" />
                  <span className="text-sm text-[#F6F6F2]/85 font-medium">{pillar.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="bezel-shell">
              <div className="bezel-core relative overflow-hidden">
                <img
                  src={siteConfig.about.image}
                  alt={siteConfig.about.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="w-full h-[420px] sm:h-[480px] object-cover gary-photo"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-[#060608]/90 backdrop-blur-md border border-white/10">
                  <span className="font-mono-tech text-[10px] uppercase text-[#D4D4D8] block mb-1">
                    CLUB LOCATION
                  </span>
                  <p className="text-sm font-semibold text-[#F6F6F2]">{siteConfig.contact.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-[#0C0C0F] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading
            subtitle="CLUB STANDARDS"
            title="THREE PILLARS"
            highlight="WE LIVE BY."
            alignment="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.about.pillars.map((p, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div key={p.title} className="bezel-shell">
                  <div className="bezel-core p-7 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 flex items-center justify-center text-[#D4D4D8] mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl uppercase text-[#F6F6F2] mb-3 tracking-wide">
                        {p.title}
                      </h3>
                      <p className="text-sm text-[#9898A4] leading-relaxed">{p.detail}</p>
                    </div>
                    <div className="pt-6 border-t border-white/[0.08] mt-6">
                      <span className="font-mono-tech text-xs text-[#D4D4D8]">PILLAR 0{i + 1}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-10 text-center">
        <h2 className="font-display text-5xl sm:text-6xl uppercase text-[#F6F6F2] mb-5">
          READY TO TRAIN WITH <span className="text-[#D4D4D8]">GARY?</span>
        </h2>
        <p className="text-sm md:text-base text-[#9898A4] max-w-xl mx-auto mb-8">
          Step onto the floor with a complimentary single-session pass.
        </p>
        <AnimatedButton to="/register" variant="primary" showTrailingBadge>
          <span>Claim Free Trial Pass</span>
        </AnimatedButton>
      </section>
    </div>
  );
};
