import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  console.log('__ANIMA_DBG__ MobileMenu render - isOpen:', isOpen);

  const platformItems = [
    { title: 'Email Validation', path: '/platform/email-validation' },
    { title: 'Email Scoring', path: '/platform/email-scoring' },
    { title: 'Proxy Verifier', path: '/platform/proxy-verifier' },
    { title: 'Bulk Email Validation', path: '/platform/bulk-email-validation' },
    { title: 'Email Finder', path: '/platform/email-finder' },
    { title: 'Catch-all Email Verification', path: '/platform/catch-all-verification' },
    { title: 'Email Cleaning', path: '/platform/email-cleaning' },
  ];

  const resourceItems = [
    { title: 'Blogs', path: '/resources/blogs' },
    { title: 'API Documentation', path: '/resources/api-documentation' },
    { title: 'Newsletter', path: '/resources/newsletter' },
    { title: 'Email Deliverability', path: '/resources/email-deliverability' },
    { title: 'Knowledge Base', path: '/resources/knowledge-base' },
  ];

  return (
    <div
      className={`fixed top-[72px] md:top-20 left-0 right-0 bg-white border-t border-gray-200 transition-all duration-300 md:hidden ${
        isOpen ? 'max-h-[calc(100vh-72px)] md:max-h-[calc(100vh-80px)] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0 overflow-hidden'
      }`}
      style={{ zIndex: 996 }}
    >
      <div className="px-4 py-6 space-y-2">
        {/* Platform Accordion */}
        <div>
          <button
            onClick={() => setIsPlatformOpen(!isPlatformOpen)}
            className="flex items-center justify-between w-full text-gray-900 text-base font-semibold py-3 font-sora"
          >
            Platform
            <ChevronDown className={`w-5 h-5 transition-transform ${isPlatformOpen ? 'rotate-180' : ''}`} />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isPlatformOpen ? 'max-h-96' : 'max-h-0'
            }`}
          >
            <div className="pl-4 space-y-1">
              {platformItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  onClick={onClose}
                  className="block text-gray-700 text-sm py-2 hover:text-blue-600 transition-colors"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Integrations */}
        <Link
          to="/integrations"
          onClick={onClose}
          className="block text-gray-900 text-base font-semibold py-3 font-sora"
        >
          Integrations
        </Link>

        {/* Resources Accordion */}
        <div>
          <button
            onClick={() => setIsResourcesOpen(!isResourcesOpen)}
            className="flex items-center justify-between w-full text-gray-900 text-base font-semibold py-3 font-sora"
          >
            Resources
            <ChevronDown className={`w-5 h-5 transition-transform ${isResourcesOpen ? 'rotate-180' : ''}`} />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isResourcesOpen ? 'max-h-96' : 'max-h-0'
            }`}
          >
            <div className="pl-4 space-y-1">
              {resourceItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  onClick={onClose}
                  className="block text-gray-700 text-sm py-2 hover:text-blue-600 transition-colors"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Compare Email */}
        <Link
          to="/compare"
          onClick={onClose}
          className="block text-gray-900 text-base font-semibold py-3 font-sora"
        >
          Compare Email
        </Link>

        {/* Pricing */}
        <Link
          to="/pricing"
          onClick={onClose}
          className="block text-gray-900 text-base font-semibold py-3 font-sora"
        >
          Pricing
        </Link>

        {/* Auth & CTA */}
        <div className="pt-4 space-y-3 border-t border-gray-200">
          <Link
            to="/login"
            onClick={onClose}
            className="block text-center text-gray-900 text-base font-semibold py-2.5 border border-gray-300 rounded-lg font-sora"
          >
            Log in
          </Link>
          <Link
            to="/book-demo"
            onClick={onClose}
            className="block text-center text-gray-900 text-base font-semibold py-2.5 border border-gray-300 rounded-lg font-sora"
          >
            Book a Demo
          </Link>
          <Link
            to="/signup"
            onClick={onClose}
            className="block text-center text-zinc-900 text-base font-semibold py-2.5 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 font-sora"
          >
            Get Started Free
          </Link>
        </div>
      </div>
    </div>
  );
};
