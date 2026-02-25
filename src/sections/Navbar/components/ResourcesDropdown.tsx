import { Link } from 'react-router-dom';
import { BookOpen, Code, Mail as MailIcon, TrendingUp, HelpCircle } from 'lucide-react';

interface ResourcesDropdownProps {
  isOpen: boolean;
}

export const ResourcesDropdown = ({ isOpen }: ResourcesDropdownProps) => {
  const resourceItems = [
    {
      icon: BookOpen,
      title: 'Blogs',
      path: '/blogs',
    },
    {
      icon: Code,
      title: 'API Documentation',
      path: '/api-documentation',
    },
    {
      icon: MailIcon,
      title: 'Newsletter',
      path: '/newsletter',
    },
    {
      icon: TrendingUp,
      title: 'Email Deliverability',
      path: '/email-deliverability',
    },
    {
      icon: HelpCircle,
      title: 'Knowledge Base',
      path: '/knowledge-base',
    },
  ];

  return (
    <div
      className={`absolute left-0 top-full w-64 transition-all duration-300 pointer-events-none ${
        isOpen ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible -translate-y-4'
      }`}
      style={{ zIndex: 999 }}
    >
      <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4 mt-2">
        {resourceItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
          >
            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <item.icon className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-gray-900 font-medium text-sm group-hover:text-blue-600 transition-colors">
              {item.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};
