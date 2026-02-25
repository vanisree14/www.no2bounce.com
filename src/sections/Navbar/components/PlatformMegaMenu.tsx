import { Link } from 'react-router-dom';
import { CheckCircle, Star, Shield, Database, Search, Mail, Trash2 } from 'lucide-react';

interface PlatformMegaMenuProps {
  isOpen: boolean;
}

export const PlatformMegaMenu = ({ isOpen }: PlatformMegaMenuProps) => {
  const platformItems = [
    {
      icon: CheckCircle,
      title: 'Email Verification',
      description: 'Verify email addresses in real-time',
      path: '/email-verification',
    },
    {
      icon: Star,
      title: 'Email Scoring',
      description: 'Score email quality and deliverability',
      path: '/email-scoring',
    },
    {
      icon: Shield,
      title: 'Proxy Verifier',
      description: 'Detect proxy and VPN connections',
      path: '/proxy-verifier',
    },
    {
      icon: Database,
      title: 'Bulk Email Validation',
      description: 'Validate thousands of emails at once',
      path: '/bulk-email-validation',
    },
    {
      icon: Search,
      title: 'Email Finder',
      description: 'Find and verify email addresses',
      path: '/email-finder',
    },
    {
      icon: Mail,
      title: 'Catch-all Email Verification',
      description: 'Verify catch-all domain emails',
      path: '/catch-all-verification',
    },
    {
      icon: Trash2,
      title: 'Email Cleaning',
      description: 'Clean and optimize your email lists',
      path: '/email-cleaning',
    },
  ];

  return (
    <div
      className={`absolute left-0 right-0 top-full w-full transition-all duration-200 ease-out pointer-events-none ${
        isOpen ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible -translate-y-2'
      }`}
      style={{ zIndex: 9999 }}
    >
      <div className="bg-white shadow-lg border-t border-gray-100" style={{ boxSizing: 'border-box' }}>
        <div style={{ 
          padding: '60px 40px',
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            {platformItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  width: '100%',
                  minWidth: 0,
                  boxSizing: 'border-box'
                }}
                className="p-4 rounded-lg hover:bg-gray-50 transition-all duration-200 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div style={{
                  flex: 1,
                  whiteSpace: 'normal',
                  wordBreak: 'normal',
                  boxSizing: 'border-box'
                }}>
                  <h3 className="text-gray-900 font-semibold text-base mb-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
