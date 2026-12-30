import React from 'react';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';

export const FreeSession: React.FC = () => {
  return (
    <section className="py-24 md:py-36 bg-[#0C0C0F] border-t border-white/[0.08] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D4D4D8]/12 blur-[130px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8]" />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D4D4D8]">
            FIRST WORKOUT ON US
          </span>
        </div>

        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.02em] text-[#F6F6F2] leading-[0.9] mb-6">
          EXPERIENCE <span className="text-[#D4D4D8]">{siteConfig.brand.name}</span>{' '}
          <span className="font-editorial italic lowercase font-normal text-[#F6F6F2]/85">in person.</span>
        </h2>
        <p className="text-[#9898A4] text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Book a complimentary trial session. Meet a coach, test the racks and turf, and get a clear game plan for your training block.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <AnimatedButton to="/register" variant="primary" showTrailingBadge>
            <span>Claim Free Trial Pass</span>
          </AnimatedButton>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/15 hover:border-[#D4D4D8] text-[#F6F6F2] hover:text-[#D4D4D8] font-bold uppercase tracking-[0.14em] text-xs transition-colors min-h-[46px]"
          >
            Message On WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
