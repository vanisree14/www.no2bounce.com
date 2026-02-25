import { useState } from 'react';
import { NavbarLogo } from '@/sections/Navbar/components/NavbarLogo';
import { DesktopMenu } from '@/sections/Navbar/components/DesktopMenu';
import { MobileMenu } from '@/sections/Navbar/components/MobileMenu';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div
      role="banner"
      className="fixed top-0 left-0 right-0 items-center backdrop-blur-[25px] bg-blue-600 border-b border-white/50 box-border flex min-h-[72px] w-full z-[997] px-4 md:min-h-20 md:px-8"
      style={{ overflow: 'visible' }}
    >
      <div className="items-center box-border flex h-full justify-between max-w-screen-xl w-full mx-auto" style={{ overflow: 'visible' }}>
        <NavbarLogo />
        <DesktopMenu />
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="relative text-2xl box-border block md:hidden"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col items-center justify-center h-12 w-12 -mr-2">
            <div className={`bg-white h-0.5 w-6 rounded-2xl transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`bg-white h-0.5 w-6 my-1.5 rounded-2xl transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`bg-white h-0.5 w-6 rounded-2xl transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
          </div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </div>
  );
};
