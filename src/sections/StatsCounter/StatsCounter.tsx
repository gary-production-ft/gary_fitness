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
      className="bg-[#111113] border-y border-white/[0.08] py-14 md:py-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]">
          {siteConfig.stats.map((stat) => (
            <div key={stat.id} className="bg-[#111113] p-6 sm:p-8 flex flex-col justify-between">
              <p className="font-display text-4xl sm:text-5xl md:text-6xl text-[#C6FF00] leading-none mb-2">
                <CountUpNumber target={stat.value} suffix={stat.suffix} />
              </p>
              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F5F5F0] font-semibold mb-1">
                  {stat.label}
                </h3>
                <p className="text-xs text-[#9A9AA0] leading-relaxed">{stat.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
