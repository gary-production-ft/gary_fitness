import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Faq: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faq[0].id);

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#0A0A0A] border-t border-white/[0.08]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10">
        <SectionHeading
          subtitle="ANSWERS & CLARITY"
          title="FREQUENTLY"
          highlight="ASKED."
        />

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {siteConfig.faq.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-2">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group min-h-[44px]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#C6FF00] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F0] group-hover:text-[#C6FF00] transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <span className="w-9 h-9 flex items-center justify-center border border-white/15 bg-[#111113] text-[#C6FF00] shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pl-9 pr-4 pb-6 text-sm sm:text-base text-[#9A9AA0] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
