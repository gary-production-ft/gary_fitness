import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/site';

export const MobileStickyJoin: React.FC = () => {
  const location = useLocation();
  if (location.pathname === '/register') return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-[#060608]/95 backdrop-blur-xl border-t border-white/10 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-lg tracking-wider text-[#F6F6F2] leading-none truncate">
            {siteConfig.brand.name}
          </p>
          <p className="font-mono-tech text-[10px] text-[#9898A4] truncate">
            {siteConfig.contact.timings.weekdays}
          </p>
        </div>
        <Link
          to={siteConfig.nav.primaryCta.path}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C6FF00] text-[#060608] font-bold text-xs uppercase tracking-wider shrink-0 min-h-[44px]"
        >
          <span>{siteConfig.nav.primaryCta.label}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
