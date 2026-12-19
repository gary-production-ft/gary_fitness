import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';
import { siteConfig } from '../../data/site';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center px-6 text-center select-none">
      <span className="font-display text-8xl md:text-9xl text-[#C6FF00] tracking-tight">
        404
      </span>
      <h1 className="font-display text-4xl md:text-6xl uppercase text-[#F5F5F0] tracking-wide mt-2 mb-4">
        OUT OF BOUNDS
      </h1>
      <p className="text-sm md:text-base text-[#9A9AA0] max-w-md mx-auto mb-8">
        The page you are looking for does not exist inside {siteConfig.brand.name}.
      </p>
      <AnimatedButton to="/" variant="primary">
        <ArrowLeft className="w-4 h-4" />
        <span>Return Home</span>
      </AnimatedButton>
    </div>
  );
};
