import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  sectionNumber?: string;
  subtitle?: string;
  title: string;
  highlight?: string;
  alignment?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  sectionNumber,
  subtitle,
  title,
  highlight,
  alignment = 'left',
  className = '',
}) => {
  const alignClass = alignment === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`relative flex flex-col ${alignClass} mb-12 md:mb-16 ${className}`}>
      {sectionNumber && (
        <span
          aria-hidden="true"
          className="font-display text-7xl sm:text-8xl md:text-9xl leading-none text-stroke-light opacity-30 select-none pointer-events-none mb-[-1.1rem] sm:mb-[-1.6rem]"
        >
          {sectionNumber}
        </span>
      )}

      {subtitle && (
        <div className="flex items-center gap-3 mb-3 relative z-10">
          <span className="h-[2px] w-7 bg-[#C6FF00]" />
          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C6FF00]">
            {subtitle}
          </span>
        </div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.02em] uppercase text-[#F5F5F0] leading-[0.94] break-words"
      >
        {title}{' '}
        {highlight && <span className="text-[#C6FF00]">{highlight}</span>}
      </motion.h2>
    </div>
  );
};
