import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  sectionNumber?: string;
  subtitle?: string;
  title: string;
  highlight?: string;
  editorialTag?: string;
  alignment?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  sectionNumber,
  subtitle,
  title,
  highlight,
  editorialTag,
  alignment = 'left',
  className = '',
}) => {
  const alignClass = alignment === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`relative flex flex-col ${alignClass} mb-12 md:mb-16 ${className}`}>
      {sectionNumber && (
        <span
          aria-hidden="true"
          className="font-display text-7xl sm:text-8xl md:text-[7.5rem] leading-none text-stroke-light opacity-25 select-none pointer-events-none mb-[-1.3rem] sm:mb-[-1.9rem]"
        >
          {sectionNumber}
        </span>
      )}

      {subtitle && (
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4 relative z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF00] shadow-[0_0_8px_#C6FF00]" />
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.24em] uppercase text-[#C6FF00]">
            {subtitle}
          </span>
        </div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
        className="relative z-10 font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.02em] uppercase text-[#F6F6F2] leading-[0.92] break-words"
      >
        {title}{' '}
        {highlight && <span className="text-[#C6FF00]">{highlight}</span>}
        {editorialTag && (
          <span className="font-editorial italic font-normal lowercase tracking-normal text-[#F6F6F2]/85 ml-2 text-[0.92em] whitespace-nowrap">
            {editorialTag}
          </span>
        )}
      </motion.h2>
    </div>
  );
};
