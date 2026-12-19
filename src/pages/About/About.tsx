import React from 'react';
import { Shield, Zap, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';

export const About: React.FC = () => {
  const icons = [Shield, Award, Zap];

  return (
    <div className="pt-20 bg-[#0A0A0A]">
      {/* Page Header */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-[#111113] border-b border-white/[0.08] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C6FF00] block mb-4">
            ABOUT {siteConfig.brand.name}
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase text-[#F5F5F0] tracking-wide leading-[0.9] mb-6">
            {siteConfig.brand.tagline}
          </h1>
          <p className="text-base md:text-xl text-[#9A9AA0] max-w-2xl leading-relaxed">
            {siteConfig.about.description}
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-white/[0.08] bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {siteConfig.stats.map((stat) => (
            <div key={stat.id} className="border-l border-white/10 pl-4 sm:pl-6">
              <span className="font-display text-4xl sm:text-5xl text-[#C6FF00] block leading-none">
                {stat.value.toLocaleString()}
                {stat.suffix}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9A9AA0] mt-2 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Story & Image */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              sectionNumber="01"
              subtitle={siteConfig.about.eyebrow}
              title="ENGINEERED FOR"
              highlight="PERFORMANCE."
            />
            <p className="text-lg text-[#F5F5F0] leading-relaxed mb-5 font-medium">
              {siteConfig.about.headline}
            </p>
            <p className="text-sm text-[#9A9AA0] leading-relaxed mb-8">
              {siteConfig.about.secondaryDescription}
            </p>

            <div className="space-y-3">
              {siteConfig.about.pillars.map((pillar) => (
                <div key={pillar.title} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C6FF00] shrink-0" />
                  <span className="text-sm text-[#F5F5F0]/85 font-medium">{pillar.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden border border-white/10 bg-[#151518]">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                loading="lazy"
                width={1200}
                height={1500}
                className="w-full h-[420px] sm:h-[480px] object-cover gary-photo"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10">
                <span className="font-mono-tech text-[10px] uppercase text-[#C6FF00] block mb-1">
                  CLUB LOCATION
                </span>
                <p className="text-sm font-semibold text-[#F5F5F0]">{siteConfig.contact.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-[#111113] border-y border-white/[0.08]">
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
                <div
                  key={p.title}
                  className="bg-[#151518] border border-white/[0.08] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-[#C6FF00]/10 border border-[#C6FF00]/30 flex items-center justify-center text-[#C6FF00] mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl uppercase text-[#F5F5F0] mb-3 tracking-wide">
                      {p.title}
                    </h3>
                    <p className="text-sm text-[#9A9AA0] leading-relaxed">{p.detail}</p>
                  </div>
                  <div className="pt-6 border-t border-white/[0.08] mt-6">
                    <span className="font-mono-tech text-xs text-[#C6FF00]">PILLAR 0{i + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10 text-center">
        <h2 className="font-display text-5xl sm:text-6xl uppercase text-[#F5F5F0] mb-5">
          READY TO TRAIN WITH <span className="text-[#C6FF00]">GARY?</span>
        </h2>
        <p className="text-sm md:text-base text-[#9A9AA0] max-w-xl mx-auto mb-8">
          Step onto the floor with a complimentary single-session pass.
        </p>
        <AnimatedButton to="/register" variant="primary">
          <span>Claim Free Trial Pass</span>
          <ArrowRight className="w-4 h-4" />
        </AnimatedButton>
      </section>
    </div>
  );
};
