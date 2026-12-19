import React, { lazy, Suspense } from 'react';
import { Navbar } from '../../components/Navbar/Navbar';
import { Footer } from '../../components/Footer/Footer';
import { CustomCursor } from '../../components/CustomCursor/CustomCursor';
import { Preloader } from '../../components/Preloader/Preloader';
import { ScrollProgress } from '../../components/ScrollProgress/ScrollProgress';
import { WhatsAppButton } from '../../components/WhatsAppButton/WhatsAppButton';
import { MobileStickyJoin } from '../../components/MobileStickyJoin/MobileStickyJoin';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

const ChatbotWidget = lazy(() =>
  import('../../components/Chatbot/ChatbotWidget').then((m) => ({ default: m.ChatbotWidget }))
);

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  useSmoothScroll();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0] flex flex-col relative selection:bg-[#C6FF00] selection:text-[#0A0A0A]">
      {/* Subtle Architectural Film Grain */}
      <div className="fixed inset-0 z-[60] gary-grain pointer-events-none" aria-hidden="true" />
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 w-full pb-16 md:pb-0">{children}</main>
      <WhatsAppButton />
      <MobileStickyJoin />
      <Suspense fallback={null}>
        <ChatbotWidget />
      </Suspense>
      <Footer />
    </div>
  );
};
