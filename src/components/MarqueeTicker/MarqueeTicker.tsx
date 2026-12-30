import React from 'react';
import { siteConfig } from '../../data/site';

export const MarqueeTicker: React.FC = () => {
  const items = siteConfig.brand.marqueeItems;

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#D4D4D8] text-[#060608] border-y border-[#060608]/15 py-3.5 select-none shadow-[0_0_40px_rgba(212,212,216,0.18)]"
    >
      <div className="animate-gary-marquee flex items-center gap-10 whitespace-nowrap">
        {[...items, ...items].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-xl sm:text-2xl tracking-[0.1em] uppercase">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#060608] inline-block shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
