import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/site';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gary Fitness on WhatsApp"
      title="Message Gary Fitness on WhatsApp"
      className="fixed bottom-20 md:bottom-6 left-4 sm:left-6 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#111113]/95 backdrop-blur-md border border-[#C6FF00]/40 text-[#F5F5F0] hover:border-[#C6FF00] hover:bg-[#1C1C21] shadow-[0_8px_30px_rgba(0,0,0,0.65)] transition-all duration-300 group min-h-[44px]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6FF00] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C6FF00]" />
      </span>
      <MessageCircle className="w-4 h-4 text-[#C6FF00] group-hover:scale-110 transition-transform" />
      <span className="hidden sm:inline font-mono-tech text-[11px] uppercase tracking-wider font-semibold">
        WhatsApp
      </span>
    </a>
  );
};
