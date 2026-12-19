import React from 'react';
import { siteConfig } from '../../data/site';

export const MarqueeTicker: React.FC = () => {
  const items = siteConfig.brand.marqueeItems;

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#C6FF00] text-[#0A0A0A] border-y border-[#0A0A0A]/20 py-3 select-none"
    >
      <div className="animate-gary-marquee flex items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-xl sm:text-2xl tracking-[0.08em] uppercase">
              {item}
            </span>
            <span className="w-2 h-2 bg-[#0A0A0A] rotate-45 inline-block shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
