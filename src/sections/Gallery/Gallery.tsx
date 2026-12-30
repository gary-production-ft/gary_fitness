import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig, type GalleryCategory } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return siteConfig.gallery.items;
    return siteConfig.gallery.items.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="gallery" className="py-24 md:py-36 bg-[#0C0C0F] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            sectionNumber="06"
            subtitle={siteConfig.gallery.eyebrow}
            title="INSIDE"
            highlight="THE FLOOR."
            className="mb-0"
          />

          {/* Pill Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
            {siteConfig.gallery.categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`font-mono-tech text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-full border transition-all duration-300 min-h-[44px] ${
                    active
                      ? 'bg-[#D4D4D8] text-[#060608] border-[#D4D4D8] font-bold shadow-[0_0_20px_rgba(212,212,216,0.28)]'
                      : 'bg-[#121216] text-[#9898A4] border-white/10 hover:text-[#F6F6F2] hover:border-white/25'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-[#9898A4] max-w-2xl mb-10">
          {siteConfig.gallery.subheadline}
        </p>

        {/* Double-Bezel Asymmetrical Editorial Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                className={`bezel-shell ${idx === 0 && selectedCategory === 'all' ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div
                  className={`bezel-core group relative overflow-hidden ${
                    idx === 0 && selectedCategory === 'all' ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[3/2]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    width={item.width}
                    height={item.height}
                    className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/25 to-transparent opacity-90" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] px-2.5 py-0.5 rounded-full bg-[#060608]/75 border border-[#D4D4D8]/30 mb-2">
                        {item.tag}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F6F6F2] tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#9898A4] mt-0.5 line-clamp-1">{item.caption}</p>
                    </div>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
