import React from 'react';
import { siteConfig } from '../../data/site';

interface GaryLogoProps {
  className?: string;
  compact?: boolean;
}

export const GaryLogo: React.FC<GaryLogoProps> = ({ className = '', compact = false }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Sharp Geometric GF Crest */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="38" height="38" rx="4" fill="#111113" stroke="#C6FF00" strokeWidth="1.5" />
        <path
          d="M11 28V12H25V16.5H15.8V18.6H23.2V22.8H15.8V28H11Z"
          fill="#F5F5F0"
        />
        <path
          d="M27.5 12H30.5V28H27.5V12Z"
          fill="#C6FF00"
        />
        <path
          d="M21 24.5H27.5V28H21V24.5Z"
          fill="#C6FF00"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-2xl sm:text-[1.65rem] tracking-[0.06em] text-[#F5F5F0] leading-none">
            {siteConfig.brand.shortName}{' '}
            <span className="text-[#C6FF00]">{siteConfig.brand.accentWord}</span>
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#9A9AA0] mt-0.5">
            ATHLETIC CLUB
          </span>
        </div>
      )}
    </div>
  );
};
