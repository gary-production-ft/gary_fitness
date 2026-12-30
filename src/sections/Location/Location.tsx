import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Location: React.FC = () => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!mapLoaded) {
        setMapFailed(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [mapLoaded]);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    siteConfig.contact.mapsEmbedQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#060608] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <SectionHeading
          sectionNumber="09"
          subtitle={siteConfig.contact.eyebrow}
          title="STEP ONTO"
          highlight="THE FLOOR."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Double-Bezel Contact Details Card */}
          <div className="lg:col-span-5 bezel-shell">
            <div className="bezel-core p-7 sm:p-9 h-full flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4D4D8]" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mb-1">
                      ADDRESS
                    </p>
                    <p className="text-sm sm:text-base text-[#F6F6F2] font-medium">
                      {siteConfig.contact.address}
                    </p>
                    <p className="text-xs text-[#9898A4] mt-1">{siteConfig.contact.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#D4D4D8]" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mb-1">
                      PHONE &amp; WHATSAPP
                    </p>
                    <p className="text-sm sm:text-base text-[#F6F6F2] font-medium">
                      {siteConfig.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#D4D4D8]" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mb-1">
                      EMAIL
                    </p>
                    <p className="text-sm sm:text-base text-[#F6F6F2] font-medium">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#D4D4D8]" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mb-1">
                      OPERATING HOURS
                    </p>
                    <p className="text-sm text-[#F6F6F2]">{siteConfig.contact.timings.weekdays}</p>
                    <p className="text-sm text-[#9898A4]">{siteConfig.contact.timings.sunday}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/[0.08]">
                <a
                  href={siteConfig.contact.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#D4D4D8] hover:bg-[#F4F4F5] text-[#060608] font-bold text-xs uppercase tracking-wider min-h-[46px] transition-colors"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full border border-white/15 hover:border-[#D4D4D8] text-[#F6F6F2] hover:text-[#D4D4D8] font-bold text-xs uppercase tracking-wider min-h-[46px] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Double-Bezel Map Container with Instant Fallback */}
          <div className="lg:col-span-7 bezel-shell">
            <div className="bezel-core relative min-h-[360px] sm:min-h-[440px] h-full overflow-hidden">
              {(!mapLoaded || mapFailed) && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-[#101014]">
                  <div className="w-12 h-12 rounded-full bg-[#D4D4D8]/12 border border-[#D4D4D8]/30 flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-[#D4D4D8]" />
                  </div>
                  <p className="font-display text-3xl text-[#F6F6F2] tracking-wide mb-2">
                    {siteConfig.brand.name}
                  </p>
                  <p className="text-sm text-[#9898A4] max-w-sm mb-5">
                    {siteConfig.contact.address} • {siteConfig.contact.addressLine2}
                  </p>
                  <a
                    href={siteConfig.contact.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4D4D8] text-[#060608] font-bold text-xs uppercase tracking-wider"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {!mapFailed && (
                <iframe
                  title="Gary Fitness Location Map"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  onError={() => setMapFailed(true)}
                  className="w-full h-full min-h-[360px] sm:min-h-[440px] border-0 grayscale invert contrast-125 opacity-85"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
