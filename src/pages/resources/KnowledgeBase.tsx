export const KnowledgeBase = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Knowledge Base
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions and learn how to get the most out of our platform
          </p>
        </div>

        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search for articles..."
              className="w-full px-6 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Getting Started</h3>
            <p className="text-gray-600 mb-4">Learn the basics and set up your account</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Creating your first account
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Understanding the dashboard
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Your first email verification
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">API Integration</h3>
            <p className="text-gray-600 mb-4">Integrate our API into your applications</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → API authentication
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Making your first API call
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Handling API responses
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Security & Privacy</h3>
            <p className="text-gray-600 mb-4">Learn about our security measures</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Data encryption
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → GDPR compliance
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Two-factor authentication
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Billing & Plans</h3>
            <p className="text-gray-600 mb-4">Manage your subscription and billing</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Understanding pricing plans
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Upgrading your account
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Payment methods
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Troubleshooting</h3>
            <p className="text-gray-600 mb-4">Solve common issues and errors</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Common error messages
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → API rate limits
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → Connection issues
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">FAQs</h3>
            <p className="text-gray-600 mb-4">Frequently asked questions</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → How accurate is verification?
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → What is a catch-all email?
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                  → How to improve deliverability?
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
