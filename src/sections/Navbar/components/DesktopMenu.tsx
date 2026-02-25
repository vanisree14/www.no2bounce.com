import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PlatformMegaMenu } from './PlatformMegaMenu';
import { ResourcesDropdown } from './ResourcesDropdown';

export const DesktopMenu = () => {
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="hidden md:flex items-center gap-x-1">
      {/* Platform with Mega Menu */}
      <div
        className="relative"
        onMouseEnter={() => setIsPlatformOpen(true)}
        onMouseLeave={() => setIsPlatformOpen(false)}
        style={{ overflow: 'visible' }}
      >
        <Link
          to="/platform"
          className={`relative text-base items-center flex gap-x-2 px-4 py-7 font-sora transition-colors ${
            isActive('/platform') || location.pathname.startsWith('/platform/')
              ? 'text-yellow-400'
              : 'text-white hover:text-yellow-400'
          }`}
        >
          Platform
          <svg 
            className={`w-4 h-4 transition-transform duration-200 ${isPlatformOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Link>
        <PlatformMegaMenu isOpen={isPlatformOpen} />
      </div>

      {/* Integrations */}
      <Link
        to="/integrations"
        className={`relative text-base items-center flex gap-x-2 px-4 py-7 font-sora transition-colors ${
          isActive('/integrations') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
        }`}
      >
        Integrations
      </Link>

      {/* Resources with Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setIsResourcesOpen(true)}
        onMouseLeave={() => setIsResourcesOpen(false)}
        style={{ overflow: 'visible' }}
      >
        <Link
          to="/resources"
          className={`relative text-base items-center flex gap-x-2 px-4 py-7 font-sora transition-colors ${
            isActive('/resources') || location.pathname.startsWith('/resources/')
              ? 'text-yellow-400'
              : 'text-white hover:text-yellow-400'
          }`}
        >
          Resources
          <svg 
            className={`w-4 h-4 transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Link>
        <ResourcesDropdown isOpen={isResourcesOpen} />
      </div>

      {/* Compare Email */}
      <Link
        to="/compare"
        className={`relative text-base items-center flex gap-x-2 px-4 py-7 font-sora transition-colors ${
          isActive('/compare') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
        }`}
      >
        Compare Email
      </Link>

      {/* Pricing */}
      <Link
        to="/pricing"
        className={`relative text-base items-center flex gap-x-2 px-4 py-7 font-sora transition-colors ${
          isActive('/pricing') ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
        }`}
      >
        Pricing
      </Link>

      {/* Right Section - Auth & CTA */}
      <div className="flex items-center gap-x-2 ml-4">
        <Link
          to="/login"
          className="text-white text-base font-normal px-4 py-2.5 font-sora hover:text-yellow-400 transition-colors"
        >
          Log in
        </Link>
        <Link
          to="/book-demo"
          className="text-white text-base font-semibold px-4 py-2.5 rounded-lg border border-white/50 font-sora hover:bg-white/10 transition-colors"
        >
          Book a Demo
        </Link>
        <Link
          to="/signup"
          className="text-zinc-900 text-base font-semibold px-[18px] py-2.5 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-sm font-sora hover:from-yellow-500 hover:to-yellow-600 transition-all"
        >
          Get Started Free
        </Link>
      </div>
    </nav>
  );
};
