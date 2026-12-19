import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';

export const FreeSession: React.FC = () => {
  return (
    <section className="py-24 bg-[#111113] border-t border-white/[0.08] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C6FF00]/10 blur-[120px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 text-center relative z-10">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#C6FF00] block mb-4">
          FIRST WORKOUT ON US
        </span>
        <h2 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.02em] text-[#F5F5F0] leading-[0.9] mb-6">
          EXPERIENCE <span className="text-[#C6FF00]">{siteConfig.brand.name}</span> IN PERSON.
        </h2>
        <p className="text-[#9A9AA0] text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Book a complimentary trial session. Meet a coach, test the racks and turf, and get a clear game plan for your training block.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <AnimatedButton to="/register" variant="primary">
            <span>Claim Free Trial Pass</span>
            <ArrowRight className="w-4 h-4" />
          </AnimatedButton>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-4 border border-white/20 hover:border-[#C6FF00] text-[#F5F5F0] hover:text-[#C6FF00] font-bold uppercase tracking-[0.14em] text-xs transition-colors min-h-[44px]"
          >
            Message On WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
