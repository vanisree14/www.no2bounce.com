import { Shield, Zap, Target, CheckCircle } from "lucide-react";

export const Platform = () => {
  return (
    <div className="pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-sora">
            Our Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful email verification tools designed to protect your sender reputation and maximize deliverability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <Shield className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sora">Real-Time Verification</h3>
            <p className="text-gray-600 leading-relaxed">
              Verify email addresses in real-time with our advanced AI-powered validation system. Catch invalid emails before they damage your reputation.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <Zap className="w-12 h-12 text-yellow-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sora">Lightning Fast</h3>
            <p className="text-gray-600 leading-relaxed">
              Process millions of emails in minutes. Our infrastructure is built for speed and scale, handling your largest lists with ease.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <Target className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sora">99.9% Accuracy</h3>
            <p className="text-gray-600 leading-relaxed">
              Industry-leading accuracy rates ensure you only send to valid addresses. Reduce bounces and improve your sender score.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <CheckCircle className="w-12 h-12 text-cyan-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sora">Comprehensive Checks</h3>
            <p className="text-gray-600 leading-relaxed">
              Syntax validation, domain verification, mailbox detection, and spam trap identification - all in one platform.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sora">Ready to get started?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of businesses protecting their email reputation.</p>
          <a
            href="https://app.no2bounce.com/sign-up"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </div>
    </div>
  );
};
