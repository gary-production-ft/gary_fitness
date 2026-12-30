import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Faq: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faq[0].id);

  return (
    <section id="faq" className="py-24 md:py-36 bg-[#060608] border-t border-white/[0.08]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10">
        <SectionHeading
          subtitle="ANSWERS & CLARITY"
          title="FREQUENTLY"
          highlight="ASKED."
        />

        <div className="space-y-3">
          {siteConfig.faq.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="bezel-shell">
                <div className="bezel-core px-5 sm:px-7 py-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left group min-h-[48px]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-tech text-xs text-[#C6FF00] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-2xl sm:text-3xl tracking-wide text-[#F6F6F2] group-hover:text-[#C6FF00] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <span className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.04] text-[#C6FF00] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-9 pr-4 pb-5 text-sm sm:text-base text-[#9898A4] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
