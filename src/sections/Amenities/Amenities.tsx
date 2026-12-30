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
    <section id="amenities" className="py-24 md:py-32 bg-[#0C0C0F] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6FF00]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C6FF00]">
                CLUB INFRASTRUCTURE
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-[#F6F6F2] tracking-wide leading-none">
              BUILT FOR <span className="text-[#C6FF00]">ZERO FRICTION</span>{' '}
              <span className="font-editorial italic lowercase font-normal text-[#F6F6F2]/85">daily.</span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-[#9898A4] uppercase tracking-wider">
            6 CORE FLOOR STANDARDS
          </p>
        </div>

        {/* Asymmetrical Bento Grid on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {siteConfig.facilities.map((fac, idx) => {
            const Icon = iconMap[fac.iconName];
            const isHeroTile = idx === 0 || idx === 3;
            return (
              <div
                key={fac.id}
                className={`bezel-shell ${isHeroTile ? 'lg:col-span-3' : 'lg:col-span-3 xl:col-span-3'}`}
              >
                <div className="bezel-core p-6 sm:p-8 h-full hover:bg-[#15151b] transition-colors duration-300 group flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[#C6FF00]/35 bg-[#C6FF00]/10 text-[#C6FF00]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#9898A4] group-hover:text-[#C6FF00] transition-colors">
                      {fac.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F6F6F2] mb-2">
                      {fac.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9898A4] leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
