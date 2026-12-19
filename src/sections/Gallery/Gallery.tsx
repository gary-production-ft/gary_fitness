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
    <section id="gallery" className="py-24 md:py-32 bg-[#111113] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            sectionNumber={siteConfig.gallery.sectionNumber}
            subtitle={siteConfig.gallery.eyebrow}
            title="INSIDE"
            highlight="THE FLOOR."
            className="mb-0"
          />

          {/* Filter Tabs */}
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
                  className={`font-mono-tech text-[11px] uppercase tracking-wider px-4 py-2.5 border transition-colors min-h-[44px] ${
                    active
                      ? 'bg-[#C6FF00] text-[#0A0A0A] border-[#C6FF00] font-bold'
                      : 'bg-[#151518] text-[#9A9AA0] border-white/10 hover:text-[#F5F5F0] hover:border-white/25'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-[#9A9AA0] max-w-2xl mb-10">
          {siteConfig.gallery.subheadline}
        </p>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="group relative aspect-[3/2] bg-[#151518] border border-white/[0.08] overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={item.width}
                  height={item.height}
                  className="w-full h-full object-cover gary-photo group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-transparent opacity-90" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C6FF00] block mb-1">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-2xl text-[#F5F5F0] tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#9A9AA0] mt-0.5 line-clamp-1">{item.caption}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
