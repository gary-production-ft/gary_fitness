import React from 'react';
import { Dumbbell, Wind, ShieldCheck, Clock, Zap, Car } from 'lucide-react';
import { siteConfig, type FacilityItem } from '../../data/site';

const iconMap: Record<FacilityItem['iconName'], React.FC<{ className?: string }>> = {
  Dumbbell,
  Wind,
  ShieldCheck,
  Clock,
  Zap,
  Car,
};

export const Amenities: React.FC = () => {
  return (
    <section id="amenities" className="py-20 bg-[#111113] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C6FF00] block mb-2">
              CLUB INFRASTRUCTURE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#F5F5F0] tracking-wide">
              BUILT FOR ZERO FRICTION.
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-[#9A9AA0] uppercase tracking-wider">
            6 CORE FLOOR STANDARDS
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08]">
          {siteConfig.facilities.map((fac) => {
            const Icon = iconMap[fac.iconName];
            return (
              <div
                key={fac.id}
                className="bg-[#111113] p-6 sm:p-7 hover:bg-[#151518] transition-colors group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 flex items-center justify-center border border-[#C6FF00]/30 bg-[#C6FF00]/10 text-[#C6FF00]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono-tech text-xs text-[#9A9AA0] group-hover:text-[#C6FF00] transition-colors">
                    {fac.number}
                  </span>
                </div>
                <h3 className="font-display text-2xl tracking-wide text-[#F5F5F0] mb-2">
                  {fac.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9A9AA0] leading-relaxed">
                  {fac.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
