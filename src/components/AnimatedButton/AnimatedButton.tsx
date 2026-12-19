import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface AnimatedButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current || disabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.2;
    const y = (clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center font-bold uppercase tracking-[0.14em] text-xs px-7 py-4 transition-all duration-300 overflow-hidden group select-none min-h-[44px]';

  const variants = {
    primary:
      'bg-[#C6FF00] text-[#0A0A0A] hover:bg-[#D4FF33] border border-[#C6FF00] shadow-[0_0_24px_rgba(198,255,0,0.2)] hover:shadow-[0_0_32px_rgba(198,255,0,0.45)]',
    outline:
      'bg-transparent text-[#F5F5F0] border border-white/20 hover:border-[#C6FF00] hover:text-[#C6FF00]',
    ghost:
      'bg-transparent text-[#9A9AA0] hover:text-[#F5F5F0] border-transparent',
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', damping: 16, stiffness: 180, mass: 0.1 }}
      className={`inline-block ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className={`${baseStyles} ${variants[variant]} ${className}`}>
        <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </div>
    </motion.div>
  );

  if (to && !disabled) {
    return (
      <Link
        to={to}
        className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block bg-transparent p-0 m-0 border-0 outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
    >
      {content}
    </button>
  );
};
