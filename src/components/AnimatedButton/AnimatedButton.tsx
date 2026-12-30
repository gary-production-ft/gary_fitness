import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface AnimatedButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  showTrailingBadge?: boolean;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  showTrailingBadge = false,
}) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current || disabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.16;
    const y = (clientY - (top + height / 2)) * 0.16;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center rounded-full font-bold uppercase tracking-[0.15em] text-xs transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] overflow-hidden group select-none min-h-[46px] active:scale-[0.98]';

  const paddingStyles = showTrailingBadge ? 'pl-6 pr-2 py-2' : 'px-7 py-3.5';

  const variants = {
    primary:
      'bg-[#D4D4D8] text-[#060608] hover:bg-[#F4F4F5] border border-[#D4D4D8] shadow-[0_10px_30px_-8px_rgba(212,212,216,0.45)] hover:shadow-[0_14px_40px_-6px_rgba(212,212,216,0.65)]',
    outline:
      'bg-white/[0.03] text-[#F6F6F2] border border-white/15 hover:border-[#D4D4D8]/70 hover:text-[#D4D4D8] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]',
    ghost:
      'bg-transparent text-[#9898A4] hover:text-[#F6F6F2] border border-transparent',
  };

  const innerContent = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', damping: 18, stiffness: 200, mass: 0.12 }}
      className={`inline-block ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className={`${baseStyles} ${paddingStyles} ${variants[variant]} ${className}`}>
        {/* Kinetic sheen */}
        <span
          aria-hidden="true"
          className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] pointer-events-none"
        />
        <span className="relative z-10 flex items-center gap-3">
          <span className="flex items-center gap-2">{children}</span>
          {showTrailingBadge && (
            <span
              aria-hidden="true"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${
                variant === 'primary'
                  ? 'bg-[#060608]/12 text-[#060608]'
                  : 'bg-white/10 text-[#D4D4D8]'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </span>
          )}
        </span>
      </div>
    </motion.div>
  );

  if (to && !disabled) {
    return (
      <Link
        to={to}
        className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4D4D8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608] rounded-full"
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block bg-transparent p-0 m-0 border-0 outline-none rounded-full focus-visible:ring-2 focus-visible:ring-[#D4D4D8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
    >
      {innerContent}
    </button>
  );
};
