import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { GaryLogo } from '../BrandMark/GaryLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060608] border-t border-white/[0.08] pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="md:col-span-5">
            <GaryLogo className="mb-5" />
            <p className="text-[#9898A4] text-sm leading-relaxed max-w-sm mb-6">
              {siteConfig.footer.blurb}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: 'IG', name: 'Instagram', handle: siteConfig.contact.socials.instagram },
                { label: 'YT', name: 'YouTube', handle: siteConfig.contact.socials.youtube },
                { label: 'FB', name: 'Facebook', handle: siteConfig.contact.socials.facebook },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#contact"
                  aria-label={`${social.name} ${social.handle}`}
                  title={`${social.name}: ${social.handle}`}
                  className="px-4 h-11 rounded-full inline-flex items-center justify-center border border-white/12 bg-[#101014] font-mono-tech text-xs text-[#9898A4] hover:text-[#D4D4D8] hover:border-[#D4D4D8]/50 transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D4D4D8] mb-5">
              DIRECTORY
            </h4>
            <ul className="space-y-3 text-sm text-[#9898A4]">
              {siteConfig.nav.links.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="hover:text-[#F6F6F2] transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#D4D4D8] transition-opacity" />
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/register" className="text-[#D4D4D8] font-semibold hover:underline">
                  Book Free Trial
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-[#9898A4] hover:text-[#F6F6F2] transition-colors">
                  Admin Dashboard Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D4D4D8] mb-5">
              CLUB DETAILS
            </h4>
            <ul className="space-y-3.5 text-sm text-[#9898A4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4D4D8] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4D4D8] shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4D4D8] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="pt-2 border-t border-white/[0.06] font-mono-tech text-xs text-[#F6F6F2]/80 space-y-1">
                <p>{siteConfig.contact.timings.weekdays}</p>
                <p className="text-[#D4D4D8]">{siteConfig.contact.timings.sunday}</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="py-10 overflow-hidden select-none">
          <p
            aria-hidden="true"
            className="font-display text-[17vw] sm:text-[15vw] lg:text-[13rem] leading-[0.82] tracking-[0.02em] text-center text-[#F6F6F2]/[0.05] whitespace-nowrap"
          >
            {siteConfig.footer.wordmark}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/[0.06] font-mono-tech text-[11px] text-[#9898A4]">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
