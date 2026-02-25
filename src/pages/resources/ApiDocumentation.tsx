export const ApiDocumentation = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            API Documentation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete API reference and integration guides for developers
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
              <nav className="space-y-2">
                <a href="#getting-started" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                  Getting Started
                </a>
                <a href="#authentication" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                  Authentication
                </a>
                <a href="#endpoints" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                  API Endpoints
                </a>
                <a href="#examples" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                  Code Examples
                </a>
                <a href="#errors" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                  Error Handling
                </a>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 id="getting-started" className="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
              <p className="text-gray-600 mb-4">
                Our API allows you to integrate email verification directly into your applications. Get started in minutes with our simple REST API.
              </p>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-400 text-sm">
                  curl -X POST https://api.example.com/v1/verify \<br />
                  &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY" \<br />
                  &nbsp;&nbsp;-d "email=test@example.com"
                </code>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 id="authentication" className="text-2xl font-bold text-gray-900 mb-4">Authentication</h2>
              <p className="text-gray-600 mb-4">
                All API requests require authentication using an API key. Include your API key in the Authorization header.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 id="endpoints" className="text-2xl font-bold text-gray-900 mb-4">API Endpoints</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-mono text-sm text-gray-600 mb-1">POST /v1/verify</div>
                  <p className="text-gray-700">Verify a single email address</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-mono text-sm text-gray-600 mb-1">POST /v1/bulk-verify</div>
                  <p className="text-gray-700">Verify multiple email addresses</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-mono text-sm text-gray-600 mb-1">GET /v1/status</div>
                  <p className="text-gray-700">Check verification job status</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
