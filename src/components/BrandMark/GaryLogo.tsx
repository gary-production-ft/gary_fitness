import React from 'react';
import { siteConfig } from '../../data/site';

interface GaryLogoProps {
  className?: string;
  compact?: boolean;
}

export const GaryLogo: React.FC<GaryLogoProps> = ({ className = '', compact = false }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      {/* Precision Machined GF Monogram Crest */}
      <div className="relative w-10 h-10 rounded-xl p-[2px] bg-gradient-to-br from-[#D4D4D8]/60 via-white/20 to-white/5 shadow-[0_0_24px_rgba(212,212,216,0.18)] group-hover:shadow-[0_0_32px_rgba(212,212,216,0.35)] transition-shadow duration-500 shrink-0">
        <div className="w-full h-full rounded-[10px] bg-[#0C0C0F] flex items-center justify-center overflow-hidden">
          <svg
            width="28"
            height="28"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M9 28.5V11.5H24.5V16H14V18.8H22.2V23H14V28.5H9Z"
              fill="#F6F6F2"
            />
            <path
              d="M27.5 11.5H31V28.5H27.5V11.5Z"
              fill="#D4D4D8"
            />
            <path
              d="M20.5 24.8H27.5V28.5H20.5V24.8Z"
              fill="#D4D4D8"
            />
            <circle cx="29.25" cy="8.25" r="1.75" fill="#D4D4D8" />
          </svg>
        </div>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-2xl sm:text-[1.7rem] tracking-[0.08em] text-[#F6F6F2] leading-none">
            {siteConfig.brand.shortName}{' '}
            <span className="text-[#D4D4D8]">{siteConfig.brand.accentWord}</span>
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.26em] text-[#9898A4] mt-0.5">
            PERFORMANCE CLUB
          </span>
        </div>
      )}
    </div>
  );
};
