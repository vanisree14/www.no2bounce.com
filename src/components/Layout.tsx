import React from 'react';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';
import { PromoModal } from '@/components/PromoModal';
import { ChatWidget } from '@/components/ChatWidget';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <PromoModal iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-1.svg" />
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <PromoModal iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-28.svg" />
      <ChatWidget />
    </div>
  );
};
