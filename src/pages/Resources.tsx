import { BookOpen, FileText, Video, HelpCircle } from "lucide-react";

export const Resources = () => {
  return (
    <div className="pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-sora">
            Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to master email verification and improve your email marketing campaigns.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow cursor-pointer">
            <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">Documentation</h3>
            <p className="text-gray-600 mb-4">
              Comprehensive guides and API references to get you started quickly.
            </p>
            <a href="#" className="text-blue-600 font-semibold hover:underline">
              Read Docs →
            </a>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow cursor-pointer">
            <FileText className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">Blog</h3>
            <p className="text-gray-600 mb-4">
              Latest insights, best practices, and industry trends in email marketing.
            </p>
            <a href="#" className="text-green-600 font-semibold hover:underline">
              Visit Blog →
            </a>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow cursor-pointer">
            <Video className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">Video Tutorials</h3>
            <p className="text-gray-600 mb-4">
              Step-by-step video guides to help you make the most of No2Bounce.
            </p>
            <a href="#" className="text-red-600 font-semibold hover:underline">
              Watch Videos →
            </a>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow cursor-pointer">
            <HelpCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-sora">Help Center</h3>
            <p className="text-gray-600 mb-4">
              Find answers to common questions and get support when you need it.
            </p>
            <a href="#" className="text-purple-600 font-semibold hover:underline">
              Get Help →
            </a>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center font-sora">
            Featured Articles
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-cyan-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-sora">
                  Email Deliverability Best Practices
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn how to improve your email deliverability and avoid the spam folder.
                </p>
                <a href="#" className="text-blue-600 font-semibold hover:underline">
                  Read More →
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-500 to-emerald-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-sora">
                  Understanding Email Bounce Rates
                </h3>
                <p className="text-gray-600 mb-4">
                  What causes email bounces and how to reduce them effectively.
                </p>
                <a href="#" className="text-green-600 font-semibold hover:underline">
                  Read More →
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-sora">
                  API Integration Guide
                </h3>
                <p className="text-gray-600 mb-4">
                  Complete guide to integrating No2Bounce API into your application.
                </p>
                <a href="#" className="text-purple-600 font-semibold hover:underline">
                  Read More →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
