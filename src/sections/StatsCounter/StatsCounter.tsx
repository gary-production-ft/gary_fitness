import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { siteConfig } from '../../data/site';

const CountUpNumber: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsCounter: React.FC = () => {
  return (
    <section
      aria-label="Gym Performance Statistics"
      className="bg-[#0C0C0F] border-y border-white/[0.08] py-14 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.stats.map((stat) => (
            <div key={stat.id} className="bezel-shell">
              <div className="bezel-core p-6 sm:p-7 h-full flex flex-col justify-between">
                <p className="font-display text-5xl sm:text-6xl text-[#D4D4D8] leading-none mb-3">
                  <CountUpNumber target={stat.value} suffix={stat.suffix} />
                </p>
                <div>
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F6F6F2] font-semibold mb-1.5">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-[#9898A4] leading-relaxed">{stat.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
